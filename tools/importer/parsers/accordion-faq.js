/* eslint-disable */
/* global WebImporter */

/**
 * Parser for accordion-faq (XWalk container; item model fields: summary, text).
 *
 * Source: div.faq-list > details.faq-item, each with
 *   summary.faq-question (span question text + decorative SVG icon img)
 *   div.faq-answer (answer paragraphs)
 *
 * One row per item: [summary | text]. Decorative icon images are dropped.
 */
export default function parse(element, { document }) {
  const cells = [];
  const items = Array.from(element.querySelectorAll(':scope > details.faq-item'));

  items.forEach((item) => {
    const summaryEl = item.querySelector(':scope > summary');
    const answerEl = item.querySelector(':scope > .faq-answer');

    // Summary: plain text only (text field), drop decorative icon
    const summaryCell = document.createDocumentFragment();
    let questionText = '';
    if (summaryEl) {
      const span = summaryEl.querySelector('span');
      questionText = (span ? span.textContent : summaryEl.textContent).trim();
    }
    if (questionText) {
      summaryCell.appendChild(document.createComment(' field:summary '));
      summaryCell.appendChild(document.createTextNode(questionText));
    }

    // Answer: rich text content
    const textCell = document.createDocumentFragment();
    if (answerEl) {
      answerEl.querySelectorAll('img[src^="data:image/svg"]').forEach((icon) => icon.remove());
      const nodes = Array.from(answerEl.childNodes).filter(
        (n) => n.nodeType === 1 || (n.nodeType === 3 && n.textContent.trim()),
      );
      if (nodes.length) {
        textCell.appendChild(document.createComment(' field:text '));
        nodes.forEach((n) => textCell.appendChild(n));
      }
    }

    cells.push([summaryCell, textCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-faq', cells });
  element.replaceWith(block);
}
