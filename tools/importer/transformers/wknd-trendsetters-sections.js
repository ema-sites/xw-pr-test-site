/* eslint-disable */
/* global WebImporter */

/**
 * Section transformer for wknd-trendsetters.site (template: blog-listing).
 * Sections: hero (light), featured-article (none), latest-articles (light), subscribe-cta (accent).
 *
 * beforeTransform: insert <hr> before each non-first section (parser targets still present);
 *   styled sections get a marker attribute on their <hr>. A styled first section gets a
 *   temporary marked <hr> that is removed in afterTransform.
 * afterTransform: insert Section Metadata (style) after each marker, then clean markers.
 */

const MARKER = 'data-excat-section-id';

function findSection(root, section) {
  const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
  for (const sel of selectors) {
    if (!sel) continue;
    try {
      const el = root.querySelector(sel);
      if (el) return el;
    } catch (e) {
      // invalid selector, try next
    }
  }
  return null;
}

export default function transform(hookName, element, payload) {
  const template = payload && payload.template;
  const sections = (template && template.sections) || [];
  if (sections.length < 2) return;
  const root = element || payload.document;
  const doc = (payload && payload.document) || root.ownerDocument || document;

  if (hookName === 'beforeTransform') {
    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const section = sections[i];
      const el = findSection(root, section);
      if (!el) continue;
      if (i === 0 && !section.style) continue;
      const hr = doc.createElement('hr');
      if (section.style) hr.setAttribute(MARKER, section.id);
      if (i === 0) hr.setAttribute('data-excat-first-section', 'true');
      el.parentNode.insertBefore(hr, el);
    }
    return;
  }

  if (hookName === 'afterTransform') {
    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const section = sections[i];
      if (!section.style) continue;
      const marker = root.querySelector(`hr[${MARKER}="${section.id}"]`);
      const sectionEl = marker ? null : findSection(root, section);
      const anchor = marker || sectionEl;
      if (!anchor || !anchor.parentNode) continue;
      const meta = WebImporter.Blocks.createBlock(doc, {
        name: 'Section Metadata',
        cells: { style: section.style },
      });
      // Place metadata at the end of the section: before the next section break
      let next = anchor.nextSibling;
      while (next && !(next.nodeType === 1 && next.tagName === 'HR')) next = next.nextSibling;
      if (next) next.parentNode.insertBefore(meta, next);
      else anchor.parentNode.appendChild(meta);
    }

    root.querySelectorAll('hr[data-excat-first-section]').forEach((hr) => hr.remove());
    root.querySelectorAll(`hr[${MARKER}]`).forEach((hr) => hr.removeAttribute(MARKER));
  }
}
