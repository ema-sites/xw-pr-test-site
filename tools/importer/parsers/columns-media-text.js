/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-media-text.
 * Source: .section.grid-container.bg-f1f3ff. Alternating .grid-cols-6 image columns and
 * .grid-cols-5 text columns (empty .grid-cols-1 spacers ignored), paired by document order.
 * Columns block: one row per pair, [image | title (h3) + text/list]. No field hints (Columns).
 */
export default function parse(element, { document }) {
  const cells = [];
  const cols = [...element.querySelectorAll('.grid-section.grid-cols-6, .grid-section.grid-cols-5')];

  let pendingImage = null;
  cols.forEach((col) => {
    if (col.classList.contains('grid-cols-6')) {
      // Image column (kept as <img>, outside of links)
      pendingImage = col.querySelector('.custom-image img');
      return;
    }

    const text = [];
    const heading = col.querySelector('.custom-title h1, .custom-title h2, .custom-title h3, .custom-title h4');
    if (heading) {
      const h3 = document.createElement('h3');
      h3.textContent = heading.textContent.trim();
      text.push(h3);
    }
    col.querySelectorAll('.text-container p, .text-container ul, .text-container ol').forEach((n) => {
      if (n.closest('li')) return;
      n.removeAttribute('class');
      text.push(n);
    });

    cells.push([pendingImage || '', text.length ? text : '']);
    pendingImage = null;
  });

  if (pendingImage) cells.push([pendingImage, '']);

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-media-text', cells });
  element.replaceWith(block);
}
