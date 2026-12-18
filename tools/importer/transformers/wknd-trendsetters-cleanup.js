/* eslint-disable */
/* global WebImporter */

/**
 * Cleanup transformer for wknd-trendsetters.site (template: blog-listing).
 *
 * beforeTransform: ONLY replays catalog removals
 *   1. payload.template.pageCleanup for the current page (matched by URL like pageInstances),
 *      each selector in order; a selector is applied only if it matches exactly one element.
 *   2. catalog-template.json cleanup.rules[] outside <main> (none for this template).
 * afterTransform: removes non-authorable chrome (navbar, footer, skip link, scripts, ...).
 */

// catalog-template.json cleanup.rules[] (empty for blog-listing)
const CLEANUP_RULES = [];

function normalizeUrl(u) {
  if (!u) return '';
  try {
    const parsed = new URL(u, 'https://www.wknd-trendsetters.site');
    let path = parsed.pathname.replace(/\.html?$/, '').replace(/\/+$/, '');
    return `${parsed.host.replace(/^www\./, '')}${path || '/'}`;
  } catch (e) {
    return String(u).replace(/[?#].*$/, '').replace(/\/+$/, '');
  }
}

function currentPageUrl(payload) {
  const { params, url, document } = payload || {};
  return (params && params.originalURL)
    || url
    || (document && document.location && document.location.href)
    || '';
}

function pageCleanupSelectors(payload) {
  const template = (payload && payload.template) || {};
  const pc = template.pageCleanup;
  if (!pc) return [];
  if (Array.isArray(pc)) return pc;
  const keys = Object.keys(pc);
  const target = normalizeUrl(currentPageUrl(payload));
  const match = keys.find((k) => normalizeUrl(k) === target);
  if (match) return pc[match] || [];
  // Same fallback as pageInstances: single-page template with unknown runtime URL
  if (!target && keys.length === 1) return pc[keys[0]] || [];
  return [];
}

function removeUnique(root, selector) {
  let matches;
  try {
    matches = root.querySelectorAll(selector);
  } catch (e) {
    return;
  }
  if (matches.length === 1) matches[0].remove();
}

export default function transform(hookName, element, payload) {
  const root = element || (payload && payload.document);
  if (!root) return;

  if (hookName === 'beforeTransform') {
    // 1. Page-specific catalog cleanup, in order
    pageCleanupSelectors(payload).forEach((sel) => {
      const selector = typeof sel === 'string' ? sel : (sel && sel.selector);
      if (selector) removeUnique(root, selector);
    });

    // 2. Template cleanup rules, only outside main
    CLEANUP_RULES.forEach((rule) => {
      const selector = typeof rule === 'string' ? rule : (rule && rule.selector);
      if (!selector) return;
      let matches = [];
      try {
        matches = [...root.querySelectorAll(selector)];
      } catch (e) {
        return;
      }
      matches.filter((el) => !el.closest('main')).forEach((el) => el.remove());
    });
    return;
  }

  if (hookName === 'afterTransform') {
    WebImporter.DOMUtils.remove(root, [
      'a.skip-link',
      '.navbar',
      '#nav-menu',
      'footer.footer',
      'footer',
      'script',
      'style',
      'link',
      'noscript',
      'iframe',
    ]);

    // Strip tracking / framework attributes
    root.querySelectorAll('*').forEach((el) => {
      [...el.attributes].forEach((attr) => {
        const n = attr.name;
        if (n.startsWith('data-astro-') || n.startsWith('data-cf-') || n === 'onclick'
          || n === 'data-track' || n.startsWith('data-analytics')) {
          el.removeAttribute(n);
        }
      });
    });
  }
}
