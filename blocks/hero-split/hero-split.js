/*
 * Hero Split Block
 * Two-column hero: heading/text content on one side, and an image or
 * secondary rich-text content (e.g. contact details) on the other.
 *
 * Authored rows (any order, empty rows ignored):
 *   - a row whose cell holds only a picture  -> media column
 *   - the first text row                      -> content column
 *   - any further text rows                   -> aside column (used when no image)
 */

function isEmpty(cell) {
  return !cell || (!cell.textContent.trim() && !cell.querySelector('picture, img'));
}

function isPictureOnly(cell) {
  if (!cell.querySelector('picture, img')) return false;
  const clone = cell.cloneNode(true);
  clone.querySelectorAll('picture, img').forEach((el) => el.remove());
  return !clone.textContent.trim();
}

export default function decorate(block) {
  const content = document.createElement('div');
  content.className = 'hero-split-content';
  const media = document.createElement('div');
  media.className = 'hero-split-media';

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    cells.forEach((cell) => {
      if (isEmpty(cell)) return;
      if (isPictureOnly(cell)) {
        media.append(...cell.childNodes);
      } else if (!content.hasChildNodes()) {
        content.append(...cell.childNodes);
      } else {
        const aside = document.createElement('div');
        aside.className = 'hero-split-aside';
        aside.append(...cell.childNodes);
        media.append(aside);
      }
    });
    row.remove();
  });

  block.append(content);
  if (media.hasChildNodes()) {
    if (media.querySelector('picture, img')) block.classList.add('hero-split-has-image');
    block.append(media);
  }
}
