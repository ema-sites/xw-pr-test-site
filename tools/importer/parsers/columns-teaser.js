/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-teaser.
 * Source: .teaser .teaser-content. The .teaser-eyebrow stays outside as default content.
 * Columns block: one row, two columns [heading | description + CTA]. No field hints (Columns).
 */
export default function parse(element, { document }) {
  // Left column: teaser title -> h3 (source uses role=heading aria-level=3)
  const left = [];
  const title = element.querySelector('.teaser-left .teaser-title, .teaser-left h1, .teaser-left h2, .teaser-left h3');
  if (title) {
    // Rich-text accent spans (e.g. .rte-accent-green) would be dropped by markdown
    // conversion; keep them as <em> so authors see emphasis and CSS can color it.
    title.querySelectorAll('span[class*="rte-accent"]').forEach((span) => {
      const em = document.createElement('em');
      em.innerHTML = span.innerHTML;
      span.replaceWith(em);
    });
    if (/^H[1-6]$/.test(title.tagName)) {
      left.push(title);
    } else {
      const level = parseInt(title.getAttribute('aria-level'), 10);
      const h = document.createElement(`h${level >= 1 && level <= 6 ? level : 3}`);
      h.innerHTML = title.innerHTML;
      left.push(h);
    }
  }

  // Right column: description + CTA
  const right = [];
  const rightCol = element.querySelector('.teaser-right');
  if (rightCol) {
    rightCol.querySelectorAll('.teaser-description p, .teaser-description ul, .teaser-description ol')
      .forEach((n) => right.push(n));
    rightCol.querySelectorAll(':scope > .button-container a, .cta a').forEach((a) => {
      const p = document.createElement('p');
      a.removeAttribute('class');
      if (!a.getAttribute('aria-label')) a.removeAttribute('aria-label');
      p.appendChild(a);
      right.push(p);
    });
  }

  const cells = [[left.length ? left : '', right.length ? right : '']];
  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-teaser', cells });
  element.replaceWith(block);
}
