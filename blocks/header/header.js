export default async function decorate(block) {
  const wrapper = block.closest('.header-wrapper');
  const nav = await fetch('/nav.plain.html').then((response) => response.text());
  const parsed = new DOMParser().parseFromString(nav, 'text/html');
  const sections = parsed.querySelector('main');
  const content = document.createElement('div');
  content.className = 'nav-content';
  if (sections) content.append(...sections.children);
  block.replaceChildren(content);
  if (wrapper) wrapper.setAttribute('aria-label', 'Site header');
}
