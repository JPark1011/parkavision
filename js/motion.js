// =========================================================
// MOTION.JS - the scroll animations for both pages.
//   1. Reveal: things fade up as they scroll into view
//   2. Counters: numbers count up when visible
//   3. Nav: highlights the link for the section you're in
//   4. Bus: drives along the road as you scroll, wheels turn
//   5. Marquee (Play page): big text slides sideways as you scroll
// If someone has "reduce motion" turned on, nothing here moves.
// =========================================================
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;

  // ---------- 1. Reveal on scroll ----------
  var reveals = document.querySelectorAll('.reveal');
  // Stagger items that share a parent (cards in a row, list items)
  var seen = new Map();
  reveals.forEach(function (el) {
    if (el.style.getPropertyValue('--d')) return;
    var n = seen.get(el.parentNode) || 0;
    el.style.setProperty('--d', (n * 90) + 'ms');
    seen.set(el.parentNode, n + 1);
  });
  if (reduce || !hasIO) {
    reveals.forEach(function (el) { el.classList.add('in'); });
  } else {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { revealIO.observe(el); });
  }

  // ---------- 2. Counters ----------
  var counters = document.querySelectorAll('.count');
  function fmt(n, dec) {
    return n.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }
  function runCounter(el) {
    var to = parseFloat(el.dataset.to);
    var dec = parseInt(el.dataset.dec || '0', 10);
    var pre = el.dataset.prefix || '';
    var suf = el.dataset.suffix || '';
    var start = null, dur = 1300;
    function step(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + fmt(to * eased, dec) + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (!reduce && hasIO) {
    // Start each number at zero so it can count up (the real value is in the HTML as a fallback)
    counters.forEach(function (el) {
      el.textContent = (el.dataset.prefix || '') + fmt(0, parseInt(el.dataset.dec || '0', 10)) + (el.dataset.suffix || '');
    });
    var countIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { runCounter(e.target); countIO.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { countIO.observe(el); });
  }

  // ---------- 3. Highlight the current section in the nav ----------
  var links = {};
  document.querySelectorAll('.nav-links a[href^="#"]').forEach(function (a) {
    links[a.getAttribute('href').slice(1)] = a;
  });
  if (hasIO) {
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].classList.toggle('current', k === e.target.id); });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    Object.keys(links).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) navIO.observe(sec);
    });
  }

  // ---------- 4. Bus on the road + 5. Marquee ----------
  if (reduce) return;
  var road = document.querySelector('.road');
  var bus = document.querySelector('.bus');
  var trail = document.querySelector('.road-trail');
  var wheels = document.querySelectorAll('[data-wheel]');
  var track = document.querySelector('.marquee-track');
  var ticking = false;

  function update() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;

    if (road && bus) {
      var travel = Math.max(road.clientWidth - bus.offsetWidth - 22, 0); // leave room for the stop sign
      var x = p * travel;
      bus.style.transform = 'translate3d(' + x + 'px,0,0)';
      if (trail) trail.style.width = (x + bus.offsetWidth * 0.5) + 'px';
      var deg = x * 3.2;
      wheels.forEach(function (w) { w.style.transform = 'rotate(' + deg + 'deg)'; });
    }
    if (track) {
      var half = track.scrollWidth / 4; // the text is repeated 4 times
      var off = (y * 0.45) % half;
      track.style.transform = 'translate3d(' + (-off) + 'px,0,0)';
    }
  }
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();
