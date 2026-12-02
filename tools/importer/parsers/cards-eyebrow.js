/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-eyebrow (base: cards).
 * Source: .grid-container-inner:has(> .custom-image-container.eyebrow-text-container.cta-container)
 * One row per card: [image] [eyebrow title (H3) + text + CTA]
 * xwalk model cards-eyebrow-card: image (reference, imageAlt collapsed), text (richtext)
 */
export default function parse(element, { document }) {
  const cells = [];
  const cards = element.querySelectorAll(':scope > .custom-image-container');

  cards.forEach((card) => {
    // Image cell (kept as plain <img>, not linked, so the DM transformer can process it)
    const img = card.querySelector('.custom-image img');
    let imageCell = '';
    if (img) {
      imageCell = document.createDocumentFragment();
      imageCell.appendChild(document.createComment(' field:image '));
      imageCell.appendChild(img);
    }

    // Text cell: eyebrow title, description, CTA
    const textNodes = [];
    const eyebrow = card.querySelector('.eyebrow-text-text');
    if (eyebrow && eyebrow.textContent.trim()) {
      const h3 = document.createElement('h3');
      h3.textContent = eyebrow.textContent.trim();
      textNodes.push(h3);
    }
    card.querySelectorAll('.text-container p, .text-container ul, .text-container ol').forEach((el) => {
      if (el.textContent.trim()) textNodes.push(el);
    });
    card.querySelectorAll('.cta a[href]').forEach((a) => {
      const p = document.createElement('p');
      const link = document.createElement('a');
      link.href = a.getAttribute('href');
      link.textContent = a.textContent.trim();
      p.appendChild(link);
      textNodes.push(p);
    });

    let textCell = '';
    if (textNodes.length) {
      textCell = document.createDocumentFragment();
      textCell.appendChild(document.createComment(' field:text '));
      textNodes.forEach((n) => textCell.appendChild(n));
    }

    cells.push([imageCell, textCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-eyebrow', cells });
  element.replaceWith(block);
}
