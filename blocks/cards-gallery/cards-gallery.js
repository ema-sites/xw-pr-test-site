import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

const COLUMNS = 3;

/**
 * Cards (gallery): one row per image (optional caption in the text cell).
 * Images flow in a 3-up grid; when the count leaves a single image over
 * (4, 7, ...), the last one spans the full width.
 * @param {Element} block
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'cards-gallery-list';

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-gallery-item';
    moveInstrumentation(row, li);
    [...row.children].forEach((cell) => {
      if (cell.querySelector('picture') && !cell.textContent.trim()) {
        cell.className = 'cards-gallery-item-image';
        li.append(cell);
      } else if (cell.textContent.trim()) {
        cell.className = 'cards-gallery-item-caption';
        li.append(cell);
      }
    });
    if (li.children.length) ul.append(li);
  });

  const items = [...ul.children];
  if (items.length > 1 && items.length % COLUMNS === 1) {
    items[items.length - 1].classList.add('cards-gallery-item-wide');
  }

  ul.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    const wide = img.closest('.cards-gallery-item-wide');
    const optimized = createOptimizedPicture(img.src, img.alt, false, [{ width: wide ? '2000' : '750' }]);
    moveInstrumentation(img, optimized.querySelector('img'));
    img.closest('picture').replaceWith(optimized);
  });

  block.textContent = '';
  block.append(ul);
}
