/* Daniel Kusi Karikari portfolio. No libraries.
   Images are found automatically: images/manifest.json is filled in by GitHub Pages
   each time the site is published, so you do not need to edit this file. */
(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  $('#year').textContent = new Date().getFullYear();

  /* Mobile menu */
  const btn = $('.menu-btn'), nav = $('#nav');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? 'Close' : 'Menu';
  };
  btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); btn.focus(); }
  });

  /* Highlight the current section and reveal blocks on scroll */
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      $$('a', nav).forEach(a => a.hash === '#' + en.target.id
        ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    }), { rootMargin: '-45% 0px -50% 0px' });
    $$('main > section').forEach(s => spy.observe(s));

    const reveal = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); reveal.unobserve(en.target); }
    }), { threshold: 0.08 });
    $$('.project, .timeline > li, .cells > div').forEach(el => { el.classList.add('reveal'); reveal.observe(el); });
  }

  /* Images */
  const KINDS = {
    'renders': 'Render', 'photos': 'Photograph', 'floor-plans': 'Floor plan',
    'elevations-sections': 'Elevation / section', '3d-models': '3D model', 'site': 'Site photograph'
  };
  const ORDER = Object.keys(KINDS);
  let files = [];

  const url = path => path.split('/').map(encodeURIComponent).join('/');
  const inFolder = folder => files.filter(f => f.startsWith(folder))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  const title = path => path.split('/').pop().replace(/\.[^.]+$/, '')
    .replace(/^(cover|\d+)[-_ ]*/i, '').replace(/[-_]+/g, ' ').trim();
  const image = (path, alt, lazy = true) => {
    const img = new Image();
    if (lazy) img.loading = 'lazy';
    img.decoding = 'async';
    img.alt = alt;
    img.src = url(path);
    return img;
  };

  function projectImages(id) {
    const base = `images/projects/${id}/`;
    return ORDER.flatMap(kind => inFolder(`${base}${kind}/`).map(path => ({
      path, kind: KINDS[kind], caption: title(path) ? `${KINDS[kind]}: ${title(path)}` : KINDS[kind]
    })));
  }

  function applyImages() {
    const portrait = inFolder('images/portrait/')[0];
    if (portrait) $('[data-portrait]').replaceChildren(image(portrait, 'Portrait of Daniel Kusi Karikari'));

    const hero = inFolder('images/hero/')[0];
    if (hero) {
      $('[data-hero]').style.backgroundImage = `url("${url(hero)}")`;
      $('.hero').classList.add('has-photo');
    }

    $$('.project').forEach(card => {
      const list = projectImages(card.dataset.project);
      const cover = list.find(i => /\/cover[^/]*$/i.test(i.path)) || list[0];
      if (cover) $('.cover', card).replaceChildren(image(cover.path, `${$('h3', card).textContent}. ${cover.caption}`));
    });
  }

  /* Project detail view */
  const view = $('.project-view'), box = $('.lightbox');
  let gallery = [], index = 0;

  function openProject(card) {
    $('.meta', view).innerHTML = $('.meta', card).innerHTML;
    $('h2', view).textContent = $('h3', card).textContent;
    $('.pv-summary', view).textContent = $('.info > p:not(.meta)', card).textContent;
    $('.pv-detail', view).replaceChildren($('.detail', card).cloneNode(true));
    gallery = projectImages(card.dataset.project);
    const grid = $('.gallery', view);
    if (gallery.length) {
      grid.replaceChildren(...gallery.map((item, i) => {
        const b = document.createElement('button');
        const label = document.createElement('span');
        b.type = 'button';
        label.textContent = item.kind;
        b.append(image(item.path, item.caption), label);
        b.addEventListener('click', () => { show(i); box.showModal(); });
        return b;
      }));
    } else {
      grid.replaceChildren(...['Renders', 'Photographs', 'Drawings'].map(name => {
        const d = document.createElement('div');
        d.className = 'ph';
        d.innerHTML = `<span>${name} to be added</span>`;
        return d;
      }));
    }
    view.showModal();
    view.scrollTop = 0;
  }

  function show(i) {
    index = (i + gallery.length) % gallery.length;
    const item = gallery[index], img = $('img', box);
    img.src = url(item.path);
    img.alt = item.caption;
    $('figcaption', box).textContent = `${item.caption} (${index + 1} of ${gallery.length})`;
    $('.prev', box).hidden = $('.next', box).hidden = gallery.length < 2;
  }

  $$('.project').forEach(card => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = 'View project';
    b.setAttribute('aria-label', `View project: ${$('h3', card).textContent}`);
    b.addEventListener('click', () => openProject(card));
    $('.info', card).append(b);
    $('.cover', card).addEventListener('click', () => openProject(card));
    $('.cover', card).style.cursor = 'pointer';
  });

  $$('dialog').forEach(d => {
    $('.close', d).addEventListener('click', () => d.close());
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
  });
  $('.prev', box).addEventListener('click', () => show(index - 1));
  $('.next', box).addEventListener('click', () => show(index + 1));
  box.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
  let startX = null;
  box.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
  }, { passive: true });

  /* Load the image list. If it is unavailable (for example when index.html is
     opened straight from your computer), the placeholders simply stay. */
  fetch('images/manifest.json', { cache: 'no-cache' })
    .then(r => r.json())
    .then(list => {
      files = list.map(p => p.replace(/^\//, '')).filter(p => /\.(jpe?g|png|webp|gif|avif|svg)$/i.test(p));
      applyImages();
    })
    .catch(() => {});
})();
