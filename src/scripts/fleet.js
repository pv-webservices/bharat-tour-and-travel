/** Vehicle filters and the previous/next buttons. Cards also swipe natively without any of this. */
document.querySelectorAll('[data-fleet]').forEach((section) => {
  const buttons = [...section.querySelectorAll('[data-filter]')];
  const cards = [...section.querySelectorAll('[data-category]')];
  const status = section.querySelector('[data-filter-status]');
  const track = section.querySelector('[data-track]');
  const previous = section.querySelector('[data-prev]');
  const next = section.querySelector('[data-next]');

  const updateArrows = () => {
    if (!track) return;
    const end = track.scrollWidth - track.clientWidth;
    section.classList.toggle('fits', end < 4);
    previous.disabled = track.scrollLeft < 4;
    next.disabled = track.scrollLeft > end - 4;
  };
  const page = (direction) => {
    const card = cards.find((item) => !item.hidden);
    track.scrollBy({ left: direction * (card.getBoundingClientRect().width + 20), behavior: 'smooth' });
  };
  const apply = (button) => {
    buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    const { filter } = button.dataset;
    const visible = cards.filter((card) => filter === 'all' || card.dataset.category === filter);
    cards.forEach((card) => { card.hidden = !visible.includes(card); });
    status.textContent = `Showing ${visible.length} ${visible.length === 1 ? 'vehicle' : 'vehicles'}`;
    track?.scrollTo({ left: 0, behavior: 'instant' });
    updateArrows();
  };

  buttons.forEach((button) => button.addEventListener('click', () => apply(button)));
  if (!track) return;
  previous.addEventListener('click', () => page(-1));
  next.addEventListener('click', () => page(1));
  track.addEventListener('scroll', updateArrows, { passive: true });
  window.addEventListener('resize', updateArrows);
  updateArrows();
});
