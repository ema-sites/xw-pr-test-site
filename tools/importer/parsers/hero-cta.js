/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-cta variant. Base: hero.
 * Source: https://wknd-adventures.com/
 * Selector: section.accent-section > .container
 * Model: image (reference, imageAlt collapsed), text (richtext).
 * Rows: 1) image (none in source: empty, no hint), 2) heading + lead + CTAs.
 */
export default function parse(element, { document }) {
  const cells = [];

  // Row 1: optional background image
  const imageFrag = document.createDocumentFragment();
  const img = element.querySelector('img');
  if (img) {
    imageFrag.appendChild(document.createComment(' field:image '));
    imageFrag.appendChild(img);
  }
  cells.push([imageFrag]);

  // Row 2: text
  const heading = element.querySelector('h1, h2, h3');
  const lead = element.querySelector(':scope > p');
  const ctas = Array.from(element.querySelectorAll('.button-group a'));

  const nodes = [];
  if (heading) nodes.push(heading);
  if (lead) nodes.push(lead);
  ctas.forEach((a) => {
    const p = document.createElement('p');
    const link = document.createElement('a');
    link.setAttribute('href', a.getAttribute('href'));
    link.textContent = a.textContent.trim();
    // primary button -> strong, ghost/secondary -> em
    const wrap = document.createElement(a.classList.contains('button--ghost') ? 'em' : 'strong');
    wrap.appendChild(link);
    p.appendChild(wrap);
    nodes.push(p);
  });

  const textFrag = document.createDocumentFragment();
  if (nodes.length) {
    textFrag.appendChild(document.createComment(' field:text '));
    nodes.forEach((n) => textFrag.appendChild(n));
  }
  cells.push([textFrag]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-cta', cells });
  element.replaceWith(block);
}
