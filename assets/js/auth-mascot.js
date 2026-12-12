/**
 * UNLOST — Interactive Auth Student Companion Mascot
 * Responds in real time to email/text focus & typing, password privacy gestures,
 * show/hide password toggle, validation success, and error banners.
 */

(function () {
  const MOUTH_PATHS = {
    idle: 'M134 156 Q150 168 166 156',
    tracking: 'M136 157 Q150 166 164 157',
    covering: 'M140 159 Q150 163 160 159',
    peeking: 'M139 156 Q150 166 161 156',
    happy: 'M131 153 Q150 173 169 153',
    concerned: 'M137 164 Q150 155 163 164'
  };

  const MOOD_COPY = {
    idle: {
      title: 'Ready when you are',
      hint: 'Sign in to sync your Career DNA reports, college shortlists, and roadmap milestones.'
    },
    tracking: {
      title: 'Following along',
      hint: 'Keeping an eye on your email so we can pull up your workspace cleanly.'
    },
    covering: {
      title: 'Privacy mode on',
      hint: 'Eyes covered while you type your password. Your account stays completely private.'
    },
    peeking: {
      title: 'Quick double-check',
      hint: 'Password is visible so you can verify spelling before signing in.'
    },
    happy: {
      title: 'All set to continue',
      hint: 'Everything looks good — let us head into your UNLOST journey.'
    },
    concerned: {
      title: 'Quick fix needed',
      hint: 'Check the highlighted message so we can get you signed in smoothly.'
    }
  };

  function buildMascotSvg() {
    return `
      <svg class="auth-mascot-svg" viewBox="0 0 300 260" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="unlostGlow" cx="50%" cy="45%" r="52%">
            <stop offset="0%" stop-color="#4778F5" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#4778F5" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="hoodieGrad" x1="80" y1="185" x2="220" y2="255" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#4778F5"/>
            <stop offset="100%" stop-color="#2553C9"/>
          </linearGradient>
          <linearGradient id="skinGrad" x1="110" y1="75" x2="195" y2="188" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FFE4CC"/>
            <stop offset="100%" stop-color="#F6C59E"/>
          </linearGradient>
          <linearGradient id="hairGrad" x1="95" y1="45" x2="205" y2="115" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#1E293B"/>
            <stop offset="100%" stop-color="#0F172A"/>
          </linearGradient>
        </defs>

        <!-- Soft Aura & Floating Study Motifs -->
        <circle cx="150" cy="136" r="112" fill="url(#unlostGlow)"/>
        <circle cx="48" cy="72" r="7" fill="#8BDCC5" opacity="0.85"/>
        <rect x="240" y="64" width="14" height="14" rx="4" transform="rotate(18 240 64)" fill="#FF9B85" opacity="0.85"/>
        <circle cx="248" cy="166" r="6" fill="#A78BFA" opacity="0.85"/>

        <!-- Torso / Student Hoodie -->
        <path d="M74 252 C74 206 105 186 150 186 C195 186 226 206 226 252 Z" fill="url(#hoodieGrad)"/>
        <path d="M122 188 Q150 208 178 188 L170 212 Q150 222 130 212 Z" fill="#172554" opacity="0.45"/>
        <line x1="138" y1="205" x2="136" y2="232" stroke="#FFF9F0" stroke-width="3" stroke-linecap="round"/>
        <line x1="162" y1="205" x2="164" y2="232" stroke="#FFF9F0" stroke-width="3" stroke-linecap="round"/>
        <circle cx="136" cy="234" r="3.2" fill="#8BDCC5"/>
        <circle cx="164" cy="234" r="3.2" fill="#8BDCC5"/>

        <!-- Neck -->
        <rect x="136" y="168" width="28" height="24" rx="12" fill="#EBB489"/>

        <!-- Head Group (Tilts gently while tracking) -->
        <g class="mascot-head-group" id="mascot-head-group">
          <!-- Ears -->
          <circle cx="94" cy="134" r="14" fill="#F6C59E"/>
          <circle cx="206" cy="134" r="14" fill="#F6C59E"/>
          <circle cx="94" cy="134" r="7" fill="#E7AC80"/>
          <circle cx="206" cy="134" r="7" fill="#E7AC80"/>

          <!-- Face Base -->
          <rect x="96" y="72" width="108" height="110" rx="52" fill="url(#skinGrad)"/>

          <!-- Soft Hair Cap -->
          <path d="M92 122 C90 76 115 50 152 50 C188 50 210 74 208 122 C201 98 188 86 170 86 C158 86 150 94 134 94 C114 94 100 104 92 122 Z" fill="url(#hairGrad)"/>
          <path d="M126 56 Q148 44 176 58" stroke="#4778F5" stroke-width="3" stroke-linecap="round" opacity="0.5"/>

          <!-- Eyebrows -->
          <g class="mascot-eyebrows" id="mascot-eyebrows">
            <path d="M114 111 Q125 105 136 110" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
            <path d="M164 110 Q175 105 186 111" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
          </g>

          <!-- Eye Whites -->
          <ellipse cx="126" cy="129" rx="13.5" ry="14.5" fill="#FFFFFF"/>
          <ellipse cx="174" cy="129" rx="13.5" ry="14.5" fill="#FFFFFF"/>

          <!-- Articulated Pupils -->
          <g class="mascot-pupils" id="mascot-pupils">
            <circle cx="126" cy="130" r="6.8" fill="#172554"/>
            <circle cx="128.5" cy="127.5" r="2.3" fill="#FFFFFF"/>
            <circle cx="174" cy="130" r="6.8" fill="#172554"/>
            <circle cx="176.5" cy="127.5" r="2.3" fill="#FFFFFF"/>
          </g>

          <!-- Eyelids (closed smoothly in privacy mode) -->
          <ellipse class="mascot-eyelid" cx="126" cy="129" rx="14.5" ry="15.5" fill="#F6C59E"/>
          <ellipse class="mascot-eyelid" cx="174" cy="129" rx="14.5" ry="15.5" fill="#F6C59E"/>

          <!-- Subtle Cheeks -->
          <ellipse cx="111" cy="147" rx="9" ry="5" fill="#FF9B85" opacity="0.45"/>
          <ellipse cx="189" cy="147" rx="9" ry="5" fill="#FF9B85" opacity="0.45"/>

          <!-- Minimal Nose -->
          <path d="M150 135 Q154 142 149 144" stroke="#D99B70" stroke-width="2.5" stroke-linecap="round"/>

          <!-- Expressive Mouth -->
          <path id="mascot-mouth" d="${MOUTH_PATHS.idle}" stroke="#172554" stroke-width="4" stroke-linecap="round" fill="none"/>
        </g>

        <!-- Articulated Left Hand (raises over left eye when password focused) -->
        <g class="mascot-hand-left" id="mascot-hand-left">
          <rect x="64" y="206" width="46" height="44" rx="22" fill="#F6C59E" stroke="#E0A579" stroke-width="2"/>
          <path d="M77 212 V226 M87 209 V226 M97 212 V226" stroke="#DF9F73" stroke-width="2.4" stroke-linecap="round"/>
        </g>

        <!-- Articulated Right Hand (raises over right eye when password focused) -->
        <g class="mascot-hand-right" id="mascot-hand-right">
          <rect x="190" y="206" width="46" height="44" rx="22" fill="#F6C59E" stroke="#E0A579" stroke-width="2"/>
          <path d="M203 212 V226 M213 209 V226 M223 212 V226" stroke="#DF9F73" stroke-width="2.4" stroke-linecap="round"/>
        </g>
      </svg>
    `;
  }

  function initAuthMascot() {
    const mount = document.getElementById('auth-mascot-mount');
    if (!mount) return;

    mount.innerHTML = buildMascotSvg();

    const statusEl = document.getElementById('auth-mascot-status');
    const hintEl = document.getElementById('auth-mascot-hint');
    const headGroup = document.getElementById('mascot-head-group');
    const pupilsGroup = document.getElementById('mascot-pupils');
    const mouthEl = document.getElementById('mascot-mouth');
    const form = document.querySelector('.auth-form');
    const banner = document.getElementById('auth-status-banner');

    let activeField = null;
    let currentMood = 'idle';

    function setGaze(dx, dy, headTilt) {
      if (pupilsGroup) {
        pupilsGroup.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      }
      if (headGroup) {
        headGroup.style.transform = `rotate(${headTilt.toFixed(1)}deg)`;
      }
    }

    function setMood(mood, options) {
      const safeMood = MOOD_COPY[mood] ? mood : 'idle';
      currentMood = safeMood;
      mount.setAttribute('data-mood', safeMood);

      if (mouthEl && MOUTH_PATHS[safeMood]) {
        mouthEl.setAttribute('d', MOUTH_PATHS[safeMood]);
      }

      if (statusEl) statusEl.textContent = MOOD_COPY[safeMood].title;
      if (hintEl) hintEl.textContent = MOOD_COPY[safeMood].hint;

      if (safeMood === 'idle' || safeMood === 'covering' || safeMood === 'happy' || safeMood === 'concerned') {
        setGaze(0, 0, 0);
      } else if (safeMood === 'peeking') {
        setGaze(3.5, 1.5, 1.8);
      } else if (safeMood === 'tracking' && options && typeof options.progress === 'number') {
        const clamped = Math.max(0, Math.min(1, options.progress));
        const dx = -4 + clamped * 8.5;
        const dy = 2.6;
        const tilt = -2.2 + clamped * 4.4;
        setGaze(dx, dy, tilt);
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
        activeField = input;
        if (isPasswordInput(input)) {
          syncPasswordField(input);
        } else {
          const progress = Math.min(input.value.length / 26, 1);
          setMood('tracking', { progress });
        }
      });

      input.addEventListener('input', () => {
        if (isPasswordInput(input)) {
          syncPasswordField(input);
        } else {
          const progress = Math.min(input.value.length / 26, 1);
          setMood('tracking', { progress });
        }
      });

      input.addEventListener('blur', () => {
        window.setTimeout(() => {
          const stillInForm = form && form.contains(document.activeElement);
          if (!stillInForm) {
            activeField = null;
            if (banner && !banner.hidden && banner.classList.contains('auth-banner-error')) {
              setMood('concerned');
            } else if (checkFormReady()) {
              setMood('happy');
            } else {
              setMood('idle');
            }
          }
        }, 60);
      });
    });

    // React cleanly to Show/Hide Password toggle clicks
    document.querySelectorAll('[data-toggle-password]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-toggle-password');
        const input = targetId ? document.getElementById(targetId) : null;
        if (!input) return;
        // Wait a tick for src/auth-pages.ts to update input.type
        window.setTimeout(() => {
          activeField = input;
          syncPasswordField(input);
        }, 10);
      });
    });

    // Observe error / success status banners from src/auth-pages.ts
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

    // Expose deterministic state helper for testing
    window.UnlostAuthMascot = {
      getMood: () => currentMood,
      setMood
    };

    setMood('idle');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAuthMascot);
  } else {
    initAuthMascot();
  }
})();
