import { moveInstrumentation } from '../../scripts/scripts.js';

/**
 * Cards (ticker): one row per item; the text cell holds the item label
 * (an image cell is allowed but ignored visually). Items are authored once;
 * the block clones the run so the marquee loops seamlessly.
 * @param {Element} block
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'cards-ticker-list';

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-ticker-item';
    moveInstrumentation(row, li);
    [...row.children].forEach((cell) => {
      if (cell.querySelector('picture') && !cell.textContent.trim()) {
        cell.className = 'cards-ticker-item-image';
      } else if (cell.textContent.trim()) {
        cell.className = 'cards-ticker-item-body';
      } else {
        return;
      }
      li.append(cell);
    });
    if (li.textContent.trim()) ul.append(li);
  });

  const track = document.createElement('div');
  track.className = 'cards-ticker-track';
  track.append(ul);

  // duplicate the run for a seamless loop; the copy is presentation only
  const clone = ul.cloneNode(true);
  clone.setAttribute('aria-hidden', 'true');
  clone.querySelectorAll('[data-aue-resource], [data-aue-prop], [data-aue-type]').forEach((el) => {
    [...el.attributes]
      .filter((attr) => attr.name.startsWith('data-aue-') || attr.name.startsWith('data-richtext-'))
      .forEach((attr) => el.removeAttribute(attr.name));
  });
  clone.querySelectorAll('a').forEach((a) => a.setAttribute('tabindex', '-1'));
  track.append(clone);

  block.textContent = '';
  block.append(track);
}
