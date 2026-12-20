/* ============================================================
   UNLOST — Login-first gate
   Public: landing, about, contact, legal, auth pages.
   Everything else requires a signed-in Supabase session
   (window.UnlostAuth from /src/supabase-auth.ts). Visitors who
   open a gated page — or tap a link to one — are sent to
   login.html?redirect=<page>, which the existing login and
   register flows already honour after sign-in.

   Note: this is a client-side UX gate on a static site, not a
   security boundary. Real protection for user data lives in
   Supabase Auth + Row Level Security.
   ============================================================ */
(function () {
  'use strict';

  var PUBLIC_PAGES = [
    '', 'index.html', 'about.html', 'contact.html',
    'privacy-policy.html', 'terms.html',
    'login.html', 'register.html',
    'forgot-password.html', 'reset-password.html'
  ];

  var GATED_PAGES = [
    'dashboard.html', 'onboarding.html', 'survey.html', 'guidance.html',
    'career-explorer.html', 'career-details.html',
    'colleges.html', 'college-details.html',
    'scholarships.html', 'scholarship-details.html',
    'roadmaps.html', 'roadmap-details.html',
    'entrance-exams.html', 'exam-details.html',
    'skill-development.html', 'aptitude-test.html', 'ask-unlost.html',
    'saved-items.html', 'progress.html', 'profile.html', 'settings.html'
  ];

  function currentPage() {
    var file = window.location.pathname.split('/').pop() || '';
    return file.toLowerCase();
  }

  function loginUrlFor(target) {
    return './login.html?redirect=' + encodeURIComponent(target);
  }

  var page = currentPage();
  var isGated = GATED_PAGES.indexOf(page) !== -1;

  // Hide gated content immediately so it never flashes before the check.
  if (isGated) document.documentElement.classList.add('auth-checking');

  function reveal() {
    document.documentElement.classList.remove('auth-checking');
  }

  function redirectToLogin() {
    var target = page + window.location.search;
    window.location.replace(loginUrlFor(target));
  }

  // On public pages, point feature links at login first (with a way back).
  function lockFeatureLinks() {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      var match = href.match(/^\.?\/?([a-z0-9-]+\.html)(\?[^#]*)?(#.*)?$/i);
      if (!match) return;
      if (GATED_PAGES.indexOf(match[1].toLowerCase()) === -1) return;
      a.setAttribute('data-locked-target', href);
      a.setAttribute('href', loginUrlFor(match[1] + (match[2] || '')));
      a.classList.add('locked-link');
      if (!a.getAttribute('title')) a.setAttribute('title', 'Login required');
    });
  }

  function waitForAuth(deadline) {
    return new Promise(function (resolve) {
      (function poll() {
        if (window.UnlostAuth) return resolve(window.UnlostAuth);
        if (Date.now() > deadline) return resolve(null);
        setTimeout(poll, 60);
      })();
    });
  }

  function check() {
    // Give the Supabase session restore a generous window; a signed-in
    // student on a slow connection must not be bounced to login.
    waitForAuth(Date.now() + 8000).then(function (auth) {
      if (!auth) {
        // Auth module never loaded: fail closed on gated pages.
        if (isGated) redirectToLogin();
        else lockFeatureLinks();
        return;
      }
      var settled = false;
      var timer = setTimeout(function () {
        if (settled) return;
        settled = true;
        if (auth.isAuthenticated()) reveal();
        else if (isGated) redirectToLogin();
        else lockFeatureLinks();
      }, 12000);

      auth.ready().then(function () {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (auth.isAuthenticated()) reveal();
        else if (isGated) redirectToLogin();
        else lockFeatureLinks();
      }).catch(function () {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (auth.isAuthenticated()) reveal();
        else if (isGated) redirectToLogin();
        else lockFeatureLinks();
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', check);
  } else {
    check();
  }
})();
