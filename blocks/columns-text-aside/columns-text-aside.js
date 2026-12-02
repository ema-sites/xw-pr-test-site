/**
 * Two columns: wide body copy and a narrow aside (eyebrow + links).
 * Each row: [main content] [aside content]
 * @param {Element} block
 */
export default function decorate(block) {
  const first = block.firstElementChild;
  const cols = first ? [...first.children] : [];
  block.classList.add(`columns-text-aside-${cols.length}-cols`);

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    cells.forEach((cell, i) => {
      if (cells.length > 1 && i === cells.length - 1) {
        cell.classList.add('columns-text-aside-aside');
        const firstEl = cell.firstElementChild;
        // a leading short paragraph without links acts as the aside eyebrow
        if (firstEl && firstEl.tagName === 'P' && !firstEl.querySelector('a') && cell.children.length > 1) {
          firstEl.classList.add('columns-text-aside-eyebrow');
        }
      } else {
        cell.classList.add('columns-text-aside-main');
      }
    });
  });
}
