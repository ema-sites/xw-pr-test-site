/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-text-aside (base: columns).
 * Source: .grid-container-inner:has(> .grid-cols-8.text-container-container)
 * One row, two columns: [intro copy] [eyebrow + CTA links]
 * xwalk: Columns blocks take no field hints.
 */
export default function parse(element, { document }) {
  // Column 1: wide body copy
  const mainCol = element.querySelector(':scope > .text-container-container');
  const leftCell = [];
  if (mainCol) {
    mainCol.querySelectorAll('.text-container p, .text-container ul, .text-container ol, h1, h2, h3, h4, h5, h6')
      .forEach((el) => {
        if (el.textContent.trim()) leftCell.push(el);
      });
  }

  // Column 2: aside with eyebrow + links
  const asideCol = element.querySelector(':scope > .eyebrow-text-container, :scope > .cta-container:not(.text-container-container)');
  const rightCell = [];
  if (asideCol) {
    asideCol.querySelectorAll('.eyebrow-text-text').forEach((span) => {
      const text = span.textContent.trim();
      if (!text) return;
      const p = document.createElement('p');
      p.textContent = text;
      rightCell.push(p);
    });
    asideCol.querySelectorAll('.cta a[href]').forEach((a) => {
      const p = document.createElement('p');
      const link = document.createElement('a');
      link.href = a.getAttribute('href');
      link.textContent = a.textContent.trim();
      p.appendChild(link);
      rightCell.push(p);
    });
  }

  const cells = [[leftCell.length ? leftCell : '', rightCell.length ? rightCell : '']];
  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-text-aside', cells });
  element.replaceWith(block);
}
