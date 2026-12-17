/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-featured variant. Base: columns.
 * Sources / selectors:
 *  - https://wknd-adventures.com/ (home): .featured-article
 *      1 row x 2 columns (image | tag + heading + description + CTA).
 *  - https://www.wknd-trendsetters.site/faq:
 *      header.section.secondary-section .grid-layout  (h1 + subheading + p | img.cover-image)
 *      section.section.secondary-section .grid-layout (h2 + p | .contact-items h3 + a/p)
 *      Generic two-child grid: 1 row, one cell per direct child div, in source order.
 * XWalk: Columns blocks take no field hints.
 */

const INLINE_TAGS = new Set(['A', 'SPAN', 'STRONG', 'EM', 'B', 'I', 'SMALL']);
const WRAPPER_TAGS = new Set(['DIV', 'SECTION', 'ARTICLE', 'HEADER', 'FOOTER']);

/**
 * Flatten a column's content into a list of block-level nodes. Wrapper divs
 * (e.g. .contact-items and its item divs) are unwrapped; bare inline elements
 * (e.g. an <a href="mailto:..."> after an h3 label) are wrapped in <p> so they
 * stay on their own line; images and pictures are kept as-is.
 */
function collectContent(root, document, out = []) {
  Array.from(root.children).forEach((child) => {
    if (WRAPPER_TAGS.has(child.tagName)) {
      collectContent(child, document, out);
    } else if (INLINE_TAGS.has(child.tagName)) {
      if (!child.textContent.trim() && !child.querySelector('img, picture')) return;
      const p = document.createElement('p');
      p.appendChild(child);
      out.push(p);
    } else {
      out.push(child);
    }
  });
  return out;
}

function parseHomeFeaturedArticle(element, document) {
  const imageCol = element.querySelector(':scope > .featured-article-image');
  const textCol = element.querySelector(':scope > div:not(.featured-article-image)');

  // Column 1: image
  const left = [];
  const img = imageCol ? imageCol.querySelector('img') : element.querySelector('img');
  if (img) left.push(img);

  // Column 2: text content
  const right = [];
  if (textCol) {
    const tag = textCol.querySelector(':scope > .tag');
    const heading = textCol.querySelector('h1, h2, h3');
    const desc = textCol.querySelector(':scope > p:not(.tag)');
    if (tag) right.push(tag);
    if (heading) right.push(heading);
    if (desc) right.push(desc);
    textCol.querySelectorAll('.featured-article-footer a').forEach((a) => {
      const p = document.createElement('p');
      const link = document.createElement('a');
      link.setAttribute('href', a.getAttribute('href'));
      link.textContent = a.textContent.trim();
      p.appendChild(link);
      right.push(p);
    });
  }

  return [[left, right]];
}

function parseGenericGrid(element, document) {
  const columns = Array.from(element.querySelectorAll(':scope > div'));
  if (!columns.length) {
    return [[collectContent(element, document)]];
  }
  const row = columns.map((col) => collectContent(col, document));
  return [row];
}

export default function parse(element, { document }) {
  const isHomeFeatured = element.classList.contains('featured-article')
    || !!element.querySelector(':scope > .featured-article-image');

  const cells = isHomeFeatured
    ? parseHomeFeaturedArticle(element, document)
    : parseGenericGrid(element, document);

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-featured', cells });
  element.replaceWith(block);
}
