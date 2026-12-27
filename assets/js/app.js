/**
 * UNLOST — Global Application Utilities, Open Navigation & Local Student Store
 * All student bookmarks, preferences, and progress stay locally in your browser.
 */

const BOOKMARKS_STORAGE_KEY = 'unlost_student_bookmarks';
const ONBOARDING_STORAGE_KEY = 'unlost_student_profile';
const SCHOLARSHIP_STATUS_KEY = 'unlost_scholarship_status';
const REVIEWED_ROADMAPS_KEY = 'unlost_reviewed_roadmaps';
const SELECTED_ROADMAP_KEY = 'unlost_selected_roadmap';

window.UnlostApp = {
  init() {
    this.normalizeBrandMarks();
    this.initMobileNav();
    this.initScrollAnimations();
  },

  normalizeBrandMarks() {
    // Render crisp "Un" (metallic silver) + "lost" (white) wordmark everywhere without white image boxes
    document.querySelectorAll('.unlost-logo').forEach((anchor) => {
      if (anchor.querySelector('.unlost-logo-img')) return;
      anchor.innerHTML =
        '<img class="unlost-logo-img" src="./assets/unlost-logo-white.svg" alt="Unlost" width="1100" height="315">';
    });
  },

  getReviewedRoadmaps() {
    try {
      const raw = localStorage.getItem(REVIEWED_ROADMAPS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  },

  markRoadmapReviewed(roadmapId) {
    if (!roadmapId) return [];
    const list = this.getReviewedRoadmaps();
    if (!list.includes(roadmapId)) {
      list.push(roadmapId);
      try {
        localStorage.setItem(REVIEWED_ROADMAPS_KEY, JSON.stringify(list));
      } catch (e) {}
    }
    this.setSelectedRoadmapId(roadmapId);
    return list;
  },

  isRoadmapReviewed(roadmapId) {
    if (!roadmapId) return false;
    return this.getReviewedRoadmaps().includes(roadmapId);
  },

  getSelectedRoadmapId() {
    try {
      return localStorage.getItem(SELECTED_ROADMAP_KEY) || '';
    } catch (e) {
      return '';
    }
  },

  setSelectedRoadmapId(roadmapId) {
    if (!roadmapId) return;
    try {
      localStorage.setItem(SELECTED_ROADMAP_KEY, roadmapId);
    } catch (e) {}
  },

  escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  },

  initScrollAnimations() {
    const elements = Array.from(document.querySelectorAll('.reveal-on-scroll, .scroll-reveal'));
    if (!elements.length) return;

    const reveal = (el) => {
      el.classList.add('is-revealed', 'revealed');
    };

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      elements.forEach(reveal);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          reveal(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -16px 0px' });

    const viewportH = window.innerHeight || 800;
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportH * 1.05 && rect.bottom > -40) {
        reveal(el);
      } else {
        observer.observe(el);
      }
    });

    // Failsafe: ensure no element stays stuck unrevealed on fast mobile scrolls
    window.setTimeout(() => {
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < (window.innerHeight || 800) * 1.2) {
          reveal(el);
        }
      });
    }, 900);
  },

  initMobileNav() {
    document.addEventListener('click', (e) => {
      const toggleBtn = e.target.closest('.menu-toggle');
      const navLinks = document.querySelector('.nav-links');
      if (toggleBtn && navLinks) {
        const isOpen = navLinks.classList.toggle('mobile-open');
        toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        return;
      }
      if (navLinks && navLinks.classList.contains('mobile-open') && e.target.closest('.nav-link')) {
        navLinks.classList.remove('mobile-open');
      }
    });
  },

  getBookmarks() {
    try {
      const data = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        return {
          careers: Array.isArray(parsed.careers) ? parsed.careers : [],
          roadmaps: Array.isArray(parsed.roadmaps) ? parsed.roadmaps : [],
          colleges: Array.isArray(parsed.colleges) ? parsed.colleges : [],
          exams: Array.isArray(parsed.exams) ? parsed.exams : [],
          skills: Array.isArray(parsed.skills) ? parsed.skills : [],
          scholarships: Array.isArray(parsed.scholarships) ? parsed.scholarships : []
        };
      }
    } catch (e) {}
    return { careers: [], roadmaps: [], colleges: [], exams: [], skills: [], scholarships: [] };
  },

  saveBookmarks(bookmarks) {
    try {
      localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarks));
    } catch (e) {}
  },

  isSaved(type, id) {
    const b = this.getBookmarks();
    return Array.isArray(b[type]) && b[type].includes(id);
  },

  toggleBookmark(type, id) {
    const isAuthed = Boolean(window.UnlostAuth && window.UnlostAuth.isAuthenticated());
    const b = this.getBookmarks();
    if (!Array.isArray(b[type])) b[type] = [];

    const index = b[type].indexOf(id);
    let isNowSaved = false;
    if (index > -1) {
      b[type].splice(index, 1);
      isNowSaved = false;
      this.showToast('Removed from Saved Items');
    } else {
      b[type].push(id);
      isNowSaved = true;
      this.showToast(
        isAuthed
          ? 'Saved & synced to your UNLOST account'
          : 'Saved locally · Sign in anytime to sync across devices'
      );
    }
    this.saveBookmarks(b);
    if (isAuthed && window.UnlostAuth && typeof window.UnlostAuth.saveWorkspaceItemsToCloud === 'function') {
      void window.UnlostAuth.saveWorkspaceItemsToCloud();
    }
    return isNowSaved;
  },

  showAuthPrompt(title, description) {
    let prompt = document.getElementById('unlost-save-prompt');
    if (prompt) prompt.remove();

    const currentFile = (window.location.pathname.split('/').pop() || 'index.html') + (window.location.search || '');
    const loginHref = `./login.html?redirect=${encodeURIComponent(currentFile)}`;
    const registerHref = `./register.html?redirect=${encodeURIComponent(currentFile)}`;

    prompt = document.createElement('div');
    prompt.id = 'unlost-save-prompt';
    prompt.className = 'unlost-save-prompt';
    prompt.setAttribute('role', 'dialog');
    prompt.setAttribute('aria-label', title);

    const titleEl = document.createElement('div');
    titleEl.className = 'unlost-save-prompt-title';
    titleEl.textContent = title;

    const textEl = document.createElement('div');
    textEl.className = 'unlost-save-prompt-text';
    textEl.textContent = description;

    const actionsEl = document.createElement('div');
    actionsEl.className = 'unlost-save-prompt-actions';

    const loginBtn = document.createElement('a');
    loginBtn.href = loginHref;
    loginBtn.className = 'btn btn-ny-cta btn-sm';
    loginBtn.textContent = 'Login';

    const regBtn = document.createElement('a');
    regBtn.href = registerHref;
    regBtn.className = 'btn btn-outline btn-sm';
    regBtn.textContent = 'Create Account';

    const dismissBtn = document.createElement('button');
    dismissBtn.type = 'button';
    dismissBtn.className = 'btn btn-ghost btn-sm';
    dismissBtn.textContent = 'Not now';
    dismissBtn.addEventListener('click', () => prompt.remove());

    actionsEl.appendChild(loginBtn);
    actionsEl.appendChild(regBtn);
    actionsEl.appendChild(dismissBtn);

    prompt.appendChild(titleEl);
    prompt.appendChild(textEl);
    prompt.appendChild(actionsEl);
    document.body.appendChild(prompt);

    clearTimeout(this._promptTimeout);
    this._promptTimeout = setTimeout(() => {
      if (prompt && prompt.parentNode) prompt.remove();
    }, 9000);
  },

  getScholarshipStatuses() {
    try {
      const raw = localStorage.getItem(SCHOLARSHIP_STATUS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  },

  setScholarshipStatus(scholarshipId, status) {
    const statuses = this.getScholarshipStatuses();
    statuses[scholarshipId] = status;
    try {
      localStorage.setItem(SCHOLARSHIP_STATUS_KEY, JSON.stringify(statuses));
    } catch (e) {}
    if (window.UnlostAuth && window.UnlostAuth.isAuthenticated() && typeof window.UnlostAuth.saveWorkspaceItemsToCloud === 'function') {
      void window.UnlostAuth.saveWorkspaceItemsToCloud();
    }
    this.showToast(`Scholarship status updated: ${status}`);
  },

  getStudentProfile() {
    try {
      const data = localStorage.getItem(ONBOARDING_STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        return {
          fullName: '',
          email: '',
          educationLevel: '',
          currentClass: '',
          city: '',
          state: '',
          country: 'India',
          board: '',
          stream: '',
          subjects: '',
          class10Marks: '',
          class12Marks: '',
          graduationMarks: '',
          graduationDegree: '',
          preferredDegree: '',
          preferredLocation: '',
          familyIncomeRange: '',
          educationBudget: '',
          needsScholarship: '',
          needsHostel: '',
          interests: [],
          careerGoals: [],
          learningStyle: '',
          weeklyGoalHours: 10,
          ...parsed
        };
      }
    } catch (e) {}

    return {
      fullName: '',
      email: '',
      educationLevel: '',
      currentClass: '',
      city: '',
      state: '',
      country: 'India',
      board: '',
      stream: '',
      subjects: '',
      class10Marks: '',
      class12Marks: '',
      graduationMarks: '',
      graduationDegree: '',
      preferredDegree: '',
      preferredLocation: '',
      familyIncomeRange: '',
      educationBudget: '',
      needsScholarship: '',
      needsHostel: '',
      interests: [],
      careerGoals: [],
      learningStyle: '',
      weeklyGoalHours: 10
    };
  },

  saveStudentProfile(profile) {
    try {
      localStorage.setItem(ONBOARDING_STORAGE_KEY, JSON.stringify(profile));
    } catch (e) {}
    if (window.UnlostAuth && window.UnlostAuth.isAuthenticated() && typeof window.UnlostAuth.saveProfileToCloud === 'function') {
      void window.UnlostAuth.saveProfileToCloud(profile);
    }
  },

  getProfileCompletion(profile) {
    const p = profile || this.getStudentProfile();
    const coreFields = [
      p.fullName,
      p.educationLevel,
      p.state,
      p.city,
      p.board || p.graduationDegree,
      p.stream || p.preferredDegree,
      p.familyIncomeRange,
      p.educationBudget,
      p.needsScholarship
    ];
    const filled = coreFields.filter(v => v && String(v).trim().length > 0).length;
    return Math.round((filled / coreFields.length) * 100);
  },

  showToast(message) {
    let toast = document.getElementById('unlost-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'unlost-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.style.position = 'fixed';
      toast.style.bottom = '24px';
      toast.style.right = '24px';
      toast.style.background = '#111318';
      toast.style.color = '#ffffff';
      toast.style.border = '1px solid rgba(212, 218, 227, 0.24)';
      toast.style.borderRadius = '12px';
      toast.style.padding = '12px 18px';
      toast.style.fontSize = '0.88rem';
      toast.style.fontWeight = '600';
      toast.style.zIndex = '9999';
      toast.style.boxShadow = '0 18px 42px rgba(0, 0, 0, 0.65)';
      toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      toast.style.transform = 'translateY(10px)';
      toast.style.opacity = '0';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';

    clearTimeout(this._toastTimeout);
    this._toastTimeout = setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
    }, 2800);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.UnlostApp.init();
});

// Footer year stays current
(function(){var y=new Date().getFullYear();document.querySelectorAll('[data-current-year]').forEach(function(e){e.textContent=y;});})();

/* Liquid-glass scroll progress: fill = scroll progress, full at end,
   drains on scroll up. rAF + passive listener, transform only. */
(function () {
  function init() {
    if (document.querySelector('.unlost-scroll-liquid')) return;
    var tube = document.createElement('div');
    tube.className = 'unlost-scroll-liquid';
    tube.setAttribute('aria-hidden', 'true');
    tube.innerHTML = '<div class="unlost-scroll-liquid-fill"><div class="unlost-scroll-liquid-bubbles"></div></div>';
    document.body.appendChild(tube);
    var fill = tube.querySelector('.unlost-scroll-liquid-fill');
    var ticking = false;
    function update() {
      ticking = false;
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      if (max <= 4) { tube.classList.remove('is-visible'); fill.style.transform = 'scaleY(0)'; return; }
      var p = Math.min(1, Math.max(0, window.scrollY / max));
      fill.style.transform = 'scaleY(' + p.toFixed(4) + ')';
      tube.classList.add('is-visible');
    }
    function request() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request, { passive: true });
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
