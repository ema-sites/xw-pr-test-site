import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

/**
 * Hero (CTA banner): optional background image row, then a text row with
 * heading, paragraph and CTA links. Text-only by default.
 * @param {Element} block
 */
export default function decorate(block) {
  const rows = [...block.children];
  const imageRow = rows.find((row) => row.querySelector('picture'));

  rows.forEach((row) => {
    if (row === imageRow) return;
    if (!row.textContent.trim()) {
      row.remove();
      return;
    }
    row.className = 'hero-cta-content';
    const cell = row.firstElementChild;
    if (!cell) return;
    const ctas = [...cell.querySelectorAll(':scope > p')]
      .filter((p) => p.querySelector('a') && p.textContent.trim() === p.querySelector('a').textContent.trim());
    if (ctas.length) {
      const group = document.createElement('div');
      group.className = 'hero-cta-actions';
      ctas[0].before(group);
      group.append(...ctas);
    }
  });

  if (imageRow) {
    imageRow.className = 'hero-cta-media';
    block.classList.add('hero-cta-has-image');
    const img = imageRow.querySelector('picture > img');
    if (img) {
      const url = new URL(img.src, window.location.href);
      if (url.origin === window.location.origin && !/\.svg$/i.test(url.pathname)) {
        const optimized = createOptimizedPicture(img.src, img.alt, false, [{ width: '2000' }]);
        moveInstrumentation(img, optimized.querySelector('img'));
        img.closest('picture').replaceWith(optimized);
      }
    }
  }
}
