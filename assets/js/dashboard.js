/**
 * UNLOST — Student Dashboard Controller
 * Connects to Supabase Authentication, renders the signed-out welcome gate when logged out,
 * and powers the authenticated student workspace, saved reports, and cloud-synced progress.
 */

window.UnlostDashboard = {
  _listenersBound: false,
  _savedReports: [],

  async init() {
    if (window.UnlostAuth && typeof window.UnlostAuth.ready === 'function') {
      await window.UnlostAuth.ready();
    }

    this.applyAuthState();

    if (!this._listenersBound) {
      this._listenersBound = true;
      this.setupEventListeners();
      window.addEventListener('unlost-auth-changed', () => {
        this.applyAuthState();
      });
    }
  },

  async applyAuthState() {
    const auth = window.UnlostAuth;
    const isAuthed = Boolean(auth && auth.isAuthenticated());

    const gateEl = document.getElementById('dashboard-auth-gate');
    const workspaceEl = document.getElementById('dashboard-workspace-content');
    const syncBanner = document.getElementById('dashboard-sync-notice');
    const topbarPdfBtn = document.getElementById('topbar-download-pdf-btn');
    const topbarProfileBtn = document.getElementById('topbar-profile-btn');
    const topbarLoginBtn = document.getElementById('topbar-login-btn');
    const topbarLogoutBtn = document.getElementById('topbar-logout-btn');

    // Public-first workspace: never block students from their local workspace
    if (gateEl) gateEl.hidden = true;
    if (workspaceEl) workspaceEl.hidden = false;
    if (topbarPdfBtn) topbarPdfBtn.hidden = false;
    if (topbarProfileBtn) topbarProfileBtn.hidden = false;
    if (topbarLoginBtn) topbarLoginBtn.hidden = isAuthed;
    if (topbarLogoutBtn) topbarLogoutBtn.hidden = !isAuthed;

    this.isAuthed = isAuthed;
    this.student = window.UnlostApp.getStudentProfile();
    if (isAuthed && (!this.student.fullName || !this.student.fullName.trim()) && auth) {
      this.student.fullName = auth.getDisplayName();
    }
    this.bookmarks = window.UnlostApp.getBookmarks();

    if (syncBanner) {
      if (isAuthed) {
        syncBanner.innerHTML = '<strong>Account Sync Active:</strong> Your profile, shortlists, 12-Step Career DNA reports, and progress are synced privately to your UNLOST account with Supabase Row Level Security.';
      } else {
        syncBanner.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.85rem;">
            <div>
              <strong>Local Workspace Mode:</strong> All exploration, shortlists, roadmap progress, and Career DNA reports work immediately on this device. Sign in anytime only if you want to sync across devices.
            </div>
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
              <a href="./login.html?redirect=dashboard.html" class="btn btn-outline btn-sm">Login to Sync</a>
              <a href="./register.html?redirect=dashboard.html" class="btn btn-primary btn-sm">Create Account</a>
            </div>
          </div>
        `;
      }
    }

    if (isAuthed && auth && typeof auth.fetchSavedReports === 'function') {
      this._savedReports = await auth.fetchSavedReports();
    } else {
      this._savedReports = [];
    }

    this.renderHeader();
    this.renderCards();
    this.triggerEntranceAnimations();
  },

  triggerEntranceAnimations() {
    const workspaceEl = document.getElementById('dashboard-workspace-content');
    if (!workspaceEl || workspaceEl.hidden) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const targets = workspaceEl.querySelectorAll('[data-dash-animate]');
    targets.forEach((el, idx) => {
      el.classList.remove('dash-enter-anim');
      if (reducedMotion) return;
      const delayMs = Math.min(idx * 55, 550);
      el.style.setProperty('--dash-delay', `${delayMs}ms`);
      // Force reflow so re-entering dashboard always plays cleanly
      void el.offsetWidth;
      el.classList.add('dash-enter-anim');

      const cleanupDelay = delayMs + 650;
      window.setTimeout(() => {
        el.classList.remove('dash-enter-anim');
        el.style.removeProperty('--dash-delay');
      }, cleanupDelay);
    });

    if (!reducedMotion && window.UnlostAtmosphere && typeof window.UnlostAtmosphere.pulse === 'function') {
      window.UnlostAtmosphere.pulse();
    }
  },

  esc(value) {
    return window.UnlostApp.escapeHtml(value);
  },

  renderHeader() {
    const rawName = (this.student.fullName && this.student.fullName.trim())
      ? this.student.fullName.trim()
      : (window.UnlostAuth ? window.UnlostAuth.getDisplayName() : 'Explorer');

    const greetingEl = document.getElementById('dashboard-greeting');
    if (greetingEl) {
      greetingEl.textContent = `WELCOME BACK, ${rawName.toUpperCase()}.`;
    }

    const avatarNameEl = document.getElementById('sidebar-student-name');
    if (avatarNameEl) {
      avatarNameEl.textContent = rawName;
    }

    const initialsEl = document.getElementById('sidebar-avatar-initials');
    if (initialsEl) {
      initialsEl.textContent = rawName.split(/\s+/).slice(0, 2).map(s => s[0]).join('').toUpperCase() || 'UN';
    }

    const avatarSubEl = document.getElementById('sidebar-student-stream');
    if (avatarSubEl) {
      const userEmail = window.UnlostAuth && window.UnlostAuth.getUser() ? window.UnlostAuth.getUser().email : '';
      avatarSubEl.textContent = this.student.stream || this.student.educationLevel || userEmail || 'UNLOST Student Account';
    }
  },

  hasUnlockedReport() {
    try {
      const raw = localStorage.getItem('unlost_survey_result');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && (parsed.unlocked || (Array.isArray(parsed.recommendedCareers) && parsed.recommendedCareers.length > 0))) {
          return true;
        }
      }
    } catch {}
    return Array.isArray(this._savedReports) && this._savedReports.length > 0;
  },

  updatePdfUnlockUI() {
    const unlocked = this.hasUnlockedReport();
    const topFull = document.querySelector('#topbar-download-pdf-btn .topbar-pdf-full');
    const topShort = document.querySelector('#topbar-download-pdf-btn .topbar-pdf-short');
    const heroBadge = document.getElementById('next-action-badge');
    const heroTitle = document.getElementById('next-action-title');
    const heroDesc = document.getElementById('next-action-desc');
    const heroBtn = document.getElementById('hero-download-pdf-btn');

    if (unlocked) {
      if (topFull) topFull.textContent = 'Download Career PDF Report';
      if (topShort) topShort.textContent = 'PDF Report';
      if (heroBadge) heroBadge.textContent = 'CAREER DNA READY';
      if (heroTitle) heroTitle.textContent = 'Download your personalised Career DNA Guidance Report (PDF)';
      if (heroDesc) heroDesc.textContent = 'Includes your 12-Step Career DNA breakdown, Top 3 matches with explanations, entrance exams, matched colleges, scholarships, and 90-day action plan.';
      if (heroBtn) heroBtn.textContent = 'Download PDF Report';
    } else {
      if (topFull) topFull.textContent = 'Start 12-Step Assessment';
      if (topShort) topShort.textContent = '12-Step DNA';
      if (heroBadge) heroBadge.textContent = 'CAREER DNA ASSESSMENT';
      if (heroTitle) heroTitle.textContent = 'Complete the 12-Step Career DNA Assessment to Generate Your PDF Report';
      if (heroDesc) heroDesc.textContent = 'Share your academics, subject strengths, real-world scenarios, values, and preferences with automatic Save & Resume.';
      if (heroBtn) heroBtn.textContent = 'Start 12-Step Assessment';
    }
  },

  renderCards() {
    this.updatePdfUnlockUI();
    this.renderCareerDirection();
    this.renderRoadmap();
    this.renderSkills();
    this.renderCollegeShortlist();
    this.renderExamTracker();
    this.renderScholarshipTracker();
    this.renderLearningGoals();
    this.renderSavedReports();
    this.renderRecentActivity();
    this.renderRecommendedSteps();
  },

  // CARD 1: My Career Direction & Saved Recommendations
  renderCareerDirection() {
    const container = document.getElementById('card-career-direction');
    if (!container) return;

    const careers = (this.student.careerGoals && this.student.careerGoals.length > 0)
      ? this.student.careerGoals
      : ['Take Career DNA Assessment to generate recommendations'];
    const savedCareerIds = this.bookmarks.careers || [];
    const savedCareerItems = (window.UNLOST_DATA?.careers || []).filter(c => savedCareerIds.includes(c.id));

    const academicChips = [
      this.student.educationLevel,
      this.student.stream,
      this.student.state,
      this.student.budgetPreference ? `Budget: ${this.student.budgetPreference}` : ''
    ].filter(Boolean);

    container.innerHTML = `
      <div style="margin-bottom: 1rem;">
        <span class="tag tag-silver">Active Focus</span>
        <h4 style="color: var(--navy-deep); font-size:1.1rem; margin-top:0.45rem; font-weight:700;">${careers.map(c => this.esc(c)).join(' &middot; ')}</h4>
        <p style="color:var(--text-muted); font-size:0.85rem; margin-top:0.3rem;">
          ${this.student.stream ? `Aligned with your stream: <strong style="color: var(--navy-deep);">${this.esc(this.student.stream)}</strong>` : 'Complete optional student onboarding anytime to tailor streams and eligibility.'}
        </p>
        ${academicChips.length > 0 ? `
          <div style="display:flex; flex-wrap:wrap; gap:0.4rem; margin-top:0.65rem;">
            ${academicChips.map(chip => `<span class="tag" style="font-size:0.72rem;">${this.esc(chip)}</span>`).join('')}
          </div>
        ` : ''}
      </div>
      ${savedCareerItems.length > 0 ? `
        <div style="margin-bottom:0.85rem;">
          <div style="font-size:0.75rem; color:var(--text-dim); margin-bottom:0.4rem; text-transform:uppercase; letter-spacing:0.08em;">Saved Careers (${savedCareerItems.length})</div>
          <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
            ${savedCareerItems.map(c => `<a href="./career-details.html?id=${encodeURIComponent(c.id)}" class="tag">${this.esc(c.title)}</a>`).join('')}
          </div>
        </div>
      ` : ''}
      <div style="margin-top: 1.15rem; display:flex; gap:0.5rem; flex-wrap:wrap;">
        <a href="./survey.html" class="btn btn-primary btn-sm">Career Assessment</a>
        <a href="./career-explorer.html" class="btn btn-outline btn-sm">Explore Careers</a>
        <a href="./profile.html" class="btn btn-ghost btn-sm">Optional Profile</a>
      </div>
    `;
  },

  // CARD 2: My Roadmap
  renderRoadmap() {
    const container = document.getElementById('card-roadmap');
    if (!container) return;

    const activeRoadmap = window.UNLOST_DATA.roadmaps[0];
    const completedMilestones = JSON.parse(localStorage.getItem('unlost_completed_milestones') || '["sw-m1"]');
    const total = activeRoadmap.milestones.length;
    const completed = activeRoadmap.milestones.filter(m => completedMilestones.includes(m.id)).length;
    const percent = Math.round((completed / total) * 100);

    container.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <div style="min-width:0;">
          <h4 style="color: var(--navy-deep); font-size:1rem; font-weight:600;">${this.esc(activeRoadmap.title)}</h4>
          <span style="color:var(--text-muted); font-size:0.8rem;">Current: ${this.esc(activeRoadmap.milestones[completed < total ? completed : total - 1].title)}</span>
        </div>
        <span class="tag tag-silver">${percent}% Complete</span>
      </div>
      <div class="progress-bar-wrapper">
        <div class="progress-track">
          <div class="progress-fill" style="width: ${percent}%;"></div>
        </div>
      </div>
      <ul class="interactive-list" style="margin-top: 0.75rem;">
        ${activeRoadmap.milestones.slice(0, 3).map(m => {
          const isDone = completedMilestones.includes(m.id);
          return `
            <li class="interactive-item">
              <div class="item-left">
                <input type="checkbox" class="item-checkbox" data-mid="${this.esc(m.id)}" ${isDone ? 'checked' : ''}>
                <span style="color:${isDone ? 'var(--text-muted)' : '#ffffff'}; text-decoration:${isDone ? 'line-through' : 'none'};">
                  ${this.esc(m.title)}
                </span>
              </div>
              <span class="tag" style="font-size:0.7rem;">${this.esc(m.duration)}</span>
            </li>
          `;
        }).join('')}
      </ul>
      <div style="margin-top: 1rem;">
        <a href="./roadmap-details.html?id=${encodeURIComponent(activeRoadmap.id)}" class="btn btn-outline btn-sm">View Full Roadmap</a>
      </div>
    `;
  },

  // CARD 3: Skill Development
  renderSkills() {
    const container = document.getElementById('card-skills');
    if (!container) return;

    const completedSkills = JSON.parse(localStorage.getItem('unlost_completed_skills') || '["sk-problem-solving"]');
    const skills = window.UNLOST_DATA.skills;

    container.innerHTML = `
      <ul class="interactive-list">
        ${skills.slice(0, 4).map(s => {
          const isDone = completedSkills.includes(s.id);
          return `
            <li class="interactive-item">
              <div class="item-left">
                <input type="checkbox" class="skill-checkbox" data-sid="${this.esc(s.id)}" ${isDone ? 'checked' : ''}>
                <div>
                  <div style="color:${isDone ? 'var(--text-muted)' : '#ffffff'}; font-weight:600; text-decoration:${isDone ? 'line-through' : 'none'};">${this.esc(s.title)}</div>
                  <div style="font-size:0.75rem; color:var(--text-muted);">${this.esc(s.category)} &bull; ${this.esc(s.level)}</div>
                </div>
              </div>
              <span class="tag ${isDone ? 'tag-success' : 'tag-silver'}">${isDone ? 'Mastered' : 'In Progress'}</span>
            </li>
          `;
        }).join('')}
      </ul>
      <div style="margin-top: 1rem;">
        <a href="./skill-development.html" class="btn btn-outline btn-sm">Manage All Skills</a>
      </div>
    `;
  },

  // CARD 4: College Shortlist
  renderCollegeShortlist() {
    const container = document.getElementById('card-colleges');
    if (!container) return;

    const savedIds = this.bookmarks.colleges || [];
    const colleges = window.UNLOST_DATA.colleges.filter(c => savedIds.includes(c.id));

    if (colleges.length === 0) {
      container.innerHTML = `
        <p style="color:var(--text-muted); font-size:0.88rem; line-height:1.55;">No colleges shortlisted in your account yet.</p>
        <a href="./colleges.html" class="btn btn-outline btn-sm" style="margin-top:0.85rem;">Discover Colleges</a>
      `;
      return;
    }

    container.innerHTML = `
      <ul class="interactive-list">
        ${colleges.map(c => `
          <li class="interactive-item">
            <div>
              <div style="color: var(--navy-deep); font-weight:600;">${this.esc(c.name)}</div>
              <div style="color:var(--text-muted); font-size:0.75rem;">${this.esc(c.location)}</div>
            </div>
            <a href="./college-details.html?id=${encodeURIComponent(c.id)}" class="btn btn-ghost btn-sm" style="padding:0.25rem 0.5rem;">Details</a>
          </li>
        `).join('')}
      </ul>
      <div style="margin-top: 1rem;">
        <a href="./colleges.html" class="btn btn-outline btn-sm">Find More Colleges</a>
      </div>
    `;
  },

  // CARD 5: Entrance Exam Tracker
  renderExamTracker() {
    const container = document.getElementById('card-exams');
    if (!container) return;

    const savedIds = this.bookmarks.exams || [];
    const exams = window.UNLOST_DATA.entranceExams.filter(e => savedIds.includes(e.id));

    if (exams.length === 0) {
      container.innerHTML = `
        <p style="color:var(--text-muted); font-size:0.88rem; line-height:1.55;">No entrance exams tracked yet.</p>
        <a href="./entrance-exams.html" class="btn btn-outline btn-sm" style="margin-top:0.85rem;">Browse Exams</a>
      `;
      return;
    }

    container.innerHTML = `
      <ul class="interactive-list">
        ${exams.map(e => `
          <li class="interactive-item">
            <div>
              <div style="color: var(--navy-deep); font-weight:600;">${this.esc(e.name)}</div>
              <div style="color:var(--text-muted); font-size:0.75rem;">${this.esc(e.datesNote)}</div>
            </div>
            <a href="./exam-details.html?id=${encodeURIComponent(e.id)}" class="btn btn-ghost btn-sm" style="padding:0.25rem 0.5rem;">Syllabus</a>
          </li>
        `).join('')}
      </ul>
      <div style="margin-top: 1rem;">
        <a href="./entrance-exams.html" class="btn btn-outline btn-sm">Browse Exams</a>
      </div>
    `;
  },

  // CARD 6: Scholarship Tracker
  renderScholarshipTracker() {
    const container = document.getElementById('card-scholarships');
    if (!container) return;

    const savedIds = this.bookmarks.scholarships || [];
    const scholarships = window.UNLOST_DATA.scholarships.filter(s => savedIds.includes(s.id));

    if (scholarships.length === 0) {
      container.innerHTML = `
        <p style="color:var(--text-muted); font-size:0.88rem; line-height:1.55;">No scholarships saved to your account yet.</p>
        <a href="./scholarships.html" class="btn btn-outline btn-sm" style="margin-top:0.85rem;">Explore Scholarships</a>
      `;
      return;
    }

    container.innerHTML = `
      <ul class="interactive-list">
        ${scholarships.map(s => `
          <li class="interactive-item">
            <div>
              <div style="color: var(--navy-deep); font-weight:600;">${this.esc(s.name)}</div>
              <div style="color:var(--text-muted); font-size:0.75rem;">${this.esc(s.amount)}</div>
            </div>
            <span class="tag tag-silver">Saved</span>
          </li>
        `).join('')}
      </ul>
      <div style="margin-top: 1rem;">
        <a href="./scholarships.html" class="btn btn-outline btn-sm">Explore Scholarships</a>
      </div>
    `;
  },

  // CARD 7: My Learning Goals
  renderLearningGoals() {
    const container = document.getElementById('card-goals');
    if (!container) return;

    const goals = JSON.parse(localStorage.getItem('unlost_weekly_goals') || JSON.stringify([
      { id: 'g1', text: 'Complete Career DNA Assessment and review top 3 pathways', done: false },
      { id: 'g2', text: 'Shortlist 3 realistic colleges and entrance exams', done: false },
      { id: 'g3', text: 'Check scholarship eligibility and income certificate timeline', done: false }
    ]));

    container.innerHTML = `
      <ul class="interactive-list">
        ${goals.map(g => `
          <li class="interactive-item">
            <div class="item-left">
              <input type="checkbox" class="goal-checkbox" data-gid="${this.esc(g.id)}" ${g.done ? 'checked' : ''}>
              <span style="color:${g.done ? 'var(--text-muted)' : '#ffffff'}; text-decoration:${g.done ? 'line-through' : 'none'};">
                ${this.esc(g.text)}
              </span>
            </div>
            <button type="button" class="btn btn-ghost btn-sm delete-goal-btn" data-gid="${this.esc(g.id)}" aria-label="Remove goal" style="padding:0.2rem 0.45rem; font-size:0.8rem; color:var(--text-dim);">✕</button>
          </li>
        `).join('')}
      </ul>
      <div class="goal-add-row">
        <input type="text" id="new-goal-input" placeholder="Add a target milestone..." class="form-input" style="padding:0.45rem 0.75rem; font-size:0.85rem;">
        <button id="add-goal-btn" type="button" class="btn btn-primary btn-sm">Add</button>
      </div>
    `;
  },

  // SAVED CAREER REPORTS CARD
  renderSavedReports() {
    const container = document.getElementById('card-saved-reports');
    if (!container) return;

    const reports = Array.isArray(this._savedReports) ? this._savedReports : [];
    const localSurvey = (() => {
      try {
        return JSON.parse(localStorage.getItem('unlost_survey_result') || 'null');
      } catch (e) {
        return null;
      }
    })();

    if (reports.length === 0 && !localSurvey) {
      container.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
          <p style="color:var(--text-muted); font-size:0.9rem; margin:0;">
            No saved Career DNA reports yet. Complete the 6-dimension Career Assessment to generate and archive your personalized PDF dossier.
          </p>
          <a href="./survey.html" class="btn btn-ny-cta btn-sm">Start Career Assessment</a>
        </div>
      `;
      return;
    }

    const displayList = reports.length > 0
      ? reports
      : [{
          id: 'local-latest',
          title: `Career DNA Report — ${localSurvey.recommendedCareers?.[0]?.title || 'Personalized Direction'}`,
          summary: `Top matches: ${(localSurvey.recommendedCareers || []).map(r => r.title).slice(0, 3).join(', ')}`,
          created_at: new Date().toISOString(),
          payload: localSurvey
        }];

    container.innerHTML = `
      <ul class="interactive-list">
        ${displayList.map((r, idx) => {
          const dateLabel = r.created_at ? new Date(r.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : 'Recent';
          return `
            <li class="interactive-item" style="flex-wrap:wrap; gap:0.75rem;">
              <div>
                <div style="color: var(--navy-deep); font-weight:600;">${this.esc(r.title)}</div>
                <div style="color:var(--text-muted); font-size:0.8rem;">${this.esc(r.summary || 'Saved career report')} &bull; ${this.esc(dateLabel)}</div>
              </div>
              <button type="button" class="btn btn-outline btn-sm saved-report-pdf-btn" data-report-idx="${idx}">Download PDF</button>
            </li>
          `;
        }).join('')}
      </ul>
    `;

    container.querySelectorAll('.saved-report-pdf-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-report-idx'));
        const rec = displayList[idx];
        if (rec && rec.payload && window.UnlostReportGenerator && typeof window.UnlostReportGenerator.generate6PageReport === 'function') {
          window.UnlostApp.showToast('Generating your saved Career Report PDF...');
          window.UnlostReportGenerator.generate6PageReport(rec.payload);
        } else {
          window.location.href = './survey.html';
        }
      });
    });
  },

  // CARD 8: Recent Activity
  renderRecentActivity() {
    const container = document.getElementById('card-activity');
    if (!container) return;

    const totalSaved =
      (this.bookmarks.careers?.length || 0) +
      (this.bookmarks.colleges?.length || 0) +
      (this.bookmarks.scholarships?.length || 0) +
      (this.bookmarks.exams?.length || 0);

    container.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:0.85rem; font-size:0.85rem;">
        <div style="display:flex; gap:0.75rem; align-items:flex-start;">
          <div style="width:8px; height:8px; border-radius:50%; background:#ffffff; margin-top:6px;"></div>
          <div>
            <div style="color: var(--navy-deep);">${this.isAuthed ? 'Signed in with Supabase Authentication' : 'Local Student Workspace Active'}</div>
            <div style="color:var(--text-dim); font-size:0.75rem;">${this.isAuthed ? 'Cloud sync enabled' : 'Sign in anytime for cross-device sync'}</div>
          </div>
        </div>
        <div style="display:flex; gap:0.75rem; align-items:flex-start;">
          <div style="width:8px; height:8px; border-radius:50%; background:var(--silver-light); margin-top:6px;"></div>
          <div>
            <div style="color: var(--navy-deep);">${totalSaved} saved item${totalSaved === 1 ? '' : 's'} in your workspace</div>
            <div style="color:var(--text-dim); font-size:0.75rem;"><a href="./saved-items.html" style="text-decoration:underline;">View all saved items</a></div>
          </div>
        </div>
        <div style="display:flex; gap:0.75rem; align-items:flex-start;">
          <div style="width:8px; height:8px; border-radius:50%; background:var(--silver-metallic); margin-top:6px;"></div>
          <div>
            <div style="color: var(--navy-deep);">${this._savedReports.length || (this.hasUnlockedReport() ? 1 : 0)} Career DNA report${(this._savedReports.length || (this.hasUnlockedReport() ? 1 : 0)) === 1 ? '' : 's'} available</div>
            <div style="color:var(--text-dim); font-size:0.75rem;"><a href="./survey.html" style="text-decoration:underline;">Take or update 12-Step Career DNA</a></div>
          </div>
        </div>
      </div>
    `;
  },

  // CARD 9: Recommended Next Steps
  renderRecommendedSteps() {
    const container = document.getElementById('card-recommendations');
    if (!container) return;

    container.innerHTML = `
      <div style="background:rgba(255,255,255,0.02); border:1px solid var(--border-subtle); border-radius:var(--radius-md); padding:1rem; margin-bottom:0.75rem;">
        <div style="font-weight:600; color: var(--navy-deep); font-size:0.9rem;">1. Complete Your Career DNA Assessment</div>
        <div style="color:var(--text-muted); font-size:0.8rem; margin:0.25rem 0 0.5rem;">Generate personalized career matches and save the 6-page report directly to your account.</div>
        <a href="./survey.html" class="btn btn-metallic btn-sm">Start Assessment</a>
      </div>
      <div style="background:rgba(255,255,255,0.02); border:1px solid var(--border-subtle); border-radius:var(--radius-md); padding:1rem;">
        <div style="font-weight:600; color: var(--navy-deep); font-size:0.9rem;">2. Optional Student Onboarding</div>
        <div style="color:var(--text-muted); font-size:0.8rem; margin:0.25rem 0 0.5rem;">Add your stream, state, or scholarship preferences whenever you want tailored guidance.</div>
        <a href="./onboarding.html" class="btn btn-outline btn-sm">Open Optional Onboarding</a>
      </div>
    `;
  },

  syncProgress() {
    if (window.UnlostAuth && window.UnlostAuth.isAuthenticated() && typeof window.UnlostAuth.saveWorkspaceItemsToCloud === 'function') {
      void window.UnlostAuth.saveWorkspaceItemsToCloud();
    }
  },

  setupEventListeners() {
    document.addEventListener('change', (e) => {
      if (e.target.classList.contains('item-checkbox')) {
        const mid = e.target.getAttribute('data-mid');
        let completed = JSON.parse(localStorage.getItem('unlost_completed_milestones') || '["sw-m1"]');
        if (e.target.checked) {
          if (!completed.includes(mid)) completed.push(mid);
        } else {
          completed = completed.filter(id => id !== mid);
        }
        localStorage.setItem('unlost_completed_milestones', JSON.stringify(completed));
        this.renderRoadmap();
        this.syncProgress();
      }

      if (e.target.classList.contains('skill-checkbox')) {
        const sid = e.target.getAttribute('data-sid');
        let completed = JSON.parse(localStorage.getItem('unlost_completed_skills') || '["sk-problem-solving"]');
        if (e.target.checked) {
          if (!completed.includes(sid)) completed.push(sid);
        } else {
          completed = completed.filter(id => id !== sid);
        }
        localStorage.setItem('unlost_completed_skills', JSON.stringify(completed));
        this.renderSkills();
        this.syncProgress();
      }

      if (e.target.classList.contains('goal-checkbox')) {
        const gid = e.target.getAttribute('data-gid');
        let goals = JSON.parse(localStorage.getItem('unlost_weekly_goals') || '[]');
        goals = goals.map(g => g.id === gid ? { ...g, done: e.target.checked } : g);
        localStorage.setItem('unlost_weekly_goals', JSON.stringify(goals));
        this.renderLearningGoals();
        this.syncProgress();
      }
    });

    // Delegate click for dynamically rendered Add Goal & Delete Goal buttons
    document.addEventListener('click', (e) => {
      if (e.target && e.target.id === 'add-goal-btn') {
        const newGoalInput = document.getElementById('new-goal-input');
        const text = (newGoalInput?.value || '').trim();
        if (!text) return;
        let goals = JSON.parse(localStorage.getItem('unlost_weekly_goals') || '[]');
        goals.push({ id: 'g_' + Date.now(), text, done: false });
        localStorage.setItem('unlost_weekly_goals', JSON.stringify(goals));
        newGoalInput.value = '';
        this.renderLearningGoals();
        this.syncProgress();
        window.UnlostApp.showToast('Learning goal saved');
      }

      const deleteBtn = e.target && e.target.closest ? e.target.closest('.delete-goal-btn') : null;
      if (deleteBtn) {
        const gid = deleteBtn.getAttribute('data-gid');
        let goals = JSON.parse(localStorage.getItem('unlost_weekly_goals') || '[]');
        goals = goals.filter(g => g.id !== gid);
        localStorage.setItem('unlost_weekly_goals', JSON.stringify(goals));
        this.renderLearningGoals();
        this.syncProgress();
        window.UnlostApp.showToast('Learning goal removed');
      }
    });

    // Topbar Logout button
    const topbarLogoutBtn = document.getElementById('topbar-logout-btn');
    if (topbarLogoutBtn) {
      topbarLogoutBtn.addEventListener('click', async () => {
        topbarLogoutBtn.disabled = true;
        topbarLogoutBtn.textContent = 'Logging out…';
        if (window.UnlostAuth) {
          await window.UnlostAuth.signOut();
        }
      });
    }

    // Sidebar Mobile Toggle & Close
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const sidebarClose = document.getElementById('sidebar-close');
    const sidebar = document.querySelector('.dashboard-sidebar');
    const backdrop = document.querySelector('.sidebar-backdrop');
    const closeSidebar = () => {
      if (sidebar) sidebar.classList.remove('open');
      if (backdrop) backdrop.classList.remove('active');
    };
    if (sidebarToggle && sidebar && backdrop) {
      sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        backdrop.classList.toggle('active');
      });
      backdrop.addEventListener('click', closeSidebar);
    }
    if (sidebarClose) {
      sidebarClose.addEventListener('click', closeSidebar);
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeSidebar();
    });

    // PDF Report Generator Download Triggers (uses real completed assessment or saved cloud report)
    const triggerReportDownload = () => {
      let surveyData = null;
      try {
        const raw = localStorage.getItem('unlost_survey_result');
        if (raw) surveyData = JSON.parse(raw);
      } catch (e) {}

      if (!surveyData && Array.isArray(this._savedReports) && this._savedReports[0]?.payload) {
        surveyData = this._savedReports[0].payload;
      }

      if (!surveyData) {
        if (window.UnlostApp) {
          window.UnlostApp.showToast('Complete the 12-Step Career DNA Assessment to generate your personalised PDF report.');
        }
        window.location.href = './survey.html';
        return;
      }

      if (window.UnlostReportGenerator) {
        window.UnlostApp.showToast('Generating your personalised Career DNA PDF report...');
        if (typeof window.UnlostReportGenerator.generate6PageReport === 'function') {
          window.UnlostReportGenerator.generate6PageReport(surveyData, surveyData.analysis);
        } else if (typeof window.UnlostReportGenerator.generateFullReport === 'function') {
          window.UnlostReportGenerator.generateFullReport(surveyData, surveyData.analysis);
        } else if (typeof window.UnlostReportGenerator.downloadReportPDF === 'function') {
          window.UnlostReportGenerator.downloadReportPDF(surveyData, surveyData.analysis);
        }
      } else {
        window.location.href = './survey.html';
      }
    };

    const topbarPdfBtn = document.getElementById('topbar-download-pdf-btn');
    if (topbarPdfBtn) {
      topbarPdfBtn.addEventListener('click', triggerReportDownload);
    }
    const heroPdfBtn = document.getElementById('hero-download-pdf-btn');
    if (heroPdfBtn) {
      heroPdfBtn.addEventListener('click', triggerReportDownload);
    }
  }
};

function bootUnlostDashboard() {
  if (document.body && document.body.classList.contains('dashboard-page')) {
    void window.UnlostDashboard.init();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootUnlostDashboard);
} else {
  bootUnlostDashboard();
}
