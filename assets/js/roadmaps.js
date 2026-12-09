/**
 * UNLOST — Stage-Based & Career Roadmap Controller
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
          <div class="charcoal-card" style="border-color: rgba(255,255,255,0.28); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem;">
            <div>
              <span class="tag tag-silver" style="margin-bottom:0.45rem;">Matched To Your Profile · ${this.esc(studentStage)}</span>
              <h2 style="font-size:1.15rem; color:#ffffff; margin-bottom:0.25rem;">${this.esc(matchedStageRm.title)}</h2>
              <p style="font-size:0.88rem; color:var(--text-muted);">${this.esc(matchedStageRm.overview)}</p>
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
        <article class="charcoal-card" style="display:flex; flex-direction:column; justify-content:space-between; ${isCurrentStage ? 'border-color:rgba(255,255,255,0.32);' : ''}">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem; margin-bottom:0.8rem;">
              <div style="display:flex; flex-wrap:wrap; gap:0.4rem;">
                <span class="tag tag-silver">${rm.isStageRoadmap ? this.esc(rm.stage) : 'Career Blueprint'}</span>
                <span class="tag mono">${total} Phases</span>
                ${isCurrentStage ? `<span class="tag" style="border-color:#ffffff; color:#ffffff;">Your Stage</span>` : ''}
              </div>
              <button onclick="window.UnlostRoadmaps.toggleSave('${this.esc(rm.id)}', this)" class="btn btn-ghost btn-icon" aria-label="Save roadmap">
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
            <a href="./roadmap-details.html?id=${encodeURIComponent(rm.id)}" class="btn btn-primary btn-sm" style="flex:1;">Open Roadmap Steps</a>
            ${!rm.isStageRoadmap && rm.careerId ? `<a href="./career-details.html?id=${encodeURIComponent(rm.careerId)}" class="btn btn-outline btn-sm">Career Profile</a>` : `<a href="./ask-unlost.html?q=${encodeURIComponent('Help me customize my roadmap for ' + rm.stage)}" class="btn btn-outline btn-sm">Ask AI</a>`}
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

    container.innerHTML = `
      <div style="margin-bottom: 2.5rem;">
        <a href="./roadmaps.html" style="color:var(--text-muted); font-size:0.85rem; display:inline-flex; align-items:center; gap:0.4rem; margin-bottom:1.25rem;">
          ← Back to All Roadmaps
        </a>
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:1.5rem;">
          <div>
            <span class="tag tag-silver" style="margin-bottom:0.65rem;">${rm.isStageRoadmap ? 'Stage Guide · ' + this.esc(rm.stage) : 'Career Blueprint'}</span>
            <h1 class="section-title" style="margin-bottom:0.5rem;">${this.esc(rm.title)}</h1>
            <p class="section-subtitle">${this.esc(rm.overview)}</p>
          </div>
          <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
            <button onclick="window.UnlostRoadmaps.toggleSave('${this.esc(rm.id)}', this)" class="btn btn-outline btn-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="${isSaved ? 'white' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
              ${isSaved ? 'Saved' : 'Save Roadmap'}
            </button>
            <a href="./ask-unlost.html?q=${encodeURIComponent('Help me build a personalized weekly schedule for: ' + rm.title)}" class="btn btn-primary btn-sm">Customize with Ask UNLOST →</a>
          </div>
        </div>

        <div class="charcoal-card" style="margin-top:2rem; padding:1.25rem 1.5rem;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.55rem;">
            <span style="font-weight:600; color:#ffffff;">Milestones Completed: ${doneCount} of ${total}</span>
            <span class="tag tag-silver mono">${percent}%</span>
          </div>
          <div class="progress-track" style="height:8px;">
            <div class="progress-fill" style="width: ${percent}%;"></div>
          </div>
        </div>
      </div>

      <div style="display:flex; flex-direction:column; gap:1.5rem;">
        ${rm.milestones.map((m, idx) => {
          const isDone = completed.includes(m.id);
          return `
            <article class="charcoal-card" style="border-left: 3px solid ${isDone ? '#ffffff' : 'rgba(192,197,206,0.35)'};">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:1rem;">
                <div>
                  <div style="display:flex; align-items:center; gap:0.65rem; flex-wrap:wrap; margin-bottom:0.4rem;">
                    <span class="tag tag-silver mono">PHASE 0${idx + 1}</span>
                    <span style="font-size:0.78rem; color:var(--text-muted); text-transform:uppercase; letter-spacing:0.06em;">${this.esc(m.phase)}</span>
                  </div>
                  <h2 style="color:#ffffff; font-size:1.18rem; font-weight:700;">${this.esc(m.title)}</h2>
                </div>
                <div style="display:flex; align-items:center; gap:0.65rem; flex-wrap:wrap;">
                  <span class="tag mono">${this.esc(m.duration)}</span>
                  <label style="display:flex; align-items:center; gap:0.5rem; cursor:pointer; background:var(--bg-pitch); padding:0.4rem 0.85rem; border-radius:var(--radius-sm); border:1px solid ${isDone ? '#ffffff' : 'var(--border-subtle)'};">
                    <input type="checkbox" class="milestone-toggle" data-id="${this.esc(m.id)}" ${isDone ? 'checked' : ''} style="accent-color:#ffffff; width:15px; height:15px;">
                    <span style="font-size:0.82rem; font-weight:600; color:${isDone ? '#ffffff' : 'var(--text-muted)'};">${isDone ? 'Completed' : 'Mark Complete'}</span>
                  </label>
                </div>
              </div>

              <div style="margin-top:1.2rem;">
                <div style="font-size:0.74rem; font-weight:700; text-transform:uppercase; color:var(--silver-metallic); letter-spacing:0.08em; margin-bottom:0.65rem;">Action Checklist</div>
                <ul style="list-style:none; display:flex; flex-direction:column; gap:0.55rem;">
                  ${(m.keyActions || []).map(action => `
                    <li style="display:flex; align-items:flex-start; gap:0.65rem; color:var(--text-main); font-size:0.92rem; line-height:1.58;">
                      <span style="color:var(--silver-metallic);">—</span>
                      <span>${this.esc(action)}</span>
                    </li>
                  `).join('')}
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
