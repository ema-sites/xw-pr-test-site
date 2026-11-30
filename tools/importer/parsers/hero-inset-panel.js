/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-inset-panel.
 * Source: .hero-container (abbvie.com). Model fields: image (reference), text (richtext).
 * Row 1: background image. Row 2: title heading + subheading text (+ optional CTA).
 */
export default function parse(element, { document }) {
  const cells = [];

  // Row 1: background image (kept as <img>, outside of links)
  const img = element.querySelector('.hero-container-bg img');
  if (img) {
    const imageFrag = document.createDocumentFragment();
    imageFrag.appendChild(document.createComment(' field:image '));
    imageFrag.appendChild(img);
    cells.push([imageFrag]);
  } else {
    cells.push(['']);
  }

  // Row 2: title + subheading (+ optional CTA)
  const content = element.querySelector('.hero-container-content-width') || element;
  const textNodes = [];
  const heading = content.querySelector('.custom-title h1, .custom-title h2, .custom-title h3');
  if (heading) textNodes.push(heading);
  content.querySelectorAll('.text-container p').forEach((p) => textNodes.push(p));
  content.querySelectorAll('.cta a').forEach((a) => {
    const p = document.createElement('p');
    p.appendChild(a);
    textNodes.push(p);
  });

  if (textNodes.length) {
    const textFrag = document.createDocumentFragment();
    textFrag.appendChild(document.createComment(' field:text '));
    textNodes.forEach((n) => textFrag.appendChild(n));
    cells.push([textFrag]);
  } else {
    cells.push(['']);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-inset-panel', cells });
  element.replaceWith(block);
}
