/* ============================================================
   UNLOST — premium motion, cheap by design
   Scroll-reveal (once, transform/opacity), animated stat
   counters, subtle desktop card tilt. Mobile gets a gentle
   fade only; prefers-reduced-motion disables everything.
   No backdrop-filter, no infinite animations added here.
   ============================================================ */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var coarse = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  function initReveal() {
    var els = document.querySelectorAll(
      '.landing-section .section-header, .teaser-card, .iit-card, .charcoal-card, ' +
      '.career-visual-card, .college-visual-card, .how-step-card, .opportunity-card, .preview-card'
    );
    if (!els.length) return;
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-revealed'); });
      return;
    }
    els.forEach(function (el, i) {
      el.classList.add('reveal-item');
      el.style.transitionDelay = coarse ? '0ms' : ((i % 4) * 70) + 'ms';
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-revealed');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) { io.observe(el); });
    // Safety: never leave content hidden
    setTimeout(function () {
      els.forEach(function (el) { el.classList.add('is-revealed'); });
    }, 3500);
  }

  function initCounters() {
    var counters = document.querySelectorAll('[data-count-to]');
    if (!counters.length) return;
    function run(el) {
      var target = parseInt(el.getAttribute('data-count-to'), 10) || 0;
      var suffix = el.getAttribute('data-count-suffix') || '';
      if (reduced) { el.textContent = target + suffix; return; }
      var start = null, dur = 1100;
      function tick(ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    if (!('IntersectionObserver' in window)) { counters.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { io.observe(el); });
  }

  function initTilt() {
    if (reduced || coarse || window.innerWidth < 900) return;
    document.querySelectorAll('.teaser-card, .iit-card').forEach(function (card) {
      var raf = null;
      card.addEventListener('pointermove', function (e) {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = null;
          var r = card.getBoundingClientRect();
          var x = (e.clientX - r.left) / r.width - 0.5;
          var y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = 'translateY(-7px) perspective(900px) rotateX(' +
            (-y * 4).toFixed(2) + 'deg) rotateY(' + (x * 4).toFixed(2) + 'deg)';
        });
      });
      card.addEventListener('pointerleave', function () { card.style.transform = ''; });
    });
  }

  function init() { initReveal(); initCounters(); initTilt(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  // Re-run reveal for dynamically rendered grids (colleges/careers)
  window.UnlostMotion = { refresh: function () { initReveal(); } };
})();
