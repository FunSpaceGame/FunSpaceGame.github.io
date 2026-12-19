const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#nav');
const surprise = document.querySelector('.surprise');
menu.hidden = surprise.hidden = false;

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  if (open) navigation.querySelector('a').focus({preventScroll: true});
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.topbar')) setMenu(false);
});
surprise.addEventListener('click', () => {
  const games = surprise.dataset.choices.split(' ');
  const slug = games[Math.floor(Math.random() * games.length)];
  location.assign('/' + slug + '/');
});

const filters = document.querySelector('.filters');
if (filters) {
  const buttons = [...filters.querySelectorAll('button')];
  const cards = [...document.querySelectorAll('.shelf .card')];
  const results = document.querySelector('#results');
  function showCategory(category) {
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.textContent === category));
    for (const card of cards) card.hidden = category !== 'All' && card.dataset.category !== category;
    results.textContent = cards.filter(card => !card.hidden).length + ' games shown';
  }
  for (const button of buttons) {
    button.addEventListener('click', () => {
      showCategory(button.textContent);
      // Restore this shelf when the player comes back from a game.
      history.replaceState({ category: button.textContent }, '');
    });
  }
  filters.hidden = false;
  if (buttons.some(b => b.textContent === history.state?.category)) showCategory(history.state.category);

  const links = navigation.querySelectorAll('a');
  const games = document.getElementById('games');
  const studio = document.getElementById('studio');
  const support = document.getElementById('support');
  function markSection() {
    const edge = Math.min(innerHeight * .33, 210);
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const current = atEnd || support.getBoundingClientRect().top < edge ? 3 :
      studio.getBoundingClientRect().top < edge ? 2 : games.getBoundingClientRect().top < edge ? 1 : 0;
    if (links[current].hasAttribute('aria-current')) return;
    for (const link of links) link.removeAttribute('aria-current');
    links[current].setAttribute('aria-current', 'location');
  }
  window.addEventListener('scroll', markSection, { passive: true });
  window.addEventListener('resize', markSection);
  markSection();
}

const gallery = document.querySelector('.gallery');
if (gallery) {
  const slides = [...gallery.querySelectorAll('.screen')];
  const dots = [...gallery.querySelectorAll('.dots button')];
  const caption = gallery.querySelector('.caption');
  const lightbox = gallery.querySelector('dialog');
  const full = lightbox.querySelector('img');
  const size = slides.length;
  let current = 0;
  function select(index) {
    current = (index + size) % size;
    slides.forEach((slide, i) => {
      const position = (i + size - current) % size;
      slide.dataset.position = position === size - 1 ? -1 : position;
      slide.tabIndex = position === 0 ? 0 : -1;
      slide.setAttribute('aria-hidden', String(position !== 0));
      dots[i].setAttribute('aria-pressed', String(position === 0));
    });
    const image = slides[current].querySelector('img');
    full.src = image.src;
    full.alt = caption.textContent = image.alt;
  }

  gallery.querySelector('.preview-nav').hidden = false;
  gallery.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => select(current + Number(button.dataset.step)));
  });
  dots.forEach((dot, i) => dot.addEventListener('click', () => select(i)));
  slides.forEach((slide, i) => {
    slide.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || !lightbox.showModal) return;
      event.preventDefault();
      if (current === i) lightbox.showModal();
      else select(i);
    });
  });
  gallery.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    select(current + (event.key === 'ArrowLeft' ? -1 : 1));
    if (event.target.closest('.screen')) slides[current].focus({preventScroll: true});
    if (event.target.closest('.dots')) dots[current].focus({preventScroll: true});
  });
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox || event.target.closest('.exit')) lightbox.close();
  });
  lightbox.addEventListener('close', () => slides[current].focus({preventScroll: true}));

  for (const zone of [gallery.querySelector('.screens'), full]) {
    let start;
    zone.addEventListener('touchstart', e => {
      start = e.touches.length === 1 ? e.touches[0] : null;
    }, {passive: true});
    zone.addEventListener('touchend', e => {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > Math.max(42, Math.abs(dy))) select(current + (dx < 0 ? 1 : -1));
      start = null;
    }, {passive: true});
  }
  select(0);
}
