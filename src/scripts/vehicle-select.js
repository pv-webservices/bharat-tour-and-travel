/** Select-only combobox. The native <select> keeps the value, so forms and validation read it as usual. */
function enhance(root) {
  const select = root.querySelector('select');
  const button = root.querySelector('button');
  const label = button.querySelector('span');
  const list = root.querySelector('ul');
  const options = [...list.children];
  let current = 0;

  const isOpen = () => !list.hidden;
  const highlight = (index) => {
    current = Math.min(options.length - 1, Math.max(0, index));
    options.forEach((option, i) => option.classList.toggle('current', i === current));
    button.setAttribute('aria-activedescendant', options[current].id);
    options[current].scrollIntoView({ block: 'nearest' });
  };
  const close = () => {
    list.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    button.removeAttribute('aria-activedescendant');
  };
  const open = () => {
    list.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    list.scrollIntoView({ block: 'nearest' });
    highlight(options.findIndex((option) => option.dataset.value === select.value));
  };
  const choose = (option) => {
    select.value = option.dataset.value;
    label.textContent = option.querySelector('span').textContent;
    options.forEach((item) => item.setAttribute('aria-selected', String(item === option)));
    close();
    select.dispatchEvent(new Event('input', { bubbles: true }));
  };
  const jumpToLetter = (letter) => {
    const match = options.findIndex((option) => option.textContent.trim().toLowerCase().startsWith(letter.toLowerCase()));
    if (match >= 0) highlight(match);
  };

  button.addEventListener('click', () => (isOpen() ? close() : open()));
  button.addEventListener('keydown', (event) => {
    const moves = { ArrowDown: current + 1, ArrowUp: current - 1, Home: 0, End: options.length - 1 };
    if (event.key in moves) {
      event.preventDefault();
      if (isOpen()) highlight(moves[event.key]);
      else open();
      return;
    }
    if (!isOpen()) return;
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); choose(options[current]); }
    else if (event.key === 'Escape') { event.preventDefault(); close(); }
    else if (event.key.length === 1) jumpToLetter(event.key);
  });
  list.addEventListener('mousedown', (event) => event.preventDefault());
  list.addEventListener('click', (event) => {
    const option = event.target.closest('[role="option"]');
    if (option) choose(option);
  });
  root.addEventListener('focusout', (event) => { if (!root.contains(event.relatedTarget)) close(); });
  document.addEventListener('pointerdown', (event) => { if (isOpen() && !root.contains(event.target)) close(); });

  select.tabIndex = -1;
  select.setAttribute('aria-hidden', 'true');
  select.addEventListener('focus', () => button.focus());
  button.hidden = false;
  root.classList.add('ready');
}
document.querySelectorAll('[data-select]').forEach(enhance);
