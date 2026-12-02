/* eslint-disable */
/* global WebImporter */

/**
 * AbbVie Privacy Center cleanup transformer.
 * Selectors taken from migration-work/cleaned.html.
 */
export default function transform(hookName, element, payload) {
  const root = element.ownerDocument || element;

  if (hookName === 'beforeTransform') {
    // OneTrust cookie banner / preference center (affects block matching via buttons/sections)
    WebImporter.DOMUtils.remove(element, [
      '#onetrust-consent-sdk',
      '#onetrust-banner-sdk',
      '#onetrust-pc-sdk',
      '.onetrust-pc-dark-filter',
    ]);

    // Hidden authoring-data divs (duplicate hero data; visible img/text are kept)
    WebImporter.DOMUtils.remove(element, ['[class$="-authoring-data"]', '.hero-container-item-authoring-data']);

    // Trailing spacer-only separator section(s): sections whose only content is separators
    element.querySelectorAll('.section.separator-container').forEach((section) => {
      const clone = section.cloneNode(true);
      clone.querySelectorAll('.separator-wrapper').forEach((s) => s.remove());
      if (!clone.textContent.trim() && !clone.querySelector('img, picture, video, iframe, a')) {
        section.remove();
      }
    });

    // In-section spacer separators (empty decorative divs)
    WebImporter.DOMUtils.remove(element, ['.separator-wrapper']);

    // Back-to-top button
    WebImporter.DOMUtils.remove(element, ['button.back-to-top']);

    // Default-content section titles are H1 on the source; only the hero keeps H1
    element.querySelectorAll('.section:not(.hero-container-container) .custom-title h1').forEach((h1) => {
      const h2 = root.createElement('h2');
      h2.innerHTML = h1.innerHTML;
      h1.replaceWith(h2);
    });
  }

  if (hookName === 'afterTransform') {
    // Site chrome
    WebImporter.DOMUtils.remove(element, [
      'header.header-wrapper',
      'header',
      'nav#nav',
      '.nav-wrapper',
      '.nav-backdrop',
      'footer.footer-wrapper',
      'footer',
      'button.back-to-top',
      '#onetrust-consent-sdk',
    ]);

    // Non-authorable elements and tracking pixels
    WebImporter.DOMUtils.remove(element, [
      'script',
      'style',
      'noscript',
      'link',
      'iframe',
      'source',
    ]);
    if (root.body) {
      root.body.querySelectorAll(':scope > img').forEach((img) => img.remove());
      root.body.querySelectorAll(':scope > div:empty').forEach((d) => d.remove());
    }

    // Empty <meta> left inside figures
    element.querySelectorAll('figure meta').forEach((m) => m.remove());

    // Tracking / framework attributes
    element.querySelectorAll('*').forEach((el) => {
      [...el.attributes].forEach((attr) => {
        const n = attr.name;
        if (n.startsWith('data-analytics') || n.startsWith('data-track') || n === 'onclick'
          || n === 'data-aue-resource' || n === 'data-aue-type' || n === 'data-block-status'
          || n === 'data-section-status' || n === 'data-block-name') {
          el.removeAttribute(n);
        }
      });
    });
  }
}
