import { moveInstrumentation } from '../../scripts/scripts.js';

export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'cards-linked-dm-list';
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-linked-dm-card';
    moveInstrumentation(row, li);
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.querySelector('picture')) div.className = 'cards-linked-dm-card-image';
      else div.className = 'cards-linked-dm-card-body';
    });
    ul.append(li);
  });
  block.textContent = '';
  block.append(ul);
}
