/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-article. Base: cards.
 * Source: https://www.wknd-trendsetters.site/blog
 * Selector: main > section.section.secondary-section > .container > .grid-layout.desktop-4-column
 * Model (cards-article-card): image (reference, imageAlt collapsed), text (richtext).
 * One row per a.article-card: [image] | [tag, date, h3 > a(card href)].
 * Tag and date precede the heading so the block JS groups them into the meta row;
 * the card URL is kept on the heading link so the card stays clickable.
 */
export default function parse(element, { document }) {
  const cards = Array.from(element.querySelectorAll(':scope > a.article-card'));
  const cells = [];

  cards.forEach((card) => {
    const img = card.querySelector('.article-card-image img') || card.querySelector('img');
    const body = card.querySelector('.article-card-body') || card;
    const tag = body.querySelector('.article-card-meta .tag');
    const date = body.querySelector('.article-card-meta .paragraph-sm');
    const heading = body.querySelector('h2, h3, h4');
    const href = card.getAttribute('href');

    // Cell 1: image
    const imageFrag = document.createDocumentFragment();
    if (img) {
      imageFrag.appendChild(document.createComment(' field:image '));
      imageFrag.appendChild(img);
    }

    // Cell 2: text (richtext)
    const textFrag = document.createDocumentFragment();
    textFrag.appendChild(document.createComment(' field:text '));
    if (tag) {
      const p = document.createElement('p');
      p.textContent = tag.textContent.trim();
      textFrag.appendChild(p);
    }
    if (date) {
      const p = document.createElement('p');
      p.textContent = date.textContent.trim();
      textFrag.appendChild(p);
    }
    if (heading) {
      const h = document.createElement(heading.tagName.toLowerCase());
      if (href) {
        const link = document.createElement('a');
        link.setAttribute('href', href);
        link.textContent = heading.textContent.trim();
        h.appendChild(link);
      } else {
        h.textContent = heading.textContent.trim();
      }
      textFrag.appendChild(h);
    }

    cells.push([imageFrag, textFrag]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-article', cells });
  element.replaceWith(block);
}
