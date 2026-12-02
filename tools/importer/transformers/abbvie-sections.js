/* eslint-disable */
/* global WebImporter */

/**
 * Section transformer for privacy.abbvie.
 * Uses payload.template.sections from tools/importer/page-templates.json.
 * beforeTransform: insert <hr> section breaks (and temporary markers for styled sections)
 * afterTransform: insert Section Metadata blocks for styled sections, clean up markers.
 */

const MARKER_ATTR = 'data-excat-section-id';
const FIRST_ATTR = 'data-excat-first-section';

function findSectionElement(root, section) {
  const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
  for (let i = 0; i < selectors.length; i += 1) {
    const sel = selectors[i];
    if (!sel) continue;
    try {
      const el = root.querySelector(sel);
      if (el) return el;
    } catch (e) {
      // invalid / unsupported selector in this environment, try next
    }
  }
  return null;
}

export default function transform(hookName, element, payload) {
  const sections = payload && payload.template && payload.template.sections;
  if (!sections || sections.length < 2) return;

  const document = element.ownerDocument || payload.document;

  if (hookName === 'beforeTransform') {
    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const section = sections[i];
      const el = findSectionElement(element, section);
      if (!el || !el.parentNode) continue;

      if (i === 0) {
        // First section: no break, unless styled (temporary marker hr)
        if (section.style) {
          const hr = document.createElement('hr');
          hr.setAttribute(MARKER_ATTR, section.id);
          hr.setAttribute(FIRST_ATTR, 'true');
          el.parentNode.insertBefore(hr, el);
        }
        continue;
      }

      const hr = document.createElement('hr');
      if (section.style) hr.setAttribute(MARKER_ATTR, section.id);
      el.parentNode.insertBefore(hr, el);
    }
  }

  if (hookName === 'afterTransform') {
    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const section = sections[i];
      if (!section.style) continue;

      const marker = element.querySelector(`hr[${MARKER_ATTR}="${section.id}"]`);
      const metaBlock = WebImporter.Blocks.createBlock(document, {
        name: 'Section Metadata',
        cells: { style: section.style },
      });

      if (marker) {
        // Section content runs from the marker to the next <hr> sibling (or end of parent)
        let next = marker.nextSibling;
        while (next && !(next.nodeType === 1 && next.tagName === 'HR')) {
          next = next.nextSibling;
        }
        marker.parentNode.insertBefore(metaBlock, next);

        if (marker.hasAttribute(FIRST_ATTR)) {
          marker.remove();
        } else {
          marker.removeAttribute(MARKER_ATTR);
        }
      } else {
        const el = findSectionElement(element, section);
        if (el && el.parentNode) {
          el.parentNode.insertBefore(metaBlock, el.nextSibling);
        }
      }
    }

    // Safety: strip any leftover marker attributes
    element.querySelectorAll(`hr[${MARKER_ATTR}]`).forEach((hr) => {
      if (hr.hasAttribute(FIRST_ATTR)) hr.remove();
      else hr.removeAttribute(MARKER_ATTR);
    });
  }
}
