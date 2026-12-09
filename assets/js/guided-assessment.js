/**
 * UNLOST — 8-Step Guided Career Discovery & Personalised PDF Unlocking System
 * Steps:
 * 1. Student Information (Required)
 * 2. Academic Understanding (Required)
 * 3. Scenario-Based Interest Discovery (Required)
 * 4. Thinking & Working Style Assessment — 10 Traits (Required)
 * 5. Career Preferences (Required)
 * 6. Financial & Practical Situation (Optional)
 * 7. Career Discovery Results & Career DNA Visualization
 * 8. Unlock Personalised 15-Page PDF Report (Unlocked ONLY after Steps 1–5 complete)
 */

(function () {
  const DRAFT_KEY = 'unlost_guided_draft_v2';

  const STEPS_META = [
    { num: 1, key: 'profile', short: 'Profile', title: 'Step 1: Student Information', required: true },
    { num: 2, key: 'academics', short: 'Academics', title: 'Step 2: Academic Understanding', required: true },
    { num: 3, key: 'interests', short: 'Interests', title: 'Step 3: Interest Discovery Scenarios', required: true },
    { num: 4, key: 'thinking', short: 'Thinking', title: 'Step 4: Thinking & Working Style (10 Traits)', required: true },
    { num: 5, key: 'preferences', short: 'Preferences', title: 'Step 5: Career Preferences', required: true },
    { num: 6, key: 'financial', short: 'Financial', title: 'Step 6: Financial & Practical Planning (Optional)', required: false },
    { num: 7, key: 'results', short: 'Results', title: 'Step 7: Your Career Discovery Results', required: false },
    { num: 8, key: 'unlock', short: 'Unlock PDF', title: 'Step 8: Unlock Personalised 15-Page PDF Report', required: false }
  ];

  const SUBJECT_OPTIONS = [
    'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science / IP',
    'Economics', 'Accountancy', 'Business Studies', 'English', 'History / Political Science',
    'Psychology', 'Fine Arts / Design', 'Statistics', 'Legal Studies'
  ];

  const INTEREST_SCENARIOS = [
    {
      id: 'sc1',
      prompt: 'If you had 3 free weeks and full resources to build a project, which one would genuinely excite you most?',
      options: [
        { key: 'A', label: 'Build a working software tool, app, or AI automation that solves a daily student problem.', weights: { tech: 5, analytical: 3, systems: 4 } },
        { key: 'B', label: 'Design a lab or data experiment to test a scientific hypothesis in physics, biology, or climate.', weights: { science: 5, research: 5, analytical: 3 } },
        { key: 'C', label: 'Create an interactive educational experience, visual design system, or compelling digital story.', weights: { creative: 5, people: 3, tech: 2 } },
        { key: 'D', label: 'Analyse a real company or market sector, build a financial model, and pitch an investment thesis.', weights: { business: 5, analytical: 4, leadership: 2 } },
        { key: 'E', label: 'Organize a student summit, coordinate teams, negotiate partnerships, and present policy ideas.', weights: { leadership: 5, people: 5, business: 3 } }
      ]
    },
    {
      id: 'sc2',
      prompt: 'When a complex system or real-world situation breaks down, what is your natural first instinct?',
      options: [
        { key: 'A', label: 'Trace the technical root cause step by step—check logic, circuits, data logs, or equations.', weights: { tech: 4, systems: 5, analytical: 4 } },
        { key: 'B', label: 'Read foundational research papers and first principles to understand the underlying laws.', weights: { science: 5, research: 5, analytical: 3 } },
        { key: 'C', label: 'Talk directly to the affected people to uncover hidden human, medical, or emotional bottlenecks.', weights: { people: 5, science: 2, leadership: 2 } },
        { key: 'D', label: 'Redesign the user experience or workflow from scratch so the confusion never happens again.', weights: { creative: 5, systems: 2, tech: 2 } },
        { key: 'E', label: 'Evaluate the incentives, rules, legal clauses, or financial structure driving the failure.', weights: { business: 4, leadership: 4, analytical: 3 } }
      ]
    },
    {
      id: 'sc3',
      prompt: 'Which type of real-world impact makes you feel proudest ten years from now?',
      options: [
        { key: 'A', label: 'Engineering reliable hardware, robotics, semiconductors, or software used by millions.', weights: { tech: 5, systems: 5 } },
        { key: 'B', label: 'Discovering new knowledge, advancing healthcare/medicine, or solving climate & deep-science puzzles.', weights: { science: 5, research: 4, people: 3 } },
        { key: 'C', label: 'Building a high-trust business, guiding capital allocation, or shaping national economic strategy.', weights: { business: 5, leadership: 4 } },
        { key: 'D', label: 'Shaping culture, architecture, product design, or journalism that clarifies complex truths.', weights: { creative: 5, people: 3 } },
        { key: 'E', label: 'Serving in constitutional law, civil administration, or public policy affecting entire districts.', weights: { leadership: 5, people: 4, analytical: 2 } }
      ]
    },
    {
      id: 'sc4',
      prompt: 'Imagine shadowing a mentor for one full week. Which workplace feels energizing rather than draining?',
      options: [
        { key: 'A', label: 'A quiet engineering studio or R&D lab with whiteboards, code terminals, or hardware benches.', weights: { tech: 5, systems: 4, research: 2 } },
        { key: 'B', label: 'A hospital ward, biomedical institute, or national research center (IISc / IISER / AIIMS).', weights: { science: 5, research: 4, people: 3 } },
        { key: 'C', label: 'A fast-paced financial desk, consulting war-room, or startup founder office.', weights: { business: 5, leadership: 4 } },
        { key: 'D', label: 'A design studio, architectural workshop, or media production floor filled with prototypes.', weights: { creative: 5, tech: 2 } },
        { key: 'E', label: 'A courtroom, policy think tank, university lecture hall, or district governance office.', weights: { leadership: 4, people: 5, research: 2 } }
      ]
    },
    {
      id: 'sc5',
      prompt: 'When learning a difficult new skill on your own, what keeps you motivated?',
      options: [
        { key: 'A', label: 'Building tangible working prototypes and seeing tests pass.', weights: { tech: 5, systems: 4 } },
        { key: 'B', label: 'Mastering elegant mathematical proofs or deep scientific explanations.', weights: { analytical: 5, science: 4, research: 4 } },
        { key: 'C', label: 'Creating something original that looks refined and resonates with users.', weights: { creative: 5, people: 2 } },
        { key: 'D', label: 'Seeing measurable financial, strategic, or competitive advantage.', weights: { business: 5, leadership: 3 } },
        { key: 'E', label: 'Debating ideas, mentoring peers, and helping people make better decisions.', weights: { people: 5, leadership: 4 } }
      ]
    }
  ];

  const THINKING_TRAITS = [
    { key: 'analytical', label: 'Analytical Thinking', desc: 'Breaking complex data or multi-part problems into structured logical parts.' },
    { key: 'creative', label: 'Creative Thinking', desc: 'Generating fresh approaches, visual concepts, or unconventional solutions.' },
    { key: 'logical', label: 'Logical Reasoning', desc: 'Spotting patterns, testing assumptions, and avoiding flawed arguments.' },
    { key: 'problemSolving', label: 'Problem-Solving Persistence', desc: 'Staying calm and methodical when a problem has no obvious textbook answer.' },
    { key: 'curiosity', label: 'Intellectual Curiosity', desc: 'Asking "why does this work?" and reading beyond what is asked in exams.' },
    { key: 'riskTolerance', label: 'Comfort with Uncertainty / Risk', desc: 'Handling open-ended paths (startups, research, competitive exams) without freezing.' },
    { key: 'decisionMaking', label: 'Structured Decision-Making', desc: 'Weighing pros, cons, and long-term consequences before committing.' },
    { key: 'independentLearning', label: 'Independent Self-Learning', desc: 'Learning new tools or subjects using documentation, books, and practice on your own.' },
    { key: 'teamwork', label: 'Teamwork & Communication', desc: 'Collaborating clearly, listening to feedback, and aligning diverse people.' },
    { key: 'practicalExecution', label: 'Practical Execution Discipline', desc: 'Turning plans into finished projects, notes, and consistent daily output.' }
  ];

  function defaultDraft() {
    let profile = {};
    try {
      profile = (window.UnlostApp && typeof window.UnlostApp.getStudentProfile === 'function')
        ? window.UnlostApp.getStudentProfile()
        : JSON.parse(localStorage.getItem('unlost_student_profile') || '{}');
    } catch {}

    return {
      currentStep: 1,
      step1: {
        fullName: profile.fullName || (window.UnlostAuth && window.UnlostAuth.getDisplayName ? window.UnlostAuth.getDisplayName() : ''),
        educationLevel: profile.educationLevel || 'Class 12 / Appearing',
        currentClass: profile.currentClass || 'Class 12',
        board: profile.board || 'CBSE',
        stream: profile.stream || 'Science (PCM)',
        subjects: Array.isArray(profile.subjects) && profile.subjects.length ? profile.subjects : ['Mathematics', 'Physics', 'Chemistry', 'English'],
        class10Marks: profile.class10Marks || '',
        class11Marks: profile.class11Marks || '',
        class12Marks: profile.class12Marks || '',
        academicYear: profile.academicYear || '2027',
        preferredLocation: profile.state || profile.preferredLocation || 'Open Across India'
      },
      step2: {
        enjoyedSubject: 'Mathematics',
        difficultSubject: 'Chemistry',
        mathComfort: 4,
        physicsComfort: 4,
        chemistryComfort: 3,
        learningStyle: 'Balanced (Concept + Real Projects)',
        complexProblemEnjoyment: 'High — I enjoy multi-step puzzles',
        examPressureHandling: 'Moderate — I perform well with mock practice'
      },
      step3: {
        sc1: '',
        sc2: '',
        sc3: '',
        sc4: '',
        sc5: ''
      },
      step4: {
        analytical: 4,
        creative: 3,
        logical: 4,
        problemSolving: 4,
        curiosity: 4,
        riskTolerance: 3,
        decisionMaking: 4,
        independentLearning: 4,
        teamwork: 3,
        practicalExecution: 4
      },
      step5: {
        preferredField: 'Technology & Engineering',
        salaryExpectation: 'Balanced Growth (INR 6–15 LPA starting, strong 5-yr upside)',
        workEnvironment: 'Hybrid Product / R&D Studio',
        pgWillingness: 'Yes — Open to M.Tech / MS / MBA / PhD if needed',
        relocationOpenness: 'Open anywhere in India',
        studyAbroad: 'Maybe later for Postgraduate / Research',
        preferredDegree: 'B.Tech / B.E. (4 Years)',
        sectorPreference: 'Open to both Private & Government'
      },
      step6: {
        skipped: false,
        annualBudget: profile.educationBudget || 'INR 1–3 Lakhs / year',
        hostelRequirement: 'Yes — Campus Hostel Preferred',
        scholarshipNeeded: 'Yes — Active Scholarship Support Helps',
        preferredCollegeLocation: profile.state || 'Major Education Hubs / Open',
        loanWillingness: 'Only for Top-Tier ROI Institutes',
        nonItrNeeded: 'No / Family files ITR'
      },
      completedSteps: []
    };
  }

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

  const Wizard = {
    draft: null,
    latestResult: null,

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
        if (!raw) return base;
        const parsed = JSON.parse(raw);
        return {
          ...base,
          ...parsed,
          step1: { ...base.step1, ...(parsed.step1 || {}) },
          step2: { ...base.step2, ...(parsed.step2 || {}) },
          step3: { ...base.step3, ...(parsed.step3 || {}) },
          step4: { ...base.step4, ...(parsed.step4 || {}) },
          step5: { ...base.step5, ...(parsed.step5 || {}) },
          step6: { ...base.step6, ...(parsed.step6 || {}) },
          completedSteps: Array.isArray(parsed.completedSteps) ? parsed.completedSteps : []
        };
      } catch {
        return base;
      }
    },

    saveDraft() {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(this.draft));
      } catch {}
    },

    validateStep(stepNum) {
      const d = this.draft;
      if (stepNum === 1) {
        if (!String(d.step1.fullName || '').trim()) return 'Please enter your name so your career report is personalised.';
        if (!d.step1.educationLevel) return 'Please select your current educational level.';
        if (!d.step1.stream) return 'Please select your academic stream.';
        if (!Array.isArray(d.step1.subjects) || d.step1.subjects.length === 0) return 'Please select at least one subject you study.';
        return null;
      }
      if (stepNum === 2) {
        if (!d.step2.enjoyedSubject) return 'Please select the subject you enjoy most.';
        if (!d.step2.difficultSubject) return 'Please select the subject you find most challenging.';
        return null;
      }
      if (stepNum === 3) {
        const missing = INTEREST_SCENARIOS.filter(sc => !d.step3[sc.id]);
        if (missing.length > 0) {
          return `Please answer all 5 scenario questions (${5 - missing.length}/5 answered).`;
        }
        return null;
      }
      if (stepNum === 4) {
        return null; // All 10 traits have default 1-5 ratings and can be tuned freely
      }
      if (stepNum === 5) {
        if (!d.step5.preferredField) return 'Please select your preferred career field.';
        return null;
      }
      return null;
    },

    getRequiredStatus() {
      const checks = [1, 2, 3, 4, 5].map(num => {
        const err = this.validateStep(num);
        const markedDone = this.draft.completedSteps.includes(num);
        const ok = !err && (markedDone || num === 4 && this.draft.completedSteps.includes(3));
        return { num, label: STEPS_META[num - 1].short, ok: !err && markedDone, error: err };
      });
      const allUnlocked = checks.every(c => c.ok);
      return { checks, allUnlocked };
    },

    markStepCompleted(stepNum) {
      if (!this.draft.completedSteps.includes(stepNum)) {
        this.draft.completedSteps.push(stepNum);
      }
    },

    computeAssessmentResult() {
      const d = this.draft;
      if (window.UnlostCareerEnricher) window.UnlostCareerEnricher.enrichAll();
      const careers = (window.UNLOST_DATA && window.UNLOST_DATA.careers) || [];

      // 1. Aggregate interest domain vector from Step 3 scenarios
      const interestVec = { tech: 10, science: 10, research: 10, analytical: 10, systems: 10, creative: 10, business: 10, leadership: 10, people: 10 };
      const chosenScenarioSummaries = [];

      INTEREST_SCENARIOS.forEach((sc, idx) => {
        const chosenKey = d.step3[sc.id];
        const opt = sc.options.find(o => o.key === chosenKey);
        if (opt) {
          chosenScenarioSummaries.push({
            question: `Scenario ${idx + 1}`,
            choice: `${opt.key}: ${opt.label}`
          });
          Object.entries(opt.weights).forEach(([k, val]) => {
            interestVec[k] = (interestVec[k] || 10) + val * 12;
          });
        }
      });

      // Normalize 6-axis Career DNA traits (0-100)
      const t = d.step4;
      const clamp = (n) => Math.max(25, Math.min(98, Math.round(n)));
      const traitScores = {
        Analytical: clamp((t.analytical * 10 + t.logical * 10 + d.step2.mathComfort * 6) * 0.72),
        Technical: clamp((interestVec.tech * 0.7 + interestVec.systems * 0.6 + d.step2.physicsComfort * 6)),
        Scientific: clamp((interestVec.science * 0.75 + interestVec.research * 0.65 + (d.step2.physicsComfort + d.step2.chemistryComfort) * 3.5)),
        Creative: clamp((t.creative * 12 + t.curiosity * 7 + interestVec.creative * 0.55)),
        Business: clamp((interestVec.business * 0.75 + interestVec.leadership * 0.55 + t.decisionMaking * 8)),
        Execution: clamp((t.practicalExecution * 11 + t.independentLearning * 9 + t.problemSolving * 6) * 0.75)
      };

      // Score every career from the 30-career catalog
      const streamLower = String(d.step1.stream || '').toLowerCase();
      const prefFieldLower = String(d.step5.preferredField || '').toLowerCase();
      const enjoyedLower = String(d.step2.enjoyedSubject || '').toLowerCase();
      const hasBio = (d.step1.subjects || []).some(s => s.toLowerCase().includes('bio'));
      const hasMath = (d.step1.subjects || []).some(s => s.toLowerCase().includes('math'));

      const scored = careers.map(raw => {
        const c = window.UnlostCareerEnricher ? window.UnlostCareerEnricher.getEnriched(raw) : raw;
        let score = 52;
        const cat = String(c.category || '').toLowerCase();
        const title = String(c.title || '').toLowerCase();
        const subjectsText = (c.schoolSubjects || []).join(' ').toLowerCase();

        // Preference alignment
        if (prefFieldLower.includes('tech') && (cat.includes('tech') || cat.includes('engineering'))) score += 16;
        if (prefFieldLower.includes('science') && (cat.includes('science') || cat.includes('research'))) score += 16;
        if (prefFieldLower.includes('medicine') && (title.includes('doctor') || title.includes('neuro') || title.includes('bio') || cat.includes('health'))) score += 18;
        if (prefFieldLower.includes('business') && (cat.includes('business') || cat.includes('finance') || cat.includes('econ'))) score += 16;
        if (prefFieldLower.includes('design') && (title.includes('design') || title.includes('archit') || title.includes('media'))) score += 17;
        if (prefFieldLower.includes('law') && (title.includes('law') || title.includes('civil') || title.includes('policy'))) score += 17;

        // Stream & subject realism
        if (title.includes('doctor') || title.includes('neuro') || title.includes('physician')) {
          score += hasBio || streamLower.includes('pcb') ? 10 : -22;
        }
        if (c.mathIntensity === 'high') {
          score += hasMath ? (d.step2.mathComfort >= 4 ? 10 : 2) : -14;
        } else if (c.mathIntensity === 'low' && d.step2.mathComfort <= 2) {
          score += 8;
        }

        if (subjectsText.includes(enjoyedLower) && enjoyedLower.length > 2) score += 7;

        // Scenario interest vector alignment
        if (cat.includes('tech') || cat.includes('engineering')) score += (interestVec.tech + interestVec.systems) * 0.14;
        if (cat.includes('science') || cat.includes('research')) score += (interestVec.science + interestVec.research) * 0.15;
        if (cat.includes('business') || cat.includes('finance')) score += (interestVec.business + interestVec.leadership) * 0.15;
        if (title.includes('design') || title.includes('archit') || title.includes('media')) score += interestVec.creative * 0.2;
        if (title.includes('law') || title.includes('civil') || title.includes('psych')) score += (interestVec.people + interestVec.leadership) * 0.14;

        // Thinking traits bonus
        score += (t.analytical + t.problemSolving + t.practicalExecution) * 0.6;
        if (d.step6.annualBudget && d.step6.annualBudget.includes('Under') && c.affordablePathway !== false) score += 3;

        const fitScore = Math.max(62, Math.min(96, Math.round(score)));
        const reasonParts = [];
        if (d.step2.enjoyedSubject) reasonParts.push(`aligns with your enjoyment of ${d.step2.enjoyedSubject}`);
        if (c.mathIntensity === 'high' && d.step2.mathComfort >= 4) reasonParts.push('leverages your strong Mathematics comfort');
        if (d.step5.preferredField) reasonParts.push(`matches your interest in ${d.step5.preferredField}`);
        reasonParts.push(`fits your thinking profile (${t.analytical >= 4 ? 'strong analytical reasoning' : 'balanced problem-solving'} & ${t.practicalExecution >= 4 ? 'practical execution' : 'curiosity-driven learning'})`);

        return {
          career: c,
          fitScore,
          matchReason: `Recommended because it ${reasonParts.slice(0, 3).join(', ')}.`
        };
      });

      scored.sort((a, b) => b.fitScore - a.fitScore);
      const topPrimary = scored[0];
      const topAlt = scored.find(s => s.career.id !== topPrimary.career.id && s.career.category !== topPrimary.career.category) || scored[1];
      const topUnconv = scored.find(s => s.career.id !== topPrimary.career.id && s.career.id !== topAlt.career.id && s.career.isUnconventional) || scored[2];

      const top3 = [topPrimary, topAlt, topUnconv].filter(Boolean).map((entry, idx) => ({
        slot: idx === 0 ? 'Best-Match Career Direction' : idx === 1 ? 'Strong Alternative Direction' : 'Interdisciplinary / Emerging Option',
        id: entry.career.id,
        title: entry.career.title,
        category: entry.career.category,
        fitScore: entry.fitScore,
        matchReason: entry.matchReason,
        overview: entry.career.overview,
        educationLevel: entry.career.educationLevel,
        schoolSubjects: entry.career.schoolSubjects || [],
        entranceExams: (entry.career.linkedExams || []).map(e => e.name),
        linkedExams: entry.career.linkedExams || [],
        linkedColleges: entry.career.linkedColleges || [],
        linkedScholarships: entry.career.linkedScholarships || [],
        importantSkills: entry.career.importantSkills || [],
        challenges: entry.career.challenges || [],
        alternativePathways: entry.career.alternativePathways || [],
        salaryTiers: entry.career.salaryTiers || {},
        actionPlan: entry.career.actionPlan || {}
      }));

      // Academic Strengths & Areas to Improve
      const strengths = [];
      const improvements = [];
      if (d.step2.mathComfort >= 4) strengths.push('Strong Mathematics foundation (comfort 4–5/5) — keeps quantitative, engineering, economics, and research paths wide open.');
      else improvements.push('Strengthen quantitative fundamentals through daily conceptual practice before committing to math-heavy entrance exams.');

      if (d.step2.physicsComfort >= 4) strengths.push('Solid Physics understanding — strong signal for core engineering, electronics, aerospace, and pure science degrees.');
      if (d.step4.analytical >= 4) strengths.push('High analytical & logical reasoning — ideal for structured problem decomposition.');
      if (d.step4.creative >= 4) strengths.push('Strong creative framing — valuable for product design, architecture, interdisciplinary tech, and entrepreneurship.');
      if (d.step4.independentLearning >= 4) strengths.push('Self-directed learner — major long-term advantage for college portfolios and competitive prep.');

      if (d.step2.difficultSubject) improvements.push(`Build a calm, structured weekly recovery plan for ${d.step2.difficultSubject} using NCERT fundamentals and active recall instead of avoidance.`);
      if (String(d.step2.examPressureHandling || '').toLowerCase().includes('high') || String(d.step2.examPressureHandling || '').toLowerCase().includes('struggle')) {
        improvements.push('Practice timed 60-minute mock sessions weekly to desensitize exam-day anxiety and improve accuracy under pressure.');
      }
      if (d.step4.practicalExecution <= 3) improvements.push('Shift from passive watching to shipping small weekly tangible outputs (notes, code, case studies, or solved sets).');
      if (!improvements.length) improvements.push('Maintain a balanced error-log during mock tests and build at least 2 real-world portfolio projects alongside academics.');

      const result = {
        version: 'unlost-8step-v2',
        unlocked: this.getRequiredStatus().allUnlocked,
        generatedAt: new Date().toISOString(),
        studentProfile: {
          fullName: d.step1.fullName.trim() || 'UNLOST Student',
          educationLevel: d.step1.educationLevel,
          currentClass: d.step1.currentClass,
          board: d.step1.board,
          stream: d.step1.stream,
          subjects: d.step1.subjects,
          class10Marks: d.step1.class10Marks || 'Not provided',
          class11Marks: d.step1.class11Marks || 'Not provided',
          class12Marks: d.step1.class12Marks || 'Not provided',
          academicYear: d.step1.academicYear,
          state: d.step1.preferredLocation,
          preferredLocation: d.step1.preferredLocation,
          educationBudget: d.step6.skipped ? 'Not specified (optional step skipped)' : d.step6.annualBudget
        },
        academics: { ...d.step2 },
        interestScenarios: chosenScenarioSummaries,
        interestVector: interestVec,
        thinkingTraits: { ...d.step4 },
        preferences: { ...d.step5 },
        financial: { ...d.step6 },
        traitScores,
        strengths,
        improvements,
        recommendedCareers: top3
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
            title: `15-Page Career Guidance Report — ${topTitle}`,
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
      if (targetStep < 1 || targetStep > 8) return;
      // Validate current step only when moving forward from a required step
      if (targetStep > this.draft.currentStep && this.draft.currentStep <= 5) {
        const err = this.validateStep(this.draft.currentStep);
        if (err) {
          this.showStepError(err);
          return;
        }
        this.markStepCompleted(this.draft.currentStep);
      }

      if (targetStep === 7 || targetStep === 8) {
        // Ensure all required steps 1-5 are checked before showing results on step 7
        const missingReq = [1, 2, 3, 4, 5].find(n => this.validateStep(n));
        if (targetStep === 7 && missingReq) {
          this.draft.currentStep = missingReq;
          this.saveDraft();
          this.render();
          this.showStepError(`Please complete Step ${missingReq} first: ${this.validateStep(missingReq)}`);
          return;
        }
        [1, 2, 3, 4, 5].forEach(n => {
          if (!this.validateStep(n)) this.markStepCompleted(n);
        });
        const res = this.computeAssessmentResult();
        if (res.unlocked) {
          this.persistCompletedResult(res);
        }
      }

      this.draft.currentStep = targetStep;
      this.saveDraft();
      this.render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    showStepError(msg) {
      const box = document.getElementById('wizard-error-box');
      if (box) {
        box.textContent = msg;
        box.style.display = 'block';
      }
    },

    renderRadarSvg(traitScores) {
      const entries = Object.entries(traitScores || {});
      if (!entries.length) return '';
      const cx = 140;
      const cy = 135;
      const maxR = 92;
      const count = entries.length;

      const polar = (idx, ratio) => {
        const angle = (Math.PI * 2 * idx) / count - Math.PI / 2;
        return [cx + Math.cos(angle) * maxR * ratio, cy + Math.sin(angle) * maxR * ratio];
      };

      const rings = [0.33, 0.66, 1].map(r => {
        const pts = entries.map((_, i) => polar(i, r).map(v => v.toFixed(1)).join(',')).join(' ');
        return `<polygon points="${pts}" fill="none" stroke="rgba(192,197,206,0.18)" stroke-width="1"/>`;
      }).join('');

      const axes = entries.map(([label, val], i) => {
        const [x2, y2] = polar(i, 1);
        const [lx, ly] = polar(i, 1.24);
        return `
          <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="rgba(192,197,206,0.2)" stroke-width="1"/>
          <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="#e5e7eb" font-size="10.5" font-weight="600" text-anchor="middle" dominant-baseline="middle">${esc(label)} (${val})</text>
        `;
      }).join('');

      const dataPts = entries.map(([_, val], i) => polar(i, Math.max(0.15, Math.min(1, val / 100))).map(v => v.toFixed(1)).join(',')).join(' ');

      return `
        <svg viewBox="0 0 280 270" width="280" height="270" style="max-width:100%; height:auto;" role="img" aria-label="Career DNA 6-Axis Radar Chart">
          ${rings}
          ${axes}
          <polygon points="${dataPts}" fill="rgba(223,194,134,0.22)" stroke="#dfc286" stroke-width="2.2"/>
          ${entries.map(([_, val], i) => {
            const [px, py] = polar(i, Math.max(0.15, Math.min(1, val / 100)));
            return `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="3.8" fill="#ffffff" stroke="#dfc286" stroke-width="1.5"/>`;
          }).join('')}
        </svg>
      `;
    },

    render() {
      const root = document.getElementById('guided-assessment-root');
      if (!root) return;

      const step = this.draft.currentStep;
      const reqStatus = this.getRequiredStatus();
      const pct = Math.round((step / 8) * 100);

      const stepperHtml = `
        <div class="wizard-stepper" role="tablist" aria-label="8-Step Career Discovery Progress">
          ${STEPS_META.map(m => {
            const isActive = m.num === step;
            const isDone = this.draft.completedSteps.includes(m.num) || (m.num === 7 && reqStatus.allUnlocked) || (m.num === 8 && reqStatus.allUnlocked);
            return `
              <button type="button" class="wizard-step-btn ${isActive ? 'is-active' : ''} ${isDone && !isActive ? 'is-complete' : ''}" onclick="window.UnlostGuidedAssessment.goToStep(${m.num})">
                <span class="ws-num">STEP 0${m.num}</span>
                <span class="ws-label">${esc(m.short)}${!m.required && m.num === 6 ? ' (Opt)' : ''}</span>
              </button>
            `;
          }).join('')}
        </div>
        <div class="wizard-progress-track" aria-hidden="true">
          <div class="wizard-progress-fill" style="width:${pct}%;"></div>
        </div>
      `;

      let bodyHtml = '';
      if (step === 1) bodyHtml = this.renderStep1();
      else if (step === 2) bodyHtml = this.renderStep2();
      else if (step === 3) bodyHtml = this.renderStep3();
      else if (step === 4) bodyHtml = this.renderStep4();
      else if (step === 5) bodyHtml = this.renderStep5();
      else if (step === 6) bodyHtml = this.renderStep6();
      else if (step === 7) bodyHtml = this.renderStep7();
      else if (step === 8) bodyHtml = this.renderStep8();

      root.innerHTML = `
        ${stepperHtml}
        <div id="wizard-error-box" style="display:none; padding:0.85rem 1rem; margin-bottom:1.25rem; border-radius:10px; border:1px solid rgba(223,194,134,0.55); background:rgba(223,194,134,0.1); color:#efe0bc; font-size:0.88rem; font-weight:500;"></div>
        <div class="charcoal-card" style="padding: 1.75rem;">
          ${bodyHtml}
        </div>
      `;

      this.bindStepInputs();
    },

    renderStep1() {
      const s = this.draft.step1;
      return `
        <div class="card-meta-line" style="margin-bottom:0.45rem;">STEP 01 OF 08 &middot; REQUIRED</div>
        <h2 class="card-title" style="font-size:1.4rem; margin-bottom:0.4rem;">Student Academic Profile</h2>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1.5rem;">Tell UNLOST where you currently are so entrance exam eligibility, degree tracks, and timelines match your reality.</p>

        <div class="two-col-form" style="gap:1.1rem;">
          <div class="form-group">
            <label class="form-label" for="ga-name">Full Name *</label>
            <input type="text" id="ga-name" class="form-input" placeholder="e.g., Aarav Sharma" value="${esc(s.fullName)}">
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-level">Current Education Level *</label>
            <select id="ga-level" class="form-select">
              ${['Class 9–10 Student', 'Class 11 Student', 'Class 12 / Appearing', 'Drop Year / Exam Aspirant', 'Undergraduate Student', 'Graduate / Working'].map(v => `<option value="${esc(v)}" ${s.educationLevel === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-class">Current Class / Year</label>
            <input type="text" id="ga-class" class="form-input" placeholder="e.g., Class 12 / B.Tech Year 1" value="${esc(s.currentClass)}">
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-board">Board / University</label>
            <select id="ga-board" class="form-select">
              ${['CBSE', 'ICSE / ISC', 'State Board', 'IB / Cambridge (IGCSE/A-Levels)', 'NIOS / Open Schooling', 'Central / State / Private University'].map(v => `<option value="${esc(v)}" ${s.board === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-stream">Academic Stream *</label>
            <select id="ga-stream" class="form-select">
              ${['Science (PCM)', 'Science (PCB)', 'Science (PCMB)', 'Commerce with Maths', 'Commerce without Maths', 'Humanities / Arts', 'Engineering / Tech UG', 'Pure Science / General UG', 'Exploring / Undecided'].map(v => `<option value="${esc(v)}" ${s.stream === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-year">Target Admission / Academic Year</label>
            <select id="ga-year" class="form-select">
              ${['2027', '2028', '2029', '2030+'].map(v => `<option value="${esc(v)}" ${s.academicYear === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-m10">Class 10 Percentage / Grade</label>
            <input type="text" id="ga-m10" class="form-input" placeholder="e.g., 91% or Appearing" value="${esc(s.class10Marks)}">
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-m11">Class 11 Percentage (Optional)</label>
            <input type="text" id="ga-m11" class="form-input" placeholder="e.g., 84% or N/A" value="${esc(s.class11Marks)}">
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-m12">Class 12 / Expected Percentage</label>
            <input type="text" id="ga-m12" class="form-input" placeholder="e.g., 88% expected" value="${esc(s.class12Marks)}">
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-loc">Preferred Study Location / State</label>
            <input type="text" id="ga-loc" class="form-input" placeholder="e.g., Maharashtra, Delhi NCR, Open Across India" value="${esc(s.preferredLocation)}">
          </div>
        </div>

        <div class="form-group" style="margin-top:1.25rem;">
          <label class="form-label">Subjects Currently Studied (Select all that apply) *</label>
          <div class="subject-check-grid" style="margin-top:0.45rem;">
            ${SUBJECT_OPTIONS.map(sub => {
              const active = (s.subjects || []).includes(sub);
              return `<button type="button" class="subject-toggle ${active ? 'is-selected' : ''}" data-subject="${esc(sub)}">${esc(sub)}</button>`;
            }).join('')}
          </div>
        </div>

        <div style="display:flex; justify-content:flex-end; margin-top:1.85rem; padding-top:1.15rem; border-top:1px solid var(--border-subtle);">
          <button type="button" class="btn btn-primary" onclick="window.UnlostGuidedAssessment.goToStep(2)">Continue to Academic Understanding →</button>
        </div>
      `;
    },

    renderStep2() {
      const s = this.draft.step2;
      const renderScale = (field, currentVal) => `
        <div class="comfort-scale">
          ${[1, 2, 3, 4, 5].map(n => `
            <button type="button" class="comfort-btn ${Number(currentVal) === n ? 'is-selected' : ''}" data-comfort-field="${field}" data-comfort-val="${n}">
              ${n}/5
            </button>
          `).join('')}
        </div>
      `;

      return `
        <div class="card-meta-line" style="margin-bottom:0.45rem;">STEP 02 OF 08 &middot; REQUIRED</div>
        <h2 class="card-title" style="font-size:1.4rem; margin-bottom:0.4rem;">Academic Understanding &amp; Subject Comfort</h2>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1.5rem;">Be completely honest—career clarity comes from aligning with how you actually learn, not what sounds impressive.</p>

        <div class="two-col-form" style="gap:1.1rem;">
          <div class="form-group">
            <label class="form-label" for="ga-enjoy">Most Enjoyed Subject *</label>
            <select id="ga-enjoy" class="form-select">
              ${SUBJECT_OPTIONS.map(v => `<option value="${esc(v)}" ${s.enjoyedSubject === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-diff">Most Difficult / Draining Subject *</label>
            <select id="ga-diff" class="form-select">
              ${SUBJECT_OPTIONS.map(v => `<option value="${esc(v)}" ${s.difficultSubject === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap:1rem; margin:1.25rem 0;">
          <div class="spec-item">
            <div class="spec-label">Comfort with Mathematics (1 = Low, 5 = Strong)</div>
            ${renderScale('mathComfort', s.mathComfort)}
          </div>
          <div class="spec-item">
            <div class="spec-label">Comfort with Physics (1 = Low, 5 = Strong)</div>
            ${renderScale('physicsComfort', s.physicsComfort)}
          </div>
          <div class="spec-item">
            <div class="spec-label">Comfort with Chemistry (1 = Low, 5 = Strong)</div>
            ${renderScale('chemistryComfort', s.chemistryComfort)}
          </div>
        </div>

        <div class="two-col-form" style="gap:1.1rem;">
          <div class="form-group">
            <label class="form-label" for="ga-lstyle">Preference: Theory vs Practical Work</label>
            <select id="ga-lstyle" class="form-select">
              ${['Strongly Practical / Hands-On Building', 'Balanced (Concept + Real Projects)', 'Deep Theory, Proofs & Research Reading'].map(v => `<option value="${esc(v)}" ${s.learningStyle === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-complex">Enjoyment of Solving Complex Problems</label>
            <select id="ga-complex" class="form-select">
              ${['High — I enjoy multi-step puzzles', 'Moderate — I like structured problems with clear steps', 'Prefer creative, human, or communication challenges over math puzzles'].map(v => `<option value="${esc(v)}" ${s.complexProblemEnjoyment === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group" style="grid-column: 1 / -1;">
            <label class="form-label" for="ga-pressure">How You Perform Under Timed Exam Pressure</label>
            <select id="ga-pressure" class="form-select">
              ${['Strong — Timed tests focus my thinking', 'Moderate — I perform well with mock practice', 'Struggle under strict time pressure — perform much better on projects/portfolios'].map(v => `<option value="${esc(v)}" ${s.examPressureHandling === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.75rem; margin-top:1.85rem; padding-top:1.15rem; border-top:1px solid var(--border-subtle);">
          <button type="button" class="btn btn-outline" onclick="window.UnlostGuidedAssessment.goToStep(1)">← Back to Profile</button>
          <button type="button" class="btn btn-primary" onclick="window.UnlostGuidedAssessment.goToStep(3)">Continue to Interest Scenarios →</button>
        </div>
      `;
    },

    renderStep3() {
      const s = this.draft.step3;
      return `
        <div class="card-meta-line" style="margin-bottom:0.45rem;">STEP 03 OF 08 &middot; REQUIRED</div>
        <h2 class="card-title" style="font-size:1.4rem; margin-bottom:0.4rem;">Scenario-Based Interest Discovery</h2>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1.5rem;">Choose the option that honestly feels most natural to you in each real-world scenario (all 5 required).</p>

        <div style="display:flex; flex-direction:column; gap:1.5rem;">
          ${INTEREST_SCENARIOS.map((sc, idx) => `
            <div style="padding:1.15rem; background:rgba(6,7,11,0.65); border:1px solid var(--border-subtle); border-radius:12px;">
              <div style="font-family:var(--font-mono); font-size:0.7rem; color:var(--gold-champagne); letter-spacing:0.09em; margin-bottom:0.35rem;">SCENARIO 0${idx + 1} OF 05</div>
              <div style="font-size:0.98rem; font-weight:600; color:#ffffff; margin-bottom:0.9rem; line-height:1.5;">${esc(sc.prompt)}</div>
              <div style="display:flex; flex-direction:column; gap:0.55rem;">
                ${sc.options.map(opt => {
                  const selected = s[sc.id] === opt.key;
                  return `
                    <button type="button" class="scenario-option ${selected ? 'is-selected' : ''}" data-sc-id="${sc.id}" data-sc-key="${opt.key}">
                      <span class="scenario-letter">${opt.key}</span>
                      <span>${esc(opt.label)}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          `).join('')}
        </div>

        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.75rem; margin-top:1.85rem; padding-top:1.15rem; border-top:1px solid var(--border-subtle);">
          <button type="button" class="btn btn-outline" onclick="window.UnlostGuidedAssessment.goToStep(2)">← Back to Academics</button>
          <button type="button" class="btn btn-primary" onclick="window.UnlostGuidedAssessment.goToStep(4)">Continue to Thinking Style →</button>
        </div>
      `;
    },

    renderStep4() {
      const s = this.draft.step4;
      return `
        <div class="card-meta-line" style="margin-bottom:0.45rem;">STEP 04 OF 08 &middot; REQUIRED</div>
        <h2 class="card-title" style="font-size:1.4rem; margin-bottom:0.4rem;">Thinking &amp; Working Style Assessment (10 Traits)</h2>
        <div class="disclaimer-box" style="margin:0.75rem 0 1.4rem;">
          <strong>Educational Guidance Notice:</strong> This is a structured self-reflection tool for career &amp; study planning — <strong>not</strong> a clinical psychological test or diagnostic assessment. Rate each trait honestly from 1 (developing) to 5 (strong natural tendency).
        </div>

        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap:0.95rem;">
          ${THINKING_TRAITS.map(tr => `
            <div class="trait-row">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
                <strong style="color:#ffffff; font-size:0.92rem;">${esc(tr.label)}</strong>
                <span class="mono" style="color:var(--gold-light); font-size:0.8rem; font-weight:700;">${Number(s[tr.key] || 3)}/5</span>
              </div>
              <p style="font-size:0.78rem; color:var(--text-muted); margin:0.25rem 0 0.65rem; line-height:1.45;">${esc(tr.desc)}</p>
              <div class="comfort-scale">
                ${[1, 2, 3, 4, 5].map(n => `
                  <button type="button" class="comfort-btn ${Number(s[tr.key]) === n ? 'is-selected' : ''}" data-trait-key="${tr.key}" data-trait-val="${n}">${n}</button>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>

        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.75rem; margin-top:1.85rem; padding-top:1.15rem; border-top:1px solid var(--border-subtle);">
          <button type="button" class="btn btn-outline" onclick="window.UnlostGuidedAssessment.goToStep(3)">← Back to Scenarios</button>
          <button type="button" class="btn btn-primary" onclick="window.UnlostGuidedAssessment.goToStep(5)">Continue to Career Preferences →</button>
        </div>
      `;
    },

    renderStep5() {
      const s = this.draft.step5;
      return `
        <div class="card-meta-line" style="margin-bottom:0.45rem;">STEP 05 OF 08 &middot; REQUIRED</div>
        <h2 class="card-title" style="font-size:1.4rem; margin-bottom:0.4rem;">Career Expectations &amp; Practical Preferences</h2>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1.5rem;">Define the type of degree, work environment, and career trajectory that suits your goals.</p>

        <div class="two-col-form" style="gap:1.1rem;">
          <div class="form-group">
            <label class="form-label" for="ga-field">Preferred Career Domain *</label>
            <select id="ga-field" class="form-select">
              ${['Technology & Engineering', 'Pure Sciences & Research', 'Medicine & Healthcare', 'Business, Finance & Economics', 'Design, Architecture & Media', 'Law, Public Policy & Civil Services', 'Undecided — Let Assessment Recommend'].map(v => `<option value="${esc(v)}" ${s.preferredField === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-salary">Desired Starting Compensation Realism</label>
            <select id="ga-salary" class="form-select">
              ${['Stability & Meaningful Work First (INR 4–8 LPA starting)', 'Balanced Growth (INR 6–15 LPA starting, strong 5-yr upside)', 'High Competitive Ceiling (willing to grind for top-tier INR 15+ LPA / global tracks)'].map(v => `<option value="${esc(v)}" ${s.salaryExpectation === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-env">Preferred Work Environment</label>
            <select id="ga-env" class="form-select">
              ${['Hybrid Product / R&D Studio', 'University / Scientific Laboratory', 'Hospital / Clinical Environment', 'Corporate Finance / Consulting Office', 'Creative Studio / Flexible Independent', 'Public Administration / Courtroom / Field'].map(v => `<option value="${esc(v)}" ${s.workEnvironment === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-pg">Willingness for Postgraduate Studies</label>
            <select id="ga-pg" class="form-select">
              ${['Yes — Open to M.Tech / MS / MBA / PhD if needed', 'Maybe — Prefer working 1–2 years first', 'No — Prefer career entry right after UG'].map(v => `<option value="${esc(v)}" ${s.pgWillingness === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-reloc">Openness to Relocating for College / Work</label>
            <select id="ga-reloc" class="form-select">
              ${['Open anywhere in India', 'Prefer my home state / nearby metro', 'Open globally (India + Abroad)'].map(v => `<option value="${esc(v)}" ${s.relocationOpenness === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-abroad">Interest in Studying Abroad</label>
            <select id="ga-abroad" class="form-select">
              ${['No — Focus on India', 'Maybe later for Postgraduate / Research', 'Yes — Actively exploring UG/PG abroad with scholarships'].map(v => `<option value="${esc(v)}" ${s.studyAbroad === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-deg">Preferred Degree Format</label>
            <select id="ga-deg" class="form-select">
              ${['B.Tech / B.E. (4 Years)', 'BS / B.Sc / Integrated BS-MS (3–5 Years)', 'MBBS / Medical Professional (5.5 Years)', 'BBA / B.Com / B.A. Economics / Integrated IPM', 'B.Des / B.Arch / Creative Degree', 'B.A. LL.B / Integrated Law (5 Years)', 'Flexible — Open to Best Fit'].map(v => `<option value="${esc(v)}" ${s.preferredDegree === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-sec">Government vs Private Career Preference</label>
            <select id="ga-sec" class="form-select">
              ${['Open to both Private & Government', 'Strongly prefer Private / Startups / Global Tech', 'Strongly prefer Government / PSUs / Civil Services / Public Research'].map(v => `<option value="${esc(v)}" ${s.sectorPreference === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.75rem; margin-top:1.85rem; padding-top:1.15rem; border-top:1px solid var(--border-subtle);">
          <button type="button" class="btn btn-outline" onclick="window.UnlostGuidedAssessment.goToStep(4)">← Back to Thinking Style</button>
          <button type="button" class="btn btn-primary" onclick="window.UnlostGuidedAssessment.goToStep(6)">Continue to Financial Planning (Optional) →</button>
        </div>
      `;
    },

    renderStep6() {
      const s = this.draft.step6;
      return `
        <div class="card-meta-line" style="margin-bottom:0.45rem; color:var(--gold-champagne);">STEP 06 OF 08 &middot; OPTIONAL</div>
        <h2 class="card-title" style="font-size:1.4rem; margin-bottom:0.4rem;">Financial &amp; Practical Planning (Optional)</h2>
        <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1.35rem;">
          <strong>Why we ask (completely optional):</strong> Sharing an approximate budget or scholarship need helps UNLOST highlight affordable central/state colleges, tuition waivers, and Non-ITR income certificate guidance in your personalised report. You can skip this step anytime—it stays private in your browser/account.
        </p>

        <div class="two-col-form" style="gap:1.1rem;">
          <div class="form-group">
            <label class="form-label" for="ga-budget">Approximate Annual Education Budget</label>
            <select id="ga-budget" class="form-select">
              ${['Under INR 1 Lakh / year (Public Colleges & Scholarships Priority)', 'INR 1–3 Lakhs / year', 'INR 3–6 Lakhs / year', 'INR 6+ Lakhs / year / Flexible', 'Prefer not to specify'].map(v => `<option value="${esc(v)}" ${s.annualBudget === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-hostel">Hostel Requirement</label>
            <select id="ga-hostel" class="form-select">
              ${['Yes — Campus Hostel Preferred', 'Day Scholar / Home City Preferred', 'Flexible (Hostel or PG)'].map(v => `<option value="${esc(v)}" ${s.hostelRequirement === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-sch">Scholarship Requirement</label>
            <select id="ga-sch" class="form-select">
              ${['Essential — Need Major Fee Waiver / Scholarship', 'Yes — Active Scholarship Support Helps', 'Optional — Good to Know Merit Schemes'].map(v => `<option value="${esc(v)}" ${s.scholarshipNeeded === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-cloc">Preferred College City / Region</label>
            <input type="text" id="ga-cloc" class="form-input" placeholder="e.g., Bengaluru, Pune, Delhi, Home State" value="${esc(s.preferredCollegeLocation)}">
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-loan">Education Loan Willingness</label>
            <select id="ga-loan" class="form-select">
              ${['Only for Top-Tier ROI Institutes', 'Prefer Zero Debt (Public / Affordable Colleges)', 'Open to Vidya Lakshmi / Bank Education Loan'].map(v => `<option value="${esc(v)}" ${s.loanWillingness === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="ga-nonitr">Family Income Documentation Type</label>
            <select id="ga-nonitr" class="form-select">
              ${['No / Family files ITR', 'Yes — Need Non-ITR / State Tehsildar Income Certificate Guidance', 'Unsure — Show Both ITR & Non-ITR Options'].map(v => `<option value="${esc(v)}" ${s.nonItrNeeded === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
            </select>
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.75rem; margin-top:1.85rem; padding-top:1.15rem; border-top:1px solid var(--border-subtle);">
          <button type="button" class="btn btn-outline" onclick="window.UnlostGuidedAssessment.goToStep(5)">← Back to Preferences</button>
          <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-ghost" onclick="window.UnlostGuidedAssessment.skipFinancialStep()">Skip Optional Step</button>
            <button type="button" class="btn btn-primary" onclick="window.UnlostGuidedAssessment.finishFinancialStep()">Generate Career Results →</button>
          </div>
        </div>
      `;
    },

    skipFinancialStep() {
      this.draft.step6.skipped = true;
      this.goToStep(7);
    },

    finishFinancialStep() {
      this.draft.step6.skipped = false;
      this.markStepCompleted(6);
      this.goToStep(7);
    },

    renderStep7() {
      const res = this.latestResult || this.computeAssessmentResult();
      const top3 = res.recommendedCareers || [];
      const primary = top3[0];

      return `
        <div class="card-meta-line" style="margin-bottom:0.45rem; color:var(--gold-champagne);">STEP 07 OF 08 &middot; PERSONALIZED DISCOVERY RESULTS</div>
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:1rem; margin-bottom:1.25rem;">
          <div>
            <h2 class="card-title" style="font-size:1.5rem; margin-bottom:0.35rem;">Career Discovery Profile for ${esc(res.studentProfile.fullName)}</h2>
            <p style="color:var(--text-muted); font-size:0.9rem; margin:0;">${esc(res.studentProfile.educationLevel)} &middot; ${esc(res.studentProfile.stream)} &middot; Target ${esc(res.studentProfile.academicYear)}</p>
          </div>
          <button type="button" class="btn btn-primary" onclick="window.UnlostGuidedAssessment.goToStep(8)">Proceed to Unlock 15-Page PDF →</button>
        </div>

        <div class="disclaimer-box" style="margin-bottom:1.5rem;">
          <strong>Important Perspective:</strong> These recommendations are structured educational guidance derived from your responses — <strong>not</strong> guaranteed predictions of admission, income, or career success. Explore each full profile and verify exam rules officially.
        </div>

        <!-- Career DNA Visualization + Strengths/Improvements -->
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap:1.25rem; margin-bottom:1.75rem;">
          <div class="dna-radar-wrap" style="flex-direction:column;">
            <div class="detail-subhead" style="margin-bottom:0.35rem;">Your 6-Axis Career DNA Vector</div>
            ${this.renderRadarSvg(res.traitScores)}
          </div>
          <div style="display:flex; flex-direction:column; gap:1rem;">
            <div class="spec-item">
              <div class="spec-label">Key Academic &amp; Thinking Strengths</div>
              <ul class="clean-list">${(res.strengths || []).map(st => `<li>${esc(st)}</li>`).join('')}</ul>
            </div>
            <div class="spec-item">
              <div class="spec-label">High-Leverage Areas to Improve</div>
              <ul class="clean-list">${(res.improvements || []).map(im => `<li>${esc(im)}</li>`).join('')}</ul>
            </div>
          </div>
        </div>

        <!-- Top 3 Recommended Career Directions -->
        <div class="detail-subhead">Top 3 Matched Career Directions</div>
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap:1.15rem; margin-bottom:1.75rem;">
          ${top3.map((rec, idx) => `
            <article class="spec-item" style="${idx === 0 ? 'border-color:rgba(223,194,134,0.58);' : ''}">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.45rem;">
                <span style="font-size:0.68rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--gold-champagne); font-weight:700;">${esc(rec.slot)}</span>
                <span class="mono" style="font-size:0.8rem; color:#ffffff; font-weight:700;">${rec.fitScore}% Fit</span>
              </div>
              <h3 style="font-size:1.12rem; color:#ffffff; margin-bottom:0.4rem;">${esc(rec.title)}</h3>
              <p style="font-size:0.84rem; color:var(--text-primary); line-height:1.55; margin-bottom:0.7rem;">${esc(rec.matchReason)}</p>
              <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:0.85rem;">
                <strong style="color:#ffffff;">Degree:</strong> ${esc(rec.educationLevel)}<br>
                <strong style="color:#ffffff;">Key Skills:</strong> ${esc((rec.importantSkills || []).slice(0, 3).join(', '))}
              </div>
              <a href="./career-details.html?id=${encodeURIComponent(rec.id)}" class="btn btn-outline btn-sm" style="width:100%; justify-content:center;">Open Full A–H Profile →</a>
            </article>
          `).join('')}
        </div>

        <!-- Recommended Exams, Challenges & Alternative Options for #1 Match -->
        ${primary ? `
          <div class="spec-grid" style="margin-bottom:1.5rem;">
            <div class="spec-item">
              <div class="spec-label">Target Entrance Exams (Click for 31-Section Guide)</div>
              <div style="display:flex; flex-direction:column; gap:0.4rem; margin-top:0.35rem;">
                ${(primary.linkedExams || []).map(ex => `<a href="./exam-details.html?id=${encodeURIComponent(ex.id)}" style="color:var(--gold-light); font-size:0.86rem; font-weight:600;">${esc(ex.name)} →</a>`).join('')}
              </div>
            </div>
            <div class="spec-item">
              <div class="spec-label">Honest Challenges &amp; Alternative Paths</div>
              <ul class="clean-list" style="margin-top:0.35rem;">
                ${(primary.challenges || []).slice(0, 2).map(ch => `<li>${esc(ch)}</li>`).join('')}
                ${(primary.alternativePathways || []).slice(0, 2).map(ap => `<li><strong style="color:#ffffff;">Alternative:</strong> ${esc(ap)}</li>`).join('')}
              </ul>
            </div>
          </div>
        ` : ''}

        <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.75rem; padding-top:1.15rem; border-top:1px solid var(--border-subtle);">
          <button type="button" class="btn btn-outline" onclick="window.UnlostGuidedAssessment.goToStep(1)">← Edit Any Answers</button>
          <button type="button" class="btn btn-primary" onclick="window.UnlostGuidedAssessment.goToStep(8)">Unlock 15-Page Personalised PDF →</button>
        </div>
      `;
    },

    renderStep8() {
      const req = this.getRequiredStatus();
      const res = this.latestResult || this.computeAssessmentResult();

      if (!req.allUnlocked) {
        return `
          <div class="pdf-lock-card">
            <div class="card-meta-line" style="color:var(--silver-metallic); margin-bottom:0.5rem;">STEP 08 OF 08 &middot; REPORT LOCKED</div>
            <h2 class="card-title" style="font-size:1.45rem; margin-bottom:0.5rem;">Complete Steps 1–5 to Unlock Your Personalised 15-Page PDF</h2>
            <p style="color:var(--text-muted); font-size:0.9rem; line-height:1.6; margin-bottom:1.25rem;">
              UNLOST never generates generic boilerplate PDFs. Complete the five required discovery steps below so every page of your 15-page report reflects your real subjects, scenarios, thinking traits, and preferences.
            </p>
            <div style="display:flex; flex-direction:column; gap:0.6rem; margin-bottom:1.5rem;">
              ${req.checks.map(c => `
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; padding:0.75rem 1rem; background:rgba(6,7,11,0.8); border:1px solid var(--border-subtle); border-radius:9px;">
                  <div>
                    <strong style="color:${c.ok ? '#ffffff' : 'var(--gold-light)'};">Step 0${c.num}: ${esc(c.label)}</strong>
                    <div style="font-size:0.78rem; color:var(--text-muted);">${c.ok ? 'Completed' : esc(c.error || 'Click to review and confirm this step')}</div>
                  </div>
                  ${c.ok
                    ? `<span class="mono" style="font-size:0.76rem; color:var(--silver-light);">READY</span>`
                    : `<button type="button" class="btn btn-outline btn-sm" onclick="window.UnlostGuidedAssessment.goToStep(${c.num})">Complete Step ${c.num}</button>`}
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }

      const pagesPreview = [
        '01. Executive Cover Page',
        '02. Student Academic & Personal Profile',
        '03. Academic Performance & Subject Comfort Analysis',
        '04. Scenario-Based Interest Discovery Profile',
        '05. 10-Trait Thinking & Working Style Matrix',
        '06. 6-Axis Career DNA Vector Visualization',
        '07. Top 3 Recommended Career Directions',
        '08. Deep Dive: Best-Matching Career Profile',
        '09. Recommended UG & PG Degrees + Backups',
        '10. Entrance Examination Roadmap (with Official Links)',
        '11. Matched Colleges & Institutional Shortlist',
        '12. Skills, Projects & Certification Roadmap',
        '13. Personalised 90-Day Action Plan & Daily Timetable',
        '14. Scholarship & Financial Planning (incl. Non-ITR Guide)',
        '15. Final Recommendations & Official Portals'
      ];

      return `
        <div class="pdf-unlock-card">
          <div class="card-meta-line" style="color:var(--gold-champagne); margin-bottom:0.5rem;">STEP 08 OF 08 &middot; REPORT UNLOCKED</div>
          <h2 class="card-title" style="font-size:1.5rem; margin-bottom:0.45rem;">Your Personalised 15-Page Career Guidance Report is Ready</h2>
          <p style="color:var(--text-muted); font-size:0.92rem; line-height:1.6; margin-bottom:1.35rem;">
            Compiled exclusively from your answers, <strong style="color:#ffffff;">${esc(res.studentProfile.fullName)}</strong> — covering your top match (<strong style="color:var(--gold-light);">${esc(res.recommendedCareers[0]?.title || 'Career Direction')}</strong>), Career DNA vector chart, exam syllabi links, college options, 90-day study plan, and scholarship documentation guidance.
          </p>

          <div style="display:flex; flex-wrap:wrap; gap:0.75rem; margin-bottom:1.65rem;">
            <button type="button" id="unlock-download-pdf-btn" class="btn btn-primary" onclick="window.UnlostGuidedAssessment.downloadReport()">
              Download Personalised 15-Page PDF Report
            </button>
            <button type="button" class="btn btn-outline" onclick="window.UnlostGuidedAssessment.goToStep(7)">← Review On-Screen Results</button>
            <a href="./dashboard.html" class="btn btn-ghost">Open Student Dashboard →</a>
          </div>

          <div class="detail-subhead">Included Inside Your 15-Page PDF Dossier</div>
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap:0.55rem;">
            ${pagesPreview.map(p => `
              <div style="padding:0.58rem 0.78rem; background:rgba(6,7,11,0.75); border:1px solid var(--border-subtle); border-radius:8px; font-size:0.8rem; color:var(--text-primary);">${esc(p)}</div>
            `).join('')}
          </div>
        </div>
      `;
    },

    downloadReport() {
      const req = this.getRequiredStatus();
      if (!req.allUnlocked) {
        this.showStepError('Please complete Steps 1–5 first to unlock your personalised PDF.');
        return;
      }
      const res = this.latestResult || this.computeAssessmentResult();
      this.persistCompletedResult(res);

      if (window.UnlostReportGenerator && typeof window.UnlostReportGenerator.generateFullReport === 'function') {
        if (window.UnlostApp) window.UnlostApp.showToast('Generating your personalised 15-page PDF report...');
        window.UnlostReportGenerator.generateFullReport(res);
      } else if (window.UnlostReportGenerator && typeof window.UnlostReportGenerator.generate6PageReport === 'function') {
        window.UnlostReportGenerator.generate6PageReport(res);
      } else {
        this.showStepError('PDF engine is still loading—please try again in a second.');
      }
    },

    bindStepInputs() {
      const d = this.draft;
      const bindVal = (id, obj, key) => {
        const el = document.getElementById(id);
        if (!el) return;
        const ev = el.tagName === 'SELECT' ? 'change' : 'input';
        el.addEventListener(ev, () => {
          obj[key] = el.value;
          this.saveDraft();
        });
      };

      // Step 1 bindings
      bindVal('ga-name', d.step1, 'fullName');
      bindVal('ga-level', d.step1, 'educationLevel');
      bindVal('ga-class', d.step1, 'currentClass');
      bindVal('ga-board', d.step1, 'board');
      bindVal('ga-stream', d.step1, 'stream');
      bindVal('ga-year', d.step1, 'academicYear');
      bindVal('ga-m10', d.step1, 'class10Marks');
      bindVal('ga-m11', d.step1, 'class11Marks');
      bindVal('ga-m12', d.step1, 'class12Marks');
      bindVal('ga-loc', d.step1, 'preferredLocation');

      document.querySelectorAll('.subject-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
          const sub = btn.getAttribute('data-subject');
          const list = Array.isArray(d.step1.subjects) ? d.step1.subjects : [];
          if (list.includes(sub)) {
            d.step1.subjects = list.filter(x => x !== sub);
          } else {
            d.step1.subjects = [...list, sub];
          }
          btn.classList.toggle('is-selected', d.step1.subjects.includes(sub));
          this.saveDraft();
        });
      });

      // Step 2 bindings
      bindVal('ga-enjoy', d.step2, 'enjoyedSubject');
      bindVal('ga-diff', d.step2, 'difficultSubject');
      bindVal('ga-lstyle', d.step2, 'learningStyle');
      bindVal('ga-complex', d.step2, 'complexProblemEnjoyment');
      bindVal('ga-pressure', d.step2, 'examPressureHandling');

      document.querySelectorAll('[data-comfort-field]').forEach(btn => {
        btn.addEventListener('click', () => {
          const field = btn.getAttribute('data-comfort-field');
          const val = Number(btn.getAttribute('data-comfort-val'));
          d.step2[field] = val;
          this.saveDraft();
          this.render();
        });
      });

      // Step 3 bindings
      document.querySelectorAll('[data-sc-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const scId = btn.getAttribute('data-sc-id');
          const scKey = btn.getAttribute('data-sc-key');
          d.step3[scId] = scKey;
          this.saveDraft();
          this.render();
        });
      });

      // Step 4 bindings
      document.querySelectorAll('[data-trait-key]').forEach(btn => {
        btn.addEventListener('click', () => {
          const k = btn.getAttribute('data-trait-key');
          const v = Number(btn.getAttribute('data-trait-val'));
          d.step4[k] = v;
          this.saveDraft();
          this.render();
        });
      });

      // Step 5 bindings
      bindVal('ga-field', d.step5, 'preferredField');
      bindVal('ga-salary', d.step5, 'salaryExpectation');
      bindVal('ga-env', d.step5, 'workEnvironment');
      bindVal('ga-pg', d.step5, 'pgWillingness');
      bindVal('ga-reloc', d.step5, 'relocationOpenness');
      bindVal('ga-abroad', d.step5, 'studyAbroad');
      bindVal('ga-deg', d.step5, 'preferredDegree');
      bindVal('ga-sec', d.step5, 'sectorPreference');

      // Step 6 bindings
      bindVal('ga-budget', d.step6, 'annualBudget');
      bindVal('ga-hostel', d.step6, 'hostelRequirement');
      bindVal('ga-sch', d.step6, 'scholarshipNeeded');
      bindVal('ga-cloc', d.step6, 'preferredCollegeLocation');
      bindVal('ga-loan', d.step6, 'loanWillingness');
      bindVal('ga-nonitr', d.step6, 'nonItrNeeded');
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
