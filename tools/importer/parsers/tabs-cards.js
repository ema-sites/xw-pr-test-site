/* eslint-disable */
/* global WebImporter */

/**
 * Parser for tabs-cards variant. Base: tabs.
 * Source: https://wknd-adventures.com/
 * Selector: .tab-container
 * Model: tabs-cards-item (title | content_heading, content_image, content_richtext).
 * One row per tab: tab label cell | panel cell. The panel richtext holds the
 * article cards in sequence (image, tag, linked heading, description), which
 * the block JS regroups into cards at each image.
 * Tab labels (buttons) are paired with panes by document order.
 */
export default function parse(element, { document }) {
  const labels = Array.from(element.querySelectorAll('.tab-menu > .tab-menu-link'));
  const panes = Array.from(element.querySelectorAll('.tab-pane'));

  const cells = [];

  panes.forEach((pane, i) => {
    const labelText = labels[i] ? labels[i].textContent.trim() : '';
    const cards = Array.from(pane.querySelectorAll('a.article-card'));

    // One row per card (the UE item model holds one image), tab label repeated.
    cards.forEach((card) => {
      // Cell 1: tab title
      const titleFrag = document.createDocumentFragment();
      if (labelText) {
        titleFrag.appendChild(document.createComment(' field:title '));
        titleFrag.appendChild(document.createTextNode(labelText));
      }

      // Cell 2: card content (content_image + content_richtext)
      const contentFrag = document.createDocumentFragment();
      const nodes = [];
      const href = card.getAttribute('href');
      const img = card.querySelector('.article-card-image img');
      const tag = card.querySelector('.article-card-meta .tag');
      const heading = card.querySelector('.article-card-body h2, .article-card-body h3, .article-card-body h4');
      const desc = card.querySelector('.article-card-body > p');

      if (img) {
        contentFrag.appendChild(document.createComment(' field:content_image '));
        const p = document.createElement('p');
        p.appendChild(img);
        contentFrag.appendChild(p);
      }
      if (tag) {
        const p = document.createElement('p');
        p.textContent = tag.textContent.trim();
        nodes.push(p);
      }
      if (heading) {
        const h = document.createElement(heading.tagName);
        if (href) {
          const link = document.createElement('a');
          link.setAttribute('href', href);
          link.textContent = heading.textContent.trim();
          h.appendChild(link);
        } else {
          h.textContent = heading.textContent.trim();
        }
        nodes.push(h);
      }
      if (desc) {
        const p = document.createElement('p');
        p.textContent = desc.textContent.trim();
        nodes.push(p);
      }
      if (nodes.length) {
        contentFrag.appendChild(document.createComment(' field:content_richtext '));
        nodes.forEach((n) => contentFrag.appendChild(n));
      }

      cells.push([titleFrag, contentFrag]);
    });
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'tabs-cards', cells });
  element.replaceWith(block);
}
