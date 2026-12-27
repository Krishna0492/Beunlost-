/**
 * UNLOST — Visual Interactive Stage & Career Roadmap Controller
 * Features visual 8-stage pathway strip (Class 10 -> Career), structured blueprint summary,
 * expandable accordion milestone cards, and live completion progress tracking.
 */

window.UnlostRoadmaps = {
  activeFilter: 'all',
  openMilestones: {},

  esc(str) {
    if (window.UnlostApp && typeof window.UnlostApp.escapeHtml === 'function') {
      return window.UnlostApp.escapeHtml(str);
    }
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  },

  getData() {
    return (window.UNLOST_DATA && window.UNLOST_DATA.roadmaps) ? window.UNLOST_DATA.roadmaps : [];
  },

  getCompletedMilestones() {
    try {
      const parsed = JSON.parse(localStorage.getItem('unlost_completed_milestones') || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  getStudentStage() {
    try {
      const p = window.UnlostApp && typeof window.UnlostApp.getStudentProfile === 'function'
        ? window.UnlostApp.getStudentProfile()
        : JSON.parse(localStorage.getItem('unlost_student_profile') || '{}');
      return p.educationLevel || '';
    } catch {
      return '';
    }
  },

  buildBlueprintSummary(rm) {
    const careers = (window.UNLOST_DATA && window.UNLOST_DATA.careers) || [];
    const exams = window.UNLOST_EXAMS_31 || (window.UNLOST_DATA && window.UNLOST_DATA.entranceExams) || [];
    const linkedCareer = rm.careerId
      ? careers.find(c => c.id === rm.careerId)
      : null;
    const enriched = linkedCareer && window.UnlostCareerEnricher
      ? window.UnlostCareerEnricher.getEnriched(linkedCareer)
      : linkedCareer;

    if (enriched) {
      return {
        startingRequirements: `Recommended school subjects: ${(enriched.schoolSubjects || ['Core stream subjects']).join(', ')}. Maintain strong fundamentals and steady board performance (75%+ keeps national IIT/NIT eligibility open).`,
        degreeOptions: [enriched.educationLevel, ...(enriched.requiredEducation || [])].filter(Boolean).slice(0, 3),
        linkedExams: enriched.linkedExams || [],
        skills: enriched.importantSkills || [],
        projects: enriched.actionPlan ? enriched.actionPlan.projects : 'Build 3 original, documented domain projects showing measurable problem-solving.',
        certifications: enriched.actionPlan ? enriched.actionPlan.certifications : 'Focus on NPTEL/SWAYAM honours and recognized domain credentials.',
        internships: enriched.actionPlan ? enriched.actionPlan.internships : 'Apply for structured summer internships or research assistantships from Year 2 onwards.',
        opportunities: enriched.salaryTiers
          ? `${enriched.salaryTiers.indianMarket} ${enriched.salaryTiers.sectorSplit}`
          : (enriched.futureDemand || 'Diverse opportunities across public and private employers.'),
        alternatives: enriched.alternativePathways || ['Interdisciplinary postgraduate transition or portfolio-led direct entry.']
      };
    }

    const lower = ((rm.id || '') + ' ' + (rm.title || '') + ' ' + (rm.stage || '')).toLowerCase();
    const pickExams = (ids) => ids.map(id => exams.find(e => e.id === id)).filter(Boolean);

    if (lower.includes('10')) {
      return {
        startingRequirements: 'Completed or appearing in Class 10 Board exams; honest self-evaluation of comfort in Math, Science, Writing, and Commerce.',
        degreeOptions: ['Class 11–12 PCM / PCB / Commerce / Humanities', '3-Year Polytechnic Engineering Diploma (Lateral B.Tech option)', 'Vocational / Design Foundation Programs'],
        linkedExams: pickExams(['jee-main', 'neet-ug', 'cuet-ug', 'nda-na', 'uceed']),
        skills: ['Conceptual Reading & Note-Making', 'Numerical Fluency', 'Basic Coding or Spreadsheet Literacy', 'Time Management & Habit Consistency'],
        projects: 'Complete 2 curiosity-driven mini projects (e.g., science model, basic website/script, financial budget analysis, or design sketchbook).',
        certifications: 'NCERT Exemplar mastery, National Olympiads (IOQM/NSEP/NSEC), or free foundational CS/Math modules.',
        internships: 'Shadowing professionals, attending open-house campus visits (IIT/IISER/NLU), and participating in school STEM/debate clubs.',
        opportunities: 'Choosing the right Class 11–12 stream keeps 90%+ of future degrees open while avoiding mismatched exam pressure.',
        alternatives: ['Switching to Commerce/Economics/Law/Design after Science is always permitted; keep Mathematics if undecided.']
      };
    }

    if (lower.includes('12') || lower.includes('11')) {
      return {
        startingRequirements: 'Class 11–12 enrollment with target board aggregate >= 75% (or Top 20 percentile) for national central counselling eligibility.',
        degreeOptions: ['B.Tech / B.E. (4 Years)', 'MBBS / BDS / B.Pharm', 'BS-MS Dual Degree (IISER/IISc)', 'B.A. LL.B / BBA-MBA IPM / B.Des / B.A. (Hons)'],
        linkedExams: pickExams(['jee-main', 'jee-advanced', 'bitsat', 'neet-ug', 'cuet-ug', 'iiser-iat']),
        skills: ['Timed Mock Test Strategy & Error Logging', 'Deep NCERT Mastery', 'Application & Counselling Calendar Discipline', 'Portfolio Building (for Design/CS)'],
        projects: 'Maintain an error-analysis notebook for mocks; design/CS applicants should maintain a clean 3-piece digital portfolio.',
        certifications: 'Focus strictly on Board + Entrance Exam prep—avoid distracting paid certificates during Class 12.',
        internships: 'Use the 2-month post-exam summer break for introductory Python, Excel, or volunteer research projects.',
        opportunities: 'Direct admission into IITs, NITs, IIITs, AIIMS, IISERs, NLUs, Central Universities, and premier private institutes.',
        alternatives: ['Strong State CET colleges, CUET Central Universities, online IIT Madras BS Data Science degree, or structured single-year drop with strict Plan B.']
      };
    }

    return {
      startingRequirements: 'Current undergraduate or graduate enrollment with clear alignment toward target industry, higher studies, or public examinations.',
      degreeOptions: ['M.Tech / M.S. / M.Sc / PhD', 'MBA / PGDM (IIMs & Top B-Schools)', 'Direct Industry Entry / PSU Recruitment / Civil Services'],
      linkedExams: pickExams(['gate', 'cat', 'upsc-cse', 'iiser-iat']),
      skills: ['Domain Mastery & System/Case Design', 'GitHub / Case Portfolio Proof of Work', 'Interview Communication & Resume Precision', 'Financial & Scholarship Planning'],
      projects: 'Ship 3 end-to-end capstone projects or publish 1 peer-reviewed research paper/case study with measurable outcomes.',
      certifications: 'NPTEL/SWAYAM honours, industry-recognized associate certifications, or CFA/GATE/CAT structured preparation.',
      internships: 'Complete at least 1–2 substantive summer internships (industry, startup, or IIT/IISc/IIM summer research fellowships).',
      opportunities: 'High-growth technical, analytical, research, policy, and management roles across India and international markets.',
      alternatives: ['Skill-based lateral transitions, open-source/freelance consulting track, or public-sector exams with private backup.']
    };
  },

  setFilter(mode) {
    this.activeFilter = mode;
    ['all', 'stages', 'careers'].forEach(k => {
      const btn = document.getElementById(`tab-${k}`);
      if (!btn) return;
      btn.className = k === mode ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm';
    });
    this.renderRoadmapGrid();
  },

  initExplorer() {
    this.roadmaps = this.getData();
    if (!this.roadmaps.length) {
      setTimeout(() => {
        this.roadmaps = this.getData();
        this.renderRoadmapGrid();
      }, 150);
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const careerFilter = params.get('career');
    if (careerFilter) {
      let match = this.roadmaps.find(r => !r.isStageRoadmap && r.careerId === careerFilter);
      if (!match) {
        const key = careerFilter.toLowerCase();
        if (key.includes('doctor') || key.includes('medical')) match = this.roadmaps.find(r => r.id === 'roadmap-physician');
        else if (key.includes('software') || key.includes('ai') || key.includes('data') || key.includes('cyber')) match = this.roadmaps.find(r => r.id === 'roadmap-software');
        else if (key.includes('design') || key.includes('archit')) match = this.roadmaps.find(r => r.id === 'roadmap-product-design');
        else if (key.includes('law')) match = this.roadmaps.find(r => r.id === 'roadmap-law');
        else if (key.includes('civil') || key.includes('ias')) match = this.roadmaps.find(r => r.id === 'roadmap-civil-services');
      }
      if (match) {
        window.location.href = `./roadmap-details.html?id=${encodeURIComponent(match.id)}`;
        return;
      }
    }

    this.renderRoadmapGrid();
  },

  renderRoadmapGrid() {
    const grid = document.getElementById('roadmaps-grid');
    const banner = document.getElementById('stage-match-banner');
    if (!grid) return;

    if (!this.roadmaps || !this.roadmaps.length) {
      this.roadmaps = this.getData();
    }

    const studentStage = this.getStudentStage();
    const matchedStageRm = studentStage
      ? this.roadmaps.find(r => r.isStageRoadmap && r.stage && r.stage.toLowerCase() === studentStage.toLowerCase())
      : null;

    if (banner) {
      if (matchedStageRm) {
        banner.style.display = 'block';
        banner.innerHTML = `
          <div class="charcoal-card" style="border-color: rgba(226, 230, 238, 0.35); background: rgba(16, 18, 24, 0.94); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
            <div>
              <div class="card-meta-line" style="margin-bottom:0.4rem;">MATCHED TO YOUR PROFILE &middot; ${this.esc(studentStage)}</div>
              <h2 style="font-size:1.18rem; color:var(--navy-deep); margin-bottom:0.25rem;">${this.esc(matchedStageRm.title)}</h2>
              <p style="font-size:0.88rem; color:var(--text-muted); margin:0;">${this.esc(matchedStageRm.overview)}</p>
            </div>
            <a href="./roadmap-details.html?id=${encodeURIComponent(matchedStageRm.id)}" class="btn btn-primary btn-sm">Open My Stage Roadmap &rarr;</a>
          </div>
        `;
      } else {
        banner.style.display = 'none';
      }
    }

    let items = this.roadmaps;
    if (this.activeFilter === 'stages') items = this.roadmaps.filter(r => r.isStageRoadmap);
    if (this.activeFilter === 'careers') items = this.roadmaps.filter(r => !r.isStageRoadmap);

    const completedMilestones = this.getCompletedMilestones();
    const accentColors = ['#ffffff', '#c8cfd9', '#9aa2b1', '#e2e6ee'];

    grid.innerHTML = items.map((rm, idx) => {
      const total = rm.milestones ? rm.milestones.length : 1;
      const completed = rm.milestones ? rm.milestones.filter(m => completedMilestones.includes(m.id)).length : 0;
      const percent = Math.round((completed / total) * 100);
      const isSaved = (window.UnlostApp && typeof window.UnlostApp.isSaved === 'function')
        ? window.UnlostApp.isSaved('roadmaps', rm.id)
        : false;
      const isCurrentStage = matchedStageRm && matchedStageRm.id === rm.id;
      const accent = accentColors[idx % accentColors.length];

      return `
        <article class="charcoal-card" style="display:flex; flex-direction:column; justify-content:space-between; border-top: 3px solid ${accent};">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem; margin-bottom:0.75rem;">
              <div class="card-meta-line" style="color:${accent};">
                <span>${rm.isStageRoadmap ? this.esc(rm.stage) : 'Career Blueprint'}</span>
                <span aria-hidden="true">&middot;</span>
                <span>${total} Phases</span>
                ${isCurrentStage ? `<span aria-hidden="true">&middot;</span><span>Your Stage</span>` : ''}
              </div>
              <button type="button" onclick="window.UnlostRoadmaps.toggleSave('${this.esc(rm.id)}', this)" class="btn btn-ghost btn-icon" aria-label="Save roadmap">
                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="${isSaved ? '#ffffff' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
              </button>
            </div>
            <h3 class="card-title" style="font-size:1.18rem;">${this.esc(rm.title)}</h3>
            <p class="card-desc" style="font-size:0.9rem; line-height:1.58;">${this.esc(rm.overview)}</p>

            <div class="progress-bar-wrapper">
              <div class="progress-bar-info">
                <span>Milestones Completed</span>
                <span class="mono">${completed}/${total} (${percent}%)</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width: ${percent}%;"></div>
              </div>
            </div>
          </div>

          <div style="margin-top:1.3rem; display:flex; gap:0.5rem; border-top:1px solid var(--border-subtle); padding-top:1rem;">
            <a href="./roadmap-details.html?id=${encodeURIComponent(rm.id)}" class="btn btn-primary btn-sm" style="flex:1; justify-content:center;">Open Visual Roadmap</a>
            ${!rm.isStageRoadmap && rm.careerId ? `<a href="./career-details.html?id=${encodeURIComponent(rm.careerId)}" class="btn btn-outline btn-sm">Career Guide</a>` : `<a href="./entrance-exams.html" class="btn btn-outline btn-sm">Exams</a>`}
          </div>
        </article>
      `;
    }).join('');
  },

  toggleSave(id, btn) {
    const isNowSaved = (window.UnlostApp && typeof window.UnlostApp.toggleBookmark === 'function')
      ? window.UnlostApp.toggleBookmark('roadmaps', id)
      : false;
    const svg = btn ? btn.querySelector('svg') : null;
    if (svg) svg.setAttribute('fill', isNowSaved ? '#ffffff' : 'none');
  },

  initDetails() {
    const data = window.UNLOST_DATA;
    if (!data || !data.roadmaps) {
      setTimeout(() => this.initDetails(), 150);
      return;
    }
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const rm = id ? data.roadmaps.find(r => r.id === id) : null;
    if (!rm) { const c=document.getElementById('roadmap-details-content')||document.querySelector('main .container'); if(c) c.innerHTML='<div class="charcoal-card not-found-card"><h1 class="section-title">Choose a roadmap first</h1><p class="section-subtitle">This link does not name a roadmap, or it was not found.</p><p><a class="btn btn-primary" href="./roadmaps.html">Browse roadmaps</a></p></div>'; return; }

    document.title = `${rm.title} — UNLOST Roadmap`;
    this.currentRoadmap = rm;
    // Open first milestone by default so students get immediate clarity without walls of text
    if (rm.milestones && rm.milestones.length) {
      this.openMilestones = { [rm.milestones[0].id]: true };
    }
    this.renderRoadmapDetailsView();
  },

  toggleAccordion(mid) {
    this.openMilestones[mid] = !this.openMilestones[mid];
    const card = document.querySelector(`.roadmap-accordion-card[data-mid="${mid}"]`);
    const btn = card ? card.querySelector('.roadmap-accordion-toggle') : null;
    if (card) {
      card.classList.toggle('is-open', !!this.openMilestones[mid]);
    }
    if (btn) {
      btn.setAttribute('aria-expanded', this.openMilestones[mid] ? 'true' : 'false');
      btn.textContent = this.openMilestones[mid] ? 'Hide Steps' : 'Expand Steps';
    }
  },

  renderVisualJourneyStrip() {
    const stages = [
      { step: '01', label: 'Class 10', bg: 'rgba(255,255,255,0.06)', ink: '#e2e6ee', icon: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>' },
      { step: '02', label: 'Class 11–12', bg: 'rgba(255,255,255,0.06)', ink: '#ffffff', icon: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/>' },
      { step: '03', label: 'Entrance Exam', bg: 'rgba(255,255,255,0.06)', ink: '#c8cfd9', icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>' },
      { step: '04', label: 'College', bg: 'rgba(255,255,255,0.06)', ink: '#e2e6ee', icon: '<path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/>' },
      { step: '05', label: 'Degree', bg: 'rgba(255,255,255,0.06)', ink: '#ffffff', icon: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>' },
      { step: '06', label: 'Skills', bg: 'rgba(255,255,255,0.06)', ink: '#c8cfd9', icon: '<polyline points="8 7 3 12 8 17"/><polyline points="16 7 21 12 16 17"/>' },
      { step: '07', label: 'Internship', bg: 'rgba(255,255,255,0.06)', ink: '#e2e6ee', icon: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>' },
      { step: '08', label: 'Career', bg: 'rgba(255,255,255,0.1)', ink: '#ffffff', icon: '<circle cx="12" cy="12" r="10"/><polyline points="9 12 11 14 15 10"/>' }
    ];

    return `
      <div class="roadmap-flow-strip" aria-label="Visual Career Pathway Progression">
        ${stages.map(s => `
          <div class="roadmap-flow-node">
            <span class="roadmap-flow-icon" style="background:${s.bg}; color:${s.ink}; border:1px solid var(--border-subtle);" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${s.icon}</svg>
            </span>
            <span>STAGE ${s.step}</span>
            <strong>${s.label}</strong>
          </div>
        `).join('')}
      </div>
    `;
  },

  renderRoadmapDetailsView() {
    const container = document.getElementById('roadmap-details-content');
    const rm = this.currentRoadmap;
    if (!container || !rm) return;

    if (window.UnlostApp && typeof window.UnlostApp.setSelectedRoadmapId === 'function') {
      window.UnlostApp.setSelectedRoadmapId(rm.id);
    }

    const completed = this.getCompletedMilestones();
    const total = rm.milestones.length;
    const doneCount = rm.milestones.filter(m => completed.includes(m.id)).length;
    const percent = Math.round((doneCount / total) * 100);
    const isSaved = (window.UnlostApp && typeof window.UnlostApp.isSaved === 'function')
      ? window.UnlostApp.isSaved('roadmaps', rm.id)
      : false;
    const isReviewed = (window.UnlostApp && typeof window.UnlostApp.isRoadmapReviewed === 'function')
      ? window.UnlostApp.isRoadmapReviewed(rm.id)
      : false;
    const surveyResult = (() => {
      try {
        return JSON.parse(localStorage.getItem('unlost_survey_result') || 'null');
      } catch {
        return null;
      }
    })();
    const hasSurvey = Boolean(surveyResult && (surveyResult.unlocked || (Array.isArray(surveyResult.recommendedCareers) && surveyResult.recommendedCareers.length > 0)));
    const bp = this.buildBlueprintSummary(rm);

    container.innerHTML = `
      <nav class="unlost-breadcrumb" aria-label="Breadcrumb">
        <a href="./index.html">Home</a>
        <span aria-hidden="true">/</span>
        <a href="./roadmaps.html">Roadmaps</a>
        <span aria-hidden="true">/</span>
        <span class="crumb-current">${this.esc(rm.title)}</span>
      </nav>

      <div style="margin-bottom: 1.75rem;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:1.5rem;">
          <div style="max-width:740px;">
            <div class="card-meta-line" style="margin-bottom:0.5rem;">
              <span>${rm.isStageRoadmap ? 'Stage Guide · ' + this.esc(rm.stage) : 'Visual Career Blueprint'}</span>
              <span aria-hidden="true">&middot;</span>
              <span>${total} Interactive Milestones</span>
            </div>
            <h1 class="section-title" style="margin-bottom:0.5rem;">${this.esc(rm.title)}</h1>
            <p class="section-subtitle">${this.esc(rm.overview)}</p>
          </div>
          <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
            <button type="button" onclick="window.UnlostRoadmaps.toggleSave('${this.esc(rm.id)}', this)" class="btn btn-outline btn-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="${isSaved ? '#ffffff' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
              ${isSaved ? 'Saved' : 'Save Roadmap'}
            </button>
            <a href="./survey.html" class="btn btn-primary btn-sm">Personalise via Career DNA &rarr;</a>
          </div>
        </div>

        <!-- Visual 8-Stage Journey Strip -->
        ${this.renderVisualJourneyStrip()}

        <!-- Live Completion Progress Bar -->
        <div class="charcoal-card" style="padding:1.25rem 1.45rem; background: rgba(255,255,255,0.03); border-color: var(--border-subtle); margin-bottom:1rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.55rem;">
            <span style="font-weight:700; color:var(--navy-deep);">Milestones Completed: ${doneCount} of ${total}</span>
            <span class="mono" id="roadmap-progress-pct" style="font-size:0.88rem; color:#ffffff; font-weight:700;">${percent}%</span>
          </div>
          <div class="progress-track" style="height:10px;">
            <div class="progress-fill" style="width: ${percent}%;"></div>
          </div>
        </div>

        <!-- Roadmap Review & PDF Unlock Card -->
        <div id="roadmap-pdf-unlock-card" class="charcoal-card" style="padding:1.25rem 1.45rem; border-color:${isReviewed ? 'rgba(255,255,255,0.45)' : 'var(--border-subtle)'}; background:rgba(16,18,24,0.92); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
          <div style="max-width:650px;">
            <div class="card-meta-line" style="margin-bottom:0.35rem; color:var(--silver-light);">
              ${isReviewed ? 'ROADMAP REVIEWED · PDF EXPORT UNLOCKED' : 'ROADMAP REVIEW & PDF UNLOCK'}
            </div>
            <h2 style="font-size:1.12rem; color:#ffffff; margin-bottom:0.25rem;">
              ${isReviewed ? 'Roadmap Verified — Complete Career DNA PDF Ready' : 'Confirm Roadmap Review to Unlock Your Personalised PDF Report'}
            </h2>
            <p style="font-size:0.85rem; color:var(--text-muted); margin:0;">
              ${isReviewed
                ? 'You have reviewed the milestone steps and backup pathways for this direction. You can export your 6-page PDF dossier now.'
                : 'Inspect the step-by-step phases and trade-offs below, then mark this roadmap reviewed to unlock PDF dossier downloads.'}
            </p>
          </div>
          <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
            <button type="button" id="mark-roadmap-reviewed-btn" class="btn ${isReviewed ? 'btn-outline' : 'btn-primary'} btn-sm">
              ${isReviewed ? 'Reviewed ✓' : 'Mark Roadmap Reviewed'}
            </button>
            ${hasSurvey
              ? `<button type="button" id="roadmap-download-pdf-btn" class="btn ${isReviewed ? 'btn-primary' : 'btn-outline'} btn-sm">${isReviewed ? 'Download Complete Career PDF Dossier' : 'PDF Locked Until Reviewed'}</button>`
              : `<a href="./survey.html" class="btn btn-outline btn-sm">Take 41-Card Career DNA &rarr;</a>`
            }
          </div>
        </div>
      </div>

      <!-- Expandable Phase-by-Phase Interactive Milestone Accordion -->
      <section style="margin-bottom: 2.25rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:1.1rem;">
          <div>
            <span class="section-eyebrow" style="margin-bottom:0.2rem;">STEP-BY-STEP TRACKER</span>
            <h2 class="card-title" style="font-size:1.35rem; margin:0;">Interactive Milestone Phases</h2>
          </div>
          <span style="font-size:0.84rem; color:var(--text-muted);">Click any phase to expand detailed action steps.</span>
        </div>

        <div class="roadmap-accordion-list">
          ${rm.milestones.map((m, idx) => {
            const isDone = completed.includes(m.id);
            const isOpen = !!this.openMilestones[m.id];
            return `
              <article class="roadmap-accordion-card ${isDone ? 'is-done' : ''} ${isOpen ? 'is-open' : ''}" data-mid="${this.esc(m.id)}">
                <div class="roadmap-accordion-head" onclick="if(!event.target.closest('label')) window.UnlostRoadmaps.toggleAccordion('${this.esc(m.id)}')">
                  <div class="roadmap-accordion-left">
                    <span class="roadmap-step-badge">${isDone ? '✓' : '0' + (idx + 1)}</span>
                    <div style="min-width:0;">
                      <div class="card-meta-line" style="margin-bottom:0.2rem;">
                        <span>${this.esc(m.phase)}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span>${this.esc(m.duration)}</span>
                      </div>
                      <h3 style="font-family:var(--font-display); color:var(--navy-deep); font-size:1.12rem; font-weight:800; line-height:1.25;">${this.esc(m.title)}</h3>
                    </div>
                  </div>
                  <div style="display:flex; align-items:center; gap:0.65rem; flex-wrap:wrap;">
                    <label style="display:flex; align-items:center; gap:0.45rem; cursor:pointer; background:${isDone ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.04)'}; padding:0.4rem 0.78rem; border-radius:10px; border:1px solid ${isDone ? 'rgba(255,255,255,0.38)' : 'var(--border-subtle)'};">
                      <input type="checkbox" class="milestone-toggle" data-id="${this.esc(m.id)}" ${isDone ? 'checked' : ''} style="accent-color:#ffffff; width:15px; height:15px;">
                      <span style="font-size:0.8rem; font-weight:700; color:${isDone ? '#ffffff' : 'var(--silver-light)'};">${isDone ? 'Completed' : 'Mark Done'}</span>
                    </label>
                    <button type="button" class="roadmap-accordion-toggle" aria-expanded="${isOpen ? 'true' : 'false'}">
                      ${isOpen ? 'Hide Steps' : 'Expand Steps'}
                    </button>
                  </div>
                </div>

                <div class="roadmap-accordion-body">
                  <div class="detail-subhead">Action Checklist</div>
                  <ul class="clean-list">
                    ${(m.keyActions || []).map(action => `<li>${this.esc(action)}</li>`).join('')}
                  </ul>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </section>

      <!-- Structured Roadmap Architecture Overview -->
      <section class="charcoal-card" style="margin-bottom: 2rem;">
        <h2 class="card-title" style="margin-bottom:1.1rem; font-size:1.3rem;">Eligibility, Exams &amp; Opportunity Snapshot</h2>
        <div class="spec-grid">
          <div class="spec-item">
            <div class="spec-label">Starting Requirements</div>
            <div class="spec-val">${this.esc(bp.startingRequirements)}</div>
          </div>
          <div class="spec-item">
            <div class="spec-label">Degree &amp; Qualification Options</div>
            <ul class="clean-list">${bp.degreeOptions.map(d => `<li>${this.esc(d)}</li>`).join('')}</ul>
          </div>
          <div class="spec-item">
            <div class="spec-label">Target Entrance Exams</div>
            <div style="display:flex; flex-direction:column; gap:0.45rem; margin-top:0.25rem;">
              ${bp.linkedExams.map(ex => `<a href="./exam-details.html?id=${encodeURIComponent(ex.id)}" style="color:#e2e6ee; font-size:0.88rem; font-weight:700;">${this.esc(ex.name)} Guide &rarr;</a>`).join('')}
            </div>
          </div>
          <div class="spec-item">
            <div class="spec-label">Core Skills to Build</div>
            <ul class="clean-list">${bp.skills.slice(0, 4).map(s => `<li>${this.esc(s)}</li>`).join('')}</ul>
          </div>
          <div class="spec-item">
            <div class="spec-label">Projects to Build</div>
            <div class="spec-val">${this.esc(bp.projects)}</div>
          </div>
          <div class="spec-item">
            <div class="spec-label">Certifications &amp; Internships</div>
            <div class="spec-val">${this.esc(bp.certifications)}<br><br><strong style="color:var(--navy-deep);">Internships:</strong> ${this.esc(bp.internships)}</div>
          </div>
          <div class="spec-item">
            <div class="spec-label">Career Opportunities</div>
            <div class="spec-val">${this.esc(bp.opportunities)}</div>
          </div>
          <div class="spec-item">
            <div class="spec-label">Alternative &amp; Backup Pathways</div>
            <ul class="clean-list">${bp.alternatives.map(a => `<li>${this.esc(a)}</li>`).join('')}</ul>
          </div>
        </div>
      </section>
    `;

    const reviewBtn = document.getElementById('mark-roadmap-reviewed-btn');
    if (reviewBtn) {
      reviewBtn.addEventListener('click', () => {
        if (window.UnlostApp && typeof window.UnlostApp.markRoadmapReviewed === 'function') {
          window.UnlostApp.markRoadmapReviewed(rm.id);
          window.UnlostApp.showToast('Roadmap marked reviewed — Career DNA PDF export is now unlocked!');
        }
        this.renderRoadmapDetailsView();
      });
    }

    const pdfBtn = document.getElementById('roadmap-download-pdf-btn');
    if (pdfBtn) {
      pdfBtn.addEventListener('click', () => {
        const reviewedNow = window.UnlostApp && typeof window.UnlostApp.isRoadmapReviewed === 'function'
          ? window.UnlostApp.isRoadmapReviewed(rm.id)
          : false;
        if (!reviewedNow) {
          if (window.UnlostApp) window.UnlostApp.showToast('Please click "Mark Roadmap Reviewed" first to unlock PDF download.');
          return;
        }
        if (surveyResult && window.UnlostReportGenerator && typeof window.UnlostReportGenerator.generate6PageReport === 'function') {
          window.UnlostApp.showToast('Generating your personalised Career DNA PDF report...');
          window.UnlostReportGenerator.generate6PageReport(surveyResult);
        }
      });
    }

    container.querySelectorAll('.milestone-toggle').forEach(chk => {
      chk.addEventListener('change', (e) => {
        const mid = e.target.getAttribute('data-id');
        let currentCompleted = this.getCompletedMilestones();
        if (e.target.checked) {
          if (!currentCompleted.includes(mid)) currentCompleted.push(mid);
          if (window.UnlostApp) window.UnlostApp.showToast('Milestone marked complete');
        } else {
          currentCompleted = currentCompleted.filter(id => id !== mid);
          if (window.UnlostApp) window.UnlostApp.showToast('Milestone updated');
        }
        localStorage.setItem('unlost_completed_milestones', JSON.stringify(currentCompleted));
        if (window.UnlostAuth && typeof window.UnlostAuth.saveWorkspaceItemsToCloud === 'function') {
          window.UnlostAuth.saveWorkspaceItemsToCloud().catch(() => {});
        }
        this.renderRoadmapDetailsView();
      });
    });
  }
};
