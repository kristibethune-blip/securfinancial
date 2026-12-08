/*
 * Accordion block
 * Each row = one item: cell 1 is the question, cell 2 is the answer.
 * The first item opens by default; opening one item closes the others.
 */

export default function decorate(block) {
  const groupName = `accordion-${Math.random().toString(36).slice(2, 8)}`;

  [...block.children].forEach((row) => {
    const [labelCell, bodyCell] = row.children;
    if (!labelCell) return;

    const summary = document.createElement('summary');
    summary.className = 'accordion-item-label';
    summary.append(...labelCell.childNodes);

    const body = bodyCell || document.createElement('div');
    body.className = 'accordion-item-body';

    // keep links inside answers as text links, not buttons
    body.querySelectorAll('a.button').forEach((link) => {
      link.classList.remove('button', 'primary', 'secondary');
      const container = link.closest('.button-container');
      if (container) container.classList.remove('button-container');
    });

    const details = document.createElement('details');
    details.className = 'accordion-item';
    details.setAttribute('name', groupName);
    details.append(summary, body);
    row.replaceWith(details);
  });

  // fallback for browsers that don't support exclusive <details name="">
  block.addEventListener('toggle', (event) => {
    const opened = event.target;
    if (!opened.open) return;
    block.querySelectorAll('.accordion-item[open]').forEach((other) => {
      if (other !== opened) other.open = false;
    });
  }, true);

  const first = block.querySelector('.accordion-item');
  if (first) first.open = true;
}
