/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-split. Base: hero.
 * Source: https://www.wknd-trendsetters.site/blog
 * Selector: main > header.section.secondary-section
 * Model (hero-split): image (reference, imageAlt collapsed), text (richtext).
 * Rows: [image], [text: h1, subheading, CTA paragraphs].
 * Primary CTA wrapped in <strong>, secondary CTA (.secondary-button) in <em>
 * so decorateButtons renders them as primary / secondary buttons.
 */
export default function parse(element, { document }) {
  const img = element.querySelector('img.cover-image') || element.querySelector('img');
  const heading = element.querySelector('h1, h2');
  const subheading = element.querySelector('p.subheading')
    || (heading ? heading.parentElement.querySelector(':scope > p') : null);
  const ctas = Array.from(element.querySelectorAll('.button-group a[href]'));

  const cells = [];

  // Row 1: image
  const imageFrag = document.createDocumentFragment();
  if (img) {
    imageFrag.appendChild(document.createComment(' field:image '));
    imageFrag.appendChild(img);
  }
  cells.push([imageFrag]);

  // Row 2: text (richtext)
  const textFrag = document.createDocumentFragment();
  textFrag.appendChild(document.createComment(' field:text '));
  if (heading) textFrag.appendChild(heading);
  if (subheading) textFrag.appendChild(subheading);
  ctas.forEach((a) => {
    const p = document.createElement('p');
    const link = document.createElement('a');
    link.setAttribute('href', a.getAttribute('href'));
    link.textContent = a.textContent.trim();
    const wrap = document.createElement(a.classList.contains('secondary-button') ? 'em' : 'strong');
    wrap.appendChild(link);
    p.appendChild(wrap);
    textFrag.appendChild(p);
  });
  cells.push([textFrag]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-split', cells });
  element.replaceWith(block);
}
