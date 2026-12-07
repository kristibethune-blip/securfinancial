export default function decorate(block) {
  const cols = [...(block.firstElementChild?.children || [])];
  block.classList.add(`columns-${cols.length}-cols`);
  if (block.classList.contains('value-props')) block.classList.add('value-props');
  [...block.children].forEach((row) => [...row.children].forEach((col) => {
    const picture = col.querySelector('picture');
    if (picture && picture.parentElement.children.length === 1) picture.parentElement.classList.add('columns-img-col');
  }));
}
