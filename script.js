function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('active');
}

document.querySelectorAll('.nav-links a').forEach(function (link) {
  link.addEventListener('click', function () {
    if (!link.parentElement.classList.contains('dropdown')) {
      document.querySelector('.nav-links').classList.remove('active');
    }
  });
});

(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // scrollvoortgang + navbar + parallax
  var bar = document.createElement('div');
  bar.className = 'progress';
  document.body.appendChild(bar);
  var nav = document.querySelector('.navbar');
  var heroes = document.querySelectorAll('.hero, .hero-trap, .hero-aanpak, .hero-brand, .hero-binnen, .hero-nieuwbouw');
  function onScroll() {
    var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    if (nav) nav.classList.toggle('scrolled', y > 40);
    if (!reduce) heroes.forEach(function (h) { h.style.backgroundPosition = 'center calc(50% + ' + Math.round(y * 0.25) + 'px)'; });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // scrollhint in de hero's
  heroes.forEach(function (h) {
    var s = document.createElement('div');
    s.className = 'scroll-hint';
    h.appendChild(s);
  });

  // reveal bij scrollen
  var groups = [
    ['.intro-image', 'from-left'], ['.intro-card', 'from-right'],
    ['.features-header > *', ''], ['.feature-card', 'zoom'],
    ['.info-image', 'from-left'], ['.info-text', 'from-right'],
    ['.extra-inner > *', ''], ['.trap-box h2', ''], ['.trap-grid > *', 'zoom'],
    ['.realisaties .intro-text', ''], ['.realisaties > h2', ''], ['.card', 'zoom'],
    ['.contact-info', 'from-left'], ['.contact-text', 'from-right'], ['.map-section h2', ''], ['.map-container', 'zoom'],
    ['.footer-grid > div', '']
  ];
  var els = [];
  groups.forEach(function (g) {
    document.querySelectorAll(g[0]).forEach(function (el, i) {
      el.classList.add('reveal');
      if (g[1]) el.classList.add(g[1]);
      el.style.setProperty('--d', (Math.min(i, 6) * 0.09) + 's');
      els.push(el);
    });
  });
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // lightbox voor trapmodellen en realisaties
  document.querySelectorAll('.trap-grid img').forEach(function (img) {
    var w = document.createElement('div');
    w.className = 'zoomable';
    img.parentNode.insertBefore(w, img);
    w.appendChild(img);
  });
  var lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = '<button type="button" aria-label="Sluiten">&times;</button><img alt="">';
  document.body.appendChild(lb);
  function open(src) { lb.querySelector('img').src = src; lb.classList.add('open'); }
  function close() { lb.classList.remove('open'); }
  lb.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  document.addEventListener('click', function (e) {
    var z = e.target.closest('.zoomable');
    if (z) { open(z.querySelector('img').src); return; }
    var c = e.target.closest('.card');
    if (c) {
      var m = (c.querySelector('.card-image').style.backgroundImage || '').match(/url\(["']?(.*?)["']?\)/);
      if (m) open(m[1]);
    }
  });
})();
