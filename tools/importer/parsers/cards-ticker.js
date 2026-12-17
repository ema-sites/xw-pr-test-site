/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-ticker variant. Base: cards.
 * Source: https://wknd-adventures.com/
 * Selector: .ticker-strip
 * Model: cards-ticker-card (image | text). One row per ticker item.
 * The source track repeats its list twice for seamless looping; each item is
 * authored once (the block JS duplicates the track at render time).
 * Separator spans (.ticker-sep) are decorative and skipped.
 */
export default function parse(element, { document }) {
  const track = element.querySelector('.ticker-track') || element;

  // Primary: item spans. Fallback: the import pipeline may unwrap bare
  // <span> elements, leaving only text separated by the "·" glyph.
  let labels = Array.from(track.querySelectorAll(':scope > span:not(.ticker-sep)'))
    .map((s) => s.textContent.trim());
  if (!labels.length) {
    labels = track.textContent.split('·').map((t) => t.replace(/\s+/g, ' ').trim());
  }

  const seen = new Set();
  const cells = [];

  labels.forEach((label) => {
    if (!label || label === '·' || seen.has(label)) return;
    seen.add(label);

    // Column 1: image (none in source) - empty cell, no hint
    const imageFrag = document.createDocumentFragment();

    // Column 2: text
    const textFrag = document.createDocumentFragment();
    textFrag.appendChild(document.createComment(' field:text '));
    const p = document.createElement('p');
    p.textContent = label;
    textFrag.appendChild(p);

    cells.push([imageFrag, textFrag]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-ticker', cells });
  element.replaceWith(block);
}
