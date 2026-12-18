/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-featured-article. Base: columns.
 * Source: https://www.wknd-trendsetters.site/blog
 * Selector: main > section.section:not(.secondary-section):not(.accent-section)
 * Columns block (xwalk): no field hints. One row, two cells:
 *   [image] | [tag, date, h2, paragraph, CTA link]
 * Tag and date stay as leading paragraphs before the heading so the block JS
 * groups them into the meta row.
 */
export default function parse(element, { document }) {
  const grid = element.querySelector('.grid-layout') || element;
  const cols = Array.from(grid.querySelectorAll(':scope > div'));
  const imageCol = cols.find((c) => c.querySelector('img')) || null;
  const textCol = cols.find((c) => c !== imageCol && c.querySelector('h1, h2, h3')) || null;

  // Image cell
  const imageCell = [];
  const img = imageCol ? imageCol.querySelector('img') : null;
  if (img) imageCell.push(img);

  // Text cell
  const textCell = [];
  if (textCol) {
    const tag = textCol.querySelector('.tag');
    const date = textCol.querySelector('.paragraph-sm');
    const heading = textCol.querySelector('h1, h2, h3');
    const desc = textCol.querySelector(':scope > p');
    const ctas = Array.from(textCol.querySelectorAll('.button-group a[href]'));

    if (tag) {
      const p = document.createElement('p');
      p.textContent = tag.textContent.trim();
      textCell.push(p);
    }
    if (date) {
      const p = document.createElement('p');
      p.textContent = date.textContent.trim();
      textCell.push(p);
    }
    if (heading) textCell.push(heading);
    if (desc) textCell.push(desc);
    ctas.forEach((a) => {
      const p = document.createElement('p');
      const link = document.createElement('a');
      link.setAttribute('href', a.getAttribute('href'));
      link.textContent = a.textContent.trim();
      p.appendChild(link);
      textCell.push(p);
    });
  }

  const cells = [[imageCell, textCell]];

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-featured-article', cells });
  element.replaceWith(block);
}
