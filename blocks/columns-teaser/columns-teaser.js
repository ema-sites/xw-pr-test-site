export default function decorate(block) {
  const cols = [...(block.firstElementChild?.children || [])];
  block.classList.add(`columns-teaser-${cols.length}-cols`);

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    cells.forEach((cell, i) => {
      cell.classList.add(i === 0 ? 'columns-teaser-heading' : 'columns-teaser-body');
    });
    row.querySelectorAll('.columns-teaser-body a').forEach((a) => {
      const p = a.closest('p');
      if (p && p.textContent.trim() === a.textContent.trim()) p.classList.add('columns-teaser-cta');
    });
  });
}
