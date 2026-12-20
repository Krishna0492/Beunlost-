/**
 * UNLOST — Monochrome Focus Compass & Privacy Shield Auth Emblem
 * Geometric obsidian/silver companion mounted above auth cards.
 * States:
 *  - idle: poised compass reticle
 *  - tracking: subtly rotates compass needle along email input length
 *  - covering: raises metallic privacy shield over reticle when password is hidden
 *  - peeking: lowers shield opacity so reticle verifies revealed password
 *  - happy: crisp checkmark confirmation pulse when fields validate
 *  - concerned: restrained diagonal alert stroke when error banner is active
 */

(function () {
  const MOOD_LABELS = {
    idle: 'Ready to sign in',
    tracking: 'Verifying email format',
    covering: 'Password shielded · Private',
    peeking: 'Password visible · Check spelling',
    happy: 'Credentials ready',
    concerned: 'Check highlighted field'
  };

  function buildAuthEmblemSvg() {
    return `
      <svg class="unlost-auth-emblem" viewBox="0 0 160 116" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="unlostSilverRing" x1="20" y1="10" x2="140" y2="106" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFFFFF"/>
            <stop offset="55%" stop-color="#C8CFD9"/>
            <stop offset="100%" stop-color="#6B7280"/>
          </linearGradient>
          <linearGradient id="unlostObsidianCore" x1="80" y1="18" x2="80" y2="98" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#171A22"/>
            <stop offset="100%" stop-color="#07080B"/>
          </linearGradient>
        </defs>

        <!-- Outer Architectural Compass Housing -->
        <circle cx="80" cy="58" r="44" fill="url(#unlostObsidianCore)" stroke="url(#unlostSilverRing)" stroke-width="1.6"/>
        <circle cx="80" cy="58" r="35" stroke="rgba(226,230,238,0.18)" stroke-width="1" stroke-dasharray="3 4"/>

        <!-- Cardinal Precision Ticks -->
        <line x1="80" y1="10" x2="80" y2="18" stroke="#E2E6EE" stroke-width="1.5" stroke-linecap="round"/>
        <line x1="80" y1="98" x2="80" y2="106" stroke="rgba(226,230,238,0.45)" stroke-width="1.2" stroke-linecap="round"/>
        <line x1="32" y1="58" x2="40" y2="58" stroke="rgba(226,230,238,0.45)" stroke-width="1.2" stroke-linecap="round"/>
        <line x1="120" y1="58" x2="128" y2="58" stroke="rgba(226,230,238,0.45)" stroke-width="1.2" stroke-linecap="round"/>

        <!-- Tracking Compass Needle Orbit -->
        <g class="emblem-orbit" id="emblem-orbit">
          <polygon points="80,27 86,58 80,64 74,58" fill="#FFFFFF"/>
          <polygon points="80,89 85,58 80,52 75,58" fill="rgba(200,207,217,0.38)"/>
          <circle cx="80" cy="58" r="4.2" fill="#060608" stroke="#FFFFFF" stroke-width="1.6"/>
        </g>

        <!-- Privacy Shield Overlay (Activates for Password Input) -->
        <g class="emblem-shield" id="emblem-shield" style="opacity:0; transform:scale(0.88); transform-origin:80px 58px; transition:opacity 0.24s ease, transform 0.24s ease;">
          <path d="M80 31 L101 40 V57 C101 71 91.5 81.5 80 86 C68.5 81.5 59 71 59 57 V40 L80 31 Z" fill="#101218" stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"/>
          <rect x="73" y="55" width="14" height="11" rx="2.5" fill="none" stroke="#E2E6EE" stroke-width="1.6"/>
          <path d="M76 55 V51 A4 4 0 0 1 84 51 V55" fill="none" stroke="#E2E6EE" stroke-width="1.6" stroke-linecap="round"/>
        </g>

        <!-- Validation State Badge (Bottom Right Rim) -->
        <g id="emblem-badge" style="opacity:0; transition:opacity 0.2s ease;">
          <circle cx="113" cy="86" r="10" fill="#0D0F14" stroke="#E2E6EE" stroke-width="1.4"/>
          <path id="emblem-badge-path" d="M108.5 86 L111.8 89.2 L117.5 83" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        </g>
      </svg>
    `;
  }

  function initAuthEmblem() {
    const mount = document.getElementById('auth-mascot-mount');
    if (!mount) return;

    mount.innerHTML = buildAuthEmblemSvg();

    const statusPill = document.getElementById('auth-mascot-status');
    const orbitEl = document.getElementById('emblem-orbit');
    const shieldEl = document.getElementById('emblem-shield');
    const badgeEl = document.getElementById('emblem-badge');
    const badgePath = document.getElementById('emblem-badge-path');
    const form = document.querySelector('.auth-form');
    const banner = document.getElementById('auth-status-banner');

    let currentMood = 'idle';

    function setOrbit(angleDeg) {
      if (orbitEl) {
        orbitEl.style.transform = `rotate(${angleDeg.toFixed(1)}deg)`;
      }
    }

    function setMood(mood, options) {
      const safeMood = MOOD_LABELS[mood] ? mood : 'idle';
      currentMood = safeMood;
      mount.setAttribute('data-mood', safeMood);

      if (statusPill) {
        statusPill.textContent = MOOD_LABELS[safeMood];
      }

      if (shieldEl) {
        if (safeMood === 'covering') {
          shieldEl.style.opacity = '1';
          shieldEl.style.transform = 'scale(1)';
        } else if (safeMood === 'peeking') {
          shieldEl.style.opacity = '0.35';
          shieldEl.style.transform = 'scale(0.95)';
        } else {
          shieldEl.style.opacity = '0';
          shieldEl.style.transform = 'scale(0.88)';
        }
      }

      if (badgeEl && badgePath) {
        if (safeMood === 'happy') {
          badgeEl.style.opacity = '1';
          badgePath.setAttribute('d', 'M108.5 86 L111.8 89.2 L117.5 83');
        } else if (safeMood === 'concerned') {
          badgeEl.style.opacity = '1';
          badgePath.setAttribute('d', 'M113 81.5 V86.8 M113 89.8 V90.4');
        } else {
          badgeEl.style.opacity = '0';
        }
      }

      if (safeMood === 'tracking') {
        const rawProgress = options && typeof options.progress === 'number' ? options.progress : 0;
        const clamped = Math.max(0, Math.min(1, rawProgress));
        setOrbit(-28 + clamped * 56);
      } else if (safeMood === 'peeking') {
        setOrbit(18);
      } else if (safeMood === 'concerned') {
        setOrbit(-16);
      } else {
        setOrbit(0);
      }
    }

    function isPasswordInput(input) {
      if (!input) return false;
      const id = (input.id || '').toLowerCase();
      const name = (input.name || '').toLowerCase();
      return input.type === 'password' || id.includes('password') || name.includes('password');
    }

    function syncPasswordField(input) {
      if (!input) return;
      if (input.type === 'text') {
        setMood('peeking');
      } else {
        setMood('covering');
      }
    }

    function checkFormReady() {
      if (!form) return false;
      const requiredInputs = Array.from(form.querySelectorAll('input[required]'));
      if (!requiredInputs.length) return false;
      return requiredInputs.every((inp) => {
        const v = inp.value.trim();
        if (!v) return false;
        if (inp.type === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
        if (isPasswordInput(inp)) return v.length >= 6;
        return v.length >= 2;
      });
    }

    const inputs = form ? Array.from(form.querySelectorAll('input')) : [];

    inputs.forEach((input) => {
      input.addEventListener('focus', () => {
        if (isPasswordInput(input)) {
          syncPasswordField(input);
        } else {
          const progress = Math.min(input.value.length / 28, 1);
          setMood('tracking', { progress });
        }
      });

      input.addEventListener('input', () => {
        if (isPasswordInput(input)) {
          syncPasswordField(input);
        } else {
          const progress = Math.min(input.value.length / 28, 1);
          setMood('tracking', { progress });
        }
      });

      input.addEventListener('blur', () => {
        window.setTimeout(() => {
          const stillInForm = form && form.contains(document.activeElement);
          if (!stillInForm) {
            if (banner && !banner.hidden && banner.classList.contains('auth-banner-error')) {
              setMood('concerned');
            } else if (checkFormReady()) {
              setMood('happy');
            } else {
              setMood('idle');
            }
          }
        }, 65);
      });
    });

    document.querySelectorAll('[data-toggle-password]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-toggle-password');
        const input = targetId ? document.getElementById(targetId) : null;
        if (!input) return;
        window.setTimeout(() => {
          syncPasswordField(input);
        }, 12);
      });
    });

    if (form) {
      form.addEventListener('submit', () => {
        if (checkFormReady()) {
          setMood('happy');
        } else {
          setMood('concerned');
        }
      });
    }

    if (banner && 'MutationObserver' in window) {
      const observer = new MutationObserver(() => {
        if (banner.hidden) return;
        if (banner.classList.contains('auth-banner-error')) {
          setMood('concerned');
        } else if (banner.classList.contains('auth-banner-success')) {
          setMood('happy');
        }
      });
      observer.observe(banner, { attributes: true, attributeFilter: ['class', 'hidden'] });
    }

    window.UnlostAuthMascot = {
      getMood: () => currentMood,
      setMood
    };

    setMood('idle');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAuthEmblem);
  } else {
    initAuthEmblem();
  }
})();
