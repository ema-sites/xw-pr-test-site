/* eslint-disable */
/* global WebImporter */

/**
 * Parser: hero-overlap-card
 * Source: .hero-container.block (abbvie.com privacy center)
 * Model (xwalk): image (reference, + imageAlt collapsed), text (richtext)
 * Rows: [image] / [title (H1) + subtitle + optional CTA]
 */
export default function parse(element, { document, params }) {
  const cells = [];

  // Row 1: background image (plain <img> so the DM transformer can convert it)
  const img = element.querySelector('.hero-container-bg img, .hero-container-item img');
  const imageCell = [document.createComment(' field:image ')];
  if (img) {
    const newImg = document.createElement('img');
    newImg.setAttribute('src', img.getAttribute('src') || '');
    newImg.setAttribute('alt', img.getAttribute('alt') || '');
    imageCell.push(newImg);
  }
  cells.push([imageCell]);

  // Row 2: title + subtitle + CTA
  const textCell = [document.createComment(' field:text ')];
  const content = element.querySelector('.hero-container-content-width') || element;
  const heading = content.querySelector('h1, h2, h3, .custom-title-heading');
  if (heading) {
    const h1 = document.createElement('h1');
    h1.innerHTML = heading.innerHTML;
    textCell.push(h1);
  }
  content.querySelectorAll('.text-container .text-container-text').forEach((p) => {
    const np = document.createElement('p');
    np.innerHTML = p.innerHTML;
    textCell.push(np);
  });
  content.querySelectorAll('.cta a[href], .button-container a[href]').forEach((a) => {
    const p = document.createElement('p');
    p.append(a);
    textCell.push(p);
  });
  cells.push([textCell]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-overlap-card', cells });
  element.replaceWith(block);
}
