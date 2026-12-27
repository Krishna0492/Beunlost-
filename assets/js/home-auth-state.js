/* UNLOST homepage auth state.
   Logged-out: create-account / login CTAs (default HTML).
   Logged-in: welcome + dashboard CTAs, no "Create free account" anywhere.
   Listens to supabase-auth.ts ('unlost-auth-changed') and also polls
   window.UnlostAuth so a restored session is picked up even if the
   event fired before this script loaded. */
(function () {
  'use strict';
  if (!document.body || !document.body.classList.contains('unlost-home-page')) return;

  function firstName(user) {
    var name = '';
    try {
      var profile = JSON.parse(localStorage.getItem('unlost_student_profile') || '{}');
      name = profile.fullName || '';
    } catch (e) { /* ignore */ }
    if (!name && user) {
      var meta = user.user_metadata || {};
      name = meta.full_name || meta.name || (user.email ? user.email.split('@')[0] : '');
    }
    return String(name || '').trim().split(/\s+/)[0] || 'Student';
  }

  function setText(sel, text) {
    var el = document.querySelector(sel);
    if (el) el.textContent = text;
    return el;
  }
  function setLink(sel, href, text) {
    var el = document.querySelector(sel);
    if (el) { el.setAttribute('href', href); if (text) el.textContent = text; }
    return el;
  }

  var applied = null;
  function apply(authenticated, user) {
    if (applied === authenticated && !authenticated) return;
    applied = authenticated;
    document.documentElement.classList.toggle('unlost-logged-in', authenticated);
    if (!authenticated) return; // default HTML is already the logged-out view

    var name = firstName(user);
    // Belt-and-braces: nav must read Logout when logged in (supabase-auth
    // normally does this; this covers any init race on the homepage).
    document.querySelectorAll('.nav-auth-slot').forEach(function (slot) {
      slot.textContent = '';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-ghost btn-nav-auth btn-nav-logout';
      btn.textContent = 'Logout';
      btn.addEventListener('click', function () {
        if (window.UnlostAuth && window.UnlostAuth.signOut) window.UnlostAuth.signOut();
      });
      slot.appendChild(btn);
    });
    setLink('[data-auth-nav-cta]', './dashboard.html', 'My Dashboard');
    setLink('[data-auth-hero-primary]', './dashboard.html', 'Go to my dashboard →');
    setLink('[data-auth-hero-secondary]', './survey.html', 'Career DNA survey');
    setText('[data-auth-hero-note]',
      'Welcome back, ' + name + '! You are logged in — your careers, colleges, roadmaps, scholarships and dashboard are unlocked.');
    setText('[data-auth-inside-title]', 'Welcome back, ' + name + '. Everything is unlocked for you.');
    document.querySelectorAll('[data-auth-lock]').forEach(function (el) {
      if (el.hasAttribute('data-auth-pdf-lock')) return;
      el.textContent = 'Open →';
    });
    setLink('[data-auth-pdf-card]', './dashboard.html');
    setText('[data-auth-pdf-lock]', 'Open my report →');
    setText('[data-auth-bottom-title]', 'Continue where you left off, ' + name + '.');
    setText('[data-auth-bottom-copy]',
      'Open your dashboard to see your Career DNA report, saved colleges, scholarships and roadmap progress.');
    setLink('[data-auth-bottom-cta]', './dashboard.html', 'Open my dashboard →');
    setText('[data-auth-footer-copy]',
      'You are logged in. Your Career DNA report, shortlists and roadmap progress are saved in your dashboard.');
  }

  window.addEventListener('unlost-auth-changed', function (ev) {
    var d = ev.detail || {};
    apply(Boolean(d.isAuthenticated), d.user || null);
  });

  // Poll for a restored session (auth module may init before/after us).
  var tries = 0;
  var timer = setInterval(function () {
    tries += 1;
    var auth = window.UnlostAuth;
    if (auth && typeof auth.isAuthenticated === 'function' && auth.isAuthenticated()) {
      apply(true, typeof auth.getUser === 'function' ? auth.getUser() : null);
      clearInterval(timer);
    } else if (tries > 100) {
      clearInterval(timer); // ~10s: stay on logged-out view
    }
  }, 100);
})();
