/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-teaser (base: columns).
 * Source: .teaser.block .teaser-content
 * The "PRIVACY CENTER" eyebrow (.teaser-eyebrow) is outside this element and stays default content.
 * One row, two columns: [headline] [description + CTA]
 * xwalk: Columns blocks take no field hints.
 */
export default function parse(element, { document }) {
  // Column 1: headline (source is a styled <p>; promote to H2).
  // The green accent span on "transparent." is kept as plain text.
  const leftCell = [];
  const left = element.querySelector('.teaser-left');
  const titleEl = (left && left.querySelector('.teaser-title, h1, h2, h3, h4, h5, h6'))
    || element.querySelector('.teaser-title');
  if (titleEl) {
    const h2 = document.createElement('h2');
    h2.textContent = titleEl.textContent.replace(/\s+/g, ' ').trim();
    leftCell.push(h2);
  }

  // Column 2: description + CTA
  const rightCell = [];
  const right = element.querySelector('.teaser-right') || element;
  right.querySelectorAll('.teaser-description p, .teaser-description ul, .teaser-description ol').forEach((el) => {
    if (el.textContent.trim()) rightCell.push(el);
  });
  right.querySelectorAll(':scope > .button-container, :scope > p > a.button').forEach((el) => {
    const p = el.tagName === 'P' ? el : el.closest('p');
    if (p && !rightCell.includes(p)) rightCell.push(p);
  });

  const cells = [[leftCell.length ? leftCell : '', rightCell.length ? rightCell : '']];
  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-teaser', cells });
  element.replaceWith(block);
}
