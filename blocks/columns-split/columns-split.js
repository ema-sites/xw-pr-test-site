import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

function optimizeImages(block) {
  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    const optimized = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
    moveInstrumentation(img, optimized.querySelector('img'));
    img.closest('picture').replaceWith(optimized);
  });
}

export default function decorate(block) {
  const firstRow = block.firstElementChild;
  if (!firstRow) return;
  const cols = [...firstRow.children];
  block.classList.add(`columns-split-${cols.length}-cols`);

  [...block.children].forEach((row) => {
    row.classList.add('columns-split-row');
    let hasImage = false;
    [...row.children].forEach((col, i) => {
      col.classList.add('columns-split-col', `columns-split-col-${i + 1}`);
      // the paragraph right after the H1 is the subheading (larger, black)
      const h1 = col.querySelector('h1');
      const sub = h1 && h1.nextElementSibling;
      if (sub && sub.tagName === 'P') sub.classList.add('columns-split-subheading');
      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1) {
          // picture is the only content in the cell
          picWrapper.classList.add('columns-split-img-col');
          hasImage = true;
        }
      }
    });
    // image rows centre vertically; text-only rows stay top-aligned
    row.classList.add(hasImage ? 'columns-split-row-media' : 'columns-split-row-text');
  });

  optimizeImages(block);
}
