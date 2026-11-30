export default function decorate(block) {
  const cols = [...(block.firstElementChild?.children || [])];
  block.classList.add(`columns-media-text-${cols.length}-cols`);

  [...block.children].forEach((row) => {
    row.classList.add('columns-media-text-row');
    [...row.children].forEach((col) => {
      const pic = col.querySelector('picture');
      if (pic && col.textContent.trim() === '') {
        col.classList.add('columns-media-text-img-col');
      } else {
        col.classList.add('columns-media-text-text-col');
      }
    });
  });
}
