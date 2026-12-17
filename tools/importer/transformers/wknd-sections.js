/* eslint-disable */
/* global WebImporter */

/**
 * WKND sections transformer (shared by wknd-adventures.com home and
 * wknd-trendsetters.site FAQ imports). Sections are read from
 * payload.template.sections, so it works for any template passed in.
 * beforeTransform: inserts <hr> section breaks (while parser targets still exist)
 *   and marks styled sections with a temporary data-excat-section-id.
 * afterTransform: appends Section Metadata blocks for styled sections and
 *   removes temporary markers.
 */
const MARKER_ATTR = 'data-excat-section-id'; // temporary, removed in afterTransform

function findSectionElement(root, section, claimed) {
  const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
  for (const sel of selectors) {
    if (!sel) continue;
    try {
      // skip elements already resolved for an earlier section
      const el = [...root.querySelectorAll(sel)].find((c) => !claimed || !claimed.has(c));
      if (el) return el;
    } catch (e) {
      // unsupported selector in this environment; try next
    }
  }
  return null;
}

export default function transform(hookName, element, payload) {
  const template = payload && payload.template;
  const sections = template && template.sections;
  if (!sections || sections.length < 2) return;
  const doc = element.ownerDocument || document;

  if (hookName === 'beforeTransform') {
    // Resolve all section elements first so later DOM inserts don't affect matching
    const claimed = new Set();
    const resolved = sections.map((section) => {
      const el = findSectionElement(element, section, claimed);
      if (el) claimed.add(el);
      return { section, el };
    });

    for (let i = resolved.length - 1; i >= 0; i -= 1) {
      const { section, el } = resolved[i];
      if (!el) continue;
      const isFirst = i === 0;
      if (isFirst && !section.style) continue;

      const hr = doc.createElement('hr');
      if (section.style) hr.setAttribute(MARKER_ATTR, section.id);
      if (isFirst) hr.setAttribute('data-excat-first', 'true');
      el.parentNode.insertBefore(hr, el);
    }
  }

  if (hookName === 'afterTransform') {
    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const section = sections[i];
      const marker = element.querySelector(`hr[${MARKER_ATTR}="${section.id}"]`);

      if (section.style) {
        const metadata = WebImporter.Blocks.createBlock(doc, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });

        // Section content ends at the next <hr> (or end of container)
        let anchor = null;
        if (marker) {
          let cursor = marker.nextElementSibling;
          let last = marker;
          while (cursor && cursor.tagName !== 'HR') {
            last = cursor;
            cursor = cursor.nextElementSibling;
          }
          anchor = last;
        } else {
          anchor = findSectionElement(element, section);
        }

        if (anchor && anchor.parentNode) {
          anchor.parentNode.insertBefore(metadata, anchor.nextSibling);
        }
      }

      if (marker) {
        if (marker.hasAttribute('data-excat-first')) {
          marker.remove();
        } else {
          marker.removeAttribute(MARKER_ATTR);
        }
      }
    }
  }
}
