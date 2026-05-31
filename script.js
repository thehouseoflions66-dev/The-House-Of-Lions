// ===== Theme toggle =====
(function () {
  const t = document.querySelector('[data-theme-toggle]');
  const r = document.documentElement;
  let d = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  // site defaults to dark in markup; honor system pref if light
  r.setAttribute('data-theme', d);
  const sun = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>';
  const moon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  function paint() { if (t) t.innerHTML = d === 'dark' ? sun : moon; }
  paint();
  if (t) t.addEventListener('click', () => {
    d = d === 'dark' ? 'light' : 'dark';
    r.setAttribute('data-theme', d);
    t.setAttribute('aria-label', 'Switch to ' + (d === 'dark' ? 'light' : 'dark') + ' mode');
    paint();
  });
})();

// ===== Sticky header shadow =====
(function () {
  const h = document.getElementById('header');
  const onScroll = () => h.classList.toggle('scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();

// ===== Mobile menu =====
(function () {
  const menu = document.getElementById('mobileMenu');
  const open = document.getElementById('menuBtn');
  const close = document.getElementById('menuClose');
  if (!menu) return;
  const toggle = (state) => { menu.classList.toggle('open', state); document.body.style.overflow = state ? 'hidden' : ''; };
  open && open.addEventListener('click', () => toggle(true));
  close && close.addEventListener('click', () => toggle(false));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggle(false)));
})();

// ===== Video modal =====
(function () {
  const modal = document.getElementById('videoModal');
  const slot = document.getElementById('modalFrameSlot');
  const close = document.getElementById('modalClose');
  if (!modal) return;

  function openVideo(id) {
    slot.innerHTML = '<iframe src="https://www.youtube.com/embed/' + id + '?autoplay=1&rel=0" title="Video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeVideo() {
    modal.classList.remove('open');
    slot.innerHTML = '';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-video]').forEach(btn => {
    btn.addEventListener('click', () => openVideo(btn.getAttribute('data-video')));
  });
  close.addEventListener('click', closeVideo);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeVideo(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) closeVideo(); });
})();

// ===== Scroll reveal fallback (no animation-timeline support) =====
(function () {
  if (CSS.supports('animation-timeline: view()')) return;
  const els = document.querySelectorAll('.fade-up');
  els.forEach(el => { el.style.opacity = '0'; el.style.transform = 'translateY(20px)'; el.style.transition = 'opacity .7s ease, transform .7s ease'; });
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'none'; io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
})();
