export default function decorate(block) {
  block.classList.add('split');
  const image = block.querySelector('picture img');
  if (image) {
    image.loading = 'eager';
    image.fetchPriority = 'high';
    image.width = image.width || 1200;
    image.height = image.height || 800;
  }
  block.querySelectorAll(':scope > div > div:first-child p').forEach((paragraph) => {
    if (!paragraph.querySelector('a')) paragraph.classList.add('lead');
  });
}
