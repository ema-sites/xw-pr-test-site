/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-panel-overlap (base: hero).
 * Source: .hero-container.block on https://privacy.abbvie/
 * Rows: [image] / [heading + subheading]
 * xwalk model fields: image (reference, imageAlt collapsed), text (richtext)
 */
export default function parse(element, { document }) {
  const cells = [];

  // Row 1: background image (ignore the hidden authoring-data duplicate)
  const img = element.querySelector('.hero-container-bg img')
    || element.querySelector('img:not(.hero-container-item-authoring-data img)');
  if (img) {
    const imageCell = document.createDocumentFragment();
    imageCell.appendChild(document.createComment(' field:image '));
    imageCell.appendChild(img);
    cells.push([imageCell]);
  } else {
    cells.push(['']);
  }

  // Row 2: heading + subheading text
  const content = element.querySelector('.hero-container-content-width') || element;
  const textNodes = [];
  const heading = content.querySelector('h1, h2, h3, h4, h5, h6');
  if (heading) textNodes.push(heading);
  content.querySelectorAll('.text-container p, .text-container ul, .text-container ol').forEach((el) => {
    if (el.textContent.trim()) textNodes.push(el);
  });
  content.querySelectorAll('a.button').forEach((a) => {
    const p = a.closest('p') || a;
    if (!textNodes.includes(p)) textNodes.push(p);
  });

  if (textNodes.length) {
    const textCell = document.createDocumentFragment();
    textCell.appendChild(document.createComment(' field:text '));
    textNodes.forEach((n) => textCell.appendChild(n));
    cells.push([textCell]);
  } else {
    cells.push(['']);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-panel-overlap', cells });
  element.replaceWith(block);
}
