export default function decorate(block) {
  const cols = [...(block.firstElementChild?.children || [])];
  block.classList.add(`columns-sidebar-links-${cols.length}-cols`);

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    cells.forEach((cell, i) => {
      cell.classList.add(i === cells.length - 1 && cells.length > 1
        ? 'columns-sidebar-links-sidebar'
        : 'columns-sidebar-links-main');
    });
    const sidebar = row.querySelector('.columns-sidebar-links-sidebar');
    if (sidebar) {
      // first short paragraph without a link acts as the eyebrow label
      const first = sidebar.firstElementChild;
      if (first && first.tagName === 'P' && !first.querySelector('a')) {
        first.classList.add('columns-sidebar-links-eyebrow');
      }
      sidebar.querySelectorAll('a').forEach((a) => a.classList.add('columns-sidebar-links-link'));
    }
  });
}
