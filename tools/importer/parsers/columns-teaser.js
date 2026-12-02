/* eslint-disable */
/* global WebImporter */

/**
 * Parser: columns-teaser
 * Source: .teaser.block
 * Layout: 1 row x 2 columns -> [eyebrow + heading (H2)] | [description + CTA]
 * xwalk columns: no field hints (columns cells are free-form).
 */
export default function parse(element, { document, params }) {
  // Column 1: eyebrow + title
  const leftCell = [];
  const eyebrow = element.querySelector(':scope > .teaser-eyebrow, .teaser-eyebrow');
  if (eyebrow && eyebrow.textContent.trim()) {
    const p = document.createElement('p');
    p.textContent = eyebrow.textContent.trim();
    leftCell.push(p);
  }
  const title = element.querySelector('.teaser-left .teaser-title, .teaser-left h1, .teaser-left h2');
  if (title) {
    const h2 = document.createElement('h2');
    h2.innerHTML = title.innerHTML;
    // Preserve the accent-coloured span as emphasis so it survives markdown.
    h2.querySelectorAll('span[class*="rte-accent"]').forEach((span) => {
      const em = document.createElement('em');
      em.textContent = span.textContent.trim();
      span.replaceWith(em);
    });
    h2.innerHTML = h2.innerHTML.trim();
    leftCell.push(h2);
  }

  // Column 2: description paragraphs + CTA
  const rightCell = [];
  const right = element.querySelector('.teaser-right');
  if (right) {
    right.querySelectorAll('.teaser-description p, .teaser-description ul, .teaser-description ol').forEach((node) => {
      rightCell.push(node);
    });
    right.querySelectorAll(':scope > .button-container a[href], :scope > p > a[href]').forEach((a) => {
      const p = document.createElement('p');
      p.append(a);
      rightCell.push(p);
    });
  }

  const cells = [[leftCell, rightCell]];
  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-teaser', cells });
  element.replaceWith(block);
}
