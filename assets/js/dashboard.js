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
    const isConfigured = Boolean(auth && typeof auth.isConfigured === 'function' ? auth.isConfigured() : false);
    const isAuthed = Boolean(auth && auth.isAuthenticated());

    const gateEl = document.getElementById('dashboard-auth-gate');
    const gateConfigNote = document.getElementById('dashboard-gate-config-note');
    const workspaceEl = document.getElementById('dashboard-workspace-content');
    const syncBanner = document.getElementById('dashboard-sync-notice');
    const topbarPdfBtn = document.getElementById('topbar-download-pdf-btn');
    const topbarProfileBtn = document.getElementById('topbar-profile-btn');
    const topbarLoginBtn = document.getElementById('topbar-login-btn');
    const topbarLogoutBtn = document.getElementById('topbar-logout-btn');

    if (!isConfigured || !isAuthed) {
      if (gateEl) gateEl.hidden = false;
      if (gateConfigNote) gateConfigNote.hidden = isConfigured;
      if (workspaceEl) workspaceEl.hidden = true;
      if (topbarPdfBtn) topbarPdfBtn.hidden = true;
      if (topbarProfileBtn) topbarProfileBtn.hidden = true;
      if (topbarLoginBtn) topbarLoginBtn.hidden = false;
      if (topbarLogoutBtn) topbarLogoutBtn.hidden = true;
      this.isAuthed = false;
      return;
    }

    if (gateEl) gateEl.hidden = true;
    if (gateConfigNote) gateConfigNote.hidden = true;
    if (workspaceEl) workspaceEl.hidden = false;
    if (topbarPdfBtn) topbarPdfBtn.hidden = false;
    if (topbarProfileBtn) topbarProfileBtn.hidden = false;
    if (topbarLoginBtn) topbarLoginBtn.hidden = true;
    if (topbarLogoutBtn) topbarLogoutBtn.hidden = false;

    this.isAuthed = true;
    this.student = window.UnlostApp.getStudentProfile();
    if ((!this.student.fullName || !this.student.fullName.trim()) && auth) {
      this.student.fullName = auth.getDisplayName();
    }
    this.bookmarks = window.UnlostApp.getBookmarks();

    if (syncBanner) {
      syncBanner.innerHTML = '<strong>Account Sync Active:</strong> Your profile, shortlists, 12-Step Career DNA reports, and progress are synced privately to your UNLOST account with Supabase Row Level Security.';
    }

    if (auth && typeof auth.fetchSavedReports === 'function') {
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

  getCareerThumb(text) {
    const hay = String(text || '').toLowerCase();
    if (/ai|ml|machine|robot/.test(hay)) return './assets/images/career-ai-engineer.jpg';
    if (/data|quant|stat/.test(hay)) return './assets/images/career-data-science.jpg';
    if (/elec|vlsi|ece|hardware|aero|mech/.test(hay)) return './assets/images/career-electronics.jpg';
    if (/doc|med|mbbs|health|bio/.test(hay)) return './assets/images/career-doctor.jpg';
    if (/design|ux|ui|creative/.test(hay)) return './assets/images/career-product-designer.jpg';
    if (/arch|urban|civil/.test(hay)) return './assets/images/career-design.jpg';
    if (/entre|start|fin|bus|law|ias|econ/.test(hay)) return './assets/images/career-entrepreneur.jpg';
    if (/sci|phys|chem|res/.test(hay)) return './assets/images/career-science.jpg';
    return './assets/images/career-tech.jpg';
  },

  getCampusThumb(idx) {
    const imgs = [
      './assets/images/campus-student-quad.jpg',
      './assets/images/campus-library-modern.jpg',
      './assets/images/campus-innovation-lab.jpg',
      './assets/images/campus-indian.jpg',
      './assets/images/campus-lecture-auditorium.jpg'
    ];
    return imgs[idx % imgs.length];
  },

  renderMiniRing(percent, colorHex) {
    const p = Math.max(0, Math.min(100, Number(percent) || 0));
    const r = 15;
    const c = 2 * Math.PI * r;
    const offset = c * (1 - p / 100);
    return `
      <div style="position:relative; width:40px; height:40px; flex-shrink:0; display:inline-flex; align-items:center; justify-content:center;" aria-label="${p}% complete">
        <svg viewBox="0 0 38 38" width="40" height="40" style="transform:rotate(-90deg);">
          <circle cx="19" cy="19" r="${r}" fill="none" stroke="var(--border-subtle)" stroke-width="3.5"></circle>
          <circle cx="19" cy="19" r="${r}" fill="none" stroke="${colorHex || '#ffffff'}" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" style="transition:stroke-dashoffset 0.6s cubic-bezier(0.16,1,0.3,1);"></circle>
        </svg>
        <span class="mono" style="position:absolute; font-size:0.62rem; font-weight:700; color:var(--navy-deep);">${p}%</span>
      </div>
    `;
  },

  renderHeader() {
    const authName = (window.UnlostAuth && typeof window.UnlostAuth.getDisplayName === 'function')
      ? String(window.UnlostAuth.getDisplayName() || '').trim()
      : '';
    const rawName = (this.student.fullName && this.student.fullName.trim())
      || authName
      || 'Explorer';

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

  getLatestSurveyData() {
    try {
      const raw = localStorage.getItem('unlost_survey_result');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && (parsed.unlocked || (Array.isArray(parsed.recommendedCareers) && parsed.recommendedCareers.length > 0))) {
          return parsed;
        }
      }
    } catch {}
    if (Array.isArray(this._savedReports) && this._savedReports[0]?.payload) {
      return this._savedReports[0].payload;
    }
    return null;
  },

  hasReviewedRoadmap() {
    const list = (window.UnlostApp && typeof window.UnlostApp.getReviewedRoadmaps === 'function')
      ? window.UnlostApp.getReviewedRoadmaps()
      : [];
    return Array.isArray(list) && list.length > 0;
  },

  getTargetRoadmapId(surveyData) {
    const selected = (window.UnlostApp && typeof window.UnlostApp.getSelectedRoadmapId === 'function')
      ? window.UnlostApp.getSelectedRoadmapId()
      : '';
    return selected || surveyData?.recommendedRoadmapId || surveyData?.recommendedCareers?.[0]?.bestRoadmapId || 'stage-after-12';
  },

  hasUnlockedReport() {
    return Boolean(this.getLatestSurveyData()) && this.hasReviewedRoadmap();
  },

  updatePdfUnlockUI() {
    const surveyData = this.getLatestSurveyData();
    const hasSurvey = Boolean(surveyData);
    const hasReviewed = this.hasReviewedRoadmap();
    const unlocked = hasSurvey && hasReviewed;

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
      if (heroDesc) heroDesc.textContent = 'Includes your 12-Step Career DNA breakdown, Top 3 matches with trade-offs, entrance exams, matched colleges, scholarships, and 90-day action plan.';
      if (heroBtn) heroBtn.textContent = 'Download PDF Report';
    } else if (hasSurvey && !hasReviewed) {
      if (topFull) topFull.textContent = 'Review Roadmap to Unlock PDF';
      if (topShort) topShort.textContent = 'Review Roadmap';
      if (heroBadge) heroBadge.textContent = 'ROADMAP REVIEW REQUIRED';
      if (heroTitle) heroTitle.textContent = 'Review Your Matched Roadmap to Unlock Career PDF Export';
      if (heroDesc) heroDesc.textContent = 'Open your recommended career roadmap, verify the phase milestones and backup options, and click "Mark Roadmap Reviewed" to generate your PDF dossier.';
      if (heroBtn) heroBtn.textContent = 'Review Matched Roadmap →';
    } else {
      if (topFull) topFull.textContent = 'Start 12-Step Assessment';
      if (topShort) topShort.textContent = '12-Step DNA';
      if (heroBadge) heroBadge.textContent = 'CAREER DNA ASSESSMENT';
      if (heroTitle) heroTitle.textContent = 'Complete the 12-Step Career DNA Assessment to Generate Your PDF Report';
      if (heroDesc) heroDesc.textContent = 'Share your academics, subject strengths, real-world scenarios, values, and preferences with automatic Save & Resume.';
      if (heroBtn) heroBtn.textContent = 'Start 12-Step Assessment';
    }
  },

  updateHeroMetrics() {
    const selectedRmId = (window.UnlostApp && typeof window.UnlostApp.getSelectedRoadmapId === 'function')
      ? window.UnlostApp.getSelectedRoadmapId()
      : '';
    const activeRoadmap = (window.UNLOST_DATA?.roadmaps || []).find(r => r.id === selectedRmId) || window.UNLOST_DATA?.roadmaps?.[0];
    const completedMilestones = JSON.parse(localStorage.getItem('unlost_completed_milestones') || '["sw-m1"]');
    const totalM = activeRoadmap?.milestones?.length || 5;
    const doneM = activeRoadmap ? activeRoadmap.milestones.filter(m => completedMilestones.includes(m.id)).length : 1;
    const roadmapPct = Math.round((doneM / totalM) * 100);

    const completedSkills = JSON.parse(localStorage.getItem('unlost_completed_skills') || '["sk-problem-solving"]');
    const totalSkills = window.UNLOST_DATA?.skills?.length || 8;
    const doneSkills = (window.UNLOST_DATA?.skills || []).filter(s => completedSkills.includes(s.id)).length;

    const totalSaved =
      (this.bookmarks?.careers?.length || 0) +
      (this.bookmarks?.colleges?.length || 0) +
      (this.bookmarks?.scholarships?.length || 0) +
      (this.bookmarks?.exams?.length || 0);

    const goals = JSON.parse(localStorage.getItem('unlost_weekly_goals') || JSON.stringify([
      { id: 'g1', text: 'Complete Career DNA Assessment and review top 3 pathways', done: false },
      { id: 'g2', text: 'Shortlist 3 realistic colleges and entrance exams', done: false },
      { id: 'g3', text: 'Check scholarship eligibility and mandatory documents', done: false }
    ]));
    const doneGoals = goals.filter(g => g.done).length;

    const kpiRoadmap = document.getElementById('dash-kpi-roadmap');
    const kpiSkills = document.getElementById('dash-kpi-skills');
    const kpiSaved = document.getElementById('dash-kpi-saved');
    const kpiGoals = document.getElementById('dash-kpi-goals');
    if (kpiRoadmap) kpiRoadmap.textContent = `${roadmapPct}%`;
    if (kpiSkills) kpiSkills.textContent = `${doneSkills}/${totalSkills}`;
    if (kpiSaved) kpiSaved.textContent = String(totalSaved);
    if (kpiGoals) kpiGoals.textContent = `${doneGoals}/${goals.length}`;

    const skillPct = totalSkills ? Math.round((doneSkills / totalSkills) * 100) : 0;
    const goalPct = goals.length ? Math.round((doneGoals / goals.length) * 100) : 0;
    const dnaBonus = this.hasUnlockedReport() ? 25 : 0;
    const compositePct = Math.min(100, Math.round(roadmapPct * 0.4 + skillPct * 0.25 + goalPct * 0.15 + dnaBonus));

    const ringFill = document.getElementById('dash-hero-ring-fill');
    const ringPct = document.getElementById('dash-hero-ring-pct');
    const circumference = 2 * Math.PI * 17; // 106.814
    if (ringFill) {
      ringFill.style.strokeDasharray = circumference.toFixed(2);
      ringFill.style.strokeDashoffset = (circumference * (1 - compositePct / 100)).toFixed(2);
    }
    if (ringPct) ringPct.textContent = `${compositePct}%`;
  },

  renderCards() {
    this.updatePdfUnlockUI();
    this.updateHeroMetrics();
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
      <div class="dash-thumb-banner">
        <img src="./assets/images/career-ai-engineer.jpg" alt="Career direction studio visual" class="dash-thumb-img" loading="lazy" decoding="async" referrerpolicy="no-referrer">
        <div style="min-width:0;">
          <span class="tag tag-silver" style="font-size:0.68rem;">Active Focus</span>
          <h4 style="color: var(--navy-deep); font-size:1.05rem; margin-top:0.3rem; font-weight:700; line-height:1.25;">${careers.map(c => this.esc(c)).join(' &middot; ')}</h4>
        </div>
      </div>
      <div style="margin-bottom: 1rem;">
        <p style="color:var(--text-muted); font-size:0.85rem; margin-top:0.2rem;">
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
          <div class="mono" style="font-size:0.7rem; color:var(--text-dim); margin-bottom:0.45rem; text-transform:uppercase; letter-spacing:0.08em;">Saved Careers (${savedCareerItems.length})</div>
          <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(175px, 1fr)); gap:0.55rem;">
            ${savedCareerItems.map(c => `
              <a href="./career-details.html?id=${encodeURIComponent(c.id)}" style="display:flex; align-items:center; gap:0.6rem; padding:0.45rem 0.6rem; border-radius:11px; background:var(--bg-tint); border:1px solid var(--border-subtle); text-decoration:none;">
                <img src="${this.getCareerThumb(c.title + ' ' + (c.category || ''))}" alt="" style="width:36px; height:36px; border-radius:8px; object-fit:cover; flex-shrink:0;" loading="lazy" decoding="async" referrerpolicy="no-referrer">
                <div style="min-width:0;">
                  <div style="font-size:0.8rem; font-weight:700; color:var(--navy-deep); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${this.esc(c.title)}</div>
                  <div style="font-size:0.68rem; color:var(--text-muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${this.esc(c.category || 'Career Path')}</div>
                </div>
              </a>
            `).join('')}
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

    const selectedRmId = (window.UnlostApp && typeof window.UnlostApp.getSelectedRoadmapId === 'function')
      ? window.UnlostApp.getSelectedRoadmapId()
      : '';
    const activeRoadmap = (window.UNLOST_DATA?.roadmaps || []).find(r => r.id === selectedRmId) || window.UNLOST_DATA.roadmaps[0];
    const completedMilestones = JSON.parse(localStorage.getItem('unlost_completed_milestones') || '["sw-m1"]');
    const total = activeRoadmap.milestones.length;
    const completed = activeRoadmap.milestones.filter(m => completedMilestones.includes(m.id)).length;
    const percent = Math.round((completed / total) * 100);

    container.innerHTML = `
      <div class="dash-thumb-banner" style="justify-content:space-between;">
        <div style="display:flex; align-items:center; gap:0.85rem; min-width:0;">
          <img src="./assets/images/career-tech.jpg" alt="Active career roadmap" class="dash-thumb-img" loading="lazy" decoding="async" referrerpolicy="no-referrer">
          <div style="min-width:0;">
            <h4 style="color: var(--navy-deep); font-size:0.98rem; font-weight:700;">${this.esc(activeRoadmap.title)}</h4>
            <span style="color:var(--text-muted); font-size:0.78rem; display:block;">Next: ${this.esc(activeRoadmap.milestones[completed < total ? completed : total - 1].title)}</span>
          </div>
        </div>
        ${this.renderMiniRing(percent, '#ffffff')}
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
                <span style="color:${isDone ? 'var(--text-muted)' : 'var(--navy-deep)'}; font-weight:${isDone ? '500' : '600'}; text-decoration:${isDone ? 'line-through' : 'none'};">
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
    const masteredCount = skills.filter(s => completedSkills.includes(s.id)).length;
    const pct = skills.length ? Math.round((masteredCount / skills.length) * 100) : 0;

    container.innerHTML = `
      <div class="dash-thumb-banner" style="justify-content:space-between;">
        <div style="display:flex; align-items:center; gap:0.85rem; min-width:0;">
          <img src="./assets/images/career-data-science.jpg" alt="Skills hub progress visual" class="dash-thumb-img" loading="lazy" decoding="async" referrerpolicy="no-referrer">
          <div style="min-width:0;">
            <div style="color:var(--navy-deep); font-weight:700; font-size:0.95rem;">Core Competencies</div>
            <div style="color:var(--text-muted); font-size:0.78rem;">${masteredCount} of ${skills.length} skills mastered</div>
          </div>
        </div>
        ${this.renderMiniRing(pct, '#c8cfd9')}
      </div>
      <div class="progress-bar-wrapper">
        <div class="progress-track">
          <div class="progress-fill" style="width: ${pct}%; background: linear-gradient(90deg, #9aa2b1 0%, #ffffff 100%);"></div>
        </div>
      </div>
      <ul class="interactive-list">
        ${skills.slice(0, 4).map(s => {
          const isDone = completedSkills.includes(s.id);
          return `
            <li class="interactive-item">
              <div class="item-left">
                <input type="checkbox" class="skill-checkbox" data-sid="${this.esc(s.id)}" ${isDone ? 'checked' : ''}>
                <div>
                  <div style="color:${isDone ? 'var(--text-muted)' : 'var(--navy-deep)'}; font-weight:600; text-decoration:${isDone ? 'line-through' : 'none'};">${this.esc(s.title)}</div>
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
        <div class="dash-thumb-banner">
          <img src="./assets/images/campus-student-quad.jpg" alt="Indian university campuses" class="dash-mini-thumb" loading="lazy" decoding="async" referrerpolicy="no-referrer">
          <div style="font-size:0.83rem; color:var(--text-muted); line-height:1.45;">Shortlist IITs, IISc, NITs, BITS &amp; top private campuses to compare side by side.</div>
        </div>
        <a href="./colleges.html" class="btn btn-outline btn-sm">Discover Colleges &rarr;</a>
      `;
      return;
    }

    container.innerHTML = `
      <ul class="interactive-list">
        ${colleges.map((c, idx) => `
          <li class="interactive-item">
            <div style="display:flex; align-items:center; gap:0.65rem; min-width:0;">
              <img src="${this.getCampusThumb(idx)}" alt="" class="dash-mini-thumb" style="width:40px; height:40px;" loading="lazy" decoding="async" referrerpolicy="no-referrer">
              <div style="min-width:0;">
                <div style="color: var(--navy-deep); font-weight:600;">${this.esc(c.name)}</div>
                <div style="color:var(--text-muted); font-size:0.75rem;">${this.esc(c.location)}</div>
              </div>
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
        <div class="dash-thumb-banner">
          <img src="./assets/images/career-science.jpg" alt="Entrance exam syllabus prep" class="dash-mini-thumb" loading="lazy" decoding="async" referrerpolicy="no-referrer">
          <div style="font-size:0.83rem; color:var(--text-muted); line-height:1.45;">Track JEE, NEET, CUET, CLAT, UCEED &amp; GATE dates and syllabus milestones.</div>
        </div>
        <a href="./entrance-exams.html" class="btn btn-outline btn-sm">Browse Exams &rarr;</a>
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
        <div class="dash-thumb-banner">
          <img src="./assets/images/career-entrepreneur.jpg" alt="Scholarships and financial aid" class="dash-mini-thumb" loading="lazy" decoding="async" referrerpolicy="no-referrer">
          <div style="font-size:0.83rem; color:var(--text-muted); line-height:1.45;">Run the smart document readiness check and track government &amp; merit scholarships.</div>
        </div>
        <a href="./scholarships.html" class="btn btn-outline btn-sm">Check Readiness &rarr;</a>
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
      { id: 'g3', text: 'Check scholarship eligibility and mandatory documents', done: false }
    ]));

    container.innerHTML = `
      <div class="dash-thumb-banner">
        <img src="./assets/images/career-product-designer.jpg" alt="Weekly study planning desk" class="dash-thumb-img" loading="lazy" decoding="async" referrerpolicy="no-referrer">
        <div style="min-width:0;">
          <div style="color:var(--navy-deep); font-weight:700; font-size:0.95rem;">Weekly Momentum</div>
          <div style="color:var(--text-muted); font-size:0.78rem;">Small completed tasks compound into real admissions readiness.</div>
        </div>
      </div>
      <ul class="interactive-list">
        ${goals.map(g => `
          <li class="interactive-item">
            <div class="item-left">
              <input type="checkbox" class="goal-checkbox" data-gid="${this.esc(g.id)}" ${g.done ? 'checked' : ''}>
              <span style="color:${g.done ? 'var(--text-muted)' : 'var(--navy-deep)'}; font-weight:${g.done ? '500' : '600'}; text-decoration:${g.done ? 'line-through' : 'none'};">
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
        <div class="dash-thumb-banner" style="justify-content:space-between; flex-wrap:wrap; margin-bottom:0;">
          <div style="display:flex; align-items:center; gap:0.9rem; flex:1 1 320px; min-width:0;">
            <img src="./assets/images/career-dna-report-art.jpg" alt="Career DNA PDF report preview" class="dash-thumb-img" loading="lazy" decoding="async" referrerpolicy="no-referrer">
            <div style="min-width:0;">
              <div style="color:var(--navy-deep); font-weight:700; font-size:0.95rem; margin-bottom:0.2rem;">Your Personalised Career DNA Dossier</div>
              <p style="color:var(--text-muted); font-size:0.84rem; margin:0; line-height:1.5;">
                Complete the 12-Step Career DNA Assessment to generate, preview, and archive your personalised 6-page PDF report.
              </p>
            </div>
          </div>
          <a href="./survey.html" class="btn btn-primary btn-sm">Start Career Assessment &rarr;</a>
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
              <div style="display:flex; align-items:center; gap:0.75rem; min-width:0; flex:1;">
                <img src="./assets/images/career-dna-report-art.jpg" alt="" class="dash-mini-thumb" loading="lazy" decoding="async" referrerpolicy="no-referrer">
                <div style="min-width:0;">
                  <div style="color: var(--navy-deep); font-weight:600;">${this.esc(r.title)}</div>
                  <div style="color:var(--text-muted); font-size:0.8rem;">${this.esc(r.summary || 'Saved career report')} &bull; ${this.esc(dateLabel)}</div>
                </div>
              </div>
              <button type="button" class="btn btn-outline btn-sm saved-report-pdf-btn" data-report-idx="${idx}">${this.hasReviewedRoadmap() ? 'Download PDF' : 'Review Roadmap to Unlock'}</button>
            </li>
          `;
        }).join('')}
      </ul>
    `;

    container.querySelectorAll('.saved-report-pdf-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-report-idx'));
        const rec = displayList[idx];
        if (!this.hasReviewedRoadmap()) {
          const rmId = this.getTargetRoadmapId(rec?.payload);
          if (window.UnlostApp) window.UnlostApp.showToast('Open and mark your matched roadmap reviewed first to unlock PDF export.');
          window.location.href = `./roadmap-details.html?id=${encodeURIComponent(rmId)}`;
          return;
        }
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
            <div style="color: var(--navy-deep); font-weight:600;">${this.isAuthed ? 'Signed in with Supabase Authentication' : 'Local Student Workspace Active'}</div>
            <div style="color:var(--text-dim); font-size:0.75rem;">${this.isAuthed ? 'Cloud sync enabled' : 'Sign in anytime for cross-device sync'}</div>
          </div>
        </div>
        <div style="display:flex; gap:0.75rem; align-items:flex-start;">
          <div style="width:8px; height:8px; border-radius:50%; background:#c8cfd9; margin-top:6px;"></div>
          <div>
            <div style="color: var(--navy-deep); font-weight:600;">${totalSaved} saved item${totalSaved === 1 ? '' : 's'} in your workspace</div>
            <div style="color:var(--text-dim); font-size:0.75rem;"><a href="./saved-items.html" style="text-decoration:underline;">View all saved items</a></div>
          </div>
        </div>
        <div style="display:flex; gap:0.75rem; align-items:flex-start;">
          <div style="width:8px; height:8px; border-radius:50%; background:#9aa2b1; margin-top:6px;"></div>
          <div>
            <div style="color: var(--navy-deep); font-weight:600;">${this._savedReports.length || (this.getLatestSurveyData() ? 1 : 0)} Career DNA report${(this._savedReports.length || (this.getLatestSurveyData() ? 1 : 0)) === 1 ? '' : 's'} available</div>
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
      <div class="dash-thumb-banner" style="align-items:flex-start; margin-bottom:0.75rem;">
        <img src="./assets/images/campus-library-modern.jpg" alt="Student academic planning" class="dash-mini-thumb" loading="lazy" decoding="async" referrerpolicy="no-referrer">
        <div style="min-width:0; flex:1;">
          <div style="font-weight:700; color: var(--navy-deep); font-size:0.9rem;">01. Complete Your Career DNA Assessment</div>
          <div style="color:var(--text-muted); font-size:0.8rem; margin:0.25rem 0 0.55rem;">Generate personalised career matches and save your 6-page PDF dossier directly to your workspace.</div>
          <a href="./survey.html" class="btn btn-primary btn-sm">Start Assessment</a>
        </div>
      </div>
      <div class="dash-thumb-banner" style="align-items:flex-start; margin-bottom:0;">
        <img src="./assets/images/campus-innovation-lab.jpg" alt="Personalised student onboarding" class="dash-mini-thumb" loading="lazy" decoding="async" referrerpolicy="no-referrer">
        <div style="min-width:0; flex:1;">
          <div style="font-weight:700; color: var(--navy-deep); font-size:0.9rem;">02. Optional Student Onboarding</div>
          <div style="color:var(--text-muted); font-size:0.8rem; margin:0.25rem 0 0.55rem;">Add your stream, state, or scholarship preferences whenever you want tailored guidance.</div>
          <a href="./onboarding.html" class="btn btn-outline btn-sm">Open Optional Onboarding</a>
        </div>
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
        this.updateHeroMetrics();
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
        this.updateHeroMetrics();
        this.syncProgress();
      }

      if (e.target.classList.contains('goal-checkbox')) {
        const gid = e.target.getAttribute('data-gid');
        let goals = JSON.parse(localStorage.getItem('unlost_weekly_goals') || '[]');
        goals = goals.map(g => g.id === gid ? { ...g, done: e.target.checked } : g);
        localStorage.setItem('unlost_weekly_goals', JSON.stringify(goals));
        this.renderLearningGoals();
        this.updateHeroMetrics();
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
        this.updateHeroMetrics();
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
        this.updateHeroMetrics();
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

    // PDF Report Generator Download Triggers (requires both completed Career DNA & reviewed roadmap)
    const triggerReportDownload = () => {
      const surveyData = this.getLatestSurveyData();
      if (!surveyData) {
        if (window.UnlostApp) {
          window.UnlostApp.showToast('Complete the 12-Step Career DNA Assessment to generate your personalised PDF report.');
        }
        window.location.href = './survey.html';
        return;
      }

      if (!this.hasReviewedRoadmap()) {
        const rmId = this.getTargetRoadmapId(surveyData);
        if (window.UnlostApp) {
          window.UnlostApp.showToast('Inspect your matched roadmap and mark it reviewed to unlock PDF download.');
        }
        window.location.href = `./roadmap-details.html?id=${encodeURIComponent(rmId)}`;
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
