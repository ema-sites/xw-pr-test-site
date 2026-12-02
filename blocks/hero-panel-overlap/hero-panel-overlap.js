import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

function optimize(img) {
  const url = new URL(img.src, window.location.href);
  if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
  const pic = createOptimizedPicture(img.src, img.alt, true, [{ media: '(min-width: 900px)', width: '2000' }, { width: '900' }]);
  moveInstrumentation(img, pic.querySelector('img'));
  img.closest('picture').replaceWith(pic);
}

/**
 * Hero with a full-width image and a content panel overlapping its bottom edge.
 * Rows: [image] [heading + subtitle (+ optional CTA)]
 * @param {Element} block
 */
export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    const hasPicture = row.querySelector('picture');
    const hasText = [...row.querySelectorAll('h1, h2, h3, h4, h5, h6, p, ul, ol')]
      .some((el) => !el.querySelector('picture') && el.textContent.trim());
    if (hasPicture && !hasText) {
      row.classList.add('hero-panel-overlap-media');
    } else if (hasText || row.textContent.trim()) {
      row.classList.add('hero-panel-overlap-panel');
    } else {
      row.remove();
    }
  });
  block.querySelectorAll('.hero-panel-overlap-media picture > img').forEach(optimize);
  if (!block.querySelector('.hero-panel-overlap-media')) block.classList.add('no-image');
}
