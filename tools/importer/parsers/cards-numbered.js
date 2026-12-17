/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-numbered variant. Base: cards.
 * Source: https://wknd-adventures.com/
 * Selector: .editorial-index
 * Model: cards-numbered-card (image | text). One row per .editorial-index-item.
 * Text cell: number paragraph ("01"), heading, description paragraph.
 * No images in source: image cell left empty (no hint).
 */
export default function parse(element, { document }) {
  const items = Array.from(element.querySelectorAll(':scope > .editorial-index-item'));
  const cells = [];

  items.forEach((item) => {
    const number = item.querySelector('.editorial-index-number');
    const heading = item.querySelector('h2, h3, h4, h5, h6');
    const paragraphs = Array.from(item.querySelectorAll(':scope > div p'));

    // Column 1: image (empty unless present)
    const imageFrag = document.createDocumentFragment();
    const img = item.querySelector('img');
    if (img) {
      imageFrag.appendChild(document.createComment(' field:image '));
      imageFrag.appendChild(img);
    }

    // Column 2: text
    const textFrag = document.createDocumentFragment();
    const nodes = [];
    if (number && number.textContent.trim()) {
      const p = document.createElement('p');
      p.textContent = number.textContent.trim();
      nodes.push(p);
    }
    if (heading) nodes.push(heading);
    paragraphs.forEach((p) => nodes.push(p));
    if (nodes.length) {
      textFrag.appendChild(document.createComment(' field:text '));
      nodes.forEach((n) => textFrag.appendChild(n));
    }

    cells.push([imageFrag, textFrag]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-numbered', cells });
  element.replaceWith(block);
}
