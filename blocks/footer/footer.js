export default async function decorate(block) {
  const nav = document.createElement('nav');
  nav.className = 'footer-content';
  nav.setAttribute('aria-label', 'Footer');
  const fragment = await (await fetch('/footer.plain.html')).text();
  const parsed = new DOMParser().parseFromString(fragment, 'text/html');
  const main = parsed.querySelector('main');
  if (main) nav.append(...main.children);
  block.replaceChildren(nav);
}
