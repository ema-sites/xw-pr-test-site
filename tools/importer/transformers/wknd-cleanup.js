/* eslint-disable */
/* global WebImporter */

/**
 * WKND cleanup transformer (shared by the wknd-adventures.com home and
 * wknd-trendsetters.site FAQ imports).
 * Removes non-authorable site chrome (header navbar, footer, skip link)
 * and technical noise. Selectors taken from migration-work/cleaned.html.
 *
 * Note: content sections may themselves be <header> elements
 * (e.g. FAQ intro: <header class="section secondary-section">), so only
 * non-section headers are treated as chrome.
 */
export default function transform(hookName, element, payload) {
  if (hookName === 'beforeTransform') {
    // Site chrome that can interfere with block matching
    WebImporter.DOMUtils.remove(element, [
      'a.skip-link',
      'div.navbar',
      'footer.footer.inverse-footer',
      '#nav-menu',
      '.nav-megamenu',
      '#nav-toggle',
      '.mega-menu',
      'button.nav-mobile-menu-button',
    ]);
  }

  if (hookName === 'afterTransform') {
    // Final non-authorable cleanup (do not touch HTML comments: XWalk field hints)
    WebImporter.DOMUtils.remove(element, [
      // keep <header class="section ..."> content sections (FAQ page intro)
      'header:not(.section)',
      'footer',
      'nav',
      'script',
      'style',
      'noscript',
      'link',
      'iframe',
    ]);

    // Resolve bare relative image paths (e.g. "images/foo.jpg") against the page URL.
    // The importer's adjustImageUrls only handles "./", "../", "/" and absolute URLs and
    // drops any other image, so normalise them here first.
    const base = payload?.params?.originalURL || payload?.url;
    if (base) {
      element.querySelectorAll('img[src]').forEach((img) => {
        const src = img.getAttribute('src');
        if (!src || /^(data:|https?:|\/\/|\.\/|\.\.\/|\/)/i.test(src)) return;
        try { img.setAttribute('src', new URL(src, base).toString()); } catch (e) { /* leave as is */ }
      });
    }

    // Strip tracking / interaction attributes
    element.querySelectorAll('*').forEach((el) => {
      ['onclick', 'data-track', 'data-analytics', 'data-gtm'].forEach((attr) => {
        if (el.hasAttribute(attr)) el.removeAttribute(attr);
      });
    });
  }
}
