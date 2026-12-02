/* eslint-disable */
/* global WebImporter */

/**
 * Parser: cards-image-link
 * Source: .grid-container.content-regular:has(.grid-cols-4.custom-image-container)
 * One row per card: [image] | [title (H3) + text + Learn more link]
 * xwalk item model cards-image-link-item: image (reference, + imageAlt collapsed), text (richtext)
 * Image is kept as a plain <img> in its own cell (not inside the link) so the
 * DM transformer can convert it.
 */
export default function parse(element, { document, params }) {
  const cells = [];
  const items = element.querySelectorAll('.grid-section.custom-image-container');

  items.forEach((item) => {
    // Image cell
    const imageCell = [document.createComment(' field:image ')];
    const img = item.querySelector('.custom-image img');
    if (img) {
      const newImg = document.createElement('img');
      newImg.setAttribute('src', img.getAttribute('src') || '');
      newImg.setAttribute('alt', img.getAttribute('alt') || '');
      imageCell.push(newImg);
    }

    // Text cell
    const textCell = [document.createComment(' field:text ')];
    const title = item.querySelector('.eyebrow-text-text');
    if (title && title.textContent.trim()) {
      const h3 = document.createElement('h3');
      h3.textContent = title.textContent.trim();
      textCell.push(h3);
    }
    item.querySelectorAll('.text-container .text-container-text').forEach((node) => {
      const tag = node.tagName.toLowerCase();
      const el = document.createElement(tag === 'ul' || tag === 'ol' ? tag : 'p');
      el.innerHTML = node.innerHTML;
      textCell.push(el);
    });
    item.querySelectorAll('.cta a[href]').forEach((a) => {
      const p = document.createElement('p');
      p.append(a);
      textCell.push(p);
    });

    cells.push([imageCell, textCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-image-link', cells });
  element.replaceWith(block);
}
