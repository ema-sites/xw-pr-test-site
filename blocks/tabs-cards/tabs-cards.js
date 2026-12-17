import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

let tabBlockCnt = 0;

const HEADING_TAGS = ['H2', 'H3', 'H4', 'H5', 'H6'];

function isPictureOnly(el) {
  return el.tagName === 'PICTURE'
    || (!!el.querySelector('picture') && el.textContent.trim() === '');
}

function isHeading(el) {
  return HEADING_TAGS.includes(el.tagName);
}

/**
 * Turn one authored row (tab label cell | card content cell) into a card.
 * The row element itself becomes the card so Universal Editor instrumentation
 * on the item is kept.
 * @param {Element} row
 * @returns {Element} the card element
 */
function buildCard(row) {
  const [, content] = [...row.children];
  const card = document.createElement('li');
  moveInstrumentation(row, card);
  card.className = 'tabs-cards-card';

  const body = document.createElement('div');
  body.className = 'tabs-cards-card-body';
  let media = null;
  if (content) {
    [...content.children].forEach((el) => {
      if (!media && isPictureOnly(el)) {
        media = document.createElement('div');
        media.className = 'tabs-cards-card-image';
        media.append(el);
      } else {
        body.append(el);
      }
    });
  }
  if (media) card.append(media);
  card.append(body);

  const heading = [...body.children].find(isHeading);
  // short paragraph before the heading is the tag/eyebrow
  const prev = heading?.previousElementSibling;
  if (prev && prev.tagName === 'P') prev.classList.add('tabs-cards-card-tag');
  // the heading link makes the whole card clickable (stretched in CSS)
  if (heading?.querySelector('a')) card.classList.add('tabs-cards-card-linked');
  return card;
}

/**
 * Tabs (cards): one row per article card. Cell 1 is the tab the card belongs
 * to, cell 2 the card (image, tag, heading linked to the detail page,
 * description). Consecutive rows with the same tab label form one tab panel.
 * @param {Element} block
 */
export default async function decorate(block) {
  tabBlockCnt += 1;
  const tablist = document.createElement('div');
  tablist.className = 'tabs-cards-list';
  tablist.setAttribute('role', 'tablist');
  tablist.id = `tabs-cards-tablist-${tabBlockCnt}`;

  // group rows by tab label, keeping first-seen order
  const groups = [];
  [...block.children].forEach((row) => {
    const labelCell = row.firstElementChild;
    const label = labelCell?.textContent.trim();
    if (!label) return;
    let group = groups.find((g) => g.label === label);
    if (!group) {
      group = { label, labelHtml: labelCell.innerHTML, rows: [] };
      groups.push(group);
    }
    group.rows.push(row);
  });

  const panels = groups.map((group, i) => {
    const id = `tabs-cards-panel-${tabBlockCnt}-${i + 1}`;
    const tabpanel = document.createElement('div');
    tabpanel.className = 'tabs-cards-panel';
    tabpanel.id = id;
    tabpanel.setAttribute('aria-hidden', !!i);
    tabpanel.setAttribute('aria-labelledby', `tab-${id}`);
    tabpanel.setAttribute('role', 'tabpanel');

    const grid = document.createElement('ul');
    grid.className = 'tabs-cards-grid';
    group.rows.forEach((row) => grid.append(buildCard(row)));
    tabpanel.append(grid);

    const button = document.createElement('button');
    button.className = 'tabs-cards-tab';
    button.id = `tab-${id}`;
    button.innerHTML = group.labelHtml;
    button.setAttribute('aria-controls', id);
    button.setAttribute('aria-selected', !i);
    button.setAttribute('role', 'tab');
    button.setAttribute('type', 'button');
    button.addEventListener('click', () => {
      block.querySelectorAll('[role=tabpanel]').forEach((panel) => panel.setAttribute('aria-hidden', true));
      tablist.querySelectorAll('button').forEach((btn) => btn.setAttribute('aria-selected', false));
      tabpanel.setAttribute('aria-hidden', false);
      button.setAttribute('aria-selected', true);
    });
    tablist.append(button);
    return tabpanel;
  });

  block.textContent = '';
  block.append(tablist, ...panels);

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    const optimized = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
    moveInstrumentation(img, optimized.querySelector('img'));
    img.closest('picture').replaceWith(optimized);
  });
}
