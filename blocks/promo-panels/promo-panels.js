export default function decorate(block) {
  const list = document.createElement('ul');
  let fallbackIndex = 0;
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const content = cells[0];
    if (!content) return;
    const item = document.createElement('li');
    const tone = (cells[1]?.textContent || '').trim().toLowerCase();
    item.classList.add(tone === 'insurance' || (!tone && fallbackIndex % 2 === 1) ? 'panel-insurance' : 'panel-banking');
    fallbackIndex += 1;
    item.append(...content.childNodes);
    if (cells[1]) cells[1].remove();
    list.append(item);
  });
  block.replaceChildren(list);
}
