/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-fullbleed variant. Base: hero.
 * Source: https://wknd-adventures.com/
 * Selector: section.hero-section.hero-section--full
 * Model: image (reference, imageAlt collapsed), text (richtext).
 * Rows: 1) background image, 2) tag + heading + lead + CTAs.
 */
export default function parse(element, { document }) {
  const cells = [];

  // Row 1: background image
  const img = element.querySelector('.hero-bg img');
  const imageFrag = document.createDocumentFragment();
  if (img) {
    imageFrag.appendChild(document.createComment(' field:image '));
    imageFrag.appendChild(img);
  }
  cells.push([imageFrag]);

  // Row 2: text content
  const inner = element.querySelector('.hero-content-inner') || element.querySelector('.hero-content');
  const textFrag = document.createDocumentFragment();
  if (inner) {
    const tag = inner.querySelector(':scope > .tag');
    const heading = inner.querySelector('h1, h2');
    const lead = inner.querySelector(':scope > .hero-lead, :scope > p.paragraph-xl');
    const ctas = Array.from(inner.querySelectorAll('.button-group a'));

    const parts = [];
    if (tag) parts.push(tag);
    if (heading) parts.push(heading);
    if (lead && lead !== tag) parts.push(lead);
    ctas.forEach((a) => {
      const p = document.createElement('p');
      const link = document.createElement('a');
      link.setAttribute('href', a.getAttribute('href'));
      link.textContent = a.textContent.trim();
      // keep visual style hint: primary vs secondary
      if (a.classList.contains('accent-button')) {
        const strong = document.createElement('strong');
        strong.appendChild(link);
        p.appendChild(strong);
      } else {
        const em = document.createElement('em');
        em.appendChild(link);
        p.appendChild(em);
      }
      parts.push(p);
    });

    if (parts.length) {
      textFrag.appendChild(document.createComment(' field:text '));
      parts.forEach((p) => textFrag.appendChild(p));
    }
  }
  cells.push([textFrag]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-fullbleed', cells });
  element.replaceWith(block);
}
