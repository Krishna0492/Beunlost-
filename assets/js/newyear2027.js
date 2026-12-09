/**
 * UNLOST — Monochromatic Atmosphere, Auto-Keyed Logo Transparency
 * & Semicircular Frosted-Glass Hero Orbit Physics (rAF Scroll Parallax + Sway)
 * Fully respects prefers-reduced-motion and pauses when tab is hidden.
 */

(function () {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const isCoarsePointer =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(hover: none), (pointer: coarse)').matches;

  function initCountdown() {
    const containers = document.querySelectorAll('[data-ny2027-countdown]');
    if (!containers.length) return;

    const targetTime = new Date(2027, 0, 1, 0, 0, 0).getTime();

    const update = () => {
      const now = Date.now();
      const diff = targetTime - now;

      containers.forEach((root) => {
        const labelEl = root.querySelector('[data-cd-label]');
        const daysEl = root.querySelector('[data-cd-days]');
        const hoursEl = root.querySelector('[data-cd-hours]');
        const minsEl = root.querySelector('[data-cd-mins]');
        const secsEl = root.querySelector('[data-cd-secs]');

        if (diff <= 0) {
          if (labelEl) labelEl.textContent = 'WELCOME TO 2027 — A NEW DIRECTION BEGINS';
          if (daysEl) daysEl.textContent = '20';
          if (hoursEl) hoursEl.textContent = '27';
          if (minsEl) minsEl.textContent = '00';
          if (secsEl) secsEl.textContent = '00';
          return;
        }

        const totalSec = Math.floor(diff / 1000);
        const days = Math.floor(totalSec / 86400);
        const hours = Math.floor((totalSec % 86400) / 3600);
        const mins = Math.floor((totalSec % 3600) / 60);
        const secs = totalSec % 60;

        if (labelEl) labelEl.textContent = 'COUNTDOWN TO NEW YEAR 2027';
        if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minsEl) minsEl.textContent = String(mins).padStart(2, '0');
        if (secsEl) secsEl.textContent = String(secs).padStart(2, '0');
      });
    };

    update();
    window.setInterval(update, 1000);
  }

  /**
   * Minimalist Monochrome Dust Canvas (Pure White & Neutral Grey Only)
   */
  function initCanvasAtmosphere() {
    if (prefersReducedMotion) return;

    let canvas = document.getElementById('ny2027-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'ny2027-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.prepend(canvas);
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const isMobile = width < 768;
    const particleCount = isMobile ? 20 : 38;
    const dust = Array.from({ length: particleCount }, (_, i) => {
      const isBright = i % 3 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: isBright ? 0.9 + Math.random() * 1.1 : 0.65 + Math.random() * 0.9,
        vy: -(0.05 + Math.random() * 0.14),
        vx: (Math.random() - 0.5) * 0.12,
        alpha: 0.12 + Math.random() * 0.28,
        phase: Math.random() * Math.PI * 2,
        speed: 0.007 + Math.random() * 0.012,
        shade: isBright ? '255, 255, 255' : '185, 185, 185'
      };
    });

    let rafId = null;
    let paused = false;

    window.UnlostAtmosphere = {
      pulse() {
        // Monochrome calm atmosphere — no colorful bursts
      }
    };

    function tick() {
      if (paused) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < dust.length; i++) {
        const p = dust[i];
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.speed;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const twinkle = 0.55 + 0.45 * Math.sin(p.phase);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.shade}, ${(p.alpha * twinkle).toFixed(3)})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        paused = true;
        if (rafId) window.cancelAnimationFrame(rafId);
      } else {
        paused = false;
        rafId = window.requestAnimationFrame(tick);
      }
    });

    rafId = window.requestAnimationFrame(tick);
  }

  /**
   * Semicircular Frosted-Glass Hero Orbit Physics:
   * - Smooth requestAnimationFrame scroll parallax shifting orbit depth
   * - Subtle desktop pointer parallax on the orbital layer
   * - Touch-friendly tap tooltip interaction on mobile
   */
  function initHeroOrbitPhysics() {
    const stage = document.getElementById('unlost-hero-orbit');
    if (!stage) return;

    const parallaxLayer = stage.querySelector('.orbit-parallax-layer');
    const slots = Array.from(stage.querySelectorAll('.orbit-badge-slot'));

    // Mobile / touch tap interaction: first tap reveals tooltip cleanly, second tap follows link
    if (isCoarsePointer && slots.length) {
      slots.forEach((slot) => {
        const link = slot.querySelector('.orbit-glass-badge');
        if (!link) return;
        link.addEventListener('click', (e) => {
          if (!slot.classList.contains('is-active')) {
            e.preventDefault();
            slots.forEach((s) => s.classList.remove('is-active'));
            slot.classList.add('is-active');
          }
        });
      });

      document.addEventListener('click', (e) => {
        if (!stage.contains(e.target)) {
          slots.forEach((s) => s.classList.remove('is-active'));
        }
      });
    }

    if (prefersReducedMotion) return;

    // Smooth rAF scroll parallax
    let targetParallax = 0;
    let currentParallax = 0;
    let scrollRafId = null;

    function animateScrollParallax() {
      const delta = targetParallax - currentParallax;
      if (Math.abs(delta) < 0.08) {
        currentParallax = targetParallax;
        stage.style.setProperty('--orbit-parallax-y', `${currentParallax.toFixed(2)}px`);
        scrollRafId = null;
        return;
      }
      currentParallax += delta * 0.14;
      stage.style.setProperty('--orbit-parallax-y', `${currentParallax.toFixed(2)}px`);
      scrollRafId = window.requestAnimationFrame(animateScrollParallax);
    }

    function onScroll() {
      const y = window.scrollY || window.pageYOffset || 0;
      const clamped = Math.min(Math.max(y, 0), 600);
      targetParallax = clamped * 0.11;
      if (!scrollRafId) {
        scrollRafId = window.requestAnimationFrame(animateScrollParallax);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Subtle pointer parallax on desktop fine pointers
    if (!isCoarsePointer && parallaxLayer) {
      let ptrRaf = null;
      const heroSection = stage.closest('.mono-hero') || stage;

      heroSection.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        const rect = heroSection.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;

        if (ptrRaf) window.cancelAnimationFrame(ptrRaf);
        ptrRaf = window.requestAnimationFrame(() => {
          parallaxLayer.style.setProperty('--orbit-ptr-x', `${(nx * -10).toFixed(2)}px`);
          parallaxLayer.style.setProperty('--orbit-ptr-y', `${(ny * -7).toFixed(2)}px`);
        });
      });

      heroSection.addEventListener('pointerleave', () => {
        if (ptrRaf) window.cancelAnimationFrame(ptrRaf);
        parallaxLayer.style.setProperty('--orbit-ptr-x', '0px');
        parallaxLayer.style.setProperty('--orbit-ptr-y', '0px');
      });
    }
  }

  /**
   * Auto-Key White Background of Unlost Wordmark PNG to True Alpha Transparency
   * Ensures crisp white wordmark in dark mode (and black in light mode) with zero box artifact.
   */
  function initUnlostLogoTransparency() {
    const logos = Array.from(document.querySelectorAll('img.unlost-logo-img'));
    if (!logos.length) return;

    let cachedTransparentUrl = null;

    function applyToAll(dataUrl) {
      logos.forEach((img) => {
        if (dataUrl) img.src = dataUrl;
        img.classList.add('is-keyed');
      });
    }

    function processLogoImage(sourceImg) {
      if (cachedTransparentUrl) {
        applyToAll(cachedTransparentUrl);
        return;
      }
      if (!sourceImg.naturalWidth || !sourceImg.naturalHeight) return;

      try {
        const w = sourceImg.naturalWidth;
        const h = sourceImg.naturalHeight;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;

        ctx.drawImage(sourceImg, 0, 0);
        const corner = ctx.getImageData(Math.min(2, w - 1), Math.min(2, h - 1), 1, 1).data;
        const hasWhiteBg = corner[3] > 240 && corner[0] > 235 && corner[1] > 235 && corner[2] > 235;

        if (!hasWhiteBg) {
          applyToAll(null);
          return;
        }

        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;
        let minX = w;
        let minY = h;
        let maxX = 0;
        let maxY = 0;

        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const idx = (y * w + x) * 4;
            const lum = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
            const alpha = lum >= 248 ? 0 : Math.min(255, Math.round((255 - lum) * 1.15));
            data[idx] = 0;
            data[idx + 1] = 0;
            data[idx + 2] = 0;
            data[idx + 3] = alpha;

            if (alpha > 12) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        if (maxX <= minX || maxY <= minY) return;
        ctx.putImageData(imageData, 0, 0);

        const pad = Math.max(4, Math.round((maxY - minY) * 0.06));
        const cropX = Math.max(0, minX - pad);
        const cropY = Math.max(0, minY - pad);
        const cropW = Math.min(w - cropX, maxX - minX + 1 + pad * 2);
        const cropH = Math.min(h - cropY, maxY - minY + 1 + pad * 2);

        const outCanvas = document.createElement('canvas');
        outCanvas.width = cropW;
        outCanvas.height = cropH;
        const outCtx = outCanvas.getContext('2d');
        if (!outCtx) return;

        outCtx.drawImage(canvas, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);
        cachedTransparentUrl = outCanvas.toDataURL('image/png');
        applyToAll(cachedTransparentUrl);
      } catch (_err) {
        // Fallback silently to CSS invert + screen blend mode
      }
    }

    const primary = logos[0];
    if (primary.complete && primary.naturalWidth > 0) {
      processLogoImage(primary);
    } else {
      primary.addEventListener('load', () => processLogoImage(primary), { once: true });
    }
  }

  function bootAtmosphere() {
    initUnlostLogoTransparency();
    initHeroOrbitPhysics();
    initCountdown();
    initCanvasAtmosphere();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootAtmosphere);
  } else {
    bootAtmosphere();
  }
})();
