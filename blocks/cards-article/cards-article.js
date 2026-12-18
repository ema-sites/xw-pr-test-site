import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

const HEADING_SELECTOR = 'h1, h2, h3, h4, h5, h6';

/**
 * Group the leading elements of a card body (category tag, date) that sit
 * before the first heading into a meta row.
 * @param {Element} body card body cell
 */
function groupMeta(body) {
  const heading = body.querySelector(HEADING_SELECTOR);
  if (!heading || heading.parentElement !== body) return;
  const leading = [];
  let el = body.firstElementChild;
  while (el && el !== heading) {
    leading.push(el);
    el = el.nextElementSibling;
  }
  if (!leading.length) return;
  const meta = document.createElement('div');
  meta.className = 'cards-article-meta';
  leading.forEach((node, i) => {
    if (i === 0) node.classList.add('cards-article-tag');
    else node.classList.add('cards-article-date');
    meta.append(node);
  });
  body.prepend(meta);
}

/**
 * Make the whole card clickable through a single primary link
 * (the heading link, or the only link in the card).
 * @param {Element} li card element
 */
function linkCard(li) {
  const links = [...li.querySelectorAll('a[href]')];
  const primary = li.querySelector(`:is(${HEADING_SELECTOR}) a[href]`)
    || (links.length === 1 ? links[0] : null);
  if (!primary) return;
  primary.classList.add('cards-article-link');
  li.classList.add('cards-article-linked');
}

export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    moveInstrumentation(row, li);
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) {
        div.className = 'cards-article-card-image';
      } else {
        div.className = 'cards-article-card-body';
        groupMeta(div);
      }
    });
    // drop empty cells (e.g. an image field left blank)
    [...li.children].forEach((div) => {
      if (!div.children.length && !div.textContent.trim()) div.remove();
    });
    linkCard(li);
    ul.append(li);
  });

  ul.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    const optimizedPic = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
    moveInstrumentation(img, optimizedPic.querySelector('img'));
    img.closest('picture').replaceWith(optimizedPic);
  });

  block.textContent = '';
  block.append(ul);
}
