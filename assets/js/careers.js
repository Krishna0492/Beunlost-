/**
 * UNLOST — Career Explorer & Detailed Career Intelligence Controller
 */

window.UnlostCareers = {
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

  normalizeCategory(rawCat) {
    const c = String(rawCat || '').toLowerCase();
    if (c.includes('technology') || c.includes('engineering')) return 'Technology & Engineering';
    if (c.includes('science') || c.includes('research') || c.includes('medicine') || c.includes('health')) return 'Science & Research';
    if (c.includes('business') || c.includes('finance') || c.includes('economics') || c.includes('management')) return 'Business & Finance';
    return 'Other Fields';
  },

  getData() {
    return (window.UNLOST_DATA && window.UNLOST_DATA.careers) ? window.UNLOST_DATA.careers : [];
  },

  initExplorer() {
    this.careers = this.getData();
    if (!this.careers.length) {
      setTimeout(() => {
        this.careers = this.getData();
        this.renderCareerGrid(this.careers);
        this.setupFilters();
      }, 150);
      return;
    }
    this.renderCareerGrid(this.careers);
    this.setupFilters();
  },

  renderCareerGrid(items) {
    const grid = document.getElementById('careers-grid');
    const countEl = document.getElementById('careers-count');
    if (!grid) return;

    if (countEl) {
      countEl.textContent = `${items.length} OF ${this.careers.length} CAREER PATHS`;
    }

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="charcoal-card" style="grid-column: 1 / -1; text-align: center; padding: 3.5rem 1.5rem;">
          <p style="color: var(--text-muted); font-size: 1rem; margin-bottom: 1rem;">No career paths match those filters.</p>
          <button onclick="window.UnlostCareers.resetFilters()" class="btn btn-outline btn-sm">Reset Filters</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = items.map(c => {
      const isSaved = (window.UnlostApp && typeof window.UnlostApp.isSaved === 'function')
        ? window.UnlostApp.isSaved('careers', c.id)
        : false;
      const group = this.normalizeCategory(c.category);
      return `
        <article class="charcoal-card" style="display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem; margin-bottom:0.85rem;">
              <div style="display:flex; flex-wrap:wrap; gap:0.35rem;">
                <span class="tag tag-silver">${this.esc(group)}</span>
                ${c.isUnconventional ? `<span class="tag">Interdisciplinary</span>` : ''}
              </div>
              <button onclick="window.UnlostCareers.toggleSave('${this.esc(c.id)}', this)" class="btn btn-ghost btn-icon" title="${isSaved ? 'Remove bookmark' : 'Save career'}" aria-label="Save career">
                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="${isSaved ? 'white' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
              </button>
            </div>

            <h2 class="card-title" style="font-size:1.18rem;">${this.esc(c.title)}</h2>
            <p class="card-desc" style="font-size:0.9rem; line-height:1.6;">${this.esc(c.overview)}</p>

            <div style="margin-bottom:1rem;">
              <div style="font-size:0.72rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--text-dim); margin-bottom:0.4rem;">Core Skills</div>
              <div style="display:flex; flex-wrap:wrap; gap:0.35rem;">
                ${(c.importantSkills || []).slice(0, 3).map(s => `<span class="tag">${this.esc(s)}</span>`).join('')}
              </div>
            </div>

            <div style="font-size:0.8rem; color:var(--text-muted); padding:0.65rem 0.8rem; background:var(--bg-pitch); border:1px solid var(--border-subtle); border-radius:var(--radius-sm); margin-bottom:1.1rem;">
              <span style="color:var(--text-dim); text-transform:uppercase; font-size:0.68rem; letter-spacing:0.06em; display:block; margin-bottom:0.2rem;">Entry Degree</span>
              ${this.esc(c.educationLevel)}
            </div>
          </div>

          <div style="display:flex; gap:0.5rem; border-top:1px solid var(--border-subtle); padding-top:1rem;">
            <a href="./career-details.html?id=${encodeURIComponent(c.id)}" class="btn btn-primary btn-sm" style="flex:1;">Full Career Profile</a>
            <a href="./ask-unlost.html?q=${encodeURIComponent('Give me an honest breakdown of becoming a ' + c.title + ' in India, including realistic backups.')}" class="btn btn-outline btn-sm" title="Ask UNLOST AI">Ask AI</a>
          </div>
        </article>
      `;
    }).join('');
  },

  setupFilters() {
    const searchInput = document.getElementById('career-search');
    const categorySelect = document.getElementById('category-filter');
    const educationSelect = document.getElementById('education-filter');

    const apply = () => {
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
        const matchesCat = cat === 'all' || this.normalizeCategory(c.category) === cat;

        let matchesPath = true;
        if (pathType === 'affordable') matchesPath = c.affordablePathway !== false;
        else if (pathType === 'unconventional') matchesPath = Boolean(c.isUnconventional);
        else if (pathType === 'low-math') matchesPath = c.mathIntensity === 'low';

        return matchesQuery && matchesCat && matchesPath;
      });

      this.renderCareerGrid(filtered);
    };

    if (searchInput) searchInput.addEventListener('input', apply);
    if (categorySelect) categorySelect.addEventListener('change', apply);
    if (educationSelect) educationSelect.addEventListener('change', apply);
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
    if (svg) svg.setAttribute('fill', isNowSaved ? 'white' : 'none');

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
      setTimeout(() => this.initDetails(), 150);
      return;
    }
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || 'software-engineer';
    const career = data.careers.find(c => c.id === id) || data.careers[0];
    if (!career) return;

    document.title = `${career.title} — UNLOST Career Profile`;
    const container = document.getElementById('career-details-content');
    if (!container) return;

    const isSaved = (window.UnlostApp && typeof window.UnlostApp.isSaved === 'function')
      ? window.UnlostApp.isSaved('careers', career.id)
      : false;
    const related = data.careers.filter(c => (career.relatedCareerIds || []).includes(c.id));
    const group = this.normalizeCategory(career.category);

    const matchingRoadmap = (data.roadmaps || []).find(r => !r.isStageRoadmap && r.careerId === career.id);
    const roadmapHref = matchingRoadmap
      ? `./roadmap-details.html?id=${encodeURIComponent(matchingRoadmap.id)}`
      : `./roadmaps.html`;

    const askPrompt = `Tell me honestly how to pursue ${career.title} from my current stage, including realistic colleges, exams, skills, and alternative pathways.`;

    container.innerHTML = `
      <div style="margin-bottom: 2.5rem;">
        <a href="./career-explorer.html" style="color:var(--text-muted); font-size:0.85rem; display:inline-flex; align-items:center; gap:0.4rem; margin-bottom:1.25rem;">
          ← Back to Career Explorer
        </a>
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:1.5rem;">
          <div style="max-width:740px;">
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.85rem;">
              <span class="tag tag-silver">${this.esc(group)}</span>
              <span class="tag">${this.esc(career.industry)}</span>
              ${career.mathIntensity ? `<span class="tag">Math Intensity: ${this.esc(career.mathIntensity)}</span>` : ''}
            </div>
            <h1 class="section-title" style="margin-bottom:0.65rem;">${this.esc(career.title)}</h1>
            <p class="section-subtitle">${this.esc(career.overview)}</p>
          </div>
          <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
            <button onclick="window.UnlostCareers.toggleSave('${this.esc(career.id)}', this)" class="btn btn-outline" id="save-career-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="${isSaved ? 'white' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
              ${isSaved ? 'Saved to Dashboard' : 'Save Career'}
            </button>
            <a href="${roadmapHref}" class="btn btn-outline">View Roadmaps</a>
            <a href="./ask-unlost.html?q=${encodeURIComponent(askPrompt)}" class="btn btn-primary">Ask UNLOST AI →</a>
          </div>
        </div>
      </div>

      <div class="two-col-detail">
        <div style="display:flex; flex-direction:column; gap:1.75rem;">
          <!-- What They Actually Do -->
          <section class="charcoal-card">
            <h2 class="card-title">What Professionals Actually Do</h2>
            <ul style="list-style:none; display:flex; flex-direction:column; gap:0.75rem; margin-top:1rem;">
              ${(career.whatTheyDo || []).map(item => `
                <li style="display:flex; align-items:flex-start; gap:0.75rem; color:var(--text-main); font-size:0.95rem; line-height:1.55;">
                  <span style="color:var(--silver-metallic); font-weight:700;">—</span>
                  <span>${this.esc(item)}</span>
                </li>
              `).join('')}
            </ul>
          </section>

          <!-- Required School Subjects & Education -->
          <section class="charcoal-card">
            <h2 class="card-title">School Subjects, Degrees &amp; Curricula</h2>
            <div style="margin-top:1rem;">
              <div style="font-size:0.74rem; text-transform:uppercase; color:var(--silver-metallic); letter-spacing:0.08em; margin-bottom:0.5rem;">Helpful School Subjects (Classes 11–12)</div>
              <div style="display:flex; flex-wrap:wrap; gap:0.4rem; margin-bottom:1.35rem;">
                ${(career.schoolSubjects || []).map(sub => `<span class="tag tag-silver">${this.esc(sub)}</span>`).join('')}
              </div>

              <div style="font-size:0.74rem; text-transform:uppercase; color:var(--silver-metallic); letter-spacing:0.08em; margin-bottom:0.5rem;">Required Educational Pathways</div>
              <ul style="list-style:none; display:flex; flex-direction:column; gap:0.55rem; margin-bottom:1.35rem;">
                ${(career.requiredEducation || []).map(e => `
                  <li style="color:var(--text-muted); font-size:0.92rem; display:flex; gap:0.55rem; line-height:1.5;">
                    <span style="color:#ffffff;">✓</span><span>${this.esc(e)}</span>
                  </li>
                `).join('')}
              </ul>

              <div style="font-size:0.74rem; text-transform:uppercase; color:var(--silver-metallic); letter-spacing:0.08em; margin-bottom:0.5rem;">Core University Subjects</div>
              <div style="display:flex; flex-wrap:wrap; gap:0.4rem;">
                ${(career.relevantCourses || []).map(c => `<span class="tag">${this.esc(c)}</span>`).join('')}
              </div>
            </div>
          </section>

          <!-- Honest Salary Context & Future Demand -->
          <section class="charcoal-card">
            <h2 class="card-title">Compensation Reality &amp; Long-Term Demand</h2>
            <div style="display:grid; grid-template-columns:1fr; gap:1rem; margin-top:1rem;">
              <div style="padding:1rem 1.15rem; background:var(--bg-pitch); border:1px solid var(--border-subtle); border-radius:var(--radius-md);">
                <div style="font-size:0.72rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--silver-metallic); margin-bottom:0.4rem;">Honest Salary Context</div>
                <p style="font-size:0.92rem; color:var(--text-main); line-height:1.65;">${this.esc(career.salaryContext)}</p>
              </div>
              <div style="padding:1rem 1.15rem; background:var(--bg-pitch); border:1px solid var(--border-subtle); border-radius:var(--radius-md);">
                <div style="font-size:0.72rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--silver-metallic); margin-bottom:0.4rem;">Future Demand &amp; Market Signal</div>
                <p style="font-size:0.92rem; color:var(--text-main); line-height:1.65;">${this.esc(career.futureDemand)}</p>
              </div>
            </div>
            <div class="disclaimer-box" style="margin-top:1rem;">
              Compensation ranges are indicative benchmarks only and vary substantially by city, employer tier, specialization, economic cycles, and individual execution. UNLOST never guarantees salaries or placements.
            </div>
          </section>

          <!-- Advantages & Challenges -->
          <section class="charcoal-card">
            <h2 class="card-title">Real Advantages &amp; Trade-Offs</h2>
            <div class="two-col-form" style="margin-top:1rem;">
              <div style="padding:1rem; background:var(--bg-pitch); border:1px solid var(--border-subtle); border-radius:var(--radius-md);">
                <div style="font-size:0.74rem; text-transform:uppercase; letter-spacing:0.08em; color:#ffffff; margin-bottom:0.65rem;">Key Advantages</div>
                <ul style="list-style:none; display:flex; flex-direction:column; gap:0.55rem;">
                  ${(career.advantages || []).map(a => `<li style="font-size:0.88rem; color:var(--text-muted); line-height:1.5;">+ ${this.esc(a)}</li>`).join('')}
                </ul>
              </div>
              <div style="padding:1rem; background:var(--bg-pitch); border:1px solid var(--border-subtle); border-radius:var(--radius-md);">
                <div style="font-size:0.74rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--silver-metallic); margin-bottom:0.65rem;">Honest Challenges</div>
                <ul style="list-style:none; display:flex; flex-direction:column; gap:0.55rem;">
                  ${(career.challenges || []).map(ch => `<li style="font-size:0.88rem; color:var(--text-muted); line-height:1.5;">• ${this.esc(ch)}</li>`).join('')}
                </ul>
              </div>
            </div>
          </section>

          <!-- Alternative Pathways & Trajectory -->
          <section class="charcoal-card">
            <h2 class="card-title">Alternative Pathways &amp; Career Trajectory</h2>
            <div style="margin-top:1rem;">
              <div style="font-size:0.74rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--silver-metallic); margin-bottom:0.5rem;">Non-Traditional &amp; Backup Entry Routes</div>
              <ul style="list-style:none; display:flex; flex-direction:column; gap:0.55rem; margin-bottom:1.25rem;">
                ${(career.alternativePathways || []).map(ap => `
                  <li style="padding:0.7rem 0.9rem; background:var(--bg-pitch); border:1px solid var(--border-subtle); border-radius:var(--radius-sm); font-size:0.88rem; color:var(--text-main);">
                    ${this.esc(ap)}
                  </li>
                `).join('')}
              </ul>
              <div style="font-size:0.74rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--silver-metallic); margin-bottom:0.5rem;">Typical Progression</div>
              ${(career.careerPathways || []).map(p => `
                <div style="padding:0.75rem 0.9rem; background:var(--bg-pitch); border:1px solid var(--border-subtle); border-radius:var(--radius-sm); font-size:0.9rem; color:#ffffff; margin-bottom:0.5rem;">
                  ${this.esc(p)}
                </div>
              `).join('')}
            </div>
          </section>
        </div>

        <aside style="display:flex; flex-direction:column; gap:1.75rem;">
          <!-- Skills -->
          <section class="charcoal-card">
            <h3 class="card-title">Critical Skills</h3>
            <div style="display:flex; flex-direction:column; gap:0.45rem; margin-top:1rem;">
              ${(career.importantSkills || []).map(s => `
                <div style="padding:0.6rem 0.85rem; background:var(--bg-pitch); border:1px solid var(--border-subtle); border-radius:var(--radius-sm); font-size:0.88rem; color:#ffffff;">
                  ${this.esc(s)}
                </div>
              `).join('')}
            </div>
            <a href="./skill-development.html" class="btn btn-outline btn-sm" style="margin-top:1rem; width:100%;">Open Skills Hub</a>
          </section>

          <!-- Entrance Exams -->
          <section class="charcoal-card">
            <h3 class="card-title">Relevant Entrance Exams</h3>
            <div style="display:flex; flex-direction:column; gap:0.45rem; margin-top:1rem;">
              ${(career.entranceExams || []).map(ex => `
                <div style="padding:0.6rem 0.85rem; background:var(--bg-pitch); border:1px solid var(--border-subtle); border-radius:var(--radius-sm); font-size:0.88rem; color:#ffffff;">
                  ${this.esc(ex)}
                </div>
              `).join('')}
            </div>
            <a href="./entrance-exams.html" class="btn btn-outline btn-sm" style="margin-top:1rem; width:100%;">View Exam Schedules</a>
          </section>

          <!-- Learning Resources -->
          <section class="charcoal-card">
            <h3 class="card-title">Starter Learning Resources</h3>
            <ul style="list-style:none; display:flex; flex-direction:column; gap:0.75rem; margin-top:1rem;">
              ${(career.learningResources || []).map(r => `
                <li style="padding:0.65rem 0.85rem; background:var(--bg-pitch); border:1px solid var(--border-subtle); border-radius:var(--radius-sm);">
                  <span class="tag tag-silver" style="font-size:0.68rem; margin-bottom:0.3rem;">${this.esc(r.type)}</span>
                  <div style="color:#ffffff; font-size:0.88rem; font-weight:500;">${this.esc(r.title)}</div>
                </li>
              `).join('')}
            </ul>
          </section>

          <!-- Related Careers -->
          ${related.length > 0 ? `
            <section class="charcoal-card">
              <h3 class="card-title">Related Paths</h3>
              <div style="display:flex; flex-direction:column; gap:0.5rem; margin-top:1rem;">
                ${related.map(rc => `
                  <a href="./career-details.html?id=${encodeURIComponent(rc.id)}" style="padding:0.7rem 0.85rem; border-radius:var(--radius-sm); border:1px solid var(--border-subtle); background:var(--bg-pitch); display:block;">
                    <div style="font-size:0.9rem; color:#ffffff; font-weight:600;">${this.esc(rc.title)}</div>
                    <div style="font-size:0.76rem; color:var(--text-muted);">${this.esc(this.normalizeCategory(rc.category))}</div>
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
