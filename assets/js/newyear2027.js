/**
 * UNLOST — Obsidian Motion, Multi-Photo Carousels, Wordmark Normalization & Scroll Reveal
 */

(function () {
  function enforceDarkTheme() {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.documentElement.classList.add('dark');
    try {
      localStorage.setItem('unlost_theme', 'dark');
    } catch (_e) {}
  }

  function initStickyNavShadow() {
    const nav = document.querySelector('.site-nav');
    if (!nav) return;

    let scrolled = null;
    let ticking = false;
    const update = () => {
      ticking = false;
      const next = (window.scrollY || window.pageYOffset || 0) > 12;
      if (next !== scrolled) {
        scrolled = next;
        nav.classList.toggle('is-scrolled', next);
      }
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  function initScrollReveal() {
    const els = Array.from(document.querySelectorAll('.reveal-on-scroll, .scroll-reveal'));
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-revealed', 'revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed', 'revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
    );

    els.forEach((el) => observer.observe(el));

    window.setTimeout(() => {
      els.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 160) {
          el.classList.add('is-revealed', 'revealed');
        }
      });
    }, 350);
  }

  function initCollegeCarousels(rootEl) {
    const scope = rootEl || document;
    const carousels = Array.from(scope.querySelectorAll('[data-college-carousel]'));

    carousels.forEach((carousel) => {
      if (carousel.getAttribute('data-carousel-bound') === 'true') return;
      carousel.setAttribute('data-carousel-bound', 'true');

      const slides = Array.from(carousel.querySelectorAll('.college-carousel-slide'));
      const dots = Array.from(carousel.querySelectorAll('.college-carousel-dot'));
      const prevBtn = carousel.querySelector('.college-carousel-prev');
      const nextBtn = carousel.querySelector('.college-carousel-next');
      const captionEl = carousel.querySelector('.college-carousel-caption');
      if (slides.length <= 1) return;

      let activeIdx = Math.max(0, slides.findIndex((s) => s.classList.contains('is-active')));

      function goTo(idx) {
        const total = slides.length;
        activeIdx = ((idx % total) + total) % total;
        slides.forEach((s, i) => {
          s.classList.toggle('is-active', i === activeIdx);
          s.setAttribute('aria-hidden', String(i !== activeIdx));
        });
        dots.forEach((d, i) => {
          d.classList.toggle('is-active', i === activeIdx);
          d.setAttribute('aria-selected', String(i === activeIdx));
        });
        const label = slides[activeIdx].getAttribute('data-caption');
        if (captionEl && label) captionEl.textContent = label;
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          goTo(activeIdx - 1);
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          goTo(activeIdx + 1);
        });
      }
      dots.forEach((dot, i) => {
        dot.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          goTo(i);
        });
      });

      goTo(activeIdx);
    });
  }

  function ensureWordmarks() {
    document.querySelectorAll('.unlost-logo').forEach((anchor) => {
      if (anchor.querySelector('.unlost-logo-img')) return;
      anchor.innerHTML =
        '<img class="unlost-logo-img" src="./assets/unlost-logo-white.svg" alt="Unlost" width="1100" height="315">';
    });
  }

  window.UnlostTheme = {
    get: () => 'dark',
    set: enforceDarkTheme,
    toggle: enforceDarkTheme,
  };

  window.UnlostCarousels = {
    init: initCollegeCarousels,
  };

  window.UnlostAtmosphere = {
    pulse() {},
  };

  function boot() {
    enforceDarkTheme();
    ensureWordmarks();
    initStickyNavShadow();
    initScrollReveal();
    initCollegeCarousels(document);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
