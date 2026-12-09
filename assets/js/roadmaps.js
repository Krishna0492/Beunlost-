/**
 * UNLOST — Stage-Based & Career Roadmap Controller
 * Enriched with Starting Requirements, Linked Entrance Exams, Degrees, Skills,
 * Projects, Certifications, Internships, Career Opportunities & Alternative Pathways.
 */

window.UnlostRoadmaps = {
  activeFilter: 'all',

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
      const match = this.roadmaps.find(r => !r.isStageRoadmap && r.careerId === careerFilter);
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
          <div class="charcoal-card" style="border-color: rgba(223,194,134,0.45); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
            <div>
              <div class="card-meta-line" style="color:var(--gold-champagne); margin-bottom:0.4rem;">MATCHED TO YOUR PROFILE &middot; ${this.esc(studentStage)}</div>
              <h2 style="font-size:1.15rem; color:#ffffff; margin-bottom:0.25rem;">${this.esc(matchedStageRm.title)}</h2>
              <p style="font-size:0.88rem; color:var(--text-muted); margin:0;">${this.esc(matchedStageRm.overview)}</p>
            </div>
            <a href="./roadmap-details.html?id=${encodeURIComponent(matchedStageRm.id)}" class="btn btn-primary btn-sm">Open My Stage Roadmap →</a>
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

    grid.innerHTML = items.map(rm => {
      const total = rm.milestones ? rm.milestones.length : 1;
      const completed = rm.milestones ? rm.milestones.filter(m => completedMilestones.includes(m.id)).length : 0;
      const percent = Math.round((completed / total) * 100);
      const isSaved = (window.UnlostApp && typeof window.UnlostApp.isSaved === 'function')
        ? window.UnlostApp.isSaved('roadmaps', rm.id)
        : false;
      const isCurrentStage = matchedStageRm && matchedStageRm.id === rm.id;

      return `
        <article class="charcoal-card card-3d-tilt" data-tilt-card style="display:flex; flex-direction:column; justify-content:space-between; ${isCurrentStage ? 'border-color:rgba(223,194,134,0.52);' : ''}">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem; margin-bottom:0.75rem;">
              <div class="card-meta-line">
                <span>${rm.isStageRoadmap ? this.esc(rm.stage) : 'Career Blueprint'}</span>
                <span aria-hidden="true">&middot;</span>
                <span>${total} Phases</span>
                ${isCurrentStage ? `<span aria-hidden="true">&middot;</span><span style="color:var(--gold-light);">Your Stage</span>` : ''}
              </div>
              <button type="button" onclick="window.UnlostRoadmaps.toggleSave('${this.esc(rm.id)}', this)" class="btn btn-ghost btn-icon" aria-label="Save roadmap">
                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="${isSaved ? 'white' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
              </button>
            </div>
            <h3 class="card-title" style="font-size:1.12rem;">${this.esc(rm.title)}</h3>
            <p class="card-desc" style="font-size:0.88rem; line-height:1.58;">${this.esc(rm.overview)}</p>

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

          <div style="margin-top:1.35rem; display:flex; gap:0.5rem; border-top:1px solid var(--border-subtle); padding-top:1rem;">
            <a href="./roadmap-details.html?id=${encodeURIComponent(rm.id)}" class="btn btn-primary btn-sm" style="flex:1; justify-content:center;">Open Full Blueprint</a>
            ${!rm.isStageRoadmap && rm.careerId ? `<a href="./career-details.html?id=${encodeURIComponent(rm.careerId)}" class="btn btn-outline btn-sm">Career Guide</a>` : `<a href="./entrance-exams.html" class="btn btn-outline btn-sm">Exams</a>`}
          </div>
        </article>
      `;
    }).join('');

    if (window.UnlostEffects3D && typeof window.UnlostEffects3D.bindCards === 'function') {
      window.UnlostEffects3D.bindCards(grid);
    }
  },

  toggleSave(id, btn) {
    const isNowSaved = (window.UnlostApp && typeof window.UnlostApp.toggleBookmark === 'function')
      ? window.UnlostApp.toggleBookmark('roadmaps', id)
      : false;
    const svg = btn ? btn.querySelector('svg') : null;
    if (svg) svg.setAttribute('fill', isNowSaved ? 'white' : 'none');
  },

  initDetails() {
    const data = window.UNLOST_DATA;
    if (!data || !data.roadmaps) {
      setTimeout(() => this.initDetails(), 150);
      return;
    }
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || 'stage-after-12';
    const rm = data.roadmaps.find(r => r.id === id) || data.roadmaps[0];
    if (!rm) return;

    document.title = `${rm.title} — UNLOST Roadmap`;
    this.currentRoadmap = rm;
    this.renderRoadmapDetailsView();
  },

  renderRoadmapDetailsView() {
    const container = document.getElementById('roadmap-details-content');
    const rm = this.currentRoadmap;
    if (!container || !rm) return;

    const completed = this.getCompletedMilestones();
    const total = rm.milestones.length;
    const doneCount = rm.milestones.filter(m => completed.includes(m.id)).length;
    const percent = Math.round((doneCount / total) * 100);
    const isSaved = (window.UnlostApp && typeof window.UnlostApp.isSaved === 'function')
      ? window.UnlostApp.isSaved('roadmaps', rm.id)
      : false;
    const bp = this.buildBlueprintSummary(rm);

    container.innerHTML = `
      <nav class="unlost-breadcrumb" aria-label="Breadcrumb">
        <a href="./index.html">Home</a>
        <span aria-hidden="true">/</span>
        <a href="./roadmaps.html">Roadmaps</a>
        <span aria-hidden="true">/</span>
        <span class="crumb-current">${this.esc(rm.title)}</span>
      </nav>

      <div style="margin-bottom: 2rem;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:1.5rem;">
          <div style="max-width:740px;">
            <div class="card-meta-line" style="margin-bottom:0.55rem;">
              <span>${rm.isStageRoadmap ? 'Stage Guide · ' + this.esc(rm.stage) : 'Career Blueprint'}</span>
              <span aria-hidden="true">&middot;</span>
              <span>${total} Actionable Phases</span>
            </div>
            <h1 class="section-title" style="margin-bottom:0.5rem;">${this.esc(rm.title)}</h1>
            <p class="section-subtitle">${this.esc(rm.overview)}</p>
          </div>
          <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
            <button type="button" onclick="window.UnlostRoadmaps.toggleSave('${this.esc(rm.id)}', this)" class="btn btn-outline btn-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="${isSaved ? 'white' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
              ${isSaved ? 'Saved' : 'Save Roadmap'}
            </button>
            <a href="./survey.html" class="btn btn-primary btn-sm">Personalise via 8-Step Guide →</a>
          </div>
        </div>

        <div class="charcoal-card" style="margin-top:1.75rem; padding:1.2rem 1.45rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.55rem;">
            <span style="font-weight:600; color:#ffffff;">Milestones Completed: ${doneCount} of ${total}</span>
            <span class="mono" style="font-size:0.84rem; color:var(--gold-light); font-weight:700;">${percent}%</span>
          </div>
          <div class="progress-track" style="height:8px;">
            <div class="progress-fill" style="width: ${percent}%;"></div>
          </div>
        </div>
      </div>

      <!-- Structured Roadmap Architecture Overview -->
      <section class="charcoal-card" style="margin-bottom: 2rem; border-color: rgba(223,194,134,0.32);">
        <h2 class="card-title" style="margin-bottom:1rem;">Complete Roadmap Blueprint</h2>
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
            <div style="display:flex; flex-direction:column; gap:0.4rem; margin-top:0.25rem;">
              ${bp.linkedExams.map(ex => `<a href="./exam-details.html?id=${encodeURIComponent(ex.id)}" style="color:var(--gold-light); font-size:0.86rem; font-weight:600;">${this.esc(ex.name)} (31-Section Guide) →</a>`).join('')}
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
            <div class="spec-val">${this.esc(bp.certifications)}<br><br><strong style="color:#ffffff;">Internships:</strong> ${this.esc(bp.internships)}</div>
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

      <!-- Interactive Phase-by-Phase Milestone Tracker -->
      <div style="display:flex; flex-direction:column; gap:1.35rem;">
        ${rm.milestones.map((m, idx) => {
          const isDone = completed.includes(m.id);
          return `
            <article class="charcoal-card" style="border-left: 3px solid ${isDone ? '#dfc286' : 'rgba(192,197,206,0.35)'};">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:1rem;">
                <div>
                  <div class="card-meta-line" style="margin-bottom:0.35rem;">
                    <span>PHASE 0${idx + 1}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span>${this.esc(m.phase)}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span>${this.esc(m.duration)}</span>
                  </div>
                  <h2 style="color:#ffffff; font-size:1.14rem; font-weight:700;">${this.esc(m.title)}</h2>
                </div>
                <label style="display:flex; align-items:center; gap:0.5rem; cursor:pointer; background:rgba(6,7,11,0.8); padding:0.42rem 0.85rem; border-radius:var(--radius-sm); border:1px solid ${isDone ? '#dfc286' : 'var(--border-subtle)'};">
                  <input type="checkbox" class="milestone-toggle" data-id="${this.esc(m.id)}" ${isDone ? 'checked' : ''} style="accent-color:#dfc286; width:15px; height:15px;">
                  <span style="font-size:0.82rem; font-weight:600; color:${isDone ? '#efe0bc' : 'var(--text-muted)'};">${isDone ? 'Completed' : 'Mark Complete'}</span>
                </label>
              </div>

              <div style="margin-top:1.1rem;">
                <div class="detail-subhead">Action Checklist</div>
                <ul class="clean-list">
                  ${(m.keyActions || []).map(action => `<li>${this.esc(action)}</li>`).join('')}
                </ul>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;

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
