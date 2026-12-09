/**
 * UNLOST — Interactive Controllers for Login, Register, Forgot Password & Reset Password Pages
 */

import UnlostAuth from './supabase-auth';

type BannerKind = 'error' | 'success' | 'info';

function showBanner(el: HTMLElement | null, kind: BannerKind, text: string): void {
  if (!el) return;
  el.className = `auth-banner auth-banner-${kind}`;
  el.textContent = text;
  el.hidden = false;
}

function hideBanner(el: HTMLElement | null): void {
  if (!el) return;
  el.hidden = true;
  el.textContent = '';
}

function wirePasswordToggles(): void {
  document.querySelectorAll<HTMLButtonElement>('[data-toggle-password]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-toggle-password');
      if (!targetId) return;
      const input = document.getElementById(targetId) as HTMLInputElement | null;
      if (!input) return;

      const isHidden = input.type === 'password';
      input.type = isHidden ? 'text' : 'password';
      btn.setAttribute('aria-pressed', isHidden ? 'true' : 'false');
      btn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
      btn.textContent = isHidden ? 'Hide' : 'Show';
    });
  });
}

function renderSetupNoticeIfNeeded(): void {
  const setupEl = document.getElementById('auth-config-notice');
  if (!setupEl) return;
  if (UnlostAuth.isConfigured()) {
    setupEl.hidden = true;
    return;
  }
  setupEl.hidden = false;
}

async function initLoginPage(): Promise<void> {
  const form = document.getElementById('unlost-login-form') as HTMLFormElement | null;
  if (!form) return;

  const emailInput = document.getElementById('login-email') as HTMLInputElement | null;
  const passwordInput = document.getElementById('login-password') as HTMLInputElement | null;
  const submitBtn = document.getElementById('login-submit-btn') as HTMLButtonElement | null;
  const googleBtn = document.getElementById('google-login-btn') as HTMLButtonElement | null;
  const banner = document.getElementById('auth-status-banner');
  const resendWrap = document.getElementById('resend-verification-wrap');
  const resendBtn = document.getElementById('resend-verification-btn') as HTMLButtonElement | null;

  const params = new URLSearchParams(window.location.search);
  const redirectTarget = UnlostAuth.sanitizeInternalRedirect(params.get('redirect'), './dashboard.html');

  // Preserve safe redirect param on Create Account link
  const createLink = document.getElementById('login-create-account-link') as HTMLAnchorElement | null;
  if (createLink && params.get('redirect')) {
    createLink.href = `./register.html?redirect=${encodeURIComponent(redirectTarget)}`;
  }

  await UnlostAuth.ready();
  renderSetupNoticeIfNeeded();

  if (UnlostAuth.isAuthenticated()) {
    window.location.replace(redirectTarget);
    return;
  }

  if (params.get('verified') === '1') {
    showBanner(banner, 'success', 'Email verified successfully. You can now log in to your UNLOST account.');
  } else if (params.get('reset') === '1') {
    showBanner(banner, 'success', 'Password updated successfully. Log in with your new password.');
  } else if (UnlostAuth.consumeExpiredNotice()) {
    showBanner(banner, 'info', 'Your previous session expired. Please log in again to continue.');
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideBanner(banner);
    if (resendWrap) resendWrap.hidden = true;

    const email = emailInput?.value || '';
    const password = passwordInput?.value || '';

    const validation = UnlostAuth.validateLoginInput(email, password);
    if (!validation.valid) {
      showBanner(banner, 'error', validation.error || 'Please check your login details.');
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'LOGGING IN…';
    }

    const res = await UnlostAuth.signIn({ email, password });
    if (res.ok) {
      showBanner(banner, 'success', res.message || 'Welcome back! Redirecting…');
      setTimeout(() => {
        window.location.href = redirectTarget;
      }, 350);
    } else {
      showBanner(banner, 'error', res.error || 'Unable to log in. Please try again.');
      if (res.needsEmailVerification && resendWrap) {
        resendWrap.hidden = false;
      }
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'LOGIN';
      }
    }
  });

  if (googleBtn) {
    googleBtn.addEventListener('click', async () => {
      hideBanner(banner);
      googleBtn.disabled = true;
      const originalText = googleBtn.getAttribute('data-label') || 'CONTINUE WITH GOOGLE';
      const labelSpan = googleBtn.querySelector('.btn-label');
      if (labelSpan) labelSpan.textContent = 'CONNECTING TO GOOGLE…';

      const res = await UnlostAuth.signInWithGoogle(redirectTarget);
      if (!res.ok) {
        showBanner(banner, 'error', res.error || 'Google sign-in is not available right now.');
        googleBtn.disabled = false;
        if (labelSpan) labelSpan.textContent = originalText;
      }
    });
  }

  if (resendBtn) {
    resendBtn.addEventListener('click', async () => {
      const email = emailInput?.value || '';
      resendBtn.disabled = true;
      resendBtn.textContent = 'Sending…';
      const res = await UnlostAuth.resendVerification(email);
      showBanner(banner, res.ok ? 'success' : 'error', res.ok ? (res.message || 'Verification email sent.') : (res.error || 'Could not resend email.'));
      resendBtn.disabled = false;
      resendBtn.textContent = 'Resend Verification Email';
    });
  }
}

