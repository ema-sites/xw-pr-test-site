import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

const NUMBER_PATTERN = /^\d{1,3}\.?$/;

/**
 * Cards (numbered): one row per item; text cell holds an optional leading
 * number paragraph ("01"), a heading and a paragraph. When no number is
 * authored, it is generated from the item position (01, 02, ...).
 * @param {Element} block
 */
export default function decorate(block) {
  const ol = document.createElement('ol');
  ol.className = 'cards-numbered-list';

  [...block.children].forEach((row, i) => {
    const li = document.createElement('li');
    li.className = 'cards-numbered-item';
    moveInstrumentation(row, li);

    let body = null;
    [...row.children].forEach((cell) => {
      if (cell.querySelector('picture') && !cell.textContent.trim()) {
        cell.className = 'cards-numbered-item-image';
        li.append(cell);
      } else if (cell.textContent.trim()) {
        cell.className = 'cards-numbered-item-body';
        body = cell;
      }
    });
    if (!body) return;

    let number;
    const first = body.firstElementChild;
    if (first && first.tagName === 'P' && NUMBER_PATTERN.test(first.textContent.trim())) {
      number = first;
    } else {
      number = document.createElement('p');
      number.textContent = String(i + 1).padStart(2, '0');
    }
    number.className = 'cards-numbered-number';
    number.setAttribute('aria-hidden', 'true');
    li.append(number, body);
    ol.append(li);
  });

  ol.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    const optimized = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
    moveInstrumentation(img, optimized.querySelector('img'));
    img.closest('picture').replaceWith(optimized);
  });

  block.textContent = '';
  block.append(ol);
}
