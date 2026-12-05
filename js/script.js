/* SNAPSHOT GALLERY - script.js (nav, back-to-top, portfolio filter + lightbox, booking form) */
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* Mobile navigation */
  const nav = $('#nav'), toggle = $('.nav-toggle');
  const setNav = open => { nav.classList.toggle('open', open); toggle.setAttribute('aria-expanded', open); };
  toggle.addEventListener('click', () => setNav(!nav.classList.contains('open')));
  $$('#nav a').forEach(a => a.addEventListener('click', () => setNav(false)));

  /* Back-to-top button */
  const top = $('#top');
  addEventListener('scroll', () => top.classList.toggle('show', scrollY > 600), { passive: true });
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  /* Portfolio: category filter + lightbox */
  const gallery = $('#gallery');
  if (gallery) {
    const figs = $$('figure', gallery), filters = $$('.filters button');
    const apply = cat => {
      figs.forEach(f => f.hidden = cat !== 'all' && f.dataset.cat !== cat);
      filters.forEach(b => b.setAttribute('aria-pressed', b.dataset.filter === cat));
    };
    filters.forEach(b => b.addEventListener('click', () => apply(b.dataset.filter)));
    const hash = location.hash.slice(1);
    if (filters.some(b => b.dataset.filter === hash)) apply(hash);

    const lb = $('#lb'), img = $('img', lb), cap = $('figcaption', lb);
    let list = [], i = 0, opener = null;
    const show = n => {
      i = (n + list.length) % list.length;
      const src = $('img', list[i]);
      img.src = src.src; img.alt = src.alt; cap.textContent = src.alt;
    };
    const open = f => {
      list = figs.filter(x => !x.hidden); opener = $('button', f);
      show(list.indexOf(f)); lb.hidden = false; document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => { lb.classList.add('show'); $('.lb-x', lb).focus(); });
    };
    const close = () => {
      lb.classList.remove('show'); document.body.style.overflow = '';
      setTimeout(() => { lb.hidden = true; }, 250); opener && opener.focus();
    };
    figs.forEach(f => $('button', f).addEventListener('click', () => open(f)));
    $('.lb-x', lb).addEventListener('click', close);
    $('.lb-p', lb).addEventListener('click', () => show(i - 1));
    $('.lb-n', lb).addEventListener('click', () => show(i + 1));
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    addEventListener('keydown', e => {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(i - 1);
      if (e.key === 'ArrowRight') show(i + 1);
    });
  }

  /* Booking form: validation + Formspree (or any form service) */
  const form = $('#booking');
  if (form) {
    const pkg = new URLSearchParams(location.search).get('package');
    if (pkg) form.elements.package.value = pkg;
    form.elements.event_date.min = new Date().toISOString().split('T')[0];
    const msg = $('#form-msg');
    const say = (t, ok) => { msg.textContent = t; msg.className = 'msg ' + (ok ? 'ok' : 'err'); };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      // Honest feedback: never claim success until a real form service is configured
      if (form.action.includes('YOUR_FORM_ID')) {
        say('This form is not connected yet, so nothing was sent. Please book through Messenger or email for now.', false);
        return;
      }
      try {
        const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!r.ok) throw new Error(r.status);
        form.reset(); say('Thank you! Your inquiry was sent. We will reply soon.', true);
      } catch {
        say('Your inquiry could not be sent. Please try again, or book through Messenger or email.', false);
      }
    });
  }
})();
