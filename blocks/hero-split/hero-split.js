/**
 * Hero with the image beside the text instead of behind it.
 * Authored rows (xwalk hero model): image row, text row (heading, intro, CTAs).
 * Rows may come in either order; the picture row becomes the media side.
 */
export default function decorate(block) {
  const cells = [...block.children].map((row) => row.firstElementChild || row);
  let media = null;
  let content = null;

  cells.forEach((cell) => {
    const pics = cell.querySelectorAll('picture');
    const imageOnly = pics.length > 0 && !cell.textContent.trim();
    if (imageOnly && !media) media = cell;
    else if (cell.children.length || cell.textContent.trim()) {
      if (!content) content = cell;
      else content.append(...cell.childNodes);
    }
  });

  if (content) {
    content.classList.add('hero-split-content');
    // group consecutive CTA paragraphs into one row
    const ctas = [...content.children].filter((el) => el.matches('p')
      && el.querySelector('a[href]')
      && el.textContent.trim() === [...el.querySelectorAll('a')].map((a) => a.textContent).join('').trim());
    if (ctas.length) {
      const actions = document.createElement('div');
      actions.className = 'hero-split-actions';
      ctas[0].before(actions);
      actions.append(...ctas);
    }
  }
  if (media) media.classList.add('hero-split-media');

  // keep the row wrappers (they carry UE instrumentation) but order content first
  const contentRow = content?.closest('.hero-split > div');
  const mediaRow = media?.closest('.hero-split > div');
  if (contentRow && mediaRow && contentRow !== mediaRow) {
    block.prepend(contentRow);
    mediaRow.classList.add('hero-split-media-row');
    contentRow.classList.add('hero-split-content-row');
  }
  [...block.children].forEach((row) => {
    if (!row.textContent.trim() && !row.querySelector('picture')) row.remove();
  });
  if (!media) block.classList.add('hero-split-no-media');
}
