export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    const pic = row.querySelector('picture');
    const hasText = row.textContent.trim().length > 0;
    if (pic && !hasText) {
      row.classList.add('hero-inset-panel-media');
    } else if (hasText) {
      row.classList.add('hero-inset-panel-panel');
    } else {
      row.remove();
    }
  });
  if (!block.querySelector('.hero-inset-panel-media')) block.classList.add('no-image');
}
