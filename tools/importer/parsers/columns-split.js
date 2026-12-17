/* eslint-disable */
/* global WebImporter */

/**
 * Parser: columns-split
 * Source: .secondary-section .grid-layout (https://www.wknd-trendsetters.site/faq)
 * One row, two columns, one cell per direct child <div> of the grid:
 *   intro:   [H1 + subheading + paragraph] | [image]
 *   contact: [H2 + paragraph] | [Email/Phone/Address: H3 label + link or text]
 * Headings keep their source level. xwalk columns: no field hints.
 */
export default function parse(element, { document, params }) {
  const columns = [...element.querySelectorAll(':scope > div')];

  const wrapInline = (child) => {
    if (child.tagName === 'A') {
      const p = document.createElement('p');
      p.appendChild(child);
      return p;
    }
    return child;
  };

  const buildCell = (col) => {
    const cell = [];
    const contactItems = col.querySelectorAll('.contact-items > div');
    if (contactItems.length) {
      contactItems.forEach((item) => {
        [...item.children].forEach((child) => {
          if (child.textContent.trim()) cell.push(wrapInline(child));
        });
      });
      return cell;
    }
    [...col.children].forEach((child) => {
      if (child.tagName === 'IMG' || child.tagName === 'PICTURE'
        || child.textContent.trim() || child.querySelector('img, picture')) {
        cell.push(wrapInline(child));
      }
    });
    return cell;
  };

  const row = columns.map(buildCell);
  while (row.length < 2) row.push('');

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-split', cells: [row] });
  element.replaceWith(block);
}
