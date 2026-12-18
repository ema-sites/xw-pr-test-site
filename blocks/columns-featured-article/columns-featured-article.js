const HEADING_SELECTOR = 'h1, h2, h3, h4, h5, h6';

/**
 * Group the leading elements of the text column (tag, date) that sit before
 * the first heading into a meta row.
 * @param {Element} col text column
 */
function groupMeta(col) {
  const heading = [...col.children].find((el) => el.matches(HEADING_SELECTOR));
  if (!heading) return;
  const leading = [];
  let el = col.firstElementChild;
  while (el && el !== heading) {
    leading.push(el);
    el = el.nextElementSibling;
  }
  if (!leading.length) return;
  const meta = document.createElement('div');
  meta.className = 'columns-featured-article-meta';
  leading.forEach((node, i) => {
    node.classList.add(i === 0 ? 'columns-featured-article-tag' : 'columns-featured-article-date');
    meta.append(node);
  });
  col.prepend(meta);
}

export default function decorate(block) {
  const firstRow = block.firstElementChild;
  if (!firstRow) return;
  const cols = [...firstRow.children];
  block.classList.add(`columns-featured-article-${cols.length}-cols`);

  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      // a column holding only a picture (possibly wrapped in a <p>) is the image column
      const imageOnly = col.querySelectorAll('picture').length === 1
        && !col.textContent.trim();
      if (imageOnly) {
        col.classList.add('columns-featured-article-img-col');
      } else {
        col.classList.add('columns-featured-article-body-col');
        groupMeta(col);
      }
    });
  });
}
