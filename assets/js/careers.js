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


  /* ---- Multi-select filter facets (2026-12-28) ----
     Chips toggle on/off. OR within a group, AND across groups.
     Every option is derived from existing career data (domain, subjects,
     exams, tags/activities, education text, salary estimate text).
     Salary / duration are broad guides, labelled as estimates in the UI. */
  filterState: {},

  careerText(c) {
    return [c.title, c.domain, c.category, c.industry, c.educationLevel, c.overview,
      (c.schoolSubjects || []).join(' '), (c.entranceExams || []).join(' '),
      (c.importantSkills || []).join(' '), (c.tags || []).join(' '),
      (c.activities || []).join(' '), (c.requiredEducation || []).join(' '),
      (c.alternativePathways || []).join(' '), (c.careerPathways || []).join(' '),
      c.workEnvironment, c.salaryContext,
      c.salaryTiers && c.salaryTiers.sectorSplit,
      c.salaryEstimate && c.salaryEstimate.sector].join(' ').toLowerCase();
  },

  salaryRange(c) {
    const s = (c.salaryEstimate && c.salaryEstimate.entry) || c.salaryContext || '';
    const m = s.match(/₹\s*([\d.]+)\s*[–—-]\s*([\d.]+)\s*LPA/i);
    return m ? { lo: parseFloat(m[1]), hi: parseFloat(m[2]) } : null;
  },

  studyYears(c) {
    const e = `${c.educationLevel || ''} ${(c.requiredEducation || []).join(' ')}`.toLowerCase();
    if (/neurosurgery|m\.ch/.test(e)) return 11;
    if (/mbbs/.test(e) && /(md|ms |dnb)/.test(e)) return 9;
    if (/mbbs|bds|bams|bvsc/.test(e)) return 5.5;
    if (/b\.arch|ba llb|bba llb|5-year|5 years/.test(e)) return 5;
    if (/b\.tech|b\.e\.|b\.des|bpt|b\.pharm|pharm\.d|bhm|b\.sc nursing|b\.p\.ed/.test(e)) return 4;
    if (/^iti|iti\/diploma|diploma.*after class/.test(e)) return 2;
    if (/gnm/.test(e)) return 3;
    return 3;
  },

  needsPostgrad(c) {
    const e = `${c.educationLevel || ''}`.toLowerCase();
    return /ph\.?d|m\.tech|m\.sc|master|mba|md |m\.ch|m\.phil|pg\b/.test(e) &&
      !/bachelor's \/ master's|bachelor's\/master's/.test(e);
  },

  buildFilterGroups() {
    const has = (c, re) => re.test(this.careerText(c));
    const subj = (c, re) => (c.schoolSubjects || []).some(s => re.test(s.toLowerCase()));
    const exam = (c, re) => (c.entranceExams || []).some(s => re.test(s.toLowerCase()));
    const tag = (c, list) => list.some(t => (c.tags || []).includes(t) || (c.activities || []).includes(t));
    const domains = [...new Set(this.careers.map(c => this.normalizeCategory(c.category, c)))].sort();
    const opt = (id, label, test) => ({ id, label, test });
    const groups = [
      { id: 'domain', title: 'Career domain', open: true, options: domains.map(d =>
        opt(d, d, c => this.normalizeCategory(c.category, c) === d)) },
      { id: 'stream', title: 'Class 11–12 stream that fits (guide)', open: true, options: [
        opt('science', 'Science', c => subj(c, /physics|chemistry|biology/) || ['Engineering','Computer Science','Healthcare','Research','Agriculture'].includes(this.normalizeCategory(c.category, c))),
        opt('commerce', 'Commerce', c => subj(c, /accountancy|business studies/) || ['Finance','Business'].includes(this.normalizeCategory(c.category, c))),
        opt('arts', 'Arts / Humanities', c => subj(c, /history|political|psychology|fine arts|geography|sociology|legal|literature|media studies/) || ['Humanities','Law','Media','Design','Creative Arts','Education','Psychology'].includes(this.normalizeCategory(c.category, c))),
        opt('any', 'Any stream', c => has(c, /any bachelor|any degree|any discipline|core stream subjects|all streams/)),
      ]},
      { id: 'degree', title: 'Degree / training type', options: [
        opt('btech', 'B.Tech / B.E.', c => has(c, /b\.tech|b\.e\./)),
        opt('bsc', 'B.Sc / B.S.', c => has(c, /b\.sc|b\.s\.|b\.stat|b\.math/)),
        opt('bcom', 'B.Com / finance degree', c => has(c, /b\.com|bachelor.*finance|accounting/)),
        opt('ba', 'B.A. / liberal arts', c => has(c, /b\.a\.|bachelor of arts|liberal arts/)),
        opt('medical', 'MBBS / BDS / BAMS / BVSc', c => has(c, /mbbs|bds|bams|bvsc/)),
        opt('nursing-allied', 'Nursing / allied health', c => has(c, /nursing|bpt|physiotherapy|b\.pharm|pharm\.d|medical imaging|nutrition/)),
        opt('design-arch', 'B.Des / B.Arch', c => has(c, /b\.des|b\.arch|design or self-taught/)),
        opt('bba', 'BBA / management', c => has(c, /bba|bachelor.*management|hotel management|bhm/)),
        opt('bca', 'BCA / computer applications', c => has(c, /\bbca\b|computer applications/)),
        opt('law', 'LLB / law degree', c => has(c, /llb|law degree/)),
        opt('diploma-iti', 'Diploma / ITI route', c => /diploma|\biti\b|gnm|polytechnic/i.test(`${c.educationLevel||''} ${(c.requiredEducation||[]).join(' ')}`)),
        opt('professional', 'CA / CS / CMA professional', c => has(c, /icai|company secretary|\bcma\b|chartered accountant|cost accountant/)),
        opt('any-degree', 'Any degree / portfolio entry', c => /any bachelor|any degree|any discipline|portfolio|self-taught/i.test(`${c.educationLevel||''} ${(c.requiredEducation||[]).join(' ')}`)),
        opt('postgrad', 'Master’s / PhD usually needed', c => this.needsPostgrad(c)),
      ]},
      { id: 'exam', title: 'Entrance exam / route', options: [
        opt('cuet', 'CUET-UG', c => exam(c, /cuet/)),
        opt('jee-main', 'JEE Main', c => exam(c, /jee main/)),
        opt('jee-adv', 'JEE Advanced', c => exam(c, /jee.*advanced|advanced/)),
        opt('neet', 'NEET', c => exam(c, /neet/)),
        opt('gate', 'GATE (PG)', c => exam(c, /gate/)),
        opt('clat', 'CLAT / AILET (law)', c => exam(c, /clat|ailet/)),
        opt('design-exams', 'UCEED / NID DAT / CEED', c => exam(c, /uceed|nid dat|ceed/)),
        opt('nda', 'NDA / defence entry', c => exam(c, /\bnda\b|afcat|cds|agniveer|defence/)),
        opt('upsc', 'UPSC / state PSC', c => exam(c, /upsc|state psc|civil services/)),
        opt('cat', 'CAT / MBA entrance', c => exam(c, /\bcat\b|gmat|xat/)),
        opt('ipmat', 'IPMAT (IIM integrated)', c => exam(c, /ipmat/)),
        opt('icar', 'ICAR AIEEA (agriculture)', c => exam(c, /icar/)),
        opt('nchm', 'NCHM JEE (hotel)', c => exam(c, /nchm/)),
        opt('iiser', 'IISER IAT / NEST / ISI / CMI', c => exam(c, /iiser|iat|nest|isi admission|cmi/)),
        opt('bitsat-state', 'BITSAT / state CETs', c => exam(c, /bitsat|state cet|mht-cet|kcet|wbjee|polytechnic cet/)),
        opt('ca-cs', 'CA / CS / CMA exams', c => exam(c, /icai|ca foundation|ca inter|ca final|cs executive|cma/)),
        opt('portfolio', 'Portfolio / institute tests', c => exam(c, /portfolio|institute.*test|direct university|university admissions|trials|audition/)),
        opt('iti-polytechnic', 'ITI / polytechnic admission', c => exam(c, /iti admission|polytechnic/)),
      ]},
      { id: 'workstyle', title: 'Work style — what you will do', open: true, options: [
        opt('tech', 'Tech & coding', c => tag(c, ['tech','coding','circuits-chips']) || (c.dnaProfile && c.dnaProfile.tech >= 2)),
        opt('people', 'People & helping', c => tag(c, ['people','patients','helping-community','teaching-mentoring','guests-events']) || (c.dnaProfile && c.dnaProfile.people >= 2)),
        opt('creative', 'Creative & design', c => tag(c, ['creative','drawing-design','film-photo-music','clothes-spaces','writing-words']) || (c.dnaProfile && c.dnaProfile.creative >= 2)),
        opt('field', 'Field & outdoors', c => tag(c, ['nature','outdoors-earth','animals-plants','vehicles-flying','uniform-protect'])),
        opt('office', 'Office / desk work', c => has(c, /office|corporate|desk|hybrid|remote|studio/)),
        opt('lab', 'Lab & research', c => tag(c, ['research','lab-research','health']) || has(c, /laborator|research centre|research center/)),
        opt('hands', 'Hands-on & machines', c => tag(c, ['craft','machines','fixing-hands','buildings','vehicles-flying'])),
        opt('business', 'Business & money', c => tag(c, ['business','business-money','selling-brand']) || (c.dnaProfile && c.dnaProfile.business >= 2)),
        opt('uniform', 'Uniform & defence', c => tag(c, ['defence','uniform-protect'])),
        opt('sports', 'Sports & body', c => tag(c, ['sports','sports-body'])),
        opt('food', 'Food & hospitality', c => tag(c, ['hospitality','cooking-food','guests-events'])),
        opt('law', 'Law & rules', c => tag(c, ['law','law-rules']) || (c.dnaProfile && c.dnaProfile.lawPolicy >= 2)),
        opt('teaching', 'Teaching & mentoring', c => tag(c, ['education','teaching-mentoring'])),
      ]},
      { id: 'environment', title: 'Work environment', options: [
        opt('indoor', 'Office / studio / classroom', c => /office|studio|court|chamber|classroom|corporate/i.test(c.workEnvironment||'')),
        opt('outdoor', 'Outdoor / field sites', c => tag(c, ['outdoors-earth','animals-plants','nature']) || has(c, /field site|field district|outdoor|farm|site visit/)),
        opt('hospital', 'Hospital / clinic', c => has(c, /hospital|clinic|ward|operating theatre|patient/)),
        opt('remote', 'Remote / hybrid possible', c => /remote|hybrid/i.test(c.workEnvironment||'')),
        opt('travel', 'Travel-heavy', c => /pilot|merchant navy|tourism|travel|airline|diplomat|field officer/i.test(`${c.title} ${c.industry||''}`) || tag(c,['vehicles-flying','guests-events'])),
        opt('shifts', 'Shifts / on-call', c => has(c, /shift|on-call|emergency|24x7|night duty/) || ['Healthcare','Defence','Hospitality'].includes(this.normalizeCategory(c.category, c))),
      ]},
      { id: 'sector', title: 'Government / private', options: [
        opt('govt', 'Government route exists', c => /government|public sector|psu|govt|aiims|isro|drdo|judiciary/i.test(`${c.salaryTiers?.sectorSplit||''} ${c.salaryEstimate?.sector||''}`)),
        opt('private', 'Private route exists', c => /private/i.test(`${c.salaryTiers?.sectorSplit||''} ${c.salaryEstimate?.sector||''}`)),
        opt('both', 'Both govt & private routes', c => /government|public/i.test(`${c.salaryTiers?.sectorSplit||''}`) && /private/i.test(`${c.salaryTiers?.sectorSplit||''}`)),
        opt('mostly-govt', 'Mostly government / public', c => ['Government','Defence'].includes(this.normalizeCategory(c.category, c)) || has(c, /civil services officer|police officer|judge|defence officer/)),
        opt('mostly-private', 'Mostly private', c => has(c, /predominantly private|major private/)),
        opt('own', 'Own business / freelance possible', c => has(c, /founder|startup|own practice|practice owner|freelance|independent practice|clinic founder|venture/)),
      ]},
      { id: 'salary', title: 'Entry salary estimate (guide only)', options: [
        opt('under4', 'Can start under ₹4 LPA', c => { const r = this.salaryRange(c); return r && r.lo < 4; }),
        opt('4to8', '₹4–8 LPA range mentioned', c => { const r = this.salaryRange(c); return r && r.hi >= 4 && r.lo <= 8; }),
        opt('8plus', '₹8 LPA+ possible at entry', c => { const r = this.salaryRange(c); return r && r.hi >= 8; }),
        opt('10plus', '₹10 LPA+ possible at entry', c => { const r = this.salaryRange(c); return r && r.hi >= 10; }),
        opt('payscale', 'Pay scales / varies widely', c => !this.salaryRange(c)),
      ]},
      { id: 'duration', title: 'Study length (typical first degree, guide)', options: [
        opt('short', 'Up to 3 years', c => this.studyYears(c) <= 3),
        opt('four', '4 years', c => this.studyYears(c) === 4),
        opt('five', '5 years', c => this.studyYears(c) === 5 || this.studyYears(c) === 5.5),
        opt('long', '6+ years / long training', c => this.studyYears(c) >= 6),
        opt('pg', 'PG / PhD usually needed', c => this.needsPostgrad(c)),
      ]},
      { id: 'subjects', title: 'School subjects that help', options: [
        opt('maths', 'Mathematics', c => subj(c, /math/)),
        opt('physics', 'Physics', c => subj(c, /physics/)),
        opt('chemistry', 'Chemistry', c => subj(c, /chemistry/)),
        opt('biology', 'Biology', c => subj(c, /biology/)),
        opt('cs', 'Computer Science / IT', c => subj(c, /computer/)),
        opt('english', 'English / communication', c => subj(c, /english|communication|literature/)),
        opt('economics', 'Economics', c => subj(c, /economics/)),
        opt('accounts', 'Accountancy', c => subj(c, /accountancy/)),
        opt('business-studies', 'Business Studies', c => subj(c, /business studies/)),
        opt('psychology', 'Psychology', c => subj(c, /psychology/)),
        opt('arts-design', 'Fine Arts / Design / Drawing', c => subj(c, /fine arts|art \/ design|drawing/)),
        opt('geography', 'Geography', c => subj(c, /geography/)),
        opt('history-pol', 'History / Political Science', c => subj(c, /history|political|legal studies|sociology/)),
        opt('physical-ed', 'Physical Education', c => subj(c, /physical education/)),
        opt('home-science', 'Home Science', c => subj(c, /home science/)),
        opt('statistics', 'Statistics', c => subj(c, /statistics/)),
      ]},
      { id: 'maths-bio', title: 'Maths & biology', options: [
        opt('low-maths', 'Low maths', c => c.mathIntensity === 'low'),
        opt('medium-maths', 'Medium maths', c => c.mathIntensity === 'medium'),
        opt('high-maths', 'High maths', c => c.mathIntensity === 'high'),
        opt('bio-required', 'Biology required', c => Boolean(c.requiresBio) || (this.normalizeCategory(c.category, c) === 'Healthcare' && subj(c, /biology/))),
        opt('bio-helpful', 'Biology helpful', c => subj(c, /biology/)),
        opt('no-bio', 'No biology needed', c => !c.requiresBio && !subj(c, /biology/)),
      ]},
      { id: 'budget', title: 'Budget & entry route', options: [
        opt('budget-friendly', 'Budget-friendly pathway', c => c.affordablePathway === true),
        opt('multiple-entry', 'Multiple entry paths', c => (c.alternativePathways || []).length >= 2 && c.affordablePathway === true),
        opt('unconventional', 'Unconventional / interdisciplinary', c => Boolean(c.isUnconventional)),
        opt('diploma-entry', 'Diploma / ITI entry possible', c => /diploma|\biti\b|polytechnic|gnm/i.test(`${c.educationLevel||''} ${(c.requiredEducation||[]).join(' ')}`)),
        opt('portfolio-entry', 'Portfolio / self-taught entry', c => /portfolio|self-taught|open-source/i.test(`${c.educationLevel||''} ${(c.requiredEducation||[]).join(' ')}`)),
      ]},
      { id: 'skills', title: 'Skills you will use', options: [
        opt('coding', 'Coding / programming', c => tag(c, ['coding']) || has(c, /python|javascript|typescript|programming|software/)),
        opt('data', 'Data & numbers', c => tag(c, ['data-numbers','analytical']) || has(c, /data analysis|statistics|analytics/)),
        opt('communication', 'Communication', c => has(c, /communication|counselling|counseling|presentation|negotiation/)),
        opt('design-skill', 'Design & visual', c => tag(c, ['drawing-design']) || has(c, /figma|visual|design thinking|prototyping/)),
        opt('research-skill', 'Research & writing', c => tag(c, ['research','lab-research','writing-words']) || has(c, /research writing|experiment/)),
        opt('leadership', 'Leadership & teamwork', c => tag(c, ['leadership']) || has(c, /team leadership|leadership|management/)),
        opt('patient-care', 'Patient / client care', c => tag(c, ['patients']) || has(c, /patient|clinical|bedside/)),
        opt('finance-skill', 'Finance & accounting', c => tag(c, ['business-money']) || has(c, /financial|accounting|auditing|taxation|valuation/)),
        opt('writing', 'Writing & storytelling', c => tag(c, ['writing-words']) || has(c, /storytelling|writing|journalism|content/)),
        opt('physical', 'Physical fitness', c => tag(c, ['sports-body','uniform-protect']) || has(c, /physical fitness|athlete|yoga/)),
        opt('machines-skill', 'Machines & engineering tools', c => tag(c, ['machines','fixing-hands','circuits-chips']) || has(c, /thermodynamics|solidworks|matlab|quality control/)),
        opt('selling', 'Marketing & selling', c => tag(c, ['selling-brand']) || has(c, /digital marketing|marketing|brand|customer service/)),
      ]},
    ];
    // Krishna 2026-12-28: only main filter groups in UI.
    const mainOrder = ['domain', 'stream', 'sector', 'budget', 'workstyle', 'salary'];
    return groups.filter(g => mainOrder.includes(g.id))
      .sort((a, b) => mainOrder.indexOf(a.id) - mainOrder.indexOf(b.id));
  },

  selectedFilterCount() {
    return Object.values(this.filterState).reduce((n, set) => n + set.size, 0);
  },

  renderFilterPanel() {
    const wrap = document.getElementById('career-filter-groups');
    if (!wrap) return;
    this.filterGroups = this.buildFilterGroups();
    wrap.innerHTML = this.filterGroups.map(g => {
      const chips = g.options.map(o => {
        const count = this.careers.filter(c => o.test(c)).length;
        const selected = this.filterState[g.id] && this.filterState[g.id].has(o.id);
        return `<button type="button" class="career-filter-chip${selected ? ' is-selected' : ''}"
          data-filter-group="${this.esc(g.id)}" data-filter-option="${this.esc(o.id)}"
          aria-pressed="${selected ? 'true' : 'false'}">${this.esc(o.label)} <span class="career-filter-count">${count}</span></button>`;
      }).join('');
      return `<details class="career-filter-group" ${g.open ? 'open' : ''}>
        <summary>${this.esc(g.title)} <span class="career-filter-group-meta">${g.options.length} options</span></summary>
        <div class="career-filter-chips">${chips}</div>
      </details>`;
    }).join('');
    wrap.querySelectorAll('[data-filter-group]').forEach(btn => {
      btn.addEventListener('click', () => this.toggleFilter(btn.dataset.filterGroup, btn.dataset.filterOption));
    });
    this.updateFilterChrome();
  },

  toggleFilter(groupId, optionId) {
    if (!this.filterState[groupId]) this.filterState[groupId] = new Set();
    const set = this.filterState[groupId];
    if (set.has(optionId)) set.delete(optionId); else set.add(optionId);
    const btn = document.querySelector(`[data-filter-group="${groupId}"][data-filter-option="${CSS.escape(optionId)}"]`);
    if (btn) {
      const on = set.has(optionId);
      btn.classList.toggle('is-selected', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    this.updateFilterChrome();
    this.applyCurrentFilters();
  },

  updateFilterChrome() {
    const n = this.selectedFilterCount();
    const badge = document.getElementById('career-filters-badge');
    if (badge) { badge.hidden = n === 0; badge.textContent = `${n} selected`; }
    const clear = document.getElementById('career-filters-clear');
    if (clear) clear.hidden = n === 0 && !(document.getElementById('career-search') || {}).value;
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
    if (urlQ && searchInput) searchInput.value = urlQ;
    this.filterState = {};
    if (urlCat) this.filterState.domain = new Set([urlCat]);
    this.ensureCompareUI();
    this.renderFilterPanel();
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
      countEl.textContent = `${items.length} CAREERS FOUND`;
    }

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="charcoal-card" style="grid-column: 1 / -1; text-align: center; padding: 3.5rem 1.5rem;">
          <p style="color: var(--text-muted); font-size: 1rem; margin-bottom: 1rem;">No career paths match those filters. Try removing one group — filters combine across groups.</p>
          <button type="button" onclick="window.UnlostCareers.resetFilters()" class="btn btn-outline btn-sm">Clear all filters</button>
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
    const sortSelect = document.getElementById('career-sort');
    const q = (searchInput?.value || '').toLowerCase().trim();
    const groups = this.filterGroups || this.buildFilterGroups();

    let filtered = this.careers.filter(c => {
      const haystack = [c.title, c.overview, c.industry, c.educationLevel,
        this.normalizeCategory(c.category, c),
        ...(c.importantSkills || []), ...(c.schoolSubjects || []),
        ...(c.entranceExams || []), ...(c.tags || []), ...(c.activities || [])
      ].join(' ').toLowerCase();
      if (q && !haystack.includes(q)) return false;
      // AND across groups, OR within a group (multiple select).
      for (const g of groups) {
        const selected = this.filterState[g.id];
        if (!selected || !selected.size) continue;
        const ok = g.options.some(o => selected.has(o.id) && o.test(c));
        if (!ok) return false;
      }
      return true;
    });

    const sort = sortSelect?.value || 'recommended';
    if (sort === 'name-asc') filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    else if (sort === 'name-desc') filtered = [...filtered].sort((a, b) => b.title.localeCompare(a.title));
    else if (sort === 'salary-desc' || sort === 'salary-asc') {
      const dir = sort === 'salary-desc' ? -1 : 1;
      filtered = [...filtered].sort((a, b) => {
        const ra = this.salaryRange(a), rb = this.salaryRange(b);
        if (!ra && !rb) return a.title.localeCompare(b.title);
        if (!ra) return 1; if (!rb) return -1;
        return dir * ((ra.hi - rb.hi) || (ra.lo - rb.lo));
      });
    } else if (sort === 'duration-asc' || sort === 'duration-desc') {
      const dir = sort === 'duration-asc' ? 1 : -1;
      filtered = [...filtered].sort((a, b) => dir * (this.studyYears(a) - this.studyYears(b)) || a.title.localeCompare(b.title));
    }

    this.updateFilterChrome();
    this.renderCareerGrid(filtered);
  },

  setupFilters() {
    const searchInput = document.getElementById('career-search');
    const sortSelect = document.getElementById('career-sort');
    const toggle = document.getElementById('career-filters-toggle');
    const panel = document.getElementById('career-filter-panel');
    const clear = document.getElementById('career-filters-clear');
    if (searchInput && !searchInput.dataset.bound) {
      searchInput.dataset.bound = '1';
      searchInput.addEventListener('input', () => this.applyCurrentFilters());
    }
    if (sortSelect && !sortSelect.dataset.bound) {
      sortSelect.dataset.bound = '1';
      sortSelect.addEventListener('change', () => this.applyCurrentFilters());
    }
    if (toggle && panel && !toggle.dataset.bound) {
      toggle.dataset.bound = '1';
      toggle.addEventListener('click', () => {
        const open = panel.hidden;
        panel.hidden = !open;
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.classList.toggle('is-open', open);
      });
    }
    if (clear && !clear.dataset.bound) {
      clear.dataset.bound = '1';
      clear.addEventListener('click', () => this.resetFilters());
    }
  },

  resetFilters() {
    const s = document.getElementById('career-search');
    const sort = document.getElementById('career-sort');
    if (s) s.value = '';
    if (sort) sort.value = 'recommended';
    this.filterState = {};
    document.querySelectorAll('.career-filter-chip.is-selected').forEach(btn => {
      btn.classList.remove('is-selected');
      btn.setAttribute('aria-pressed', 'false');
    });
    this.updateFilterChrome();
    this.applyCurrentFilters();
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
          <a href="./survey.html" class="btn btn-primary btn-sm">Check Career Fit (41-Card DNA)</a>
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
            <a href="./entrance-exams.html" class="btn btn-outline btn-sm" style="margin-top:0.95rem; width:100%; justify-content:center;">Browse All 19 Exams</a>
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
