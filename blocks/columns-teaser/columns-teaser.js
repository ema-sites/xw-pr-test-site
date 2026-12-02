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
  block.classList.add(`columns-teaser-${cols.length}-cols`);

  [...block.children].forEach((row) => {
    row.classList.add('columns-teaser-row');
    [...row.children].forEach((col, i) => {
      col.classList.add('columns-teaser-col', `columns-teaser-col-${i + 1}`);
      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1) {
          picWrapper.classList.add('columns-teaser-img-col');
        }
      }
    });
  });

  // An eyebrow is a short paragraph placed directly before a heading in the same cell.
  block.querySelectorAll('.columns-teaser-col').forEach((col) => {
    const heading = col.querySelector('h1, h2, h3, h4, h5, h6');
    const prev = heading?.previousElementSibling;
    if (prev && prev.tagName === 'P' && !prev.querySelector('a, picture')) {
      prev.classList.add('columns-teaser-eyebrow');
    }
  });

  optimizeImages(block);
}
