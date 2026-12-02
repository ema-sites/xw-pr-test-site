/* eslint-disable */
/* global WebImporter */

/**
 * Parser: columns-media
 * Source: .grid-container.bg-f1f3ff
 * One row per image/text pair, 2 columns, in source document order:
 *   [image] | [heading (H2) + paragraphs/lists]
 * Empty spacer grid sections (grid-cols-1) are skipped.
 * xwalk columns: no field hints (columns cells are free-form).
 */
export default function parse(element, { document, params }) {
  const sections = [...element.querySelectorAll('.grid-container-inner > .grid-section')];

  const buildImageCell = (section) => {
    const cell = [];
    const img = section.querySelector('.custom-image img');
    if (img) {
      const newImg = document.createElement('img');
      newImg.setAttribute('src', img.getAttribute('src') || '');
      newImg.setAttribute('alt', img.getAttribute('alt') || '');
      cell.push(newImg);
    }
    return cell;
  };

  const buildTextCell = (section) => {
    const cell = [];
    const heading = section.querySelector('.custom-title-heading, h1, h2, h3, h4, h5, h6');
    if (heading && heading.textContent.trim()) {
      const h2 = document.createElement('h2');
      h2.innerHTML = heading.innerHTML.trim();
      cell.push(h2);
    }
    section.querySelectorAll('.text-container .text-container-text').forEach((node) => {
      cell.push(node);
    });
    return cell;
  };

  // Collect content sections in document order, then pair them two at a time.
  const units = [];
  sections.forEach((section) => {
    if (section.querySelector('.custom-image img')) {
      units.push(buildImageCell(section));
    } else if (section.querySelector('.custom-title, .text-container')) {
      units.push(buildTextCell(section));
    }
  });

  const cells = [];
  for (let i = 0; i < units.length; i += 2) {
    cells.push([units[i], units[i + 1] || '']);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-media', cells });
  element.replaceWith(block);
}
