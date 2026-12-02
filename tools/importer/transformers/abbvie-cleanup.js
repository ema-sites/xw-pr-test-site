/* eslint-disable */
/* global WebImporter */

/**
 * Cleanup transformer for privacy.abbvie.
 * Selectors taken from migration-work/cleaned.html.
 */

function removeAll(root, selectors) {
  selectors.forEach((sel) => {
    root.querySelectorAll(sel).forEach((el) => el.remove());
  });
}

// A top-level <main> section that only holds separator wrappers (decorative spacer)
function isEmptySeparatorSection(section) {
  const children = [...section.children];
  if (!children.length) return section.textContent.trim() === '';
  return children.every((c) => c.classList.contains('separator-wrapper'))
    && section.textContent.trim() === ''
    && !section.querySelector('img, picture, video, iframe');
}

export default function transform(hookName, element, payload) {
  const root = element;

  if (hookName === 'beforeTransform') {
    // Site chrome and non-authorable widgets
    removeAll(root, [
      'header.header-wrapper',
      'footer.footer-wrapper',
      'header',
      'footer',
      'nav#nav',
      // OneTrust cookie consent banner / preference center
      '#onetrust-consent-sdk',
      '#onetrust-banner-sdk',
      '#onetrust-pc-sdk',
      '.onetrust-pc-dark-filter',
      'iframe.ot-text-resize',
      // Tracking pixels
      'iframe#universal_pixel_qeyyfbt',
      'iframe',
      'img[src*="t.co/i/adsct"]',
      'img[src*="analytics.twitter.com"]',
      // Non-content elements
      'script',
      'style',
      'noscript',
      'link',
      // AEM authoring-data leftovers (duplicate of rendered hero content)
      '.hero-container-item-authoring-data',
    ]);

    // Trailing empty separator section at the end of <main>
    const main = root.querySelector('#main-content') || root.querySelector('main') || root;
    [...main.querySelectorAll(':scope > .section.separator-container')].forEach((section) => {
      if (isEmptySeparatorSection(section)) section.remove();
    });
  }

  if (hookName === 'afterTransform') {
    // Leftover chrome that may have survived parsing
    removeAll(root, [
      'header',
      'footer',
      '#onetrust-consent-sdk',
      '[id^="onetrust-"]',
      '.hero-container-item-authoring-data',
      'script',
      'style',
      'noscript',
      'link',
      'iframe',
    ]);

    // Decorative separators (empty spacer divs)
    root.querySelectorAll('.separator-wrapper, .abbvie-separator').forEach((el) => {
      if (el.textContent.trim() === '' && !el.querySelector('img, picture')) el.remove();
    });

    // Tracking / framework attributes
    root.querySelectorAll('*').forEach((el) => {
      [...el.attributes].forEach((attr) => {
        const n = attr.name;
        if (
          n.startsWith('data-aue-')
          || n.startsWith('data-analytics')
          || n.startsWith('data-track')
          || n === 'data-block-status'
          || n === 'data-section-status'
          || n.startsWith('on')
        ) {
          el.removeAttribute(n);
        }
      });
    });
  }
}
