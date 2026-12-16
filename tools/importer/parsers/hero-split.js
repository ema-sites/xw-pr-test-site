/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-split (XWalk model: image, imageAlt, text, secondaryText).
 *
 * Source instances (div.grid-layout with two column divs):
 *  - FAQ intro: left column = h1 + p.subheading + p, right column = img.cover-image
 *  - "Let's connect": left column = h2 + p, right column = div.contact-items
 *    (h3 label + a/p value per item), no image -> secondaryText
 *
 * Rows: [image] [text] [secondaryText]; empty cells carry no field hint.
 */
export default function parse(element, { document }) {
  const columns = Array.from(element.querySelectorAll(':scope > div'));

  // Image: first img in any column (intro instance only)
  const img = element.querySelector('img');
  let mediaColumn = img ? columns.find((col) => col.contains(img)) : null;

  // Text column: the column holding the heading (fallback: first non-media column)
  const heading = element.querySelector('h1, h2, h3, h4, h5, h6');
  let textColumn = heading ? columns.find((col) => col.contains(heading)) : null;
  if (!textColumn) textColumn = columns.find((col) => col !== mediaColumn) || null;

  // Secondary column: any remaining column with text content and no image
  const secondaryColumn = columns.find(
    (col) => col !== textColumn && col !== mediaColumn && col.textContent.trim(),
  ) || null;

  // Row 1: image
  const imageCell = document.createDocumentFragment();
  if (img) {
    imageCell.appendChild(document.createComment(' field:image '));
    imageCell.appendChild(img);
  }

  // Row 2: text (heading, subheading, intro paragraph)
  const textCell = document.createDocumentFragment();
  if (textColumn) {
    const nodes = Array.from(textColumn.children);
    if (nodes.length) {
      textCell.appendChild(document.createComment(' field:text '));
      nodes.forEach((n) => textCell.appendChild(n));
    }
  }

  // Row 3: secondaryText (contact details)
  const secondaryCell = document.createDocumentFragment();
  if (secondaryColumn) {
    const items = Array.from(secondaryColumn.querySelectorAll('.contact-items > div'));
    const nodes = [];
    if (items.length) {
      items.forEach((item) => {
        Array.from(item.children).forEach((child) => {
          if (child.tagName === 'A') {
            // wrap bare links in a paragraph so each value stays its own line
            const p = document.createElement('p');
            p.appendChild(child);
            nodes.push(p);
          } else {
            nodes.push(child);
          }
        });
      });
    } else {
      nodes.push(...Array.from(secondaryColumn.children));
    }
    if (nodes.length) {
      secondaryCell.appendChild(document.createComment(' field:secondaryText '));
      nodes.forEach((n) => secondaryCell.appendChild(n));
    }
  }

  const cells = [
    [imageCell],
    [textCell],
    [secondaryCell],
  ];

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-split', cells });
  element.replaceWith(block);
}
