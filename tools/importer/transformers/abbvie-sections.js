/* eslint-disable */
/* global WebImporter */

/**
 * AbbVie sections transformer.
 * beforeTransform: inserts <hr> section breaks (and temporary markers for styled
 * sections) while the original section elements still exist.
 * afterTransform: appends Section Metadata blocks for styled sections and
 * removes the temporary markers.
 */

const MARKER_ATTR = 'data-excat-section-id';
const FIRST_MARKER_ATTR = 'data-excat-first-section';

function findSectionElement(root, section) {
  const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
  for (const sel of selectors) {
    if (!sel) continue;
    try {
      const el = root.querySelector(sel);
      if (el) return el;
    } catch (e) {
      // invalid selector for this DOM implementation; try next
    }
  }
  return null;
}

export default function transform(hookName, element, payload) {
  const template = payload && payload.template;
  const sections = template && Array.isArray(template.sections) ? template.sections : [];
  if (sections.length < 2) return;
  const document = element.ownerDocument;

  if (hookName === 'beforeTransform') {
    // Resolve all elements first so inserted <hr>s don't affect matching.
    const resolved = sections.map((section) => ({ section, el: findSectionElement(element, section) }));

    for (let i = resolved.length - 1; i >= 0; i -= 1) {
      const { section, el } = resolved[i];
      if (!el) continue;
      if (i === 0) {
        if (section.style) {
          const hr = document.createElement('hr');
          hr.setAttribute(MARKER_ATTR, section.id);
          hr.setAttribute(FIRST_MARKER_ATTR, 'true');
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
      const nextMarker = sections
        .slice(i + 1)
        .map((s) => element.querySelector(`hr[${MARKER_ATTR}="${s.id}"]`))
        .find(Boolean);

      const metadata = WebImporter.Blocks.createBlock(document, {
        name: 'Section Metadata',
        cells: { style: section.style },
      });

      if (marker) {
        // Place metadata at the end of this section: just before the next <hr>.
        let cursor = marker.nextElementSibling;
        let lastInSection = null;
        while (cursor && cursor.tagName !== 'HR') {
          lastInSection = cursor;
          cursor = cursor.nextElementSibling;
        }
        if (lastInSection) {
          lastInSection.after(metadata);
        } else {
          marker.after(metadata);
        }
      } else {
        const el = findSectionElement(element, section);
        if (el) el.after(metadata);
        else if (nextMarker) nextMarker.before(metadata);
      }
    }

    // Clean up markers; drop the temporary first-section <hr> entirely.
    element.querySelectorAll(`hr[${MARKER_ATTR}]`).forEach((hr) => {
      if (hr.hasAttribute(FIRST_MARKER_ATTR)) {
        hr.remove();
      } else {
        hr.removeAttribute(MARKER_ATTR);
      }
    });
  }
}
