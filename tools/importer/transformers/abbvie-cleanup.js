/* eslint-disable */
/* global WebImporter */

/**
 * AbbVie cleanup transformer.
 * Removes non-authorable site chrome and runtime artifacts from abbvie.com pages.
 * Selectors are taken from migration-work/cleaned.html (privacy-center capture).
 */

function removeAll(root, selectors) {
  selectors.forEach((sel) => {
    root.querySelectorAll(sel).forEach((el) => el.remove());
  });
}

function isEmptyElement(el) {
  if (el.querySelector('img, picture, video, iframe, svg, a, h1, h2, h3, h4, h5, h6, p, ul, ol, table')) {
    return false;
  }
  return el.textContent.trim() === '';
}

export default function transform(hookName, element, payload) {
  if (hookName === 'beforeTransform') {
    // Site chrome, consent and widgets
    removeAll(element, [
      'header',
      'footer',
      'nav',
      '.header-wrapper',
      '.footer-wrapper',
      '.breadcrumb',
      '.breadcrumbs',
      '#onetrust-consent-sdk',
      '#onetrust-banner-sdk',
      '#onetrust-pc-sdk',
      '.onetrust-pc-dark-filter',
      '[id^="onetrust-"]',
      '.ot-sdk-container',
      '#ot-sdk-btn-floating',
      'script',
      'style',
      'noscript',
      'link',
      'iframe[src*="googletagmanager"]',
    ]);

    // Third-party tracking pixels injected at runtime (Twitter/X ads, The Trade Desk, etc.).
    // They are appended to <body> outside #main-content; drop every body child that is not
    // (or does not contain) the main content, then sweep any pixel that slipped inside it.
    const mainContent = element.querySelector('#main-content');
    if (mainContent) {
      [...element.children].forEach((child) => {
        if (child !== mainContent && !child.contains(mainContent)) child.remove();
      });
    }
    removeAll(element, [
      'iframe',
      'img[src*="analytics.twitter.com"]',
      'img[src*="t.co/i/adsct"]',
      'img[src*="adsrvr.org"]',
      'img[src*="doubleclick.net"]',
      'img[src*="facebook.com/tr"]',
      'img[width="1"][height="1"]',
      'a[href*="insight.adsrvr.org"]',
    ]);

    // Hidden authoring data duplicated in the hero (image link, video id, classes)
    removeAll(element, ['.hero-container-item-authoring-data']);

    // The source marks every custom title as <h1>. Keep the hero's H1 as the page's only
    // H1 and demote default-content titles outside the hero to <h2>. Block parsers set
    // their own heading levels, so only non-block sections are touched here.
    element.querySelectorAll('.section.container-medium h1.custom-title-heading').forEach((h1) => {
      const h2 = element.ownerDocument.createElement('h2');
      [...h1.attributes].forEach((a) => h2.setAttribute(a.name, a.value));
      h2.innerHTML = h1.innerHTML;
      h1.replaceWith(h2);
    });

    // Empty decorative separators (div.separator > div.abbvie-separator)
    element.querySelectorAll('.separator-wrapper').forEach((wrapper) => {
      if (isEmptyElement(wrapper)) wrapper.remove();
    });
    element.querySelectorAll('.separator').forEach((sep) => {
      if (sep.querySelector('.abbvie-separator') && isEmptyElement(sep)) sep.remove();
    });

    // Sections that only held a separator (e.g. trailing .section.separator-container)
    element.querySelectorAll('.section.separator-container').forEach((section) => {
      if (isEmptyElement(section)) section.remove();
    });
  }

  if (hookName === 'afterTransform') {
    // Final pass for any chrome that survived and tracking attributes.
    // Do NOT remove HTML comments here: XWalk field hints live in comments.
    removeAll(element, [
      'header',
      'footer',
      'nav',
      '[id^="onetrust-"]',
      'script',
      'style',
      'noscript',
      'link',
      'meta[itemprop]',
    ]);

    element.querySelectorAll('*').forEach((el) => {
      [...el.attributes].forEach((attr) => {
        const n = attr.name;
        if (
          n.startsWith('data-gtm-')
          || n === 'data-section-status'
          || n === 'data-block-status'
          || n === 'data-link-rewritten'
          || n === 'data-block-name'
          || n === 'onclick'
          || n === 'itemprop'
        ) {
          el.removeAttribute(n);
        }
      });
    });
  }
}