async function initRegisterPage(): Promise<void> {
  const form = document.getElementById('unlost-register-form') as HTMLFormElement | null;
  if (!form) return;

  const fullNameInput = document.getElementById('reg-fullname') as HTMLInputElement | null;
  const emailInput = document.getElementById('reg-email') as HTMLInputElement | null;
  const passwordInput = document.getElementById('reg-password') as HTMLInputElement | null;
  const confirmInput = document.getElementById('reg-confirm-password') as HTMLInputElement | null;
  const submitBtn = document.getElementById('register-submit-btn') as HTMLButtonElement | null;
  const banner = document.getElementById('auth-status-banner');
  const successCard = document.getElementById('register-verification-state');
  const verifyEmailTarget = document.getElementById('verify-email-target');

  const params = new URLSearchParams(window.location.search);
  const redirectTarget = UnlostAuth.sanitizeInternalRedirect(params.get('redirect'), './dashboard.html');

  await UnlostAuth.ready();
  renderSetupNoticeIfNeeded();

  if (UnlostAuth.isAuthenticated()) {
    window.location.replace(redirectTarget);
    return;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideBanner(banner);

    const fullName = fullNameInput?.value || '';
    const email = emailInput?.value || '';
    const password = passwordInput?.value || '';
    const confirmPassword = confirmInput?.value || '';

    const check = UnlostAuth.validateRegisterInput(fullName, email, password, confirmPassword);
    if (!check.valid) {
      showBanner(banner, 'error', check.error || 'Please check your registration details.');
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'CREATING ACCOUNT…';
    }

    const res = await UnlostAuth.signUp({ fullName, email, password, confirmPassword });
    if (res.ok) {
      if (res.needsEmailVerification && successCard) {
        form.hidden = true;
        if (verifyEmailTarget) verifyEmailTarget.textContent = email.trim();
        successCard.hidden = false;
        showBanner(banner, 'success', res.message || 'Account created! Please verify your email.');
      } else {
        showBanner(banner, 'success', res.message || 'Account created! Opening your dashboard…');
        setTimeout(() => {
          window.location.href = redirectTarget;
        }, 400);
      }
    } else {
      showBanner(banner, 'error', res.error || 'Could not create account.');
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Create Account';
      }
    }
  });
}

async function initForgotPasswordPage(): Promise<void> {
  const form = document.getElementById('unlost-forgot-form') as HTMLFormElement | null;
  if (!form) return;

  const emailInput = document.getElementById('forgot-email') as HTMLInputElement | null;
  const submitBtn = document.getElementById('forgot-submit-btn') as HTMLButtonElement | null;
  const banner = document.getElementById('auth-status-banner');

  await UnlostAuth.ready();
  renderSetupNoticeIfNeeded();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideBanner(banner);

    const email = (emailInput?.value || '').trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      showBanner(banner, 'error', 'Please enter a valid email address.');
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'SENDING LINK…';
    }

    const res = await UnlostAuth.sendPasswordReset(email);
    showBanner(banner, res.ok ? 'success' : 'error', res.ok ? (res.message || 'Reset link sent.') : (res.error || 'Failed to send reset link.'));

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Reset Link';
    }
  });
}

async function initResetPasswordPage(): Promise<void> {
  const form = document.getElementById('unlost-reset-form') as HTMLFormElement | null;
  if (!form) return;

  const newPassInput = document.getElementById('reset-new-password') as HTMLInputElement | null;
  const confirmPassInput = document.getElementById('reset-confirm-password') as HTMLInputElement | null;
  const submitBtn = document.getElementById('reset-submit-btn') as HTMLButtonElement | null;
  const banner = document.getElementById('auth-status-banner');
  const sessionNote = document.getElementById('reset-session-note');

  await UnlostAuth.ready();
  renderSetupNoticeIfNeeded();

  const updateSessionState = () => {
    if (!sessionNote) return;
    if (!UnlostAuth.isConfigured()) {
      sessionNote.hidden = true;
      return;
    }
    const hasSession = UnlostAuth.isAuthenticated() || UnlostAuth.isRecoverySession();
    sessionNote.hidden = hasSession;
  };

  updateSessionState();
  window.addEventListener('unlost-auth-changed', updateSessionState);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideBanner(banner);

    const password = newPassInput?.value || '';
    const confirmPassword = confirmPassInput?.value || '';

    const check = UnlostAuth.validateNewPasswordInput(password, confirmPassword);
    if (!check.valid) {
      showBanner(banner, 'error', check.error || 'Please check your new password.');
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'UPDATING PASSWORD…';
    }

    const res = await UnlostAuth.updatePassword(password, confirmPassword);
    if (res.ok) {
      showBanner(banner, 'success', res.message || 'Password updated successfully. Redirecting to login…');
      setTimeout(() => {
        window.location.href = './login.html?reset=1';
      }, 900);
    } else {
      showBanner(banner, 'error', res.error || 'Could not update password. Your reset link may have expired.');
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Update Password';
      }
    }
  });
}

function bootAuthPage(): void {
  wirePasswordToggles();
  const pageType = document.body.getAttribute('data-auth-page');
  if (pageType === 'login') {
    void initLoginPage();
  } else if (pageType === 'register') {
    void initRegisterPage();
  } else if (pageType === 'forgot-password') {
    void initForgotPasswordPage();
  } else if (pageType === 'reset-password') {
    void initResetPasswordPage();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootAuthPage);
} else {
  bootAuthPage();
}
