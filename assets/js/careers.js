/**
 * UNLOST — Career Explorer, Side-by-Side Comparison & Complete A–H Career Profile Controller
 */

window.UnlostCareers = {
  compareIds: [],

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

  normalizeCategory(rawCat, item) {
    if (item && item.domain) return item.domain;
    const title = (item && item.title ? item.title : '').toLowerCase();
    const cat = String(rawCat || (item && item.category) || '').toLowerCase();
    const ind = (item && item.industry ? item.industry : '').toLowerCase();
    const text = `${title} ${cat} ${ind}`;

    if (/(software|data scientist|\bai\b|\bml\b|cybersecurity|cloud|web dev|computer)/.test(text)) return 'Computer Science';
    if (/(entrepreneur|founder|startup)/.test(text)) return 'Entrepreneurship';
    if (/(psycholog|counsel|therap)/.test(text)) return 'Psychology';
    if (/(surgeon|doctor|mbbs|medical|healthcare|clinical|pharmac)/.test(text)) return 'Healthcare';
    if (/(bank|finance|accountant|actuar|quant|\bca\b)/.test(text)) return 'Finance';
    if (/(lawyer|legal|advocate|judic)/.test(text)) return 'Law';
    if (/(design|architect|\bux\b|\bui\b)/.test(text)) return 'Design';
    if (/(civil servant|\bias\b|\bips\b|government|public policy|diplomat)/.test(text)) return 'Government';
    if (/(journal|media|film|content|communicat)/.test(text)) return 'Media';
    if (/(research|scientist|bioinform|biotech|astrophys|chemist)/.test(text)) return 'Research';
    if (/(business|product manager|management|consult|econom)/.test(text)) return 'Business';
    if (/(humanit|sociolog|histor|teacher|professor)/.test(text)) return 'Humanities';
    if (/(engineer|robotics|aerospace|vlsi|semiconductor)/.test(text)) return 'Engineering';
    return 'Research';
  },

  getData() {
    if (window.UnlostCareerEnricher && typeof window.UnlostCareerEnricher.enrichAll === 'function') {
      window.UnlostCareerEnricher.enrichAll();
    }
    return (window.UNLOST_DATA && window.UNLOST_DATA.careers) ? window.UNLOST_DATA.careers : [];
  },

  renderGlassIcon(career) {
    const key = career.glassIconKey || 'engineering';
    if (window.UnlostGlassIcons && typeof window.UnlostGlassIcons.renderBadge === 'function') {
      return window.UnlostGlassIcons.renderBadge(key, career.title);
    }
    return '';
  },

  getCareerImage(career) {
    // Every career carries its own unique, licence-clean photo (see careers-expansion.js).
    if (career.photo && career.photo.url) return career.photo.url;
    return './assets/images/career-tech.jpg';
  },

  photoCredit(career) {
    if (!career.photo || !career.photo.url) return '';
    const c = career.photo;
    return `Photo: ${c.credit || 'Wikimedia Commons'} · ${c.license || ''} · Wikimedia Commons`;
  },


  initExplorer() {
    this.careers = this.getData();
    if (!this.careers.length) {
      setTimeout(() => this.initExplorer(), 140);
      return;
    }

    const urlQ = new URLSearchParams(window.location.search).get('q');
    const urlCat = new URLSearchParams(window.location.search).get('cat');
    const searchInput = document.getElementById('career-search');
    const catSelect = document.getElementById('category-filter');
    if (urlQ && searchInput) searchInput.value = urlQ;
    if (urlCat && catSelect) {
      const hasOpt = Array.from(catSelect.options).some(o => o.value === urlCat);
      if (hasOpt) catSelect.value = urlCat;
    }

    if (catSelect) {
      const domains = [...new Set(this.careers.map(c => this.normalizeCategory(c.category, c)))].sort();
      const current = catSelect.value;
      catSelect.innerHTML = `<option value="all">All ${domains.length} Career Domains (${this.careers.length} careers)</option>` +
        domains.map(d => `<option value="${this.esc(d)}">${this.esc(d)}</option>`).join('');
      if (domains.includes(current)) catSelect.value = current;
      if (urlCat && domains.includes(urlCat)) catSelect.value = urlCat;
    }
    this.ensureCompareUI();
    this.setupFilters();
    this.applyCurrentFilters();
  },

  ensureCompareUI() {
    if (!document.getElementById('career-compare-dock')) {
      const dock = document.createElement('div');
      dock.id = 'career-compare-dock';
      dock.className = 'compare-dock';
      dock.setAttribute('aria-live', 'polite');
      document.body.appendChild(dock);
    }
    if (!document.getElementById('career-compare-modal')) {
      const modal = document.createElement('div');
      modal.id = 'career-compare-modal';
      modal.className = 'compare-modal-backdrop';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-label', 'Side-by-Side Career Comparison');
      modal.addEventListener('click', (e) => {
        if (e.target === modal) this.closeComparisonModal();
      });
      document.body.appendChild(modal);
    }
  },

  toggleCompare(id) {
    const idx = this.compareIds.indexOf(id);
    if (idx > -1) {
      this.compareIds.splice(idx, 1);
    } else {
      if (this.compareIds.length >= 3) {
        if (window.UnlostApp && typeof window.UnlostApp.showToast === 'function') {
          window.UnlostApp.showToast('You can compare up to 3 careers side by side.');
        }
        return;
      }
      this.compareIds.push(id);
    }
    this.updateCompareDock();
    this.applyCurrentFilters();
  },

  clearCompare() {
    this.compareIds = [];
    this.updateCompareDock();
    this.closeComparisonModal();
    this.applyCurrentFilters();
  },

  updateCompareDock() {
    const dock = document.getElementById('career-compare-dock');
    if (!dock) return;
    if (!this.compareIds.length) {
      dock.classList.remove('is-visible');
      dock.innerHTML = '';
      return;
    }
    const selected = this.compareIds
      .map(id => this.careers.find(c => c.id === id))
      .filter(Boolean);

    dock.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:0.4rem;">
        <div style="font-size:0.72rem; text-transform:uppercase; letter-spacing:0.09em; color:var(--silver-light); font-weight:700;">
          Compare Careers (${selected.length}/3 selected)
        </div>
        <div class="compare-chip-row">
          ${selected.map(c => `
            <span class="compare-chip">
              ${this.esc(c.title)}
              <button type="button" onclick="window.UnlostCareers.toggleCompare('${this.esc(c.id)}')" aria-label="Remove ${this.esc(c.title)}">&times;</button>
            </span>
          `).join('')}
        </div>
      </div>
      <div style="display:flex; gap:0.55rem; align-items:center;">
        <button type="button" onclick="window.UnlostCareers.clearCompare()" class="btn btn-ghost btn-sm">Clear</button>
        <button type="button" onclick="window.UnlostCareers.openComparisonModal()" class="btn btn-primary btn-sm" ${selected.length < 2 ? 'disabled style="opacity:0.55; cursor:not-allowed;"' : ''}>
          Compare Side-by-Side
        </button>
      </div>
    `;
    dock.classList.add('is-visible');
  },

  openComparisonModal() {
    if (this.compareIds.length < 2) return;
    const modal = document.getElementById('career-compare-modal');
    if (!modal) return;
    const items = this.compareIds
      .map(id => this.careers.find(c => c.id === id))
      .filter(Boolean)
      .map(c => window.UnlostCareerEnricher ? window.UnlostCareerEnricher.getEnriched(c) : c);

    const rows = [
      { label: 'Domain & Industry', fn: c => `${this.normalizeCategory(c.category, c)} — ${c.industry || ''}` },
      { label: 'Entry Degree', fn: c => c.educationLevel || 'Relevant UG Degree' },
      { label: 'School Subjects', fn: c => (c.schoolSubjects || []).join(', ') },
      { label: 'Math Intensity', fn: c => (c.mathIntensity || 'Medium').toUpperCase() },
      { label: 'Key Entrance Exams', fn: c => (c.linkedExams || []).map(e => e.name).join(', ') || (c.entranceExams || []).slice(0, 3).join(', ') },
      { label: 'Entry Progression (General Guidance)', fn: c => c.salaryTiers ? c.salaryTiers.entry : (c.salaryContext || 'Varies by employer and location') },
      { label: 'Mid-Career Progression', fn: c => c.salaryTiers ? c.salaryTiers.mid : 'Depends on specialization and proof of work' },
      { label: 'Work Environment', fn: c => c.workEnvironment || 'Office / Hybrid / Specialized' },
      { label: 'Top Skills Required', fn: c => (c.importantSkills || []).slice(0, 4).join(', ') },
      { label: 'Honest Challenges', fn: c => (c.challenges || []).slice(0, 2).join(' • ') },
      { label: 'Education Cost Note', fn: c => c.challengeDetails ? c.challengeDetails.educationCost : 'Varies across public & private colleges' }
    ];

    modal.innerHTML = `
      <div class="compare-modal-sheet">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:1rem; flex-wrap:wrap;">
          <div>
            <div style="font-size:0.72rem; text-transform:uppercase; letter-spacing:0.1em; color:var(--silver-light); font-weight:700;">UNLOST SIDE-BY-SIDE COMPARISON</div>
            <h2 style="font-size:1.35rem; color: var(--navy-deep); margin-top:0.25rem;">Comparing ${items.length} Career Pathways</h2>
          </div>
          <button type="button" onclick="window.UnlostCareers.closeComparisonModal()" class="btn btn-outline btn-sm">Close &times;</button>
        </div>

        <div class="comparison-table-wrap">
          <table class="comparison-table">
            <thead>
              <tr>
                <th>Dimension</th>
                ${items.map(c => `
                  <th>
                    <div style="display:flex; align-items:center; gap:0.6rem;">
                      ${this.renderGlassIcon(c)}
                      <div>
                        <div style="font-size:0.98rem;">${this.esc(c.title)}</div>
                        <a href="./career-details.html?id=${encodeURIComponent(c.id)}" style="font-size:0.74rem; color: var(--navy-deep); font-weight:500;">Open Full Guide →</a>
                      </div>
                    </div>
                  </th>
                `).join('')}
              </tr>
            </thead>
            <tbody>
              ${rows.map(r => `
                <tr>
                  <td>${this.esc(r.label)}</td>
                  ${items.map(c => `<td style="color:var(--text-primary);">${this.esc(r.fn(c))}</td>`).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <div class="disclaimer-box" style="margin-top:1rem; font-size:0.8rem;">
          General orientation only — actual compensation, competition, and timelines depend on specialization, college tier, portfolio execution, and economic cycles.
        </div>
      </div>
    `;

    modal.classList.add('is-open');
  },

  closeComparisonModal() {
    const modal = document.getElementById('career-compare-modal');
    if (modal) modal.classList.remove('is-open');
  },

  renderCareerGrid(items) {
    const grid = document.getElementById('careers-grid');
    const countEl = document.getElementById('careers-count');
    if (!grid) return;

    if (countEl) {
      countEl.textContent = `${items.length} OF ${this.careers.length} COMPLETE CAREER PROFILES`;
    }

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="charcoal-card" style="grid-column: 1 / -1; text-align: center; padding: 3.5rem 1.5rem;">
          <p style="color: var(--text-muted); font-size: 1rem; margin-bottom: 1rem;">No career paths match those filters.</p>
          <button type="button" onclick="window.UnlostCareers.resetFilters()" class="btn btn-outline btn-sm">Reset Filters</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = items.map(raw => {
      const c = window.UnlostCareerEnricher ? window.UnlostCareerEnricher.getEnriched(raw) : raw;
      const isSaved = (window.UnlostApp && typeof window.UnlostApp.isSaved === 'function')
        ? window.UnlostApp.isSaved('careers', c.id)
        : false;
      const isCompared = this.compareIds.includes(c.id);
      const group = this.normalizeCategory(c.category, c);

      const thumbUrl = this.getCareerImage(c);

      return `
        <article class="charcoal-card card-3d-tilt" data-tilt-card style="display:flex; flex-direction:column; justify-content:space-between; overflow:hidden; ${isCompared ? 'border-color: #ffffff;' : ''}">
          <div>
            <div style="position:relative; margin: -1.5rem -1.5rem 1.05rem -1.5rem; width: calc(100% + 3rem); height: 158px; overflow:hidden; background:var(--bg-tint); border-bottom:1px solid var(--border-subtle);">
              <img src="${thumbUrl}" alt="${this.esc(c.title)} visual preview" loading="lazy" decoding="async" width="640" height="400" referrerpolicy="no-referrer" style="width:100%; height:100%; object-fit:cover; display:block; transition:transform 0.45s cubic-bezier(0.16,1,0.3,1);">
              <button type="button" onclick="window.UnlostCareers.toggleSave('${this.esc(c.id)}', this)" class="btn btn-icon" style="position:absolute; top:10px; right:10px; width:34px; height:34px; border-radius:999px; background:rgba(16,22,41,0.72); border:1px solid rgba(255,255,255,0.22); color:#ffffff; backdrop-filter:blur(6px);" title="${isSaved ? 'Remove bookmark' : 'Save career'}" aria-label="Save ${this.esc(c.title)}">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="${isSaved ? '#ffffff' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
              </button>
            </div>

            ${this.photoCredit(c) ? `<div style="font-size:0.62rem;color:var(--text-dim);margin:-0.55rem 0 0.5rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${this.esc(this.photoCredit(c))}</div>` : ''}
            <div class="card-meta-line" style="margin-bottom:0.45rem;">
              <span>${this.esc(group)}</span>
              ${c.mathIntensity ? `<span aria-hidden="true">&middot;</span><span>Math: ${this.esc(c.mathIntensity)}</span>` : ''}
            </div>

            <h2 class="card-title" style="font-size:1.16rem; margin-bottom:0.45rem;">${this.esc(c.title)}</h2>
            <p class="card-desc" style="font-size:0.89rem; line-height:1.58; margin-bottom:1rem;">${this.esc(c.overview)}</p>

            <div style="font-size:0.8rem; color:var(--text-muted); padding:0.72rem 0.85rem; background: var(--bg-tint); border:1px solid var(--border-subtle); border-radius:10px; margin-bottom:1rem; display:flex; flex-direction:column; gap:0.4rem;">
              <div>
                <span style="color:var(--silver-metallic); text-transform:uppercase; font-size:0.66rem; letter-spacing:0.07em; font-weight:700;">Entry Degree: </span>
                <span style="color: var(--navy-deep); font-weight:600;">${this.esc(c.educationLevel)}</span>
              </div>
              <div>
                <span style="color:var(--silver-metallic); text-transform:uppercase; font-size:0.66rem; letter-spacing:0.07em; font-weight:700;">Core Skills: </span>
                <span>${this.esc((c.importantSkills || []).slice(0, 3).join(' · '))}</span>
              </div>
            </div>
          </div>

          <div style="display:flex; gap:0.5rem; border-top:1px solid var(--border-subtle); padding-top:0.95rem;">
            <a href="./career-details.html?id=${encodeURIComponent(c.id)}" class="btn btn-primary btn-sm" style="flex:1; justify-content:center;">Full A–H Guide</a>
            <button type="button" onclick="window.UnlostCareers.toggleCompare('${this.esc(c.id)}')" class="btn btn-outline btn-sm" style="${isCompared ? 'border-color: #ffffff; color: #ffffff;' : ''}">
              ${isCompared ? 'Selected ✓' : 'Compare'}
            </button>
          </div>
        </article>
      `;
    }).join('');

    if (window.UnlostEffects3D && typeof window.UnlostEffects3D.bindCards === 'function') {
      window.UnlostEffects3D.bindCards(grid);
    }
  },

  applyCurrentFilters() {
    const searchInput = document.getElementById('career-search');
    const categorySelect = document.getElementById('category-filter');
    const educationSelect = document.getElementById('education-filter');

    const q = (searchInput?.value || '').toLowerCase().trim();
    const cat = categorySelect?.value || 'all';
    const pathType = educationSelect?.value || 'all';

    const filtered = this.careers.filter(c => {
      const haystack = [
        c.title,
        c.overview,
        c.industry,
        c.educationLevel,
        ...(c.importantSkills || []),
        ...(c.schoolSubjects || []),
        ...(c.entranceExams || [])
      ].join(' ').toLowerCase();

      const matchesQuery = !q || haystack.includes(q);
      const matchesCat = cat === 'all' || this.normalizeCategory(c.category, c).toLowerCase() === cat.toLowerCase();

      let matchesPath = true;
      if (pathType === 'affordable') matchesPath = c.affordablePathway !== false;
      else if (pathType === 'unconventional') matchesPath = Boolean(c.isUnconventional);
      else if (pathType === 'low-math') matchesPath = c.mathIntensity === 'low';

      return matchesQuery && matchesCat && matchesPath;
    });

    this.renderCareerGrid(filtered);
  },

  setupFilters() {
    const searchInput = document.getElementById('career-search');
    const categorySelect = document.getElementById('category-filter');
    const educationSelect = document.getElementById('education-filter');
    const handler = () => this.applyCurrentFilters();

    if (searchInput && !searchInput.dataset.bound) {
      searchInput.dataset.bound = '1';
      searchInput.addEventListener('input', handler);
    }
    if (categorySelect && !categorySelect.dataset.bound) {
      categorySelect.dataset.bound = '1';
      categorySelect.addEventListener('change', handler);
    }
    if (educationSelect && !educationSelect.dataset.bound) {
      educationSelect.dataset.bound = '1';
      educationSelect.addEventListener('change', handler);
    }
  },

  resetFilters() {
    const s = document.getElementById('career-search');
    const c = document.getElementById('category-filter');
    const e = document.getElementById('education-filter');
    if (s) s.value = '';
    if (c) c.value = 'all';
    if (e) e.value = 'all';
    this.renderCareerGrid(this.careers);
  },

  toggleSave(id, btn) {
    const isNowSaved = (window.UnlostApp && typeof window.UnlostApp.toggleBookmark === 'function')
      ? window.UnlostApp.toggleBookmark('careers', id)
      : false;
    const svg = btn ? btn.querySelector('svg') : null;
    if (svg) svg.setAttribute('fill', isNowSaved ? '#ffffff' : 'none');

    const saveBtnText = document.getElementById('save-career-btn');
    if (saveBtnText) {
      saveBtnText.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="${isNowSaved ? 'white' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
        ${isNowSaved ? 'Saved to Dashboard' : 'Save Career'}
      `;
    }
  },

  initDetails() {
    const data = window.UNLOST_DATA;
    if (!data || !data.careers) {
      setTimeout(() => this.initDetails(), 140);
      return;
    }
    if (window.UnlostCareerEnricher && typeof window.UnlostCareerEnricher.enrichAll === 'function') {
      window.UnlostCareerEnricher.enrichAll();
    }

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const rawCareer = id ? data.careers.find(c => c.id === id) : null;
    if (!rawCareer) { const c=document.getElementById('career-details-content'); if(c) c.innerHTML='<div class="charcoal-card not-found-card"><h1 class="section-title">Choose a career first</h1><p class="section-subtitle">This link does not name a career, or it was not found.</p><p><a class="btn btn-primary" href="./career-explorer.html">Browse careers</a></p></div>'; return; }
    const career = window.UnlostCareerEnricher ? window.UnlostCareerEnricher.getEnriched(rawCareer) : rawCareer;

    document.title = `${career.title} — Complete Career Guide | UNLOST`;
    const container = document.getElementById('career-details-content');
    if (!container) return;

    const isSaved = (window.UnlostApp && typeof window.UnlostApp.isSaved === 'function')
      ? window.UnlostApp.isSaved('careers', career.id)
      : false;
    const related = data.careers.filter(c => (career.relatedCareerIds || []).includes(c.id));
    const group = this.normalizeCategory(career.category, career);
    const skills = career.categorizedSkills || {};
    const salary = career.salaryTiers || {};
    const chall = career.challengeDetails || {};
    const action = career.actionPlan || {};
    const linkedExams = career.linkedExams || [];
    const linkedColleges = career.linkedColleges || [];
    const linkedScholarships = career.linkedScholarships || [];

    const matchingRoadmap = (data.roadmaps || []).find(r => !r.isStageRoadmap && r.careerId === career.id)
      || (data.roadmaps || []).find(r => !r.isStageRoadmap && (career.id === 'general-physician' || career.id === 'neurosurgeon') && r.careerId === 'medical-doctor');
    const roadmapHref = matchingRoadmap
      ? `./roadmap-details.html?id=${encodeURIComponent(matchingRoadmap.id)}`
      : `./roadmaps.html`;

    const askPrompt = `Tell me honestly how to pursue ${career.title} from my current stage, including realistic colleges, exams, skills, and alternative pathways.`;

    container.innerHTML = `
      <nav class="unlost-breadcrumb" aria-label="Breadcrumb">
        <a href="./index.html">Home</a>
        <span aria-hidden="true">/</span>
        <a href="./career-explorer.html">Explore Careers</a>
        <span aria-hidden="true">/</span>
        <span class="crumb-current">${this.esc(career.title)}</span>
      </nav>

      <!-- Header -->
      <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:1.5rem; margin-bottom:1.75rem;">
        <div style="display:flex; gap:1rem; align-items:flex-start; max-width:780px;">
          ${this.renderGlassIcon(career)}
          <div>
            <div class="card-meta-line" style="margin-bottom:0.5rem;">
              <span>${this.esc(group)}</span>
              <span aria-hidden="true">&middot;</span>
              <span>${this.esc(career.industry || 'Professional Track')}</span>
              ${career.mathIntensity ? `<span aria-hidden="true">&middot;</span><span>Math Intensity: ${this.esc(career.mathIntensity)}</span>` : ''}
            </div>
            <h1 class="section-title" style="margin-bottom:0.55rem;">${this.esc(career.title)}</h1>
            <p class="section-subtitle">${this.esc(career.overview)}</p>
          </div>
        </div>
        <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
          <button type="button" onclick="window.UnlostCareers.toggleSave('${this.esc(career.id)}', this)" class="btn btn-outline btn-sm" id="save-career-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="${isSaved ? '#ffffff' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
            ${isSaved ? 'Saved to Dashboard' : 'Save Career'}
          </button>
          <a href="${roadmapHref}" class="btn btn-outline btn-sm">View Roadmap</a>
          <a href="./survey.html" class="btn btn-primary btn-sm">Check Career Fit (12-Step DNA)</a>
        </div>
      </div>

      ${career.photo && career.photo.url ? `
      <figure style="margin:0 0 1.5rem;border-radius:18px;overflow:hidden;border:1px solid var(--border-subtle);">
        <img src="${this.esc(career.photo.url)}" alt="${this.esc(career.title)} at work" loading="lazy" decoding="async" referrerpolicy="no-referrer" style="width:100%;height:min(340px,52vw);object-fit:cover;display:block;">
        <figcaption style="font-size:0.7rem;color:var(--text-dim);padding:0.45rem 0.8rem;background:var(--bg-tint);">${this.esc(this.photoCredit(career))}${career.photo.source ? ` · <a href="${this.esc(career.photo.source)}" target="_blank" rel="noopener">source</a>` : ''}</figcaption>
      </figure>` : ''}

      <!-- Quick Jump Navigation for Sections A-H -->
      <div class="exam-jump-bar" role="navigation" aria-label="Career Profile Sections">
        <a href="#sec-a">A. Introduction</a>
        <a href="#sec-b">B. Daily Work</a>
        <a href="#sec-c">C. Education Roadmap</a>
        <a href="#sec-d">D. Categorized Skills</a>
        <a href="#sec-e">E. Salary &amp; Market</a>
        <a href="#sec-f">F. Challenges</a>
        <a href="#sec-g">G. Action Plan</a>
        <a href="#sec-h">H. Colleges, Exams &amp; More</a>
      </div>

      <div class="two-col-detail">
        <!-- LEFT MAIN COLUMN (SECTIONS A-G) -->
        <div style="display:flex; flex-direction:column; gap:1.75rem; min-width:0;">

          <!-- SECTION A: Career Introduction -->
          <section id="sec-a" class="charcoal-card">
            <h2 class="card-title">A. Career Introduction — What, Why &amp; Where It Is Used</h2>
            <div class="spec-grid" style="margin-top:1rem;">
              <div class="spec-item" style="grid-column: 1 / -1;">
                <div class="spec-label">What This Career Is</div>
                <div class="spec-val">${this.esc(career.overview)}</div>
              </div>
              <div class="spec-item">
                <div class="spec-label">Why This Career Exists</div>
                <div class="spec-val">${this.esc(career.whyItExists)}</div>
              </div>
              <div class="spec-item">
                <div class="spec-label">Where It Is Used Across Industries</div>
                <div class="spec-val">${this.esc(career.whereUsed)}</div>
              </div>
            </div>
          </section>

          <!-- SECTION B: Daily Work -->
          <section id="sec-b" class="charcoal-card">
            <h2 class="card-title">B. Daily Work, Real-World Projects &amp; Work Environment</h2>
            <div style="margin-top:1rem; margin-bottom:1.25rem;">
              <div class="detail-subhead">Core Professional Responsibilities</div>
              <ul class="clean-list">
                ${(career.whatTheyDo || []).map(item => `<li>${this.esc(item)}</li>`).join('')}
              </ul>
            </div>

            <div style="margin-bottom:1.25rem;">
              <div class="detail-subhead">Real-World Projects Professionals Handle</div>
              <ul class="clean-list">
                ${(career.dailyProjects || []).map(item => `<li>${this.esc(item)}</li>`).join('')}
              </ul>
            </div>

            ${Array.isArray(career.projects) && career.projects.length ? `
              <div style="margin-bottom:1.25rem;">
                <div class="detail-subhead">Starter Portfolio Projects Students Can Build</div>
                <ul class="clean-list">
                  ${career.projects.map(item => `<li>${this.esc(item)}</li>`).join('')}
                </ul>
              </div>
            ` : ''}

            <div class="spec-grid">
              <div class="spec-item">
                <div class="spec-label">Tools, Software &amp; Technologies</div>
                <ul class="clean-list" style="margin-top:0.35rem;">
                  ${(career.toolsAndTech || []).map(t => `<li>${this.esc(t)}</li>`).join('')}
                </ul>
              </div>
              <div class="spec-item">
                <div class="spec-label">Typical Work Environment</div>
                <div class="spec-val">${this.esc(career.workEnvironment)}</div>
              </div>
            </div>
          </section>

          <!-- SECTION C: Educational Roadmap -->
          <section id="sec-c" class="charcoal-card">
            <h2 class="card-title">C. Complete Educational Roadmap (Class 10 to Career Entry)</h2>
            <div style="display:flex; flex-direction:column; gap:0.85rem; margin-top:1rem;">
              ${(career.roadmapByStage || []).map((st, idx) => `
                <div style="padding:1rem 1.1rem; background: var(--bg-tint); border:1px solid var(--border-subtle); border-radius:10px;">
                  <div style="font-family:var(--font-mono); font-size:0.7rem; letter-spacing:0.09em; color:var(--silver-light); margin-bottom:0.3rem;">STAGE 0${idx + 1}</div>
                  <div style="font-size:0.96rem; font-weight:700; color: var(--navy-deep); margin-bottom:0.35rem;">${this.esc(st.stage)}</div>
                  <p style="font-size:0.88rem; color:var(--text-primary); line-height:1.6; margin:0;">${this.esc(st.detail)}</p>
                </div>
              `).join('')}
            </div>

            <div style="margin-top:1.25rem;">
              <div class="detail-subhead">Core University Subjects &amp; Curriculum Areas</div>
              <div class="spec-val" style="padding:0.85rem 1rem; background: var(--bg-tint); border:1px solid var(--border-subtle); border-radius:8px;">
                ${this.esc((career.relevantCourses || ['Foundational Degree Courses']).join('  ·  '))}
              </div>
            </div>
          </section>

          <!-- SECTION D: Categorized Skills Required -->
          <section id="sec-d" class="charcoal-card">
            <h2 class="card-title">D. Skills Required (Broken Down by Capability)</h2>
            <div class="spec-grid" style="margin-top:1rem;">
              <div class="spec-item">
                <div class="spec-label">Technical / Domain Skills</div>
                <ul class="clean-list">${(skills.technical || []).map(s => `<li>${this.esc(s)}</li>`).join('')}</ul>
              </div>
              <div class="spec-item">
                <div class="spec-label">Mathematical &amp; Analytical Skills</div>
                <ul class="clean-list">${(skills.mathematical || []).map(s => `<li>${this.esc(s)}</li>`).join('')}</ul>
              </div>
              <div class="spec-item">
                <div class="spec-label">Logical &amp; Problem-Solving Skills</div>
                <ul class="clean-list">${(skills.logical || []).map(s => `<li>${this.esc(s)}</li>`).join('')}</ul>
              </div>
              <div class="spec-item">
                <div class="spec-label">Communication Skills</div>
                <ul class="clean-list">${(skills.communication || []).map(s => `<li>${this.esc(s)}</li>`).join('')}</ul>
              </div>
              <div class="spec-item">
                <div class="spec-label">Creativity &amp; Framing</div>
                <ul class="clean-list">${(skills.creativity || []).map(s => `<li>${this.esc(s)}</li>`).join('')}</ul>
              </div>
              <div class="spec-item">
                <div class="spec-label">Practical Execution Habits</div>
                <ul class="clean-list">${(skills.practical || []).map(s => `<li>${this.esc(s)}</li>`).join('')}</ul>
              </div>
            </div>
          </section>

          <!-- SECTION E: Realistic Compensation & Opportunities -->
          <section id="sec-e" class="charcoal-card">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
              <h2 class="card-title" style="margin:0;">E. Career Progression, Mobility &amp; Market Reality</h2>
              <span class="tag tag-silver" style="font-size:0.68rem;">General Guidance</span>
            </div>
            <div class="spec-grid" style="margin-top:1rem;">
              <div class="spec-item">
                <div class="spec-label">Early Career Compensation Context</div>
                <div class="spec-val">${this.esc(salary.entry)}</div>
              </div>
              <div class="spec-item">
                <div class="spec-label">Mid-Career Progression Drivers</div>
                <div class="spec-val">${this.esc(salary.mid)}</div>
              </div>
              <div class="spec-item">
                <div class="spec-label">Senior / Independent Trajectory</div>
                <div class="spec-val">${this.esc(salary.experienced)}</div>
              </div>
              <div class="spec-item">
                <div class="spec-label">Government vs Private Split</div>
                <div class="spec-val">${this.esc(salary.sectorSplit)}</div>
              </div>
              <div class="spec-item">
                <div class="spec-label">Indian Market Landscape</div>
                <div class="spec-val">${this.esc(salary.indianMarket)}</div>
              </div>
              <div class="spec-item">
                <div class="spec-label">International Opportunities</div>
                <div class="spec-val">${this.esc(salary.international)}</div>
              </div>
            </div>
            <div style="margin-top:1rem; padding:0.9rem 1rem; background: var(--bg-tint); border:1px solid var(--border-subtle); border-radius:8px; font-size:0.86rem; color:var(--text-primary); line-height:1.6;">
              <div><strong style="color: var(--navy-deep);">Honest Market Note:</strong> ${this.esc(career.salaryContext || 'Pay depends heavily on city, institution, portfolio depth, and public pay commissions.')}</div>
            </div>
            <div class="disclaimer-box" style="margin-top:0.9rem;">
              General orientation only — UNLOST never guarantees salaries, cutoffs, or placements. Always confirm official pay bands and institutional outcomes directly.
            </div>
          </section>

          <!-- SECTION F: Career Challenges -->
          <section id="sec-f" class="charcoal-card">
            <h2 class="card-title">F. Honest Career Challenges, Competition &amp; Trade-Offs</h2>
            <div class="spec-grid" style="margin-top:1rem;">
              <div class="spec-item">
                <div class="spec-label">Competition Level</div>
                <div class="spec-val">${this.esc(chall.competition)}</div>
              </div>
              <div class="spec-item">
                <div class="spec-label">Education Costs &amp; ROI</div>
                <div class="spec-val">${this.esc(chall.educationCost)}</div>
              </div>
              <div class="spec-item">
                <div class="spec-label">Hardest Skills &amp; Real Friction</div>
                <div class="spec-val">${this.esc(chall.hardestSkills)}</div>
              </div>
              <div class="spec-item">
                <div class="spec-label">Long-Term Prospects</div>
                <div class="spec-val">${this.esc(chall.longTermOutlook)}</div>
              </div>
            </div>
          </section>

          <!-- SECTION G: Career Action Plan -->
          <section id="sec-g" class="charcoal-card" style="border-color: rgba(226, 230, 238, 0.28);">
            <h2 class="card-title">G. Practical Career Action Plan (How to Start Now)</h2>
            <div style="display:flex; flex-direction:column; gap:0.85rem; margin-top:1rem;">
              <div class="spec-item">
                <div class="spec-label">1. What to Learn First</div>
                <div class="spec-val">${this.esc(action.learnFirst)}</div>
              </div>
              <div class="spec-item">
                <div class="spec-label">2. Projects to Build</div>
                <div class="spec-val">${this.esc(action.projects)}</div>
              </div>
              <div class="spec-item">
                <div class="spec-label">3. Worthwhile Certifications &amp; Electives</div>
                <div class="spec-val">${this.esc(action.certifications)}</div>
              </div>
              <div class="spec-item">
                <div class="spec-label">4. Internships &amp; Early Exposure</div>
                <div class="spec-val">${this.esc(action.internships)}</div>
              </div>
              <div class="spec-item">
                <div class="spec-label">5. Portfolio &amp; Proof-of-Work Standard</div>
                <div class="spec-val">${this.esc(action.portfolioGuide)}</div>
              </div>
            </div>
          </section>
        </div>

        <!-- RIGHT SIDEBAR (SECTION H: FURTHER EXPLORATION) -->
        <aside id="sec-h" style="display:flex; flex-direction:column; gap:1.5rem; min-width:0;">
          <!-- Entrance Exams (Clickable to exam-details.html) -->
          <section class="charcoal-card">
            <h3 class="card-title">H1. Relevant Entrance Exams</h3>
            <p style="font-size:0.82rem; color:var(--text-muted); margin-top:0.35rem;">Open complete 31-section guides with syllabus &amp; eligibility:</p>
            <div style="display:flex; flex-direction:column; gap:0.55rem; margin-top:0.9rem;">
              ${linkedExams.map(ex => `
                <a href="./exam-details.html?id=${encodeURIComponent(ex.id)}" style="padding:0.75rem 0.9rem; background: var(--bg-tint); border:1px solid var(--border-subtle); border-radius:8px; display:block;">
                  <div style="font-size:0.9rem; color: var(--navy-deep); font-weight:600;">${this.esc(ex.name)} →</div>
                  <div style="font-size:0.75rem; color:var(--text-muted); margin-top:0.15rem;">${this.esc(ex.level || ex.category || 'Complete Exam Profile')}</div>
                </a>
              `).join('')}
            </div>
            <a href="./entrance-exams.html" class="btn btn-outline btn-sm" style="margin-top:0.95rem; width:100%; justify-content:center;">Browse All 18 Exams</a>
          </section>

          <!-- Matched Colleges -->
          <section class="charcoal-card">
            <h3 class="card-title">H2. Relevant Colleges &amp; Institutes</h3>
            <div style="display:flex; flex-direction:column; gap:0.55rem; margin-top:0.9rem;">
              ${linkedColleges.map(col => `
                <a href="./college-details.html?id=${encodeURIComponent(col.id)}" style="padding:0.75rem 0.9rem; background: var(--bg-tint); border:1px solid var(--border-subtle); border-radius:8px; display:block;">
                  <div style="font-size:0.88rem; color: var(--navy-deep); font-weight:600;">${this.esc(col.name)}</div>
                  <div style="font-size:0.75rem; color:var(--text-muted); margin-top:0.15rem;">${this.esc(col.location || col.type || '')}</div>
                </a>
              `).join('')}
            </div>
            <a href="./colleges.html" class="btn btn-outline btn-sm" style="margin-top:0.95rem; width:100%; justify-content:center;">Explore All Colleges</a>
          </section>

          <!-- Scholarships -->
          <section class="charcoal-card">
            <h3 class="card-title">H3. Scholarships &amp; Financial Aid</h3>
            <div style="display:flex; flex-direction:column; gap:0.55rem; margin-top:0.9rem;">
              ${linkedScholarships.map(sc => `
                <a href="./scholarship-details.html?id=${encodeURIComponent(sc.id)}" style="padding:0.75rem 0.9rem; background: var(--bg-tint); border:1px solid var(--border-subtle); border-radius:8px; display:block;">
                  <div style="font-size:0.88rem; color: var(--navy-deep); font-weight:600;">${this.esc(sc.name)}</div>
                  <div style="font-size:0.75rem; color: var(--navy-deep); margin-top:0.15rem;">${this.esc(sc.amount || sc.category || 'Verified Scheme')}</div>
                </a>
              `).join('')}
            </div>
            <a href="./scholarships.html" class="btn btn-outline btn-sm" style="margin-top:0.95rem; width:100%; justify-content:center;">View Scholarship Directory</a>
          </section>

          <!-- Starter Learning Resources -->
          <section class="charcoal-card">
            <h3 class="card-title">H4. Starter Learning Resources</h3>
            <ul class="clean-list" style="margin-top:0.85rem;">
              ${(career.learningResources || []).map(r => `
                <li><strong style="color: var(--navy-deep);">${this.esc(r.type)}:</strong> ${this.esc(r.title)}</li>
              `).join('')}
            </ul>
            <a href="./roadmaps.html" class="btn btn-outline btn-sm" style="margin-top:1rem; width:100%; justify-content:center;">Explore Educational Roadmaps →</a>
          </section>

          <!-- Related Careers -->
          ${related.length > 0 ? `
            <section class="charcoal-card">
              <h3 class="card-title">H5. Related Career Paths</h3>
              <div style="display:flex; flex-direction:column; gap:0.55rem; margin-top:0.9rem;">
                ${related.map(rc => `
                  <a href="./career-details.html?id=${encodeURIComponent(rc.id)}" style="padding:0.75rem 0.9rem; border-radius:8px; border:1px solid var(--border-subtle); background: var(--bg-tint); display:block;">
                    <div style="font-size:0.9rem; color: var(--navy-deep); font-weight:600;">${this.esc(rc.title)}</div>
                    <div style="font-size:0.75rem; color:var(--text-muted); margin-top:0.15rem;">${this.esc(this.normalizeCategory(rc.category, rc))}</div>
                  </a>
                `).join('')}
              </div>
            </section>
          ` : ''}
        </aside>
      </div>
    `;
  }
};
