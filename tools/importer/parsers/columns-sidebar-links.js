/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-sidebar-links.
 * Source: .section.grid-container.content-regular with .grid-cols-8 intro text and a
 * .grid-cols-2 sidebar (eyebrow "HELPFUL LINKS" + CTA links). Empty .grid-cols-1 spacers are ignored.
 * Columns block: one row, two columns [intro text | eyebrow + links]. No field hints (Columns).
 */
export default function parse(element, { document }) {
  // Left column: intro text
  const left = [];
  const mainCol = element.querySelector('.grid-section.grid-cols-8');
  if (mainCol) {
    mainCol.querySelectorAll('.text-container p, .text-container ul, .text-container ol, h1, h2, h3, h4, h5, h6')
      .forEach((n) => left.push(n));
  }

  // Right column: eyebrow + links
  const right = [];
  const sideCol = element.querySelector('.grid-section.grid-cols-2');
  if (sideCol) {
    const eyebrow = sideCol.querySelector('.eyebrow-text-text');
    if (eyebrow && eyebrow.textContent.trim()) {
      const p = document.createElement('p');
      p.textContent = eyebrow.textContent.trim();
      right.push(p);
    }
    sideCol.querySelectorAll('.cta a').forEach((a) => {
      const p = document.createElement('p');
      a.removeAttribute('class');
      p.appendChild(a);
      right.push(p);
    });
  }

  const cells = [[left.length ? left : '', right.length ? right : '']];
  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-sidebar-links', cells });
  element.replaceWith(block);
}
