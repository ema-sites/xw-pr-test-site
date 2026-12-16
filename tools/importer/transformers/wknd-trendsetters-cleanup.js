/* eslint-disable */
/* global WebImporter */

/**
 * Cleanup transformer for www.wknd-trendsetters.site.
 * Removes non-authorable site chrome (skip link, navbar, footer) and
 * non-content elements. The site header and footer are managed separately
 * (existing nav/footer fragments), so the source versions are dropped.
 *
 * Note: the FAQ hero is a <header class="section secondary-section"> inside
 * <main>, so generic `header` selectors must NOT be used here.
 */
export default function transform(hookName, element, payload) {
  if (hookName === 'beforeTransform') {
    // Non-content elements that can interfere with parsing.
    WebImporter.DOMUtils.remove(element, [
      'script',
      'style',
      'noscript',
      'link',
      'iframe',
    ]);
  }

  if (hookName === 'afterTransform') {
    // Site chrome: skip link, top navbar (with mega menu), site footer.
    WebImporter.DOMUtils.remove(element, [
      'a.skip-link',
      'body > .navbar',
      '.navbar',
      '#nav-menu',
      '#nav-toggle',
      'footer.footer',
      'body > footer',
    ]);

    // Strip framework/tracking attributes left on remaining elements.
    element.querySelectorAll('*').forEach((el) => {
      [...el.attributes].forEach((attr) => {
        if (attr.name.startsWith('data-astro-cid') || attr.name === 'onclick') {
          el.removeAttribute(attr.name);
        }
      });
    });
    if (element.hasAttribute && element.hasAttribute('data-astro-cid-37fxchfa')) {
      element.removeAttribute('data-astro-cid-37fxchfa');
    }
  }
}
