/* eslint-disable */
/* global WebImporter */

/**
 * AbbVie Dynamic Media transformer (afterTransform only).
 * Rewrites DM Open API / Scene7 <img> elements into anchors that survive markdown:
 *  - Unlinked: <a href="DM-URL" title="alt">DM-URL</a> (title omitted when alt empty)
 *  - Linked:   keep the navigation href, title = DM-URL, text = alt (or sentinel)
 */
const EMPTY_ALT_SENTINEL = 'Image without alt text';

function detectDynamicMediaUrl(urlStr) {
  if (typeof urlStr !== 'string') return false;
  if (!/^(https?:\/\/|\/\/)/i.test(urlStr)) return false;
  let u;
  try { u = new URL(urlStr, 'https://x/'); } catch (e) { return false; }
  if (u.pathname.startsWith('/is/image/')) return 'scene7';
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

function normalizeUrl(src) {
  return src && src.startsWith('//') ? `https:${src}` : src;
}

export default function transform(hookName, element, payload) {
  if (hookName !== 'afterTransform') return;
  const doc = element.ownerDocument || element;

  element.querySelectorAll('img').forEach((img) => {
    const rawSrc = img.getAttribute('src') || '';
    if (!isDynamicMediaImageUrl(rawSrc)) return;
    const dmUrl = normalizeUrl(rawSrc);
    const alt = (img.getAttribute('alt') || '').trim();

    // Node to replace: the <picture> wrapper if present, else the img.
    const picture = img.closest('picture');
    const media = picture || img;

    const link = media.closest('a');
    if (link) {
      // Linked only if the image is the sole meaningful content of the anchor.
      const clone = link.cloneNode(true);
      clone.querySelectorAll('picture, img').forEach((n) => n.remove());
      if (clone.textContent.trim() || link.querySelectorAll('img').length > 1) {
        console.warn(`[abbvie-dm-images] skipping mixed-content anchor for ${dmUrl}`);
        return;
      }
      link.setAttribute('title', dmUrl);
      link.textContent = alt || EMPTY_ALT_SENTINEL;
      return;
    }

    const a = doc.createElement('a');
    a.setAttribute('href', dmUrl);
    if (alt) a.setAttribute('title', alt);
    a.textContent = dmUrl;
    media.replaceWith(a);
  });
}
