/* eslint-disable */
/* global WebImporter */

/**
 * AbbVie Dynamic Media (AEM Assets Open API / Scene7) image transformer.
 * afterTransform only: parsers need real <img> nodes until then.
 *
 * - Unlinked image: <img src=DM alt=x>  ->  <a href="DM" title="x">DM</a>
 *   (title omitted when alt is empty). XWalk md2jcr maps this to image + imageTitle.
 * - Linked image (img is the sole meaningful content of an <a>): keep the
 *   navigation href, set title=DM, replace content with alt (or sentinel).
 * - Mixed-content anchors are skipped with a warning.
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

function getImgSrc(img) {
  const candidates = [
    img.getAttribute('src'),
    img.getAttribute('data-src'),
    (img.getAttribute('srcset') || '').split(',')[0].trim().split(/\s+/)[0],
  ];
  return candidates.find((c) => c && isDynamicMediaImageUrl(c)) || null;
}

function stripImageParams(dmUrl) {
  // Keep the canonical asset URL; renditions are built at render time.
  if (detectDynamicMediaUrl(dmUrl) !== 'dm-openapi') return dmUrl;
  try {
    const u = new URL(dmUrl.startsWith('//') ? `https:${dmUrl}` : dmUrl);
    ['width', 'height', 'quality', 'preferwebp', 'format'].forEach((p) => u.searchParams.delete(p));
    return u.toString();
  } catch (e) {
    return dmUrl;
  }
}

function hasOnlyImage(anchor, img) {
  const clone = anchor.cloneNode(true);
  clone.querySelectorAll('img, picture, source').forEach((n) => n.remove());
  if (clone.textContent.trim() !== '') return false;
  return anchor.querySelectorAll('img').length === 1 && anchor.contains(img);
}

export default function transform(hookName, element, payload) {
  if (hookName !== 'afterTransform') return;
  const document = element.ownerDocument;

  [...element.querySelectorAll('img')].forEach((img) => {
    const rawSrc = getImgSrc(img);
    if (!rawSrc) return;
    const dmUrl = stripImageParams(rawSrc);
    const alt = (img.getAttribute('alt') || '').trim();

    const picture = img.closest('picture');
    const target = picture && picture.querySelectorAll('img').length === 1 ? picture : img;
    const link = img.closest('a');

    if (link) {
      if (!hasOnlyImage(link, img)) {
        console.warn(`[abbvie-dm-images] skipping DM image inside mixed-content link: ${dmUrl}`);
        return;
      }
      link.setAttribute('title', dmUrl);
      link.textContent = alt || EMPTY_ALT_SENTINEL;
      return;
    }

    const a = document.createElement('a');
    a.setAttribute('href', dmUrl);
    if (alt) a.setAttribute('title', alt);
    a.textContent = dmUrl;
    target.replaceWith(a);
  });
}
