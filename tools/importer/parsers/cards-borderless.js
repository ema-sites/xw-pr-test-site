/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-borderless.
 * Source: .section.grid-container.content-regular with one .grid-cols-4 column per card.
 * Card model (cards-borderless-card): image (reference), text (richtext).
 * Each row: [image | title heading + description + LEARN MORE link].
 */
export default function parse(element, { document }) {
  const cells = [];

  element.querySelectorAll('.grid-section.grid-cols-4').forEach((col) => {
    // Image cell (kept as <img>, outside of links)
    let imageCell = '';
    const img = col.querySelector('.custom-image img');
    if (img) {
      const frag = document.createDocumentFragment();
      frag.appendChild(document.createComment(' field:image '));
      frag.appendChild(img);
      imageCell = frag;
    }

    // Text cell
    const textNodes = [];
    const eyebrow = col.querySelector('.eyebrow-text-text');
    if (eyebrow && eyebrow.textContent.trim()) {
      const h = document.createElement('h3');
      h.textContent = eyebrow.textContent.trim();
      textNodes.push(h);
    }
    col.querySelectorAll('.text-container p, .text-container ul, .text-container ol')
      .forEach((n) => textNodes.push(n));
    col.querySelectorAll('.cta a').forEach((a) => {
      const p = document.createElement('p');
      a.removeAttribute('class');
      p.appendChild(a);
      textNodes.push(p);
    });

    let textCell = '';
    if (textNodes.length) {
      const frag = document.createDocumentFragment();
      frag.appendChild(document.createComment(' field:text '));
      textNodes.forEach((n) => frag.appendChild(n));
      textCell = frag;
    }

    if (imageCell || textCell) cells.push([imageCell, textCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-borderless', cells });
  element.replaceWith(block);
}
