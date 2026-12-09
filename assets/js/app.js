/**
 * UNLOST — Global Application Utilities, Open Navigation & Local Student Store
 * All student bookmarks, preferences, and progress stay locally in your browser.
 */

const BOOKMARKS_STORAGE_KEY = 'unlost_student_bookmarks';
const ONBOARDING_STORAGE_KEY = 'unlost_student_profile';
const SCHOLARSHIP_STATUS_KEY = 'unlost_scholarship_status';

window.UnlostApp = {
  init() {
    this.initMobileNav();
    this.initScrollAnimations();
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
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal-on-scroll, .scroll-reveal').forEach(el => {
        el.classList.add('is-revealed', 'revealed');
      });
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    document.querySelectorAll('.reveal-on-scroll, .scroll-reveal').forEach(el => observer.observe(el));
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
      this.showToast('Saved locally in this browser');
    }
    this.saveBookmarks(b);
    return isNowSaved;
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
      toast.style.background = 'rgba(11, 17, 34, 0.96)';
      toast.style.color = '#f8fafc';
      toast.style.border = '1px solid rgba(223, 194, 134, 0.45)';
      toast.style.borderRadius = '10px';
      toast.style.padding = '12px 18px';
      toast.style.fontSize = '0.88rem';
      toast.style.zIndex = '9999';
      toast.style.boxShadow = '0 14px 36px rgba(0,0,0,0.65)';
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
