/* eslint-disable */
/* global WebImporter */

/**
 * Sections transformer for www.wknd-trendsetters.site.
 * Uses payload.template.sections from page-templates.json:
 *  - beforeTransform: insert <hr> section breaks (while parser targets still exist).
 *    Styled sections get a marker attribute on their <hr>; a styled first section
 *    gets a temporary marker <hr> that is removed later.
 *  - afterTransform: insert Section Metadata blocks for styled sections and remove
 *    temporary markers.
 */
const MARKER_ATTR = 'data-excat-section-id';

function findSectionElement(root, section) {
  const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
  for (let i = 0; i < selectors.length; i += 1) {
    const sel = selectors[i];
    if (sel) {
      try {
        const el = root.querySelector(sel);
        if (el) return el;
      } catch (e) {
        // invalid selector: try next
      }
    }
  }
  return null;
}

export default function transform(hookName, element, payload) {
  const template = payload && payload.template;
  const sections = template && Array.isArray(template.sections) ? template.sections : [];
  if (sections.length < 2) return;

  const doc = element.ownerDocument || document;

  if (hookName === 'beforeTransform') {
    // Resolve elements first so DOM changes don't affect matching.
    const resolved = sections.map((section) => findSectionElement(element, section));

    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const section = sections[i];
      const el = resolved[i];
      if (el) {
        const isFirst = i === 0;
        if (!isFirst || section.style) {
          const hr = doc.createElement('hr');
          if (section.style) hr.setAttribute(MARKER_ATTR, section.id);
          el.parentNode.insertBefore(hr, el);
        }
      }
    }
  }

  if (hookName === 'afterTransform') {
    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const section = sections[i];
      const isFirst = i === 0;
      const marker = element.querySelector(`hr[${MARKER_ATTR}="${section.id}"]`);

      if (section.style) {
        const sectionMetadata = WebImporter.Blocks.createBlock(doc, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        const sectionEl = findSectionElement(element, section);
        if (sectionEl && sectionEl.parentNode) {
          sectionEl.after(sectionMetadata);
        } else if (marker && marker.parentNode) {
          marker.after(sectionMetadata);
        }
      }

      if (marker) {
        if (isFirst) {
          marker.remove();
        } else {
          marker.removeAttribute(MARKER_ATTR);
        }
      }
    }
  }
}
