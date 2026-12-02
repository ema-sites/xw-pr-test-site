/* eslint-disable */
/* global WebImporter */

/**
 * Parser: columns-sidebar
 * Source: .grid-container.content-regular:has(.eyebrow-text.divider)
 * Layout: 1 row x 2 columns -> [intro text] | [eyebrow + helpful links]
 * xwalk columns: no field hints (columns cells are free-form).
 */
export default function parse(element, { document, params }) {
  const sections = [...element.querySelectorAll('.grid-section')];

  // Column 1: intro text (grid section with text-container but without eyebrow)
  const textSection = sections.find((s) => s.querySelector('.text-container') && !s.querySelector('.eyebrow-text'));
  const textCell = [];
  if (textSection) {
    textSection.querySelectorAll('.text-container-text').forEach((node) => {
      const el = document.createElement(node.tagName.toLowerCase() === 'ul' || node.tagName.toLowerCase() === 'ol' ? node.tagName.toLowerCase() : 'p');
      el.innerHTML = node.innerHTML;
      textCell.push(el);
    });
  }

  // Column 2: sidebar eyebrow + links
  const sidebarSection = sections.find((s) => s.querySelector('.eyebrow-text'));
  const sidebarCell = [];
  if (sidebarSection) {
    const eyebrow = sidebarSection.querySelector('.eyebrow-text-text');
    if (eyebrow && eyebrow.textContent.trim()) {
      const p = document.createElement('p');
      p.textContent = eyebrow.textContent.trim();
      sidebarCell.push(p);
    }
    const links = [...sidebarSection.querySelectorAll('.cta a[href]')];
    if (links.length > 1) {
      const ul = document.createElement('ul');
      links.forEach((a) => {
        const li = document.createElement('li');
        li.append(a);
        ul.append(li);
      });
      sidebarCell.push(ul);
    } else {
      links.forEach((a) => {
        const p = document.createElement('p');
        p.append(a);
        sidebarCell.push(p);
      });
    }
  }

  const cells = [[textCell, sidebarCell]];
  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-sidebar', cells });
  element.replaceWith(block);
}
