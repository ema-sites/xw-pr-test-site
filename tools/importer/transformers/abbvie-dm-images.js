/* eslint-disable */
/* global WebImporter */

/**
 * Dynamic Media / Scene7 image transformer for privacy.abbvie.
 * afterTransform only: rewrites DM <img> elements into anchors that survive markdown.
 *  - Unlinked: <a href="DM-URL" title="alt">DM-URL</a> (title omitted when alt empty)
 *  - Linked:   keep navigation href, title = DM-URL, text = alt (or sentinel)
 *  - Mixed-content anchors are skipped with a warning.
 */

const EMPTY_ALT_SENTINEL = 'Image without alt text';

function detectDynamicMediaUrl(urlStr) {
  if (typeof urlStr !== 'string') return false;
  if (!/^(https?:\/\/|\/\/)/i.test(urlStr)) return false;
  let u;
  try { u = new URL(urlStr, 'https://x/'); } catch (e) { return false; }
  if (u.pathname.startsWith('/is/image/')) {
    return 'scene7';
  }
  if (/^delivery-p\d+-e\d+\.adobeaemcloud\.com$/.test(u.hostname)
      && u.pathname.startsWith('/adobe/assets/urn:')) {
    return 'dm-openapi';
  }
  return false;
}

function isDynamicMediaImageUrl(urlStr) {
  const family = detectDynamicMediaUrl(urlStr);
  if (family !== 'dm-openapi') return family === 'scene7';
  const { pathname } = new URL(urlStr, 'https://x/');
  return /^\/adobe\/assets\/urn:[^/]+\/(original\/)?as\/[^/]+$/.test(pathname)
    && !/\.(mp4|m4v|mov|webm|m3u8|mpd)$/i.test(pathname);
}

// True when the image is the only meaningful content of the anchor
function isSoleMeaningfulDescendant(anchor, img) {
  if (anchor.textContent.trim() !== '') return false;
  const media = anchor.querySelectorAll('img, video, iframe, svg');
  return media.length === 1 && media[0] === img;
}

export default function transform(hookName, element, payload) {
  if (hookName !== 'afterTransform') return;

  const document = element.ownerDocument;

  [...element.querySelectorAll('img')].forEach((img) => {
    const src = img.getAttribute('src') || '';
    if (!isDynamicMediaImageUrl(src)) return;

    const alt = (img.getAttribute('alt') || '').trim();
    const anchor = img.closest('a');

    if (anchor) {
      if (!isSoleMeaningfulDescendant(anchor, img)) {
        // eslint-disable-next-line no-console
        console.warn(`[abbvie-dm-images] Skipping DM image inside mixed-content link: ${src}`);
        return;
      }
      // Linked image: keep navigation href, DM URL moves to title
      anchor.setAttribute('title', src);
      anchor.textContent = alt || EMPTY_ALT_SENTINEL;
      return;
    }

    // Unlinked image: replace (and its <picture> wrapper, if any) with DM anchor
    const a = document.createElement('a');
    a.setAttribute('href', src);
    if (alt) a.setAttribute('title', alt);
    a.textContent = src;

    const picture = img.parentElement && img.parentElement.tagName === 'PICTURE'
      ? img.parentElement
      : null;
    (picture || img).replaceWith(a);
  });
}
