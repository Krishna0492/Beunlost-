/**
 * UNLOST — Student Profile & Settings Controller
 * Persists academic & financial preferences locally in browser storage.
 */

window.UnlostProfile = {
  initProfilePage() {
    const profile = window.UnlostApp.getStudentProfile();
    this.populateProfileForm(profile);
    this.setupProfileListeners();
  },

  updateConditionalVisibility(level) {
    const class12Wrap = document.getElementById('prof-class12-wrap');
    const gradWrap = document.getElementById('prof-grad-wrap');
    if (!class12Wrap || !gradWrap) return;

    const isGrad = level === 'Undergraduate' || level === 'After Graduation';
    const has12 = level === 'After Class 12' || isGrad || !level;
    class12Wrap.style.display = has12 ? 'grid' : 'none';
    gradWrap.style.display = isGrad ? 'block' : 'none';
  },

  populateProfileForm(p) {
    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.value = val || '';
    };

    setVal('prof-name', p.fullName);
    setVal('prof-email', p.email);
    setVal('prof-city', p.city);
    setVal('prof-state', p.state);
    setVal('prof-level', p.educationLevel);
    setVal('prof-board', p.board);
    setVal('prof-stream', p.stream);
    setVal('prof-marks-10', p.class10Marks);
    setVal('prof-marks-12', p.class12Marks);
    setVal('prof-grad-marks', [p.graduationDegree, p.graduationMarks].filter(Boolean).join(' — '));
    setVal('prof-subjects', p.subjects);
    setVal('prof-preferred-degree', p.preferredDegree);
    setVal('prof-preferred-location', p.preferredLocation);
    setVal('prof-income', p.familyIncomeRange);
    setVal('prof-itr', p.itrStatus || 'ITR Available');
    setVal('prof-budget', p.educationBudget);
    setVal('prof-scholarship', p.needsScholarship || 'Yes — Helpful');
    setVal('prof-hostel', p.needsHostel || 'Open to Either');
    setVal('prof-hours', p.weeklyGoalHours || 12);

    this.updateConditionalVisibility(p.educationLevel || '');

    const nameDisplay = document.getElementById('display-profile-name');
    if (nameDisplay) nameDisplay.textContent = p.fullName || 'Student Profile';

    const initialsEl = document.getElementById('profile-avatar-initials');
    if (initialsEl) {
      if (p.fullName && p.fullName.trim()) {
        initialsEl.textContent = p.fullName.trim().split(/\s+/).slice(0, 2).map(s => s[0]).join('').toUpperCase();
      } else {
        initialsEl.textContent = 'UN';
      }
    }

    const streamDisplay = document.getElementById('display-profile-stream');
    if (streamDisplay) {
      const parts = [p.educationLevel, p.stream, p.city ? `${p.city}${p.state ? ', ' + p.state : ''}` : p.state].filter(Boolean);
      streamDisplay.textContent = parts.length ? parts.join(' • ') : 'Saved locally in your browser — no login required.';
    }

    const pct = window.UnlostApp.getProfileCompletion(p);
    const badge = document.getElementById('profile-completion-badge');
    if (badge) badge.textContent = `Profile: ${pct}% Complete`;
  },

  setupProfileListeners() {
    const levelSelect = document.getElementById('prof-level');
    if (levelSelect) {
      levelSelect.addEventListener('change', (e) => {
        this.updateConditionalVisibility(e.target.value);
      });
    }

    const form = document.getElementById('profile-edit-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const p = window.UnlostApp.getStudentProfile();
        const gradCombined = (document.getElementById('prof-grad-marks')?.value || '').trim();
        const [gradDeg, gradMark] = gradCombined.includes('—')
          ? gradCombined.split('—').map(s => s.trim())
          : [gradCombined, ''];

        const updated = {
          ...p,
          fullName: (document.getElementById('prof-name')?.value || '').trim(),
          email: (document.getElementById('prof-email')?.value || '').trim(),
          city: (document.getElementById('prof-city')?.value || '').trim(),
          state: (document.getElementById('prof-state')?.value || '').trim(),
          educationLevel: document.getElementById('prof-level')?.value || '',
          currentClass: document.getElementById('prof-level')?.value || '',
          board: (document.getElementById('prof-board')?.value || '').trim(),
          stream: (document.getElementById('prof-stream')?.value || '').trim(),
          class10Marks: (document.getElementById('prof-marks-10')?.value || '').trim(),
          class12Marks: (document.getElementById('prof-marks-12')?.value || '').trim(),
          graduationDegree: gradDeg,
          graduationMarks: gradMark,
          subjects: (document.getElementById('prof-subjects')?.value || '').trim(),
          preferredDegree: (document.getElementById('prof-preferred-degree')?.value || '').trim(),
          preferredLocation: (document.getElementById('prof-preferred-location')?.value || '').trim(),
          familyIncomeRange: document.getElementById('prof-income')?.value || '',
          itrStatus: document.getElementById('prof-itr')?.value || '',
          educationBudget: document.getElementById('prof-budget')?.value || '',
          needsScholarship: document.getElementById('prof-scholarship')?.value || '',
          needsHostel: document.getElementById('prof-hostel')?.value || '',
          weeklyGoalHours: Number(document.getElementById('prof-hours')?.value) || 12,
          onboarded: true,
          updatedAt: new Date().toISOString()
        };

        window.UnlostApp.saveStudentProfile(updated);
        this.populateProfileForm(updated);
        const isAuthed = Boolean(window.UnlostAuth && window.UnlostAuth.isAuthenticated());
        window.UnlostApp.showToast(isAuthed ? 'Student profile saved and synced to your account' : 'Student profile saved locally in this browser');
      });
    }
  },

  initSettingsPage() {
    const exportBtn = document.getElementById('export-data-btn');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const fullData = {
          profile: window.UnlostApp.getStudentProfile(),
          bookmarks: window.UnlostApp.getBookmarks(),
          scholarshipStatuses: window.UnlostApp.getScholarshipStatuses(),
          milestones: JSON.parse(localStorage.getItem('unlost_completed_milestones') || '[]'),
          skills: JSON.parse(localStorage.getItem('unlost_completed_skills') || '[]'),
          goals: JSON.parse(localStorage.getItem('unlost_weekly_goals') || '[]'),
          surveyResult: JSON.parse(localStorage.getItem('unlost_survey_result') || 'null'),
          exportedAt: new Date().toISOString()
        };
        const blob = new Blob([JSON.stringify(fullData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `UNLOST-2027-Student-Data-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        window.UnlostApp.showToast('Local student workspace exported as JSON');
      });
    }

    const clearBtn = document.getElementById('clear-data-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        const keysToClear = [
          'unlost_student_profile',
          'unlost_student_bookmarks',
          'unlost_completed_milestones',
          'unlost_completed_skills',
          'unlost_weekly_goals',
          'unlost_scholarship_status',
          'unlost_survey_result',
          'unlost_guidance_checklist'
        ];
        keysToClear.forEach(k => localStorage.removeItem(k));
        window.UnlostApp.showToast('All local workspace data cleared from this browser');
        setTimeout(() => window.location.reload(), 700);
      });
    }
  }
};
