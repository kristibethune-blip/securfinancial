export default function decorate(block) {
  const list = document.createElement('ul');
  [...block.children].forEach((row) => {
    const cell = row.firstElementChild;
    if (!cell) return;
    const item = document.createElement('li');
    item.append(...cell.childNodes);
    item.querySelectorAll('.icon img').forEach((icon) => {
      icon.alt = '';
      icon.width = 56;
      icon.height = 56;
      icon.loading = 'lazy';
    });
    list.append(item);
  });
  block.replaceChildren(list);
}
