/* eslint-disable */
/* global WebImporter */

/**
 * Parser: accordion-faq
 * Source: .faq-list (https://www.wknd-trendsetters.site/faq)
 * One row per details.faq-item: [summary (question text)] | [text (answer rich text)]
 * Decorative toggle icon <img> inside <summary> is dropped.
 * xwalk model: accordion-faq-item { summary: text, text: richtext }
 */
export default function parse(element, { document, params }) {
  const cells = [];
  const items = [...element.querySelectorAll(':scope > details')];

  items.forEach((item) => {
    const summary = item.querySelector(':scope > summary');
    let question = '';
    if (summary) {
      const span = summary.querySelector('span');
      question = (span ? span.textContent : summary.textContent).replace(/\s+/g, ' ').trim();
    }

    const answerWrap = item.querySelector(':scope > .faq-answer')
      || item.querySelector(':scope > :not(summary)');
    const answerNodes = answerWrap
      ? [...answerWrap.children].filter((n) => n.textContent.trim() || n.querySelector('img, picture'))
      : [];
    if (answerWrap && !answerNodes.length && answerWrap.textContent.trim()) {
      const p = document.createElement('p');
      p.textContent = answerWrap.textContent.trim();
      answerNodes.push(p);
    }

    const qCell = document.createDocumentFragment();
    if (question) {
      qCell.appendChild(document.createComment(' field:summary '));
      qCell.appendChild(document.createTextNode(question));
    }
    const aCell = document.createDocumentFragment();
    if (answerNodes.length) {
      aCell.appendChild(document.createComment(' field:text '));
      answerNodes.forEach((n) => aCell.appendChild(n));
    }
    if (question || answerNodes.length) cells.push([qCell, aCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-faq', cells });
  element.replaceWith(block);
}
