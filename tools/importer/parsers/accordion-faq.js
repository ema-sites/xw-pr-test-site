/* eslint-disable */
/* global WebImporter */

/**
 * Parser for accordion-faq variant. Base: accordion.
 * Sources (selector .faq-list):
 *  - https://wknd-adventures.com/ (home): div.faq-item > button.faq-question
 *    (span label + span.faq-icon) + div.faq-answer (bare text).
 *  - https://www.wknd-trendsetters.site/faq: details.faq-item >
 *    summary.faq-question (span label + decorative icon img) + div.faq-answer (p).
 * Model: accordion-faq-item (summary | text). One row per .faq-item.
 * The question is rebuilt as plain text (the source <button>/<summary>,
 * .faq-icon span and icon <img> are not authorable).
 */
export default function parse(element, { document }) {
  let items = Array.from(element.querySelectorAll(':scope > .faq-item'));
  if (!items.length) items = Array.from(element.querySelectorAll(':scope > details'));
  const cells = [];

  items.forEach((item) => {
    const question = item.querySelector(':scope > .faq-question, :scope > summary, :scope > button');
    const answer = item.querySelector(':scope > .faq-answer')
      || item.querySelector(':scope > div:not(.faq-question)');

    // Cell 1: summary (plain text)
    const summaryFrag = document.createDocumentFragment();
    let qText = '';
    if (question) {
      const label = question.querySelector(':scope > span:not(.faq-icon)');
      qText = (label || question).textContent.replace(/\s+/g, ' ').trim();
    }
    if (qText) {
      summaryFrag.appendChild(document.createComment(' field:summary '));
      summaryFrag.appendChild(document.createTextNode(qText));
    }

    // Cell 2: answer (richtext)
    const textFrag = document.createDocumentFragment();
    if (answer && answer.textContent.trim()) {
      textFrag.appendChild(document.createComment(' field:text '));
      const hasBlockChildren = answer.querySelector('p, ul, ol, h2, h3, h4, h5, h6, img');
      if (hasBlockChildren) {
        Array.from(answer.childNodes).forEach((n) => textFrag.appendChild(n));
      } else {
        const p = document.createElement('p');
        Array.from(answer.childNodes).forEach((n) => p.appendChild(n));
        textFrag.appendChild(p);
      }
    }

    cells.push([summaryFrag, textFrag]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-faq', cells });
  element.replaceWith(block);
}
