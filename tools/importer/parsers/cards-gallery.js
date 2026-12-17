/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-gallery variant. Base: cards.
 * Source: https://wknd-adventures.com/
 * Selector: .grid-layout.grid-images
 * Model: cards-gallery-card (image | text). One row per gallery image.
 * The wide 4th image lives in the next sibling element
 * (.utility-margin-top-lg > img.gallery-img--wide); it is appended as a 4th
 * card and that sibling is removed so it is not left as default content.
 * Images have no captions: text cell left empty (no hint).
 */
export default function parse(element, { document }) {
  const images = Array.from(element.querySelectorAll(':scope > img'));

  // Wide image in the following sibling wrapper
  const sibling = element.nextElementSibling;
  if (sibling && sibling.classList.contains('utility-margin-top-lg')) {
    const wide = sibling.querySelector('img.gallery-img--wide');
    if (wide) {
      images.push(wide);
      sibling.remove();
    }
  }

  const cells = [];
  images.forEach((img) => {
    const imageFrag = document.createDocumentFragment();
    imageFrag.appendChild(document.createComment(' field:image '));
    imageFrag.appendChild(img);
    cells.push([imageFrag, '']);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-gallery', cells });
  element.replaceWith(block);
}
