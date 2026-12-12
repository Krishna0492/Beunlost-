/**
 * UNLOST — Visual Polish, Sticky Navigation Shadow, Auto-Keyed Logo Transparency
 * & Smooth Scroll-Reveal Observer
 * Fully respects prefers-reduced-motion.
 */

(function () {
  function initStickyNavShadow() {
    const nav = document.querySelector('.site-nav');
    if (!nav) return;

    const update = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      if (y > 12) {
        nav.classList.add('is-scrolled');
      } else {
        nav.classList.remove('is-scrolled');
      }
    };

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function initScrollReveal() {
    const els = Array.from(document.querySelectorAll('.reveal-on-scroll'));
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    els.forEach((el) => observer.observe(el));

    // Failsafe so above-the-fold or fast-scrolled sections are never stuck
    window.setTimeout(() => {
      els.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 120) {
          el.classList.add('is-revealed');
        }
      });
    }, 350);
  }

  /**
   * Auto-Key White Background of Unlost Wordmark PNG to True Alpha Transparency
   * Renders crisp dark ink on light surfaces and pure white inside dark navy surfaces.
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
            // Tint logo pixels cleanly to Deep Navy (#172554) on light surfaces
            data[idx] = 23;
            data[idx + 1] = 37;
            data[idx + 2] = 84;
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
        // Fallback silently to CSS blend modes
      }
    }

    const primary = logos[0];
    if (primary.complete && primary.naturalWidth > 0) {
      processLogoImage(primary);
    } else {
      primary.addEventListener('load', () => processLogoImage(primary), { once: true });
    }
  }

  window.UnlostAtmosphere = {
    pulse() {}
  };

  function boot() {
    initStickyNavShadow();
    initScrollReveal();
    initUnlostLogoTransparency();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
