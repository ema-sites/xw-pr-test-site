/* eslint-disable */
/* global WebImporter */

/**
 * WKND Trendsetters cleanup transformer.
 * Selectors taken from migration-work/cleaned.html (https://www.wknd-trendsetters.site/faq).
 *
 * Note: the page intro is a <header class="section secondary-section"> inside <main>.
 * It is authorable content, so never remove bare `header` elements here; only the
 * site navbar (div.navbar) and footer (footer.footer) are chrome.
 * FAQ <summary> icon <img>s are left for the accordion-faq parser to drop.
 */
export default function transform(hookName, element, payload) {
  const doc = element.ownerDocument || element;

  if (hookName === 'beforeTransform') {
    // Skip link, site navbar (incl. mega menu, mobile toggle) and footer.
    // Removed early so their grids/links/icons cannot interfere with block matching.
    WebImporter.DOMUtils.remove(element, [
      'a.skip-link',
      'body > .navbar',
      '.navbar',
      'nav#nav-menu',
      'button#nav-toggle',
      'footer.footer',
      'footer.inverse-footer',
    ]);

    // Cookie / consent banners and modal widgets (none in the captured page; defensive)
    WebImporter.DOMUtils.remove(element, [
      '#onetrust-consent-sdk',
      '#onetrust-banner-sdk',
      '[id*="cookie" i]',
      '[class*="cookie-banner" i]',
      '[class*="consent" i]',
      '[role="dialog"]',
    ]);
  }

  if (hookName === 'afterTransform') {
    // Remaining chrome (site footer / stray nav outside main)
    WebImporter.DOMUtils.remove(element, [
      'a.skip-link',
      '.navbar',
      'footer',
    ]);

    // Protect the intro section: convert <header class="section"> inside main into a
    // <div> so a generic `header` removal downstream cannot drop authored content.
    element.querySelectorAll('header.section').forEach((header) => {
      const div = doc.createElement('div');
      while (header.firstChild) div.appendChild(header.firstChild);
      header.replaceWith(div);
    });

    // Non-authorable elements
    WebImporter.DOMUtils.remove(element, [
      'script',
      'style',
      'noscript',
      'link',
      'iframe',
    ]);

    // Framework / tracking attributes (Astro scoping ids, inline handlers)
    element.querySelectorAll('*').forEach((el) => {
      [...el.attributes].forEach((attr) => {
        const n = attr.name;
        if (n.startsWith('data-astro-cid') || n.startsWith('data-analytics')
          || n.startsWith('data-track') || n === 'onclick') {
          el.removeAttribute(n);
        }
      });
    });
  }
}
