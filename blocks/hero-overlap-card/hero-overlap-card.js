import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

function optimizeImages(block) {
  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    const optimized = createOptimizedPicture(img.src, img.alt, false, [{ width: '2000' }]);
    moveInstrumentation(img, optimized.querySelector('img'));
    img.closest('picture').replaceWith(optimized);
  });
}

export default function decorate(block) {
  // Rows: [image] then [title/subtitle/CTA]. Image row is detected by content, not position.
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const hasOnlyPicture = cells.length > 0 && cells.every((c) => c.querySelector('picture') && !c.textContent.trim());
    if (hasOnlyPicture) {
      row.classList.add('hero-overlap-card-media');
    } else if (row.textContent.trim()) {
      row.classList.add('hero-overlap-card-content');
    } else {
      row.remove();
    }
  });
  const content = block.querySelector('.hero-overlap-card-content');
  if (content) {
    const card = document.createElement('div');
    card.className = 'hero-overlap-card-card';
    [...content.children].forEach((cell) => {
      while (cell.firstChild) card.append(cell.firstChild);
    });
    content.textContent = '';
    content.append(card);
  }
  optimizeImages(block);
}
