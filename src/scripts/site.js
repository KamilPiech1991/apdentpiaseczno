// Przycisk „do góry”
const top = document.querySelector('.btn-top');
if (top) {
  const toggle = () => { top.style.display = window.scrollY > 100 ? 'block' : 'none'; };
  toggle();
  window.addEventListener('scroll', toggle, { passive: true });
  top.addEventListener('click', () => window.scroll({ top: 0, left: 0, behavior: 'smooth' }));
}

// Nagłówek i menu (z motywu Apdent)
(function () {
  const header = document.querySelector('.apd-header');
  if (!header) return;
  const nav = header.querySelector('.apd-nav');
  const burger = header.querySelector('.apd-burger');
  const mq = window.matchMedia('(max-width:1179px)');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  nav.querySelectorAll('.menu > li.menu-item-has-children').forEach((li, i) => {
    const sub = li.querySelector(':scope > .sub-menu');
    if (!sub || sub.children.length < 2) return;
    const link = li.querySelector(':scope > a');
    const id = 'apd-sub-' + i;
    sub.id = id;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'apd-sub-toggle';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', id);
    btn.setAttribute('aria-label', 'Rozwiń: ' + link.textContent.trim());
    link.after(btn);
    btn.addEventListener('click', () => {
      const open = !li.classList.contains('is-open');
      li.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
    link.addEventListener('click', (e) => {
      if (mq.matches || !window.matchMedia('(hover:none)').matches) return;
      if (!li.classList.contains('is-open')) { e.preventDefault(); li.classList.add('is-open'); }
    });
  });
  function setOpen(open) {
    if (open) nav.style.setProperty('--apd-nav-top', Math.max(0, header.getBoundingClientRect().bottom) + 'px');
    nav.classList.toggle('is-open', open);
    header.classList.toggle('nav-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
    document.body.classList.toggle('apd-lock', open);
  }
  burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (burger.getAttribute('aria-expanded') === 'true') { setOpen(false); burger.focus(); }
    nav.querySelectorAll('li.is-open').forEach((li) => li.classList.remove('is-open'));
  });
  document.addEventListener('click', (e) => {
    if (!mq.matches && !nav.contains(e.target)) nav.querySelectorAll('li.is-open').forEach((li) => li.classList.remove('is-open'));
  });
  mq.addEventListener('change', () => setOpen(false));
})();

// Popup promocyjny (raz na sesję)
(function () {
  const popup = document.getElementById('promoPopup');
  if (!popup) return;
  const hide = () => { popup.style.display = 'none'; try { sessionStorage.setItem('popupClosed', 'true'); } catch (e) {} };
  let closed = false;
  try { closed = !!sessionStorage.getItem('popupClosed'); } catch (e) {}
  if (!closed) setTimeout(() => { popup.style.display = 'flex'; }, 1000);
  popup.querySelector('.promo-popup-close').addEventListener('click', hide);
  popup.addEventListener('click', (e) => { if (e.target === popup) hide(); });
})();

// Formularz kontaktowy w stopce -> /api/kontakt (Cloudflare Pages Function)
document.querySelectorAll('form[data-contact]').forEach((form) => {
  const out = form.querySelector('.wpcf7-response-output');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('[type=submit]');
    btn.disabled = true;
    out.removeAttribute('aria-hidden');
    out.textContent = 'Wysyłanie…';
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form) });
      const j = await res.json().catch(() => ({}));
      out.textContent = j.message || (res.ok ? 'Dziękujemy, wiadomość została wysłana.' : 'Nie udało się wysłać wiadomości. Zadzwoń: 22 702 54 70.');
      form.dataset.status = res.ok ? 'sent' : 'failed';
      if (res.ok) {
        form.reset();
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'contact_form_submit', form: 'stopka' });
      }
    } catch (err) {
      out.textContent = 'Brak połączenia. Spróbuj ponownie lub zadzwoń: 22 702 54 70.';
    } finally {
      btn.disabled = false;
    }
  });
});
