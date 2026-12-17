/* eslint-disable */
/* global WebImporter */

/**
 * WKND Trendsetters sections transformer.
 * beforeTransform: insert <hr> section breaks before every non-first section (and
 * temporary markers for styled sections) while the original section elements exist.
 * A styled first section gets a temporary marked <hr> that is removed afterwards.
 * afterTransform: insert Section Metadata blocks for styled sections.
 */
const MARKER_ATTR = 'data-excat-section-id';
const FIRST_ATTR = 'data-excat-first-section';

function findSectionElement(root, section) {
  const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
  for (const sel of selectors) {
    if (!sel) continue;
    try {
      const el = root.querySelector(sel);
      if (el) return el;
    } catch (e) {
      // invalid selector in this environment; try the next one
    }
  }
  return null;
}

export default function transform(hookName, element, payload) {
  const template = payload && payload.template;
  const sections = template && Array.isArray(template.sections) ? template.sections : [];
  if (sections.length < 2) return;
  const doc = element.ownerDocument || element;

  if (hookName === 'beforeTransform') {
    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const section = sections[i];
      const el = findSectionElement(element, section);
      if (!el || !el.parentNode) continue;
      if (i === 0) {
        if (section.style) {
          const hr = doc.createElement('hr');
          hr.setAttribute(MARKER_ATTR, section.id);
          hr.setAttribute(FIRST_ATTR, 'true');
          el.parentNode.insertBefore(hr, el);
        }
        continue;
      }
      const hr = doc.createElement('hr');
      if (section.style) hr.setAttribute(MARKER_ATTR, section.id);
      el.parentNode.insertBefore(hr, el);
    }
  }

  if (hookName === 'afterTransform') {
    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const section = sections[i];
      const marker = element.querySelector(`hr[${MARKER_ATTR}="${section.id}"]`);
      if (!marker) continue;

      if (section.style) {
        // Section content runs from the marker to the next <hr> (or end of parent).
        let last = marker;
        let next = marker.nextElementSibling;
        while (next && next.tagName !== 'HR') {
          last = next;
          next = next.nextElementSibling;
        }
        const meta = WebImporter.Blocks.createBlock(doc, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        last.after(meta);
      }

      if (marker.hasAttribute(FIRST_ATTR)) {
        marker.remove();
      } else {
        marker.removeAttribute(MARKER_ATTR);
      }
    }
  }
}
