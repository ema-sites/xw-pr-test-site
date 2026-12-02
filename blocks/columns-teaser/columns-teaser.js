/**
 * Teaser columns: headline cell beside a description + CTA cell.
 * Each row: [headline] [description + CTA link]
 * @param {Element} block
 */
export default function decorate(block) {
  const first = block.firstElementChild;
  const cols = first ? [...first.children] : [];
  block.classList.add(`columns-teaser-${cols.length}-cols`);

  [...block.children].forEach((row) => {
    [...row.children].forEach((cell) => {
      const hasHeading = cell.querySelector('h1, h2, h3, h4, h5, h6');
      const textOnly = [...cell.children].every((el) => /^H[1-6]$/.test(el.tagName));
      if (hasHeading && textOnly) {
        cell.classList.add('columns-teaser-headline');
        // source shows the last word of the headline in the green accent color
        const heading = cell.querySelector('h1, h2, h3, h4, h5, h6');
        const text = heading.lastChild;
        if (!heading.querySelector('span') && text && text.nodeType === Node.TEXT_NODE) {
          const match = text.textContent.match(/^(.*\s)(\S+\s*)$/s);
          if (match) {
            const [, lead, last] = match;
            const accent = document.createElement('span');
            accent.className = 'columns-teaser-accent';
            accent.textContent = last;
            text.textContent = lead;
            heading.append(accent);
          }
        }
      } else {
        cell.classList.add('columns-teaser-body');
      }

      // last paragraph holding only a link becomes the CTA
      const last = cell.lastElementChild;
      if (last && last.tagName === 'P' && last.children.length === 1
        && last.firstElementChild.tagName === 'A'
        && last.textContent.trim() === last.firstElementChild.textContent.trim()) {
        last.classList.add('columns-teaser-cta');
      }
    });
  });
}
