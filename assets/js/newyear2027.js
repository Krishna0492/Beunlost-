/**
 * UNLOST — New Year 2027 Atmosphere & Live Countdown Engine
 * Renders subtle, lightweight midnight fireworks, drifting champagne-gold dust,
 * and faint silver sparkles on a non-obstructive background canvas.
 * Fully respects prefers-reduced-motion and pauses when tab is hidden.
 */

(function () {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

    // 1. Subtle falling champagne-gold dust & floating silver sparkles
    const particleCount = isMobile ? 28 : 54;
    const dust = Array.from({ length: particleCount }, (_, i) => {
      const isGold = i % 2 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: isGold ? 0.9 + Math.random() * 1.4 : 0.7 + Math.random() * 1.1,
        vy: isGold ? 0.14 + Math.random() * 0.28 : -(0.06 + Math.random() * 0.14),
        vx: (Math.random() - 0.5) * 0.16,
        alpha: 0.18 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.014,
        color: isGold ? '223, 194, 134' : '212, 222, 238'
      };
    });

    // 2. Classy, sparse champagne-gold & metallic-silver firework bursts
    const bursts = [];
    const palettes = [
      ['246, 231, 193', '223, 194, 134', '186, 152, 86'],
      ['255, 255, 255', '205, 216, 232', '223, 194, 134'],
      ['235, 214, 166', '210, 220, 236', '255, 255, 255']
    ];

    function spawnFirework(x, y) {
      const palette = palettes[Math.floor(Math.random() * palettes.length)];
      const sparkCount = isMobile ? 22 : 34;
      const sparks = [];
      for (let i = 0; i < sparkCount; i++) {
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.15;
        const speed = 0.65 + Math.random() * 1.75;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.009 + Math.random() * 0.009,
          size: 1.0 + Math.random() * 1.3,
          color: palette[i % palette.length]
        });
      }
      bursts.push({ sparks, haloLife: 1, x, y });
    }

    // Launch one understated opening burst on the homepage or dashboard upper sky
    const isHome = document.body.classList.contains('ny-home-page');
    const isDashboard = document.body.classList.contains('dashboard-page');
    if (isHome || isDashboard) {
      setTimeout(() => {
        spawnFirework(width * (isHome ? 0.74 : 0.78), height * (isHome ? 0.24 : 0.18));
      }, 450);
    }

    window.UnlostAtmosphere = {
      pulse() {
        if (paused) return;
        spawnFirework(width * 0.72, height * 0.2);
      }
    };

    let lastBurstAt = performance.now();
    let burstInterval = isHome ? 3400 : 5400;
    let rafId = null;
    let paused = false;

    function tick(now) {
      if (paused) return;
      ctx.clearRect(0, 0, width, height);

      // Draw gentle drifting particles & sparkles
      for (let i = 0; i < dust.length; i++) {
        const p = dust[i];
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.speed;

        if (p.y > height + 10) {
          p.y = -10;
          p.x = Math.random() * width;
        } else if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const twinkle = 0.55 + 0.45 * Math.sin(p.phase);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${(p.alpha * twinkle).toFixed(3)})`;
        ctx.fill();
      }

      // Periodically trigger sparse, refined sky fireworks
      if (now - lastBurstAt > burstInterval) {
        lastBurstAt = now;
        burstInterval = (isHome ? 3200 : 5400) + Math.random() * 2400;
        const fx = width * (0.14 + Math.random() * 0.72);
        const fy = height * (0.12 + Math.random() * 0.34);
        spawnFirework(fx, fy);
      }

      // Render active firework bursts
      for (let b = bursts.length - 1; b >= 0; b--) {
        const burst = bursts[b];
        if (burst.haloLife > 0) {
          burst.haloLife -= 0.03;
          const grad = ctx.createRadialGradient(burst.x, burst.y, 0, burst.x, burst.y, 48);
          grad.addColorStop(0, `rgba(246, 231, 193, ${(0.16 * Math.max(0, burst.haloLife)).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(246, 231, 193, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(burst.x, burst.y, 48, 0, Math.PI * 2);
          ctx.fill();
        }

        let alive = false;
        for (let s = 0; s < burst.sparks.length; s++) {
          const sp = burst.sparks[s];
          if (sp.life <= 0) continue;
          alive = true;
          const prevX = sp.x;
          const prevY = sp.y;
          sp.vx *= 0.986;
          sp.vy = sp.vy * 0.986 + 0.016;
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.life -= sp.decay;

          const opacity = Math.max(0, sp.life * 0.75);
          ctx.strokeStyle = `rgba(${sp.color}, ${(opacity * 0.55).toFixed(3)})`;
          ctx.lineWidth = sp.size * 0.85;
          ctx.beginPath();
          ctx.moveTo(prevX, prevY);
          ctx.lineTo(sp.x, sp.y);
          ctx.stroke();

          ctx.fillStyle = `rgba(${sp.color}, ${opacity.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
          ctx.fill();
        }

        if (!alive && burst.haloLife <= 0) {
          bursts.splice(b, 1);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        paused = true;
        if (rafId) window.cancelAnimationFrame(rafId);
      } else {
        paused = false;
        lastBurstAt = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    });

    rafId = window.requestAnimationFrame(tick);
  }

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
    initCountdown();
    initCanvasAtmosphere();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootAtmosphere);
  } else {
    bootAtmosphere();
  }
})();
