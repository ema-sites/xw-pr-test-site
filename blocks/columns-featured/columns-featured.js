/**
 * Columns (featured story): one row, image cell | text cell
 * (eyebrow, heading, paragraph, CTA link).
 * @param {Element} block
 */
export default function decorate(block) {
  const firstRow = block.firstElementChild;
  const cols = firstRow ? [...firstRow.children] : [];
  block.classList.add(`columns-featured-${cols.length}-cols`);

  [...block.children].forEach((row) => {
    row.classList.add('columns-featured-row');
    [...row.children].forEach((col) => {
      const pic = col.querySelector('picture');
      if (pic && col.textContent.trim() === '' && col.querySelectorAll('picture').length === 1) {
        col.classList.add('columns-featured-img-col');
        return;
      }
      col.classList.add('columns-featured-text-col');
      const first = col.firstElementChild;
      if (first && first.tagName === 'P' && first.nextElementSibling?.matches('h1, h2, h3')) {
        first.classList.add('columns-featured-eyebrow');
      }
    });
  });
}
