import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

function optimize(img, width) {
  const url = new URL(img.src, window.location.href);
  if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
  const optimized = createOptimizedPicture(img.src, img.alt, true, [{ width }]);
  moveInstrumentation(img, optimized.querySelector('img'));
  img.closest('picture').replaceWith(optimized);
}

/**
 * Hero (full-bleed): row 1 = background image (optional), row 2 = text
 * (eyebrow, heading, lead, CTA links).
 * @param {Element} block
 */
export default function decorate(block) {
  const rows = [...block.children];
  const imageRow = rows.find((row) => row.querySelector('picture'));
  const contentRows = rows.filter((row) => row !== imageRow && row.textContent.trim());

  if (imageRow) {
    imageRow.className = 'hero-fullbleed-media';
    const img = imageRow.querySelector('picture > img');
    if (img) {
      img.loading = 'eager';
      optimize(img, '2000');
    }
  } else {
    block.classList.add('hero-fullbleed-no-image');
  }

  rows.forEach((row) => {
    if (row !== imageRow && !contentRows.includes(row)) row.remove();
  });

  contentRows.forEach((row) => {
    row.className = 'hero-fullbleed-content';
    const cell = row.firstElementChild;
    if (!cell) return;
    // eyebrow: a short leading paragraph that precedes the heading
    const first = cell.firstElementChild;
    if (first && first.tagName === 'P' && first.nextElementSibling?.matches('h1, h2')) {
      first.classList.add('hero-fullbleed-eyebrow');
    }
    // CTA group: paragraphs that contain only a link
    const ctas = [...cell.querySelectorAll(':scope > p')]
      .filter((p) => p.querySelector('a') && p.textContent.trim() === p.querySelector('a').textContent.trim());
    if (ctas.length) {
      const group = document.createElement('div');
      group.className = 'hero-fullbleed-actions';
      ctas[0].before(group);
      group.append(...ctas);
    }
  });
}
