/**
 * UNLOST — 12-Step Career DNA Assessment Wizard
 * Features:
 * - 12 structured steps with clear progress indicator, Previous/Next navigation, and inline validation
 * - Automatic Save & Resume (persisted to localStorage + synced to Supabase when signed in)
 * - Indicative reflection results: 6-Axis Monochrome Career DNA Radar, 3 tailored career recommendations
 *   with transparent "Why this fits you" explanations, personalised educational pathways, and PDF report export
 */

(function () {
  const DRAFT_KEY = 'unlost_career_dna_12step_v1';
  const LEGACY_DRAFT_KEY = 'unlost_guided_draft_v2';

  const STEPS_META = [
    { num: 1, key: 'basics', short: 'Basics', title: 'Student Basics & Stage', required: true },
    { num: 2, key: 'academics', short: 'Stream', title: 'Academic Stream & Subjects', required: true },
    { num: 3, key: 'strengths', short: 'Subjects', title: 'Subject Strengths & Comfort', required: true },
    { num: 4, key: 'learning', short: 'Study Style', title: 'Learning & Exam Readiness', required: true },
    { num: 5, key: 'scenarios1', short: 'Scenarios I', title: 'Real-World Scenarios (1–3)', required: true },
    { num: 6, key: 'scenarios2', short: 'Scenarios II', title: 'Real-World Scenarios (4–6)', required: true },
    { num: 7, key: 'traits1', short: 'Analytical', title: 'Analytical & Execution Traits', required: true },
    { num: 8, key: 'traits2', short: 'Creative', title: 'Creative & People Traits', required: true },
    { num: 9, key: 'values', short: 'Values', title: 'Career Field & Work Values', required: true },
    { num: 10, key: 'mobility', short: 'Degrees', title: 'Education Goals & Mobility', required: true },
    { num: 11, key: 'budget', short: 'Budget (Opt)', title: 'Budget & Financial Aid (Optional)', required: false },
    { num: 12, key: 'results', short: 'Results & PDF', title: 'Career DNA Results & PDF Report', required: false }
  ];

  const SUBJECT_OPTIONS = [
    'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science / IP',
    'Economics', 'Accountancy', 'Business Studies', 'English', 'History / Political Science',
    'Psychology', 'Fine Arts / Design', 'Statistics', 'Legal Studies'
  ];

  const SCENARIOS_PART_1 = [
    {
      id: 'sc1',
      prompt: '1. If you had 3 free weeks and full resources to build a project, which would genuinely excite you most?',
      options: [
        { key: 'A', label: 'Build a working software tool, app, or AI automation solving a real student problem.', weights: { tech: 5, analytical: 3, systems: 4 } },
        { key: 'B', label: 'Design a lab or data experiment testing a scientific hypothesis in physics, biology, or climate.', weights: { science: 5, research: 5, analytical: 3 } },
        { key: 'C', label: 'Create an interactive design system, architectural concept, or visual digital story.', weights: { creative: 5, people: 3, tech: 2 } },
        { key: 'D', label: 'Analyse a real company or market sector, build a financial model, and present an investment thesis.', weights: { business: 5, analytical: 4, leadership: 2 } },
        { key: 'E', label: 'Organize a student summit, coordinate teams, negotiate partnerships, and draft policy ideas.', weights: { leadership: 5, people: 5, business: 3 } }
      ]
    },
    {
      id: 'sc2',
      prompt: '2. When a complex system or real-world situation breaks down, what is your natural first instinct?',
      options: [
        { key: 'A', label: 'Trace the technical root cause step by step—check logic, circuits, data logs, or equations.', weights: { tech: 4, systems: 5, analytical: 4 } },
        { key: 'B', label: 'Read foundational research papers and first principles to understand the underlying laws.', weights: { science: 5, research: 5, analytical: 3 } },
        { key: 'C', label: 'Talk directly to affected people to uncover hidden human, clinical, or emotional bottlenecks.', weights: { people: 5, science: 2, leadership: 2 } },
        { key: 'D', label: 'Redesign the user experience or workflow from scratch so the confusion does not repeat.', weights: { creative: 5, systems: 2, tech: 2 } },
        { key: 'E', label: 'Evaluate the incentives, rules, legal clauses, or financial structure driving the failure.', weights: { business: 4, leadership: 4, analytical: 3 } }
      ]
    },
    {
      id: 'sc3',
      prompt: '3. Which type of real-world impact makes you feel proudest ten years from now?',
      options: [
        { key: 'A', label: 'Engineering reliable hardware, robotics, semiconductors, or software used by millions.', weights: { tech: 5, systems: 5 } },
        { key: 'B', label: 'Discovering new knowledge, advancing healthcare/medicine, or solving climate & deep-science puzzles.', weights: { science: 5, research: 4, people: 3 } },
        { key: 'C', label: 'Building a trusted business, guiding capital allocation, or shaping national economic strategy.', weights: { business: 5, leadership: 4 } },
        { key: 'D', label: 'Shaping culture, architecture, product design, or journalism that clarifies complex truths.', weights: { creative: 5, people: 3 } },
        { key: 'E', label: 'Serving in constitutional law, civil administration, or public policy affecting entire districts.', weights: { leadership: 5, people: 4, analytical: 2 } }
      ]
    }
  ];

  const SCENARIOS_PART_2 = [
    {
      id: 'sc4',
      prompt: '4. Imagine shadowing a mentor for one full week. Which workplace feels energizing rather than draining?',
      options: [
        { key: 'A', label: 'An engineering studio or R&D lab with whiteboards, code terminals, or hardware benches.', weights: { tech: 5, systems: 4, research: 2 } },
        { key: 'B', label: 'A hospital ward, biomedical institute, or national research center (IISc / IISER / AIIMS).', weights: { science: 5, research: 4, people: 3 } },
        { key: 'C', label: 'A financial desk, consulting war-room, or startup founder office.', weights: { business: 5, leadership: 4 } },
        { key: 'D', label: 'A design studio, architectural workshop, or media production floor filled with prototypes.', weights: { creative: 5, tech: 2 } },
        { key: 'E', label: 'A courtroom, policy think tank, university lecture hall, or district governance office.', weights: { leadership: 4, people: 5, research: 2 } }
      ]
    },
    {
      id: 'sc5',
      prompt: '5. When learning a difficult new skill on your own, what keeps you motivated?',
      options: [
        { key: 'A', label: 'Building tangible working prototypes and watching real tests pass.', weights: { tech: 5, systems: 4 } },
        { key: 'B', label: 'Mastering elegant mathematical proofs or deep scientific explanations.', weights: { analytical: 5, science: 4, research: 4 } },
        { key: 'C', label: 'Creating something original that looks refined and resonates with people.', weights: { creative: 5, people: 2 } },
        { key: 'D', label: 'Seeing measurable financial, strategic, or competitive advantage.', weights: { business: 5, leadership: 3 } },
        { key: 'E', label: 'Debating ideas, mentoring peers, and helping people make clearer decisions.', weights: { people: 5, leadership: 4 } }
      ]
    },
    {
      id: 'sc6',
      prompt: '6. Suppose you are invited to help improve education or infrastructure in your district. What role do you choose?',
      options: [
        { key: 'A', label: 'Build low-cost digital tools, sensors, or open data dashboards to track real outcomes.', weights: { tech: 5, systems: 4, analytical: 3 } },
        { key: 'B', label: 'Run field studies, environmental/health sampling, and publish rigorous evidence.', weights: { science: 5, research: 5 } },
        { key: 'C', label: 'Design accessible visual guides, spaces, or civic interfaces easy for every citizen to use.', weights: { creative: 5, people: 3 } },
        { key: 'D', label: 'Audit budgets, design sustainable funding models, and partner with local enterprises.', weights: { business: 5, analytical: 3, leadership: 3 } },
        { key: 'E', label: 'Draft legal safeguards, chair community consultations, and coordinate government departments.', weights: { leadership: 5, people: 5 } }
      ]
    }
  ];

  const ALL_SCENARIOS = [...SCENARIOS_PART_1, ...SCENARIOS_PART_2];

  const TRAITS_ANALYTICAL = [
    { key: 'analytical', label: 'Analytical Thinking', desc: 'Breaking complex data or multi-part problems into structured logical parts.' },
    { key: 'logical', label: 'Logical Reasoning', desc: 'Spotting patterns, testing assumptions, and avoiding flawed arguments.' },
    { key: 'problemSolving', label: 'Problem-Solving Persistence', desc: 'Staying calm and methodical when a problem has no textbook answer.' },
    { key: 'decisionMaking', label: 'Structured Decision-Making', desc: 'Weighing pros, cons, and long-term consequences before committing.' },
    { key: 'practicalExecution', label: 'Practical Execution Discipline', desc: 'Turning plans into finished projects, notes, and consistent daily output.' }
  ];

  const TRAITS_CREATIVE = [
    { key: 'creative', label: 'Creative Framing', desc: 'Generating fresh approaches, visual concepts, or unconventional solutions.' },
    { key: 'curiosity', label: 'Intellectual Curiosity', desc: 'Asking "why does this work?" and reading beyond what is asked in exams.' },
    { key: 'independentLearning', label: 'Independent Self-Learning', desc: 'Learning new tools or subjects using documentation, books, and practice.' },
    { key: 'teamwork', label: 'Teamwork & Communication', desc: 'Collaborating clearly, listening to feedback, and aligning diverse people.' },
    { key: 'riskTolerance', label: 'Comfort with Uncertainty / Risk', desc: 'Handling open-ended paths (startups, research, competitive exams) calmly.' }
  ];

  const CORE_VALUES = [
    'Technical Mastery & Building',
    'Scientific Discovery & Research',
    'Direct Human / Healthcare Impact',
    'Financial Independence & Growth',
    'Creative Freedom & Design',
    'Public Service & Institutional Impact',
    'Work-Life Stability & Predictability',
    'Entrepreneurship & Leadership'
  ];

  const DISLIKE_OPTIONS = [
    { key: 'continuous screen coding', label: 'Continuous screen coding / debugging' },
    { key: 'heavy math & formulas', label: 'Heavy abstract math & proofs' },
    { key: 'heavy memorization', label: 'Heavy rote memorization' },
    { key: 'high-pressure emergencies', label: 'High-pressure clinical emergencies' },
    { key: 'sales & persuasion', label: 'Sales targets & persuasion' },
    { key: 'long uncertain exam prep', label: 'Multi-year ultra-low-odds exam prep' },
    { key: 'heavy reading & writing', label: 'Dense legal / policy paperwork' },
    { key: 'desk-bound analytical work', label: 'Purely desk-bound solitary work' }
  ];

  function esc(str) {
    if (window.UnlostApp && typeof window.UnlostApp.escapeHtml === 'function') {
      return window.UnlostApp.escapeHtml(str);
    }
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function defaultDraft() {
    let profile = {};
    try {
      profile = (window.UnlostApp && typeof window.UnlostApp.getStudentProfile === 'function')
        ? window.UnlostApp.getStudentProfile()
        : JSON.parse(localStorage.getItem('unlost_student_profile') || '{}');
    } catch {}

    return {
      currentStep: 1,
      savedAt: null,
      basics: {
        fullName: profile.fullName || (window.UnlostAuth && window.UnlostAuth.getDisplayName ? window.UnlostAuth.getDisplayName() : ''),
        educationLevel: profile.educationLevel || 'Class 12 / Appearing',
        currentClass: profile.currentClass || 'Class 12',
        board: profile.board || 'CBSE',
        academicYear: profile.academicYear || '2027',
        preferredLocation: profile.state || profile.preferredLocation || 'Open Across India'
      },
      academics: {
        stream: profile.stream || 'Science (PCM)',
        subjects: Array.isArray(profile.subjects) && profile.subjects.length ? profile.subjects : ['Mathematics', 'Physics', 'Chemistry', 'English'],
        class10Marks: profile.class10Marks || '',
        class12Marks: profile.class12Marks || ''
      },
      strengths: {
        enjoyedSubject: 'Mathematics',
        difficultSubject: 'Chemistry',
        mathComfort: 4,
        physicsComfort: 4,
        chemistryComfort: 3,
        writingComfort: 3
      },
      learning: {
        learningStyle: 'Balanced (Concept + Real Projects)',
        complexProblemEnjoyment: 'High — I enjoy multi-step puzzles',
        examPressureHandling: 'Moderate — I perform well with mock practice',
        dailyStudyHours: '3–4 Hours / day'
      },
      scenarios: {
        sc1: '',
        sc2: '',
        sc3: '',
        sc4: '',
        sc5: '',
        sc6: ''
      },
      traits: {
        analytical: 4,
        logical: 4,
        problemSolving: 4,
        decisionMaking: 4,
        practicalExecution: 4,
        creative: 3,
        curiosity: 4,
        independentLearning: 4,
        teamwork: 3,
        riskTolerance: 3
      },
      values: {
        preferredField: 'Technology & Engineering',
        coreValues: ['Technical Mastery & Building', 'Financial Independence & Growth'],
        dislikes: [],
        workEnvironment: 'Hybrid Product / R&D Studio',
        sectorPreference: 'Open to both Private & Government'
      },
      mobility: {
        preferredDegree: 'B.Tech / B.E. (4 Years)',
        pgWillingness: 'Yes — Open to M.Tech / MS / MBA / PhD if needed',
        relocationOpenness: 'Open anywhere in India',
        ownershipPref: 'Open to both Government & Private',
        studyAbroad: 'Maybe later for Postgraduate / Research',
        salaryExpectation: 'Balanced Early Stability & Long-Term Growth'
      },
      budget: {
        skipped: false,
        annualBudget: profile.educationBudget || 'INR 1–3 Lakhs / year',
        hostelRequirement: 'Yes — Campus Hostel Preferred',
        scholarshipNeeded: 'Yes — Active Scholarship Support Helps',
        nonItrNeeded: 'No / Family files ITR',
        loanWillingness: 'Only for Top-Tier ROI Institutes'
      },
      completedSteps: []
    };
  }

  const Wizard = {
    draft: null,
    latestResult: null,
    showResumeBanner: false,

    init() {
      this.draft = this.loadDraft();
      if (window.UnlostCareerEnricher && typeof window.UnlostCareerEnricher.enrichAll === 'function') {
        window.UnlostCareerEnricher.enrichAll();
      }
      this.render();
    },

    loadDraft() {
      const base = defaultDraft();
      try {
        const raw = localStorage.getItem(DRAFT_KEY);
        if (!raw) {
          // Migrate legacy 8-step draft name/stream gracefully if present
          const legacyRaw = localStorage.getItem(LEGACY_DRAFT_KEY);
          if (legacyRaw) {
            const leg = JSON.parse(legacyRaw);
            if (leg && leg.step1) {
              base.basics.fullName = leg.step1.fullName || base.basics.fullName;
              base.basics.educationLevel = leg.step1.educationLevel || base.basics.educationLevel;
              base.academics.stream = leg.step1.stream || base.academics.stream;
            }
          }
          return base;
        }
        const parsed = JSON.parse(raw);
        const merged = {
          ...base,
          ...parsed,
          basics: { ...base.basics, ...(parsed.basics || {}) },
          academics: { ...base.academics, ...(parsed.academics || {}) },
          strengths: { ...base.strengths, ...(parsed.strengths || {}) },
          learning: { ...base.learning, ...(parsed.learning || {}) },
          scenarios: { ...base.scenarios, ...(parsed.scenarios || {}) },
          traits: { ...base.traits, ...(parsed.traits || {}) },
          values: {
            ...base.values,
            ...(parsed.values || {}),
            dislikes: Array.isArray(parsed.values && parsed.values.dislikes) ? parsed.values.dislikes : []
          },
          mobility: { ...base.mobility, ...(parsed.mobility || {}) },
          budget: { ...base.budget, ...(parsed.budget || {}) },
          completedSteps: Array.isArray(parsed.completedSteps) ? parsed.completedSteps : []
        };
        if (merged.savedAt && (merged.currentStep > 1 || merged.completedSteps.length > 0)) {
          this.showResumeBanner = true;
        }
        return merged;
      } catch {
        return base;
      }
    },

    saveDraft(explicitToast) {
      this.draft.savedAt = new Date().toISOString();
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(this.draft));
      } catch {}
      if (explicitToast && window.UnlostApp && typeof window.UnlostApp.showToast === 'function') {
        const isAuthed = Boolean(window.UnlostAuth && window.UnlostAuth.isAuthenticated());
        window.UnlostApp.showToast(
          isAuthed
            ? `Progress saved at Step ${this.draft.currentStep} of 12`
            : `Progress saved locally at Step ${this.draft.currentStep} of 12 — resume anytime`
        );
      }
    },

    resetAssessment() {
      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch {}
      this.showResumeBanner = false;
      this.latestResult = null;
      this.draft = defaultDraft();
      this.render();
      if (window.UnlostApp && typeof window.UnlostApp.showToast === 'function') {
        window.UnlostApp.showToast('Started a fresh 12-Step Career DNA Assessment');
      }
    },

    validateStep(stepNum) {
      const d = this.draft;
      if (stepNum === 1) {
        const name = String(d.basics.fullName || '').trim();
        if (name.length < 2) return 'Please enter your full name (at least 2 characters) to personalise your Career DNA report.';
        if (!d.basics.educationLevel) return 'Please select your current educational stage.';
        return null;
      }
      if (stepNum === 2) {
        if (!d.academics.stream) return 'Please choose your academic stream.';
        if (!Array.isArray(d.academics.subjects) || d.academics.subjects.length === 0) {
          return 'Please select at least one subject you currently study or plan to study.';
        }
        return null;
      }
      if (stepNum === 3) {
        if (!d.strengths.enjoyedSubject) return 'Please select the subject you enjoy most.';
        if (!d.strengths.difficultSubject) return 'Please select the subject you find most challenging.';
        return null;
      }
      if (stepNum === 4) {
        if (!d.learning.learningStyle || !d.learning.dailyStudyHours) return 'Please complete your learning style and study time selection.';
        return null;
      }
      if (stepNum === 5) {
        const missing = SCENARIOS_PART_1.filter(sc => !d.scenarios[sc.id]);
        if (missing.length > 0) {
          return `Please answer all 3 scenarios in Part I (${3 - missing.length}/3 answered).`;
        }
        return null;
      }
      if (stepNum === 6) {
        const missing = SCENARIOS_PART_2.filter(sc => !d.scenarios[sc.id]);
        if (missing.length > 0) {
          return `Please answer all 3 scenarios in Part II (${3 - missing.length}/3 answered).`;
        }
        return null;
      }
      if (stepNum === 7 || stepNum === 8) {
        return null; // All trait sliders default to 1–5 and can be tuned freely
      }
      if (stepNum === 9) {
        if (!d.values.preferredField) return 'Please select your preferred career field.';
        if (!Array.isArray(d.values.coreValues) || d.values.coreValues.length === 0) {
          return 'Please choose at least one core value that matters to your career.';
        }
        return null;
      }
      if (stepNum === 10) {
        if (!d.mobility.preferredDegree) return 'Please select your preferred undergraduate degree track.';
        return null;
      }
      return null;
    },

    markStepCompleted(stepNum) {
      if (!this.draft.completedSteps.includes(stepNum)) {
        this.draft.completedSteps.push(stepNum);
      }
    },

    getCompletionStatus() {
      const requiredSteps = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      const missingStep = requiredSteps.find(n => Boolean(this.validateStep(n)));
      return {
        allValid: !missingStep,
        firstMissing: missingStep || null
      };
    },

    computeAssessmentResult() {
      const d = this.draft;
      if (window.UnlostCareerEnricher) window.UnlostCareerEnricher.enrichAll();
      const careers = (window.UNLOST_DATA && window.UNLOST_DATA.careers) || [];

      const interestVec = {
        tech: 10, science: 10, research: 10, analytical: 10,
        systems: 10, creative: 10, business: 10, leadership: 10, people: 10
      };
      const chosenScenarioSummaries = [];

      ALL_SCENARIOS.forEach((sc, idx) => {
        const chosenKey = d.scenarios[sc.id];
        const opt = sc.options.find(o => o.key === chosenKey);
        if (opt) {
          chosenScenarioSummaries.push({
            question: `Scenario ${idx + 1}`,
            choice: `${opt.key}: ${opt.label}`
          });
          Object.entries(opt.weights).forEach(([k, val]) => {
            interestVec[k] = (interestVec[k] || 10) + val * 10;
          });
        }
      });

      const t = d.traits;
      const clamp = (n) => Math.max(28, Math.min(98, Math.round(n)));
      const traitScores = {
        Analytical: clamp((t.analytical * 10 + t.logical * 10 + d.strengths.mathComfort * 6) * 0.72),
        Technical: clamp((interestVec.tech * 0.65 + interestVec.systems * 0.55 + d.strengths.physicsComfort * 6)),
        Scientific: clamp((interestVec.science * 0.7 + interestVec.research * 0.6 + (d.strengths.physicsComfort + d.strengths.chemistryComfort) * 3.5)),
        Creative: clamp((t.creative * 11 + t.curiosity * 7 + interestVec.creative * 0.55 + d.strengths.writingComfort * 3)),
        Business: clamp((interestVec.business * 0.7 + interestVec.leadership * 0.5 + t.decisionMaking * 8)),
        Execution: clamp((t.practicalExecution * 11 + t.independentLearning * 9 + t.problemSolving * 6) * 0.75)
      };

      const streamLower = String(d.academics.stream || '').toLowerCase();
      const prefFieldLower = String(d.values.preferredField || '').toLowerCase();
      const enjoyedLower = String(d.strengths.enjoyedSubject || '').toLowerCase();
      const hasBio = (d.academics.subjects || []).some(s => s.toLowerCase().includes('bio'));
      const hasMath = (d.academics.subjects || []).some(s => s.toLowerCase().includes('math'));
      const valuesText = (d.values.coreValues || []).join(' ').toLowerCase();
      const dislikesList = Array.isArray(d.values.dislikes) ? d.values.dislikes.map(x => String(x).toLowerCase()) : [];

      const resolveRoadmapIdForCareer = (careerId, eduLevel) => {
        const roadmaps = (window.UNLOST_DATA && window.UNLOST_DATA.roadmaps) || [];
        const direct = roadmaps.find(r => !r.isStageRoadmap && r.careerId === careerId);
        if (direct) return direct.id;
        const idLower = String(careerId || '').toLowerCase();
        if (idLower.includes('medical') || idLower.includes('doctor')) {
          const phys = roadmaps.find(r => r.id === 'roadmap-physician');
          if (phys) return phys.id;
        }
        if (idLower.includes('software') || idLower.includes('ai') || idLower.includes('data') || idLower.includes('cyber') || idLower.includes('robot')) {
          const sw = roadmaps.find(r => r.id === 'roadmap-software');
          if (sw) return sw.id;
        }
        if (idLower.includes('design') || idLower.includes('archit')) {
          const pd = roadmaps.find(r => r.id === 'roadmap-product-design');
          if (pd) return pd.id;
        }
        if (idLower.includes('law')) {
          const lw = roadmaps.find(r => r.id === 'roadmap-law');
          if (lw) return lw.id;
        }
        if (idLower.includes('civil') || idLower.includes('ias') || idLower.includes('policy')) {
          const cs = roadmaps.find(r => r.id === 'roadmap-civil-services');
          if (cs) return cs.id;
        }
        const stageStr = String(eduLevel || '').toLowerCase();
        if (stageStr.includes('9') || stageStr.includes('10')) return 'stage-after-10';
        if (stageStr.includes('11')) return 'stage-class-11';
        if (stageStr.includes('12')) return 'stage-class-12';
        if (stageStr.includes('undergrad')) return 'stage-undergraduate';
        if (stageStr.includes('grad')) return 'stage-after-grad';
        return 'stage-after-12';
      };

      const buildWhereNotFit = (career, conflictNotes) => {
        const titleLower = String(career.title || '').toLowerCase();
        const catLower = String(career.category || '').toLowerCase();
        const customTradeoffs = [];
        if (titleLower.includes('doctor') || titleLower.includes('physician') || titleLower.includes('neuro') || catLower.includes('health')) {
          customTradeoffs.push('Requires 8–12+ years of study/residency, irregular clinical shifts, and composure in emergencies.');
        } else if (titleLower.includes('software') || titleLower.includes('ai') || titleLower.includes('data') || titleLower.includes('cyber') || catLower.includes('computer')) {
          customTradeoffs.push('Involves long daily screen hours, debugging edge cases, and continuous re-skilling as tools change.');
        } else if (titleLower.includes('law') || titleLower.includes('civil') || titleLower.includes('ias')) {
          customTradeoffs.push('Demands heavy statutory/policy reading, high competitive bottlenecks, and slow early autonomy.');
        } else if (titleLower.includes('design') || titleLower.includes('archit') || titleLower.includes('media')) {
          customTradeoffs.push('Subjective critique cycles and portfolio-led hiring can feel ambiguous if you prefer fixed textbook answers.');
        } else if (catLower.includes('finance') || catLower.includes('business') || titleLower.includes('bank') || titleLower.includes('chartered')) {
          customTradeoffs.push('Includes deadline sprints, heavy spreadsheet/compliance focus, and strict professional licensing exams.');
        } else if (catLower.includes('research') || catLower.includes('science') || titleLower.includes('scientist')) {
          customTradeoffs.push('Longer academic runway (often M.Sc./Ph.D.) with slower early commercial pay compared to applied tech.');
        } else if (career.challenges && career.challenges.length) {
          customTradeoffs.push(career.challenges[0]);
        } else {
          customTradeoffs.push('Requires sustained deliberate practice beyond classroom coursework to stand out.');
        }
        if (conflictNotes.length > 0) {
          customTradeoffs.push(`Note on your preferences: touches ${conflictNotes.join(', ')}.`);
        }
        return customTradeoffs.join(' ');
      };

      const scored = careers.map(raw => {
        const c = window.UnlostCareerEnricher ? window.UnlostCareerEnricher.getEnriched(raw) : raw;
        let score = 50;
        const cat = String(c.category || '').toLowerCase();
        const title = String(c.title || '').toLowerCase();
        const subjectsText = (c.schoolSubjects || []).join(' ').toLowerCase();

        // Preferred field match
        if (prefFieldLower.includes('tech') && (cat.includes('tech') || cat.includes('engineering') || cat.includes('computer'))) score += 16;
        if (prefFieldLower.includes('science') && (cat.includes('science') || cat.includes('research'))) score += 16;
        if (prefFieldLower.includes('medicine') && (title.includes('doctor') || title.includes('neuro') || title.includes('bio') || cat.includes('health'))) score += 18;
        if (prefFieldLower.includes('business') && (cat.includes('business') || cat.includes('finance') || cat.includes('econ'))) score += 16;
        if (prefFieldLower.includes('design') && (title.includes('design') || title.includes('archit') || title.includes('media') || cat.includes('design'))) score += 17;
        if (prefFieldLower.includes('law') && (title.includes('law') || title.includes('civil') || title.includes('policy') || cat.includes('law') || cat.includes('government'))) score += 17;

        // Values alignment
        if (valuesText.includes('research') && (cat.includes('science') || cat.includes('research'))) score += 5;
        if (valuesText.includes('technical') && (cat.includes('tech') || cat.includes('engineering') || cat.includes('computer'))) score += 5;
        if (valuesText.includes('creative') && (title.includes('design') || title.includes('archit') || title.includes('media'))) score += 6;
        if (valuesText.includes('public') && (title.includes('civil') || title.includes('law') || title.includes('policy'))) score += 6;
        if (valuesText.includes('healthcare') && (title.includes('doctor') || title.includes('neuro') || title.includes('psych') || cat.includes('health'))) score += 6;

        // Stream & subject realism
        if (title.includes('doctor') || title.includes('neuro') || title.includes('physician')) {
          score += hasBio || streamLower.includes('pcb') ? 10 : -24;
        }
        if (c.mathIntensity === 'high') {
          score += hasMath ? (d.strengths.mathComfort >= 4 ? 10 : 2) : -14;
        } else if (c.mathIntensity === 'low' && d.strengths.mathComfort <= 2) {
          score += 7;
        }
        if (subjectsText.includes(enjoyedLower) && enjoyedLower.length > 2) score += 7;

        // Scenario vector alignment
        if (cat.includes('tech') || cat.includes('engineering') || cat.includes('computer')) score += (interestVec.tech + interestVec.systems) * 0.13;
        if (cat.includes('science') || cat.includes('research')) score += (interestVec.science + interestVec.research) * 0.14;
        if (cat.includes('business') || cat.includes('finance')) score += (interestVec.business + interestVec.leadership) * 0.14;
        if (title.includes('design') || title.includes('archit') || title.includes('media')) score += interestVec.creative * 0.18;
        if (title.includes('law') || title.includes('civil') || title.includes('psych')) score += (interestVec.people + interestVec.leadership) * 0.13;

        // Dislikes & Avoidances penalty
        const conflictNotes = [];
        if (dislikesList.includes('continuous screen coding') && (title.includes('software') || title.includes('ai') || title.includes('data') || title.includes('cyber') || title.includes('web') || cat.includes('computer'))) {
          score -= 16;
          conflictNotes.push('daily screen coding');
        }
        if (dislikesList.includes('heavy math & formulas') && (c.mathIntensity === 'high' || title.includes('data') || title.includes('quant') || title.includes('actuar') || title.includes('astro'))) {
          score -= 15;
          conflictNotes.push('heavy quantitative math');
        }
        if (dislikesList.includes('heavy memorization') && (title.includes('doctor') || title.includes('physician') || title.includes('neuro') || title.includes('law') || title.includes('civil'))) {
          score -= 14;
          conflictNotes.push('dense syllabus memorization');
        }
        if (dislikesList.includes('high-pressure emergencies') && (title.includes('doctor') || title.includes('physician') || title.includes('neuro') || cat.includes('health'))) {
          score -= 20;
          conflictNotes.push('clinical emergency pressure');
        }
        if (dislikesList.includes('sales & persuasion') && (title.includes('entrepreneur') || title.includes('product manager') || cat.includes('business'))) {
          score -= 15;
          conflictNotes.push('stakeholder pitching & sales');
        }
        if (dislikesList.includes('long uncertain exam prep') && (title.includes('civil') || title.includes('ias') || title.includes('doctor') || title.includes('neuro') || title.includes('chartered'))) {
          score -= 16;
          conflictNotes.push('multi-year competitive exams');
        }
        if (dislikesList.includes('heavy reading & writing') && (title.includes('law') || title.includes('civil') || title.includes('journal') || cat.includes('humanities'))) {
          score -= 15;
          conflictNotes.push('extensive legal/policy reading');
        }
        if (dislikesList.includes('desk-bound analytical work') && (title.includes('software') || title.includes('data') || title.includes('accountant') || title.includes('bank') || cat.includes('finance'))) {
          score -= 14;
          conflictNotes.push('desk-bound analytical work');
        }

        score += (t.analytical + t.problemSolving + t.practicalExecution) * 0.55;
        if (!d.budget.skipped && d.budget.annualBudget && d.budget.annualBudget.includes('Under') && c.affordablePathway !== false) score += 3;

        const fitScore = Math.max(45, Math.min(95, Math.round(score)));

        const reasons = [];
        if (d.strengths.enjoyedSubject) reasons.push(`connects with your interest in ${d.strengths.enjoyedSubject}`);
        if (c.mathIntensity === 'high' && d.strengths.mathComfort >= 4) reasons.push(`uses your strong Mathematics comfort (${d.strengths.mathComfort}/5)`);
        if (d.values.preferredField) reasons.push(`aligns with your selected focus in ${d.values.preferredField}`);
        if (d.values.coreValues && d.values.coreValues[0]) reasons.push(`supports your priority of "${d.values.coreValues[0]}"`);
        reasons.push(`suits your thinking style (${t.analytical >= 4 ? 'structured analytical reasoning' : 'balanced problem-solving'} and ${t.practicalExecution >= 4 ? 'consistent execution' : 'curiosity-driven learning'})`);

        return {
          career: c,
          fitScore,
          matchReason: `Suggested because it ${reasons.slice(0, 3).join(', ')}.`,
          whereNotFit: buildWhereNotFit(c, conflictNotes),
          bestRoadmapId: resolveRoadmapIdForCareer(c.id, d.basics.educationLevel)
        };
      });

      scored.sort((a, b) => b.fitScore - a.fitScore);
      const topPrimary = scored[0];
      const topAlt = scored.find(s => s.career.id !== topPrimary.career.id && s.career.category !== topPrimary.career.category) || scored[1];
      const topUnconv = scored.find(s => s.career.id !== topPrimary.career.id && s.career.id !== topAlt.career.id && s.career.isUnconventional)
        || scored.find(s => s.career.id !== topPrimary.career.id && s.career.id !== topAlt.career.id);

      const top3 = [topPrimary, topAlt, topUnconv].filter(Boolean).map((entry, idx) => ({
        slot: idx === 0 ? 'Best-Match Career Direction' : idx === 1 ? 'Strong Alternative Direction' : 'Interdisciplinary / Emerging Option',
        id: entry.career.id,
        title: entry.career.title,
        category: entry.career.category,
        industry: entry.career.industry || entry.career.category,
        fitScore: entry.fitScore,
        matchReason: entry.matchReason,
        whereNotFit: entry.whereNotFit,
        bestRoadmapId: entry.bestRoadmapId,
        overview: entry.career.overview,
        educationLevel: entry.career.educationLevel,
        degrees: entry.career.requiredEducation || [entry.career.educationLevel || 'Relevant Undergraduate Degree'],
        schoolSubjects: entry.career.schoolSubjects || [],
        entranceExams: (entry.career.linkedExams || []).map(e => e.name),
        exams: (entry.career.linkedExams || []).map(e => e.name),
        linkedExams: entry.career.linkedExams || [],
        linkedColleges: entry.career.linkedColleges || [],
        linkedScholarships: entry.career.linkedScholarships || [],
        importantSkills: entry.career.importantSkills || [],
        skills: entry.career.importantSkills || [],
        roadmapStages: (entry.career.roadmapByStage || []).map(r => `${r.stage}: ${r.detail}`),
        futureDemand: entry.career.futureDemand || '',
        salaryContext: entry.career.salaryContext || '',
        salaryTiers: entry.career.salaryTiers || {},
        challenges: entry.career.challenges || [],
        alternativePathways: entry.career.alternativePathways || [],
        actionPlan: entry.career.actionPlan || {}
      }));

      const strengths = [];
      const areasToImprove = [];
      if (d.strengths.mathComfort >= 4) strengths.push('Strong Mathematics comfort (4–5/5) — keeps quantitative, engineering, economics, and research pathways open.');
      else areasToImprove.push('Build calm daily practice in core quantitative concepts before committing to math-intensive entrance exams.');

      if (d.strengths.physicsComfort >= 4) strengths.push('Solid Science/Physics grounding — strong fit for engineering, electronics, pure sciences, or applied R&D.');
      if (d.strengths.writingComfort >= 4) strengths.push('Clear communication & writing confidence — high leverage across law, policy, product management, research, and leadership.');
      if (t.analytical >= 4) strengths.push('High analytical reasoning — well suited for structured problem decomposition and evidence-based roles.');
      if (t.creative >= 4) strengths.push('Strong creative framing — valuable in design, architecture, interdisciplinary product work, and entrepreneurship.');
      if (t.independentLearning >= 4) strengths.push('Self-directed learning habit — major advantage for college portfolios and long-term skill compounding.');

      if (d.strengths.difficultSubject) {
        areasToImprove.push(`Create a structured weekly recovery routine for ${d.strengths.difficultSubject} using NCERT fundamentals and active recall.`);
      }
      if (String(d.learning.examPressureHandling || '').toLowerCase().includes('struggle') || String(d.learning.examPressureHandling || '').toLowerCase().includes('anxious')) {
        areasToImprove.push('Run weekly 60-minute timed mock blocks with calm post-test error logs to build exam-day composure.');
      }
      if (t.practicalExecution <= 3) {
        areasToImprove.push('Shift from passive reading/videos to shipping one tangible output weekly (code, solved set, design prototype, or case note).');
      }
      if (!areasToImprove.length) {
        areasToImprove.push('Maintain a consistent mock error log and ship 2–3 public portfolio projects beyond textbook coursework.');
      }

      const sortedTraits = Object.entries(traitScores).sort((a, b) => b[1] - a[1]);
      const dominantProfile = `${sortedTraits[0]?.[0] || 'Analytical'} & ${sortedTraits[1]?.[0] || 'Execution'}-Oriented Explorer`;

      const primaryPathway = [
        `1. School & Subjects (${d.academics.stream}): Focus on ${(top3[0]?.schoolSubjects || d.academics.subjects || []).slice(0, 4).join(', ')} and aim for steady board fundamentals.`,
        `2. Target Entrance Exams: ${(top3[0]?.entranceExams || ['CUET UG / Institutional Merit']).slice(0, 4).join(', ')} (verify official academic-year dates directly on authority portals).`,
        `3. Undergraduate Degree: ${top3[0]?.educationLevel || d.mobility.preferredDegree} — pair formal coursework with practical projects and internships from Year 2.`,
        `4. Skills & Portfolio: Build proof of work in ${(top3[0]?.importantSkills || ['Problem Solving', 'Domain Fundamentals']).slice(0, 4).join(', ')}.`,
        `5. Backup & Alternative Route: ${(top3[0]?.alternativePathways || ['State university honors degree + verified open-source/portfolio projects or interdisciplinary PG transition.'])[0]}`
      ];

      const result = {
        version: 'unlost-12step-v1',
        unlocked: true,
        completedAt: new Date().toISOString(),
        generatedAt: new Date().toISOString(),
        dominantProfile,
        personalityOverview: `Based on your 12-step self-reflection, your strongest signals point toward a ${dominantProfile} profile (${sortedTraits.slice(0, 2).map(([k, v]) => `${k} ${v}%`).join(', ')}). Your preferences prioritize ${(d.values.coreValues || []).slice(0, 2).join(' and ') || 'balanced growth'} with a study commitment of ${d.learning.dailyStudyHours}.`,
        studentProfile: {
          fullName: d.basics.fullName.trim() || 'UNLOST Student',
          educationLevel: d.basics.educationLevel,
          currentClass: d.basics.currentClass,
          board: d.basics.board,
          stream: d.academics.stream,
          subjects: d.academics.subjects,
          class10Marks: d.academics.class10Marks || 'Not provided',
          class12Marks: d.academics.class12Marks || 'Not provided',
          academicYear: d.basics.academicYear,
          state: d.basics.preferredLocation,
          preferredLocation: d.basics.preferredLocation,
          dailyStudyHours: d.learning.dailyStudyHours,
          preferredDegree: d.mobility.preferredDegree,
          educationBudget: d.budget.skipped ? 'Not specified (optional step skipped)' : d.budget.annualBudget,
          nonItrNeeded: d.budget.nonItrNeeded
        },
        academics: { ...d.academics, ...d.strengths, ...d.learning },
        interestScenarios: chosenScenarioSummaries,
        interestVector: interestVec,
        thinkingTraits: { ...d.traits },
        values: { ...d.values },
        mobility: { ...d.mobility },
        financial: { ...d.budget },
        traitScores,
        strengths: strengths.slice(0, 4),
        areasToImprove: areasToImprove.slice(0, 4),
        improvements: areasToImprove.slice(0, 4),
        avoidedFactors: dislikesList,
        recommendedRoadmapId: top3[0]?.bestRoadmapId || 'stage-after-12',
        recommendedCareers: top3,
        recommendedUniversities: (window.UnlostRecommend ? window.UnlostRecommend.scoreUniversities({
          stream: d.academics.stream, subjects: d.academics.subjects,
          preferredField: d.values.preferredField, preferredDegree: d.mobility.preferredDegree,
          budget: d.budget.skipped ? '' : d.budget.annualBudget,
          ownershipPref: d.mobility.ownershipPref, sectorPreference: d.values.sectorPreference,
          preferredLocation: d.basics.preferredLocation, relocationOpenness: d.mobility.relocationOpenness
        }, top3, 6) : []).map(u => ({ id: u.college.id, name: u.college.name, ownership: u.college.ownership,
          location: u.college.location, tuitionBand: u.college.tuitionBand,
          entranceExams: u.college.entranceExams, photo: u.college.photo || null,
          score: u.score, reasons: u.reasons })),
        personalisedPathway: primaryPathway,
        actionableNextSteps: [
          `Days 1–14: Open the full UNLOST career profiles for ${top3.map(c => c.title).join(', ')} and compare their day-to-day realities.`,
          `Days 15–30: Shortlist 4–5 realistic colleges matching your budget (${d.budget.skipped ? 'flexible' : d.budget.annualBudget}) and bookmark relevant entrance exams.`,
          `Days 31–60: Pick 1 beginner-to-advanced skill track in the UNLOST Skills Hub and complete its first practical project.`,
          `Days 61–90: Prepare required scholarship documents (including State Revenue Income Certificate if applicable) and review weekly dashboard milestones.`
        ],
        disclaimer: 'Indicative guidance only — this 12-Step Career DNA Assessment is a structured self-reflection tool, not a scientific or clinical diagnosis. It does not guarantee college admission, scholarship awards, or salary outcomes. Always verify live rules and dates on official portals.'
      };

      this.latestResult = result;
      return result;
    },

    persistCompletedResult(result) {
      try {
        localStorage.setItem('unlost_survey_result', JSON.stringify(result));
        const existingProfile = (window.UnlostApp && typeof window.UnlostApp.getStudentProfile === 'function')
          ? window.UnlostApp.getStudentProfile()
          : {};
        const mergedProfile = {
          ...existingProfile,
          ...result.studentProfile,
          careerGoals: result.recommendedCareers.map(c => c.title)
        };
        localStorage.setItem('unlost_student_profile', JSON.stringify(mergedProfile));
      } catch {}

      if (window.UnlostAuth && window.UnlostAuth.isAuthenticated && window.UnlostAuth.isAuthenticated()) {
        if (typeof window.UnlostAuth.saveReportToCloud === 'function') {
          const topTitle = result.recommendedCareers[0]?.title || 'Career Direction';
          window.UnlostAuth.saveReportToCloud({
            reportType: 'career-dna',
            title: `12-Step Career DNA Report — ${topTitle}`,
            summary: `Top 3: ${result.recommendedCareers.map(c => c.title).join(', ')}`,
            payload: result
          }).catch(() => {});
        }
        if (typeof window.UnlostAuth.saveProfileToCloud === 'function') {
          window.UnlostAuth.saveProfileToCloud(result.studentProfile).catch(() => {});
        }
      }
    },

    goToStep(targetStep) {
      if (targetStep < 1 || targetStep > 12) return;

      // Validate current step before moving forward
      if (targetStep > this.draft.currentStep && this.draft.currentStep <= 10) {
        const err = this.validateStep(this.draft.currentStep);
        if (err) {
          this.showStepError(err);
          return;
        }
        this.markStepCompleted(this.draft.currentStep);
      }

      if (targetStep === 12) {
        const status = this.getCompletionStatus();
        if (!status.allValid && status.firstMissing) {
          this.draft.currentStep = status.firstMissing;
          this.saveDraft(false);
          this.render();
          this.showStepError(`Please complete Step ${status.firstMissing} first: ${this.validateStep(status.firstMissing)}`);
          return;
        }
        [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].forEach(n => this.markStepCompleted(n));
        if (!this.draft.budget.skipped) this.markStepCompleted(11);
        const res = this.computeAssessmentResult();
        this.persistCompletedResult(res);
      }

      this.showResumeBanner = false;
      this.draft.currentStep = targetStep;
      this.saveDraft(false);
      this.render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    showStepError(msg) {
      const box = document.getElementById('wizard-error-box');
      if (box) {
        box.textContent = msg;
        box.style.display = 'block';
        box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    },

    renderRadarSvg(traitScores) {
      const entries = Object.entries(traitScores || {});
      if (!entries.length) return '';
      const cx = 140;
      const cy = 135;
      const maxR = 88;
      const count = entries.length;

      const polar = (idx, ratio) => {
        const angle = (Math.PI * 2 * idx) / count - Math.PI / 2;
        return [cx + Math.cos(angle) * maxR * ratio, cy + Math.sin(angle) * maxR * ratio];
      };

      const rings = [0.33, 0.66, 1].map(r => {
        const pts = entries.map((_, i) => polar(i, r).map(v => v.toFixed(1)).join(',')).join(' ');
        return `<polygon points="${pts}" fill="none" stroke="rgba(226,230,238,0.18)" stroke-width="1"/>`;
      }).join('');

      const axes = entries.map(([label, val], i) => {
        const [x2, y2] = polar(i, 1);
        const [lx, ly] = polar(i, 1.24);
        return `
          <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="rgba(226,230,238,0.18)" stroke-width="1"/>
          <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="#e5e7eb" font-size="10" font-weight="600" text-anchor="middle" dominant-baseline="middle">${esc(label)} (${val})</text>
        `;
      }).join('');

      const dataPts = entries.map(([_, val], i) => polar(i, Math.max(0.15, Math.min(1, val / 100))).map(v => v.toFixed(1)).join(',')).join(' ');

      return `
        <svg viewBox="0 0 280 270" width="280" height="270" style="max-width:100%; height:auto;" role="img" aria-label="Career DNA 6-Axis Radar Chart">
          ${rings}
          ${axes}
          <polygon points="${dataPts}" fill="rgba(255,255,255,0.18)" stroke="#ffffff" stroke-width="2"/>
          ${entries.map(([_, val], i) => {
            const [px, py] = polar(i, Math.max(0.15, Math.min(1, val / 100)));
            return `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="3.6" fill="#e2e6ee" stroke="#060608" stroke-width="1.2"/>`;
          }).join('')}
        </svg>
      `;
    },

    render() {
      const root = document.getElementById('guided-assessment-root');
      if (!root) return;

      const step = this.draft.currentStep;
      const pct = Math.round((step / 12) * 100);

      const resumeHtml = this.showResumeBanner ? `
        <div class="wizard-resume-banner" role="region" aria-label="Saved assessment draft">
          <div>
            <div style="font-size:0.74rem; font-family:var(--font-mono); letter-spacing:0.08em; color:var(--silver-light);">SAVED DRAFT RESTORED</div>
            <div style="font-size:0.9rem; color: var(--navy-deep); margin-top:0.15rem;">
              Resumed your 12-Step Career DNA Assessment at <strong>Step ${step} of 12</strong>.
            </div>
          </div>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" onclick="window.UnlostGuidedAssessment.dismissResumeBanner()">Continue Here</button>
            <button type="button" class="btn btn-ghost btn-sm" onclick="window.UnlostGuidedAssessment.resetAssessment()">Start Fresh</button>
          </div>
        </div>
      ` : '';

      const stepperHtml = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.65rem;">
          <span class="mono" style="font-size:0.76rem; color:var(--silver-light);">STEP ${String(step).padStart(2, '0')} OF 12 &middot; ${pct}% COMPLETE</span>
          ${step < 12 ? `
            <button type="button" class="btn btn-ghost btn-sm" onclick="window.UnlostGuidedAssessment.saveDraft(true)" style="font-size:0.78rem; padding:0.35rem 0.7rem;">
              Save &amp; Resume Later
            </button>
          ` : ''}
        </div>
        <div class="wizard-progress-track" aria-hidden="true">
          <div class="wizard-progress-fill" style="width:${pct}%;"></div>
        </div>
        <div class="wizard-stepper" role="tablist" aria-label="12-Step Career DNA Progress">
          ${STEPS_META.map(m => {
            const isActive = m.num === step;
            const isDone = this.draft.completedSteps.includes(m.num);
            return `
              <button type="button" role="tab" aria-selected="${isActive ? 'true' : 'false'}" class="wizard-step-btn ${isActive ? 'is-active' : ''} ${isDone && !isActive ? 'is-complete' : ''}" onclick="window.UnlostGuidedAssessment.goToStep(${m.num})">
                <span class="ws-num">${String(m.num).padStart(2, '0')} ${isDone && !isActive ? '✓' : ''}</span>
                <span class="ws-label">${esc(m.short)}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;

      let bodyHtml = '';
      if (step === 1) bodyHtml = this.renderStep1();
      else if (step === 2) bodyHtml = this.renderStep2();
      else if (step === 3) bodyHtml = this.renderStep3();
      else if (step === 4) bodyHtml = this.renderStep4();
      else if (step === 5) bodyHtml = this.renderScenarioStep(5, SCENARIOS_PART_1, 'Real-World Problem Scenarios — Part I');
      else if (step === 6) bodyHtml = this.renderScenarioStep(6, SCENARIOS_PART_2, 'Real-World Problem Scenarios — Part II');
      else if (step === 7) bodyHtml = this.renderTraitsStep(7, TRAITS_ANALYTICAL, 'Analytical & Execution Style');
      else if (step === 8) bodyHtml = this.renderTraitsStep(8, TRAITS_CREATIVE, 'Creative, Curiosity & People Style');
      else if (step === 9) bodyHtml = this.renderStep9();
      else if (step === 10) bodyHtml = this.renderStep10();
      else if (step === 11) bodyHtml = this.renderStep11();
      else if (step === 12) bodyHtml = this.renderStep12();

      root.innerHTML = `
        ${resumeHtml}
        ${stepperHtml}
        <div id="wizard-error-box" role="alert" style="display:none; padding:0.85rem 1rem; margin-bottom:1.25rem; border-radius:10px; border: 1px solid var(--border-subtle); background: var(--bg-tint); color: var(--navy-deep); font-size:0.88rem; font-weight:500;"></div>
        <div class="charcoal-card" style="padding: 1.75rem;">
          ${bodyHtml}
        </div>
      `;

      this.bindStepInputs();
    },

    dismissResumeBanner() {
      this.showResumeBanner = false;
      this.render();
    },

    renderNavFooter(stepNum, nextLabel, extraHtml) {
      return `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-top:2rem; padding-top:1.25rem; border-top:1px solid var(--border-subtle);">
          <div style="display:flex; gap:0.55rem; flex-wrap:wrap;">
            ${stepNum > 1 ? `<button type="button" class="btn btn-outline btn-sm" onclick="window.UnlostGuidedAssessment.goToStep(${stepNum - 1})">&larr; Previous</button>` : '<span></span>'}
            <button type="button" class="btn btn-ghost btn-sm" onclick="window.UnlostGuidedAssessment.saveDraft(true)">Save Progress</button>
          </div>
          <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
            ${extraHtml || ''}
            <button type="button" class="btn btn-primary" onclick="window.UnlostGuidedAssessment.goToStep(${stepNum + 1})">${esc(nextLabel || 'Next Step →')}</button>
          </div>
        </div>
      `;
    },

    renderStep1() {
      const b = this.draft.basics;
      return `
        <div class="card-meta-line" style="margin-bottom:0.45rem;">STEP 01 OF 12 &middot; REQUIRED</div>
        <h2 class="card-title" style="font-size:1.38rem; margin-bottom:0.35rem;">Student Basics &amp; Current Stage</h2>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1.45rem;">Helps UNLOST tailor entrance exam timelines, degree options, and regional context accurately to your stage.</p>

        <div class="two-col-form" style="gap:1.1rem;">
          <div class="form-group">
            <label class="form-label" for="ga-name">Full Name *</label>
            <input type="text" id="ga-name" class="form-input" placeholder="e.g., Aarav Sharma" value="${esc(b.fullName)}">
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-level">Current Education Stage *</label>
            <select id="ga-level" class="form-select">
              ${['Class 9–10 Student', 'Class 11 Student', 'Class 12 / Appearing', 'Drop Year / Exam Aspirant', 'Undergraduate Student', 'Graduate / Working'].map(v => `<option value="${esc(v)}" ${b.educationLevel === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-class">Current Class / Year</label>
            <input type="text" id="ga-class" class="form-input" placeholder="e.g., Class 12 / B.Tech Year 1" value="${esc(b.currentClass)}">
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-board">Board / University</label>
            <select id="ga-board" class="form-select">
              ${['CBSE', 'ICSE / ISC', 'State Board', 'IB / Cambridge (IGCSE/A-Levels)', 'NIOS / Open Schooling', 'Central / State / Private University'].map(v => `<option value="${esc(v)}" ${b.board === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-year">Target Admission / Milestone Year</label>
            <select id="ga-year" class="form-select">
              ${['2026', '2027', '2028', '2029', '2030+'].map(v => `<option value="${esc(v)}" ${b.academicYear === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-location">Home State / Preferred Region</label>
            <input type="text" id="ga-location" class="form-input" placeholder="e.g., Maharashtra, Delhi NCR, Tamil Nadu" value="${esc(b.preferredLocation)}">
          </div>
        </div>
        ${this.renderNavFooter(1, 'Next: Academic Stream →')}
      `;
    },

    renderStep2() {
      const a = this.draft.academics;
      return `
        <div class="card-meta-line" style="margin-bottom:0.45rem;">STEP 02 OF 12 &middot; REQUIRED</div>
        <h2 class="card-title" style="font-size:1.38rem; margin-bottom:0.35rem;">Academic Stream, Subjects &amp; Performance</h2>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1.45rem;">Your subject combination directly affects Indian entrance eligibility (such as NEET, JEE, UCEED, and CUET).</p>

        <div class="two-col-form" style="gap:1.1rem; margin-bottom:1.25rem;">
          <div class="form-group">
            <label class="form-label" for="ga-stream">Academic Stream *</label>
            <select id="ga-stream" class="form-select">
              ${['Science (PCM)', 'Science (PCB)', 'Science (PCMB)', 'Commerce with Maths', 'Commerce without Maths', 'Humanities / Arts', 'Engineering / Tech UG', 'Pure Science / General UG', 'Exploring / Undecided'].map(v => `<option value="${esc(v)}" ${a.stream === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-marks10">Class 10 Percentage / CGPA (Optional)</label>
            <input type="text" id="ga-marks10" class="form-input" placeholder="e.g., 88% or 9.2 CGPA" value="${esc(a.class10Marks)}">
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-marks12">Class 12 / Latest Academic Score (Optional)</label>
            <input type="text" id="ga-marks12" class="form-input" placeholder="e.g., 84% / Appearing" value="${esc(a.class12Marks)}">
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Select Your Current or Planned Subjects * (${a.subjects.length} selected)</label>
          <div class="subject-check-grid" style="margin-top:0.5rem;">
            ${SUBJECT_OPTIONS.map(sub => {
              const selected = (a.subjects || []).includes(sub);
              return `<button type="button" class="subject-toggle ${selected ? 'is-selected' : ''}" data-subject="${esc(sub)}" aria-pressed="${selected ? 'true' : 'false'}">${esc(sub)}</button>`;
            }).join('')}
          </div>
        </div>

        ${this.renderNavFooter(2, 'Next: Subject Strengths →')}
      `;
    },

    renderStep3() {
      const s = this.draft.strengths;
      const scaleRow = (key, label, val) => `
        <div class="trait-row">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
            <span style="font-size:0.9rem; font-weight:600; color: var(--navy-deep);">${esc(label)}</span>
            <span class="mono" style="font-size:0.78rem; color:var(--silver-light);">${val} / 5</span>
          </div>
          <div class="comfort-scale">
            ${[1, 2, 3, 4, 5].map(n => `
              <button type="button" class="comfort-btn ${Number(val) === n ? 'is-selected' : ''}" data-strength-key="${esc(key)}" data-strength-val="${n}">
                ${n} ${n === 1 ? '· Low' : n === 5 ? '· High' : ''}
              </button>
            `).join('')}
          </div>
        </div>
      `;

      return `
        <div class="card-meta-line" style="margin-bottom:0.45rem;">STEP 03 OF 12 &middot; REQUIRED</div>
        <h2 class="card-title" style="font-size:1.38rem; margin-bottom:0.35rem;">Subject Strengths &amp; Comfort</h2>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1.45rem;">Be honest about what energizes you versus what drains you—there are strong careers for every combination.</p>

        <div class="two-col-form" style="gap:1.1rem; margin-bottom:1.35rem;">
          <div class="form-group">
            <label class="form-label" for="ga-enjoyed">Subject You Enjoy Most *</label>
            <select id="ga-enjoyed" class="form-select">
              ${SUBJECT_OPTIONS.map(v => `<option value="${esc(v)}" ${s.enjoyedSubject === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-difficult">Subject You Find Most Challenging *</label>
            <select id="ga-difficult" class="form-select">
              ${SUBJECT_OPTIONS.map(v => `<option value="${esc(v)}" ${s.difficultSubject === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:0.85rem;">
          ${scaleRow('mathComfort', 'Comfort with Mathematics & Quantitative Reasoning', s.mathComfort)}
          ${scaleRow('physicsComfort', 'Comfort with Physics / Systems Logic', s.physicsComfort)}
          ${scaleRow('chemistryComfort', 'Comfort with Chemistry / Life Sciences', s.chemistryComfort)}
          ${scaleRow('writingComfort', 'Comfort with Analytical Writing, Reading & Communication', s.writingComfort)}
        </div>

        ${this.renderNavFooter(3, 'Next: Study Style →')}
      `;
    },

    renderStep4() {
      const l = this.draft.learning;
      return `
        <div class="card-meta-line" style="margin-bottom:0.45rem;">STEP 04 OF 12 &middot; REQUIRED</div>
        <h2 class="card-title" style="font-size:1.38rem; margin-bottom:0.35rem;">Learning Style &amp; Exam Readiness</h2>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1.45rem;">Helps balance exam-heavy pathways (JEE/NEET/UPSC) against portfolio, interview, and holistic admission tracks.</p>

        <div class="two-col-form" style="gap:1.15rem;">
          <div class="form-group">
            <label class="form-label" for="ga-learning-style">Preferred Learning Style *</label>
            <select id="ga-learning-style" class="form-select">
              ${[
                'Balanced (Concept + Real Projects)',
                'Hands-On Building, Coding & Prototyping',
                'Deep Conceptual Reading & First Principles',
                'Visual Thinking, Sketching & Case Studies',
                'Group Discussion, Teaching & Debate'
              ].map(v => `<option value="${esc(v)}" ${l.learningStyle === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-complex">Enjoyment of Complex Multi-Step Problems *</label>
            <select id="ga-complex" class="form-select">
              ${[
                'High — I enjoy multi-step puzzles',
                'Moderate — I like clear problems with real-world application',
                'Practical — I prefer visual, human, or applied tasks over abstract puzzles'
              ].map(v => `<option value="${esc(v)}" ${l.complexProblemEnjoyment === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-pressure">Handling Timed Competitive Exams *</label>
            <select id="ga-pressure" class="form-select">
              ${[
                'Strong — I stay focused under timed conditions',
                'Moderate — I perform well with mock practice',
                'Anxious — High-stakes timed tests cause stress; I prefer continuous/portfolio evaluation'
              ].map(v => `<option value="${esc(v)}" ${l.examPressureHandling === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-hours">Realistic Daily Self-Study Time *</label>
            <select id="ga-hours" class="form-select">
              ${[
                '1–2 Hours / day',
                '2–3 Hours / day',
                '3–4 Hours / day',
                '5–6 Hours / day',
                '6+ Hours / day (Focused Exam Prep)'
              ].map(v => `<option value="${esc(v)}" ${l.dailyStudyHours === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
        </div>

        ${this.renderNavFooter(4, 'Next: Real-World Scenarios I →')}
      `;
    },

    renderScenarioStep(stepNum, scenarios, heading) {
      return `
        <div class="card-meta-line" style="margin-bottom:0.45rem;">STEP ${String(stepNum).padStart(2, '0')} OF 12 &middot; REQUIRED</div>
        <h2 class="card-title" style="font-size:1.38rem; margin-bottom:0.35rem;">${esc(heading)}</h2>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1.5rem;">Choose the option that feels most genuinely like you—not what sounds most prestigious.</p>

        <div style="display:flex; flex-direction:column; gap:1.5rem;">
          ${scenarios.map(sc => {
            const chosen = this.draft.scenarios[sc.id];
            return `
              <div>
                <div style="font-size:0.95rem; font-weight:600; color: var(--navy-deep); margin-bottom:0.7rem; line-height:1.5;">${esc(sc.prompt)}</div>
                <div style="display:flex; flex-direction:column; gap:0.55rem;">
                  ${sc.options.map(opt => {
                    const isSel = chosen === opt.key;
                    return `
                      <button type="button" class="scenario-option ${isSel ? 'is-selected' : ''}" data-sc-id="${esc(sc.id)}" data-sc-key="${esc(opt.key)}" aria-pressed="${isSel ? 'true' : 'false'}">
                        <span class="scenario-letter">${esc(opt.key)}</span>
                        <span>${esc(opt.label)}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        ${this.renderNavFooter(stepNum, stepNum === 5 ? 'Next: Scenarios Part II →' : 'Next: Analytical Traits →')}
      `;
    },

    renderTraitsStep(stepNum, traitsList, heading) {
      return `
        <div class="card-meta-line" style="margin-bottom:0.45rem;">STEP ${String(stepNum).padStart(2, '0')} OF 12 &middot; REQUIRED</div>
        <h2 class="card-title" style="font-size:1.38rem; margin-bottom:0.35rem;">${esc(heading)}</h2>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1.45rem;">Rate how naturally each statement reflects how you currently work (1 = Developing, 5 = Strong Natural Habit).</p>

        <div style="display:flex; flex-direction:column; gap:0.85rem;">
          ${traitsList.map(tr => {
            const val = this.draft.traits[tr.key] || 3;
            return `
              <div class="trait-row">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem;">
                  <div>
                    <div style="font-size:0.92rem; font-weight:600; color: var(--navy-deep);">${esc(tr.label)}</div>
                    <div style="font-size:0.8rem; color:var(--text-muted); margin-top:0.15rem;">${esc(tr.desc)}</div>
                  </div>
                  <span class="mono" style="font-size:0.8rem; color:var(--silver-light); white-space:nowrap;">${val} / 5</span>
                </div>
                <div class="comfort-scale">
                  ${[1, 2, 3, 4, 5].map(n => `
                    <button type="button" class="comfort-btn ${Number(val) === n ? 'is-selected' : ''}" data-trait-key="${esc(tr.key)}" data-trait-val="${n}">
                      ${n}
                    </button>
                  `).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        ${this.renderNavFooter(stepNum, stepNum === 7 ? 'Next: Creative & People Traits →' : 'Next: Career Field & Values →')}
      `;
    },

    renderStep9() {
      const v = this.draft.values;
      return `
        <div class="card-meta-line" style="margin-bottom:0.45rem;">STEP 09 OF 12 &middot; REQUIRED</div>
        <h2 class="card-title" style="font-size:1.38rem; margin-bottom:0.35rem;">Career Field, Values &amp; Work Environment</h2>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1.45rem;">Clarify the kind of domain, environment, and personal priorities you want your career to support.</p>

        <div class="two-col-form" style="gap:1.1rem; margin-bottom:1.35rem;">
          <div class="form-group">
            <label class="form-label" for="ga-pref-field">Primary Field of Interest *</label>
            <select id="ga-pref-field" class="form-select">
              ${[
                'Technology & Engineering',
                'Science & Research',
                'Medicine & Healthcare',
                'Business, Finance & Economics',
                'Design, Architecture & Media',
                'Law, Public Policy & Civil Services',
                'Open / Interdisciplinary'
              ].map(opt => `<option value="${esc(opt)}" ${v.preferredField === opt ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-work-env">Preferred Work Environment</label>
            <select id="ga-work-env" class="form-select">
              ${[
                'Hybrid Product / R&D Studio',
                'Laboratory / Research Institute',
                'Clinical / Hospital / Direct People Care',
                'Corporate / Finance / Strategy Office',
                'Design Studio / Independent Creative Practice',
                'Public Sector / Field Governance / Courts'
              ].map(opt => `<option value="${esc(opt)}" ${v.workEnvironment === opt ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-sector">Sector Preference</label>
            <select id="ga-sector" class="form-select">
              ${[
                'Open to both Private & Government',
                'Private Product / Tech / Corporate',
                'Government Services / PSUs / National Labs',
                'Academic Research & Teaching',
                'Entrepreneurship / Independent Practice'
              ].map(opt => `<option value="${esc(opt)}" ${v.sectorPreference === opt ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="form-group" style="margin-bottom:1.35rem;">
          <label class="form-label">Select Your Top Career Values * (choose 1–3)</label>
          <div class="subject-check-grid" style="margin-top:0.5rem;">
            ${CORE_VALUES.map(val => {
              const sel = (v.coreValues || []).includes(val);
              return `<button type="button" class="subject-toggle ${sel ? 'is-selected' : ''}" data-value-chip="${esc(val)}" aria-pressed="${sel ? 'true' : 'false'}">${esc(val)}</button>`;
            }).join('')}
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">What Do You Want to Avoid? (Optional — Dislikes &amp; Dealbreakers)</label>
          <p style="font-size:0.82rem; color:var(--text-muted); margin:0.2rem 0 0.55rem;">Select work styles you dislike so UNLOST lowers conflicting options instead of forcing generic matches.</p>
          <div class="subject-check-grid">
            ${DISLIKE_OPTIONS.map(opt => {
              const sel = (v.dislikes || []).includes(opt.key);
              return `<button type="button" class="subject-toggle ${sel ? 'is-selected' : ''}" data-dislike-chip="${esc(opt.key)}" aria-pressed="${sel ? 'true' : 'false'}">${esc(opt.label)}</button>`;
            }).join('')}
          </div>
        </div>

        ${this.renderNavFooter(9, 'Next: Education & Mobility →')}
      `;
    },

    renderStep10() {
      const m = this.draft.mobility;
      return `
        <div class="card-meta-line" style="margin-bottom:0.45rem;">STEP 10 OF 12 &middot; REQUIRED</div>
        <h2 class="card-title" style="font-size:1.38rem; margin-bottom:0.35rem;">Degree Goals, Postgraduate &amp; Mobility</h2>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1.45rem;">Aligns recommended pathways with how many years you want to study and where you are willing to relocate.</p>

        <div class="two-col-form" style="gap:1.1rem;">
          <div class="form-group">
            <label class="form-label" for="ga-degree">Preferred Undergraduate Degree *</label>
            <select id="ga-degree" class="form-select">
              ${[
                'B.Tech / B.E. (4 Years)',
                'B.Sc / B.S. / Integrated BS-MS (3–5 Years)',
                'MBBS / BDS / Allied Healthcare (4–5.5 Years)',
                'B.Com / BBA / B.A. Economics (3–4 Years)',
                'B.Des / B.Arch (4–5 Years)',
                'B.A. LL.B / Integrated Law (5 Years)',
                'B.A. Humanities / Psychology / Liberal Arts',
                'Open / Flexible'
              ].map(opt => `<option value="${esc(opt)}" ${m.preferredDegree === opt ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-pg">Postgraduate Study Willingness</label>
            <select id="ga-pg" class="form-select">
              ${[
                'Yes — Open to M.Tech / MS / MBA / PhD if needed',
                'Prefer to start working directly after UG degree',
                'Definitely planning PG / Specialization (MD, MS, PhD, MBA)'
              ].map(opt => `<option value="${esc(opt)}" ${m.pgWillingness === opt ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-relocate">Relocation Comfort in India</label>
            <select id="ga-relocate" class="form-select">
              ${[
                'Open anywhere in India',
                'Prefer major education hubs / nearby states',
                'Prefer staying in my home state / city'
              ].map(opt => `<option value="${esc(opt)}" ${m.relocationOpenness === opt ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-ownership">Government or Private University?</label>
            <select id="ga-ownership" class="form-select">
              ${[
                'Open to both Government & Private',
                'Government universities preferred',
                'Private universities preferred'
              ].map(opt => `<option value="${esc(opt)}" ${(m.ownershipPref || 'Open to both Government & Private') === opt ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-abroad">International Study Consideration</label>
            <select id="ga-abroad" class="form-select">
              ${[
                'Focused on Indian universities',
                'Maybe later for Postgraduate / Research',
                'Actively considering international UG / PG with scholarships'
              ].map(opt => `<option value="${esc(opt)}" ${m.studyAbroad === opt ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group" style="grid-column: 1 / -1;">
            <label class="form-label" for="ga-salary">Long-Term Financial Priority</label>
            <select id="ga-salary" class="form-select">
              ${[
                'Balanced Early Stability & Long-Term Growth',
                'High Early Compensation (competitive tech / finance / consulting focus)',
                'Stability & Purpose First (public service, research, medicine, teaching)'
              ].map(opt => `<option value="${esc(opt)}" ${m.salaryExpectation === opt ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
            </select>
          </div>
        </div>

        ${this.renderNavFooter(10, 'Next: Budget & Financial Aid (Optional) →')}
      `;
    },

    renderStep11() {
      const f = this.draft.budget;
      return `
        <div class="card-meta-line" style="margin-bottom:0.45rem;">STEP 11 OF 12 &middot; OPTIONAL</div>
        <h2 class="card-title" style="font-size:1.38rem; margin-bottom:0.35rem;">Budget, Hostel &amp; Scholarship Planning</h2>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1.45rem;">Optional — sharing your realistic budget lets UNLOST highlight affordable public colleges and Non-ITR-friendly scholarships in your results and PDF report.</p>

        <div class="two-col-form" style="gap:1.1rem;">
          <div class="form-group">
            <label class="form-label" for="ga-budget">Comfortable Annual Education Budget</label>
            <select id="ga-budget" class="form-select">
              ${[
                'Under INR 50,000 / year (Public / Govt Subsidized)',
                'INR 50,000 – 1 Lakh / year',
                'INR 1–3 Lakhs / year',
                'INR 3–6 Lakhs / year',
                'INR 6–12 Lakhs / year',
                'Flexible / Above INR 12 Lakhs / year'
              ].map(opt => `<option value="${esc(opt)}" ${f.annualBudget === opt ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-hostel">Hostel Requirement</label>
            <select id="ga-hostel" class="form-select">
              ${[
                'Yes — Campus Hostel Preferred',
                'Day Scholar / Local Commute Preferred',
                'Flexible (Hostel or PG)'
              ].map(opt => `<option value="${esc(opt)}" ${f.hostelRequirement === opt ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-scholarship">Scholarship / Need-Based Aid Relevance</label>
            <select id="ga-scholarship" class="form-select">
              ${[
                'Essential — Actively need scholarship / fee waiver',
                'Yes — Active Scholarship Support Helps',
                'Merit Scholarships Only / Not Essential'
              ].map(opt => `<option value="${esc(opt)}" ${f.scholarshipNeeded === opt ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-nonitr">Family Income Tax Return (ITR) Status</label>
            <select id="ga-nonitr" class="form-select">
              ${[
                'No / Family files ITR',
                'Yes — Need Non-ITR / State Income Certificate guidance',
                'Not Sure Yet'
              ].map(opt => `<option value="${esc(opt)}" ${f.nonItrNeeded === opt ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="disclaimer-box" style="margin-top:1.35rem; background:rgba(255,255,255,0.03); border-color:var(--border-subtle);">
          <strong>Why We Ask &amp; Privacy Note:</strong> Budget and ITR answers are 100% optional, never affect career fit scores, and stay locally in your browser unless you sign in. We ask only to highlight affordable public universities and verified scholarship pathways.
        </div>

        ${this.renderNavFooter(
          11,
          'Generate My Career DNA Results →',
          `<button type="button" class="btn btn-outline btn-sm" onclick="window.UnlostGuidedAssessment.skipBudgetAndFinish()">Skip Optional Step &amp; View Results</button>`
        )}
      `;
    },

    skipBudgetAndFinish() {
      this.draft.budget.skipped = true;
      this.goToStep(12);
    },

    isPdfUnlocked(res) {
      const reviewed = (window.UnlostApp && typeof window.UnlostApp.getReviewedRoadmaps === 'function')
        ? window.UnlostApp.getReviewedRoadmaps()
        : [];
      if (!reviewed.length) return false;
      const topIds = (res?.recommendedCareers || []).map(r => r.bestRoadmapId).filter(Boolean);
      return topIds.some(id => reviewed.includes(id)) || reviewed.length > 0;
    },

    renderStep12() {
      const res = this.latestResult || this.computeAssessmentResult();
      const top3 = res.recommendedCareers || [];
      const traits = Object.entries(res.traitScores || {});
      const pdfUnlocked = this.isPdfUnlocked(res);
      const primaryRoadmapId = top3[0]?.bestRoadmapId || 'stage-after-12';
      const primaryRoadmapHref = `./roadmap-details.html?id=${encodeURIComponent(primaryRoadmapId)}`;

      return `
        <div class="card-meta-line" style="margin-bottom:0.45rem;">STEP 12 OF 12 &middot; COMPLETED</div>
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:1rem; margin-bottom:1.25rem;">
          <div>
            <h2 class="card-title" style="font-size:1.55rem; margin-bottom:0.35rem;">
              ${esc(res.studentProfile.fullName)}'s Career DNA Direction
            </h2>
            <p style="color:var(--text-muted); font-size:0.92rem; max-width:680px; margin:0;">
              ${esc(res.personalityOverview)}
            </p>
          </div>
          <div style="display:flex; gap:0.55rem; flex-wrap:wrap;">
            ${pdfUnlocked
              ? `<button type="button" id="download-career-dna-pdf-btn" class="btn btn-primary" onclick="window.UnlostGuidedAssessment.downloadPdf()">Download Personalised PDF Report</button>`
              : `<a href="${primaryRoadmapHref}" id="review-roadmap-unlock-btn" class="btn btn-primary">Review Matched Roadmap to Unlock PDF &rarr;</a>`
            }
            <a href="./dashboard.html" class="btn btn-outline">Open Workspace</a>
          </div>
        </div>

        ${!pdfUnlocked ? `
          <div class="disclaimer-box" style="margin-bottom:1.1rem; border-color:rgba(226,230,238,0.34); background:rgba(255,255,255,0.05);">
            <strong>Roadmap Review Required Before PDF Export:</strong> Open any matched roadmap below, check its step-by-step milestones, and click <em>Mark Roadmap Reviewed</em> to unlock your 6-page PDF Career Dossier.
          </div>
        ` : ''}

        <div class="disclaimer-box" style="margin-bottom:1.6rem;">
          <strong>Important Reflection Notice:</strong> ${esc(res.disclaimer)}
        </div>

        <!-- Radar + Strengths Grid -->
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap:1.25rem; margin-bottom:1.75rem;">
          <div class="dna-radar-wrap" style="flex-direction:column; justify-content:flex-start; gap:0.85rem; padding:1.15rem;">
            <div style="font-family:var(--font-mono); font-size:0.72rem; letter-spacing:0.08em; color:var(--silver-light); width:100%;">6-DIMENSION CAREER DNA SNAPSHOT</div>
            ${this.renderRadarSvg(res.traitScores)}
          </div>
          <div style="display:flex; flex-direction:column; gap:0.95rem;">
            <div style="padding:1.1rem; background: var(--bg-tint); border:1px solid var(--border-subtle); border-radius:10px;">
              <div class="detail-subhead">Dimension Scores (Indicative)</div>
              <div style="display:flex; flex-direction:column; gap:0.55rem;">
                ${traits.map(([k, v]) => `
                  <div>
                    <div style="display:flex; justify-content:space-between; font-size:0.82rem; margin-bottom:0.2rem;">
                      <span style="color: var(--navy-deep);">${esc(k)}</span>
                      <span class="mono" style="color:var(--silver-light);">${v}%</span>
                    </div>
                    <div style="height:5px; background: var(--bg-tint); border-radius:999px; overflow:hidden;">
                      <div style="height:100%; width:${v}%; background:#ffffff; border-radius:999px;"></div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
            <div style="padding:1.1rem; background: var(--bg-tint); border:1px solid var(--border-subtle); border-radius:10px;">
              <div class="detail-subhead">Key Strengths &amp; Focus Areas</div>
              <ul class="clean-list">
                ${(res.strengths || []).slice(0, 2).map(s => `<li>${esc(s)}</li>`).join('')}
                ${(res.areasToImprove || []).slice(0, 2).map(a => `<li style="color:var(--text-muted);">${esc(a)}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>

        <!-- Top 3 Tailored Career Suggestions -->
        <div style="margin-bottom:1.75rem;">
          <div class="detail-subhead">Your 3 Suggested Career Directions (Fit &amp; Trade-Offs)</div>
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 270px), 1fr)); gap:1.15rem;">
            ${top3.map((rec, idx) => {
              const rmHref = `./roadmap-details.html?id=${encodeURIComponent(rec.bestRoadmapId || primaryRoadmapId)}`;
              return `
              <article style="padding:1.25rem; background: var(--bg-tint); border:1px solid ${idx === 0 ? 'rgba(255,255,255,0.52)' : 'var(--border-subtle)'}; border-radius:12px; display:flex; flex-direction:column; justify-content:space-between; gap:0.85rem;">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.55rem;">
                    <span class="mono" style="font-size:0.68rem; color:var(--silver-light); text-transform:uppercase;">${esc(rec.slot)}</span>
                    <span class="tag tag-silver">${rec.fitScore}% Fit</span>
                  </div>
                  <h3 style="font-size:1.15rem; color: var(--navy-deep); margin-bottom:0.45rem;">${esc(rec.title)}</h3>
                  <p style="font-size:0.85rem; color:var(--text-primary); line-height:1.55; margin-bottom:0.55rem;">
                    <strong style="color: var(--navy-deep);">Why this fits you:</strong> ${esc(rec.matchReason)}
                  </p>
                  <p style="font-size:0.82rem; color:var(--text-muted); line-height:1.5; margin-bottom:0.75rem; padding:0.55rem 0.7rem; border-radius:8px; background:rgba(255,255,255,0.03); border:1px solid var(--border-subtle);">
                    <strong style="color:var(--silver-light);">Where it may not fit / Trade-offs:</strong> ${esc(rec.whereNotFit || 'Requires sustained effort and official verification.')}
                  </p>
                  <div style="font-size:0.8rem; color:var(--text-muted); display:flex; flex-direction:column; gap:0.35rem;">
                    <div><strong style="color:var(--silver-light);">Subjects:</strong> ${esc((rec.schoolSubjects || []).slice(0, 4).join(', ') || 'Stream Dependent')}</div>
                    <div><strong style="color:var(--silver-light);">Degree:</strong> ${esc(rec.educationLevel || 'Relevant UG Degree')}</div>
                    <div><strong style="color:var(--silver-light);">Key Exams:</strong> ${esc((rec.entranceExams || []).slice(0, 3).join(', ') || 'CUET UG / Merit')}</div>
                  </div>
                </div>
                <div style="display:flex; flex-direction:column; gap:0.45rem; padding-top:0.75rem; border-top:1px solid var(--border-subtle);">
                  <a href="${rmHref}" class="btn btn-primary btn-sm" style="width:100%; justify-content:center;">Inspect Roadmap &amp; Unlock PDF &rarr;</a>
                  <div style="display:flex; gap:0.5rem;">
                    <a href="./career-details.html?id=${encodeURIComponent(rec.id)}" class="btn btn-outline btn-sm" style="flex:1; justify-content:center;">Career Guide</a>
                    <button type="button" class="btn btn-ghost btn-sm" onclick="window.UnlostGuidedAssessment.saveCareer('${esc(rec.id)}', this)">Save</button>
                  </div>
                </div>
              </article>
            `;
            }).join('')}
          </div>
        </div>


        <!-- Matched Universities -->
        <div style="margin-bottom:1.75rem;">
          <div class="detail-subhead">Universities Matched To You (from 75 govt + private)</div>
          <p style="font-size:0.85rem; color:var(--text-muted); margin:0 0 1rem;">Matched from your stream, budget, location and government/private preference. Guidance based on your answers — verify fees and cutoffs on official portals.</p>
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 270px), 1fr)); gap:1.15rem;">
            ${(res.recommendedUniversities || []).map(u => `
              <article style="border:1px solid var(--border-subtle); border-radius:16px; overflow:hidden; background: var(--bg-tint); display:flex; flex-direction:column;">
                ${u.photo && u.photo.src
                  ? `<div style="aspect-ratio:16/9; overflow:hidden;"><img src="${esc(u.photo.src)}" alt="${esc(u.photo.alt || u.name + ' campus')}" loading="lazy" decoding="async" width="500" height="281" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover;display:block;"></div>`
                  : `<div class="uni-media-placeholder" style="aspect-ratio:16/9;"><span class="uni-media-initials">${esc(u.name.replace(/\(.*?\)/g,'').split(/\s+/).filter(w=>/^[A-Z]/.test(w)).slice(0,2).map(w=>w[0]).join(''))}</span></div>`}
                <div style="padding:1.1rem; display:flex; flex-direction:column; gap:0.45rem; flex:1;">
                  <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
                    <span class="tag tag-silver">${esc(u.ownership || '')}</span>
                    <span class="tag">${esc(u.location || '')}</span>
                  </div>
                  <h3 style="font-size:1.02rem; color: var(--navy-deep); margin:0;">${esc(u.name)}</h3>
                  <ul class="clean-list" style="font-size:0.82rem; color:var(--text-muted);">
                    ${(u.reasons || []).map(r => `<li>${esc(r)}</li>`).join('')}
                  </ul>
                  <div style="font-size:0.8rem; color:var(--text-muted);"><strong style="color:var(--silver-light);">Entrance:</strong> ${esc((u.entranceExams || []).slice(0,2).join(' · '))}</div>
                  <a href="./college-details.html?id=${encodeURIComponent(u.id)}" class="btn btn-outline btn-sm" style="margin-top:auto; justify-content:center;">View University</a>
                </div>
              </article>`).join('') || '<p style="color:var(--text-muted);">Complete the survey to see matched universities.</p>'}
          </div>
        </div>

        <!-- Personalised Educational Pathway -->
        <div style="padding:1.35rem; background: var(--bg-tint); border:1px solid var(--border-subtle); border-radius:12px; margin-bottom:1.75rem;">
          <div class="detail-subhead">Your Personalised Educational Pathway (${esc(top3[0]?.title || 'Primary Direction')})</div>
          <ol class="clean-ol">
            ${(res.personalisedPathway || []).map(stepText => `<li>${esc(stepText)}</li>`).join('')}
          </ol>
        </div>

        <!-- Bottom Action Bar -->
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; padding-top:1.15rem; border-top:1px solid var(--border-subtle);">
          <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" onclick="window.UnlostGuidedAssessment.goToStep(1)">Edit Responses</button>
            <button type="button" class="btn btn-ghost btn-sm" onclick="window.UnlostGuidedAssessment.resetAssessment()">Start Fresh Assessment</button>
          </div>
          <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
            <a href="./colleges.html" class="btn btn-outline btn-sm">Explore Matching Colleges</a>
            ${pdfUnlocked
              ? `<button type="button" class="btn btn-primary" onclick="window.UnlostGuidedAssessment.downloadPdf()">Download Personalised PDF Report</button>`
              : `<a href="${primaryRoadmapHref}" class="btn btn-primary">Review Roadmap to Unlock PDF &rarr;</a>`
            }
          </div>
        </div>
      `;
    },

    saveCareer(careerId, btn) {
      if (window.UnlostApp && typeof window.UnlostApp.toggleBookmark === 'function') {
        const saved = window.UnlostApp.toggleBookmark('careers', careerId);
        if (btn) btn.textContent = saved ? 'Saved ✓' : 'Save';
      }
    },

    downloadPdf() {
      const res = this.latestResult || this.computeAssessmentResult();
      this.persistCompletedResult(res);
      if (!this.isPdfUnlocked(res)) {
        const targetId = res.recommendedRoadmapId || res.recommendedCareers?.[0]?.bestRoadmapId || 'stage-after-12';
        if (window.UnlostApp) {
          window.UnlostApp.showToast('Please inspect and mark a matched roadmap reviewed first to unlock your PDF.');
        }
        window.location.href = `./roadmap-details.html?id=${encodeURIComponent(targetId)}`;
        return;
      }
      if (window.UnlostReportGenerator && typeof window.UnlostReportGenerator.generate6PageReport === 'function') {
        if (window.UnlostApp) window.UnlostApp.showToast('Generating your personalised Career DNA PDF report...');
        window.UnlostReportGenerator.generate6PageReport(res);
      } else if (window.UnlostApp) {
        window.UnlostApp.showToast('PDF generator is still loading — please try again in a moment.');
      }
    },

    bindStepInputs() {
      const bindVal = (id, setter) => {
        const el = document.getElementById(id);
        if (!el) return;
        const handler = () => {
          setter(el.value);
          this.saveDraft(false);
        };
        el.addEventListener('input', handler);
        el.addEventListener('change', handler);
      };

      // Step 1
      bindVal('ga-name', v => { this.draft.basics.fullName = v; });
      bindVal('ga-level', v => { this.draft.basics.educationLevel = v; });
      bindVal('ga-class', v => { this.draft.basics.currentClass = v; });
      bindVal('ga-board', v => { this.draft.basics.board = v; });
      bindVal('ga-year', v => { this.draft.basics.academicYear = v; });
      bindVal('ga-location', v => { this.draft.basics.preferredLocation = v; });

      // Step 2
      bindVal('ga-stream', v => { this.draft.academics.stream = v; });
      bindVal('ga-marks10', v => { this.draft.academics.class10Marks = v; });
      bindVal('ga-marks12', v => { this.draft.academics.class12Marks = v; });
      document.querySelectorAll('[data-subject]').forEach(btn => {
        btn.addEventListener('click', () => {
          const sub = btn.getAttribute('data-subject');
          const list = Array.isArray(this.draft.academics.subjects) ? [...this.draft.academics.subjects] : [];
          const idx = list.indexOf(sub);
          if (idx > -1) list.splice(idx, 1);
          else list.push(sub);
          this.draft.academics.subjects = list;
          this.saveDraft(false);
          this.render();
        });
      });

      // Step 3
      bindVal('ga-enjoyed', v => { this.draft.strengths.enjoyedSubject = v; });
      bindVal('ga-difficult', v => { this.draft.strengths.difficultSubject = v; });
      document.querySelectorAll('[data-strength-key]').forEach(btn => {
        btn.addEventListener('click', () => {
          const key = btn.getAttribute('data-strength-key');
          const val = Number(btn.getAttribute('data-strength-val'));
          this.draft.strengths[key] = val;
          this.saveDraft(false);
          this.render();
        });
      });

      // Step 4
      bindVal('ga-learning-style', v => { this.draft.learning.learningStyle = v; });
      bindVal('ga-complex', v => { this.draft.learning.complexProblemEnjoyment = v; });
      bindVal('ga-pressure', v => { this.draft.learning.examPressureHandling = v; });
      bindVal('ga-hours', v => { this.draft.learning.dailyStudyHours = v; });

      // Steps 5 & 6 Scenarios
      document.querySelectorAll('[data-sc-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const scId = btn.getAttribute('data-sc-id');
          const scKey = btn.getAttribute('data-sc-key');
          this.draft.scenarios[scId] = scKey;
          this.saveDraft(false);
          this.render();
        });
      });

      // Steps 7 & 8 Traits
      document.querySelectorAll('[data-trait-key]').forEach(btn => {
        btn.addEventListener('click', () => {
          const key = btn.getAttribute('data-trait-key');
          const val = Number(btn.getAttribute('data-trait-val'));
          this.draft.traits[key] = val;
          this.saveDraft(false);
          this.render();
        });
      });

      // Step 9 Values
      bindVal('ga-pref-field', v => { this.draft.values.preferredField = v; });
      bindVal('ga-work-env', v => { this.draft.values.workEnvironment = v; });
      bindVal('ga-sector', v => { this.draft.values.sectorPreference = v; });
      document.querySelectorAll('[data-value-chip]').forEach(btn => {
        btn.addEventListener('click', () => {
          const val = btn.getAttribute('data-value-chip');
          let list = Array.isArray(this.draft.values.coreValues) ? [...this.draft.values.coreValues] : [];
          const idx = list.indexOf(val);
          if (idx > -1) list.splice(idx, 1);
          else {
            if (list.length >= 3) list = list.slice(1);
            list.push(val);
          }
          this.draft.values.coreValues = list;
          this.saveDraft(false);
          this.render();
        });
      });
      document.querySelectorAll('[data-dislike-chip]').forEach(btn => {
        btn.addEventListener('click', () => {
          const key = btn.getAttribute('data-dislike-chip');
          let list = Array.isArray(this.draft.values.dislikes) ? [...this.draft.values.dislikes] : [];
          const idx = list.indexOf(key);
          if (idx > -1) list.splice(idx, 1);
          else list.push(key);
          this.draft.values.dislikes = list;
          this.saveDraft(false);
          this.render();
        });
      });

      // Step 10 Mobility
      bindVal('ga-degree', v => { this.draft.mobility.preferredDegree = v; });
      bindVal('ga-pg', v => { this.draft.mobility.pgWillingness = v; });
      bindVal('ga-relocate', v => { this.draft.mobility.relocationOpenness = v; });
      bindVal('ga-ownership', v => { this.draft.mobility.ownershipPref = v; });
      bindVal('ga-abroad', v => { this.draft.mobility.studyAbroad = v; });
      bindVal('ga-salary', v => { this.draft.mobility.salaryExpectation = v; });

      // Step 11 Budget
      bindVal('ga-budget', v => { this.draft.budget.skipped = false; this.draft.budget.annualBudget = v; });
      bindVal('ga-hostel', v => { this.draft.budget.skipped = false; this.draft.budget.hostelRequirement = v; });
      bindVal('ga-scholarship', v => { this.draft.budget.skipped = false; this.draft.budget.scholarshipNeeded = v; });
      bindVal('ga-nonitr', v => { this.draft.budget.skipped = false; this.draft.budget.nonItrNeeded = v; });
    }
  };

  window.UnlostGuidedAssessment = Wizard;

  function boot() {
    if (document.getElementById('guided-assessment-root')) {
      Wizard.init();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
