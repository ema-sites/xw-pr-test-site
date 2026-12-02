/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-image-text (base: columns).
 * Source: .grid-container-inner:has(> .grid-cols-6.custom-image-container)
 * Rows pair each image column with the following text column, in document order:
 *   [image] [H2 + body copy]
 * xwalk: Columns blocks take no field hints.
 */
export default function parse(element, { document }) {
  const cells = [];
  const cols = [...element.querySelectorAll(':scope > .grid-section')];

  let pendingImage = null;
  cols.forEach((col) => {
    if (col.classList.contains('custom-image-container')) {
      const img = col.querySelector('.custom-image img');
      if (pendingImage) cells.push([pendingImage, '']);
      pendingImage = img || null;
      return;
    }

    if (!col.classList.contains('text-container-container') && !col.classList.contains('custom-title-container')) {
      return; // empty spacer column
    }

    const textNodes = [];
    col.querySelectorAll('.custom-title h1, .custom-title h2, .custom-title h3, .custom-title h4, .custom-title h5, .custom-title h6')
      .forEach((h) => {
        const h2 = document.createElement('h2');
        h2.textContent = h.textContent.trim();
        textNodes.push(h2);
      });
    col.querySelectorAll('.text-container > div > p, .text-container > div > ul, .text-container > div > ol')
      .forEach((el) => {
        if (el.textContent.trim()) textNodes.push(el);
      });

    cells.push([pendingImage || '', textNodes.length ? textNodes : '']);
    pendingImage = null;
  });
  if (pendingImage) cells.push([pendingImage, '']);

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-image-text', cells });
  element.replaceWith(block);
}
