/**
 * UNLOST — 41-Card Career DNA Assessment Wizard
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
    { num: 6, key: 'scenarios2', short: 'Scenarios II', title: 'Real-World Scenarios (4–8)', required: true },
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
    'Psychology', 'Fine Arts / Design', 'Statistics', 'Legal Studies', 'Geography', 'Physical Education', 'Home Science', 'Hindi / Regional Language'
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

  SCENARIOS_PART_2.push(
    {
      id: 'sc7',
      prompt: '7. Which of these real workdays sounds most like a life you would enjoy?',
      options: [
        { key: 'A', label: 'Caring for patients, animals, or people recovering from injury — your work directly heals.', weights: { health: 5, people: 4, science: 2 } },
        { key: 'B', label: 'Teaching, coaching, or mentoring students and watching them grow confident.', weights: { education: 5, people: 5, leadership: 2 } },
        { key: 'C', label: 'Working outdoors with farms, forests, oceans, weather, or wildlife.', weights: { nature: 5, science: 3, craft: 2 } },
        { key: 'D', label: 'Running a hotel, kitchen, event, trip, or guest experience people remember.', weights: { hospitality: 5, people: 4, business: 2 } },
        { key: 'E', label: 'Training hard in uniform, flying, sailing, or protecting people and the nation.', weights: { defence: 5, sports: 3, leadership: 3 } }
      ]
    },
    {
      id: 'sc8',
      prompt: '8. Pick the hands-on skill you would most love to master over years.',
      options: [
        { key: 'A', label: 'Fixing and building real things — engines, circuits, solar systems, drones, or structures.', weights: { craft: 5, systems: 4, tech: 2 } },
        { key: 'B', label: 'A creative craft — drawing, fashion, film, music, photography, writing, or cooking.', weights: { creative: 5, craft: 3, people: 2 } },
        { key: 'C', label: 'Sport and body mastery — competing, coaching, fitness, or yoga at a high level.', weights: { sports: 5, health: 3, leadership: 2 } },
        { key: 'D', label: 'Arguing, judging, investigating, or drafting rules that keep society fair.', weights: { law: 5, analytical: 3, leadership: 3 } },
        { key: 'E', label: 'Growing a business, brand, channel, or team and seeing numbers rise.', weights: { business: 5, leadership: 4, creative: 2 } }
      ]
    }
  );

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


  const WORK_ACTIVITIES = [
    { key: 'coding', label: 'Coding & building software' },
    { key: 'data-numbers', label: 'Data, numbers & patterns' },
    { key: 'machines', label: 'Machines & how things work' },
    { key: 'circuits-chips', label: 'Circuits, chips & electronics' },
    { key: 'buildings', label: 'Buildings, bridges & cities' },
    { key: 'vehicles-flying', label: 'Vehicles, flying & sailing' },
    { key: 'lab-research', label: 'Lab experiments & research' },
    { key: 'patients', label: 'Caring for patients & health' },
    { key: 'animals-plants', label: 'Animals, plants & farming' },
    { key: 'outdoors-earth', label: 'Outdoors, earth, ocean & weather' },
    { key: 'teaching-mentoring', label: 'Teaching & mentoring people' },
    { key: 'helping-community', label: 'Helping community & society' },
    { key: 'law-rules', label: 'Law, rules & justice' },
    { key: 'business-money', label: 'Business, money & markets' },
    { key: 'selling-brand', label: 'Brands, selling & persuasion' },
    { key: 'drawing-design', label: 'Drawing & visual design' },
    { key: 'film-photo-music', label: 'Film, photo, music & video' },
    { key: 'writing-words', label: 'Writing, words & languages' },
    { key: 'cooking-food', label: 'Cooking & food' },
    { key: 'sports-body', label: 'Sport, fitness & the body' },
    { key: 'uniform-protect', label: 'Uniform, discipline & protection' },
    { key: 'guests-events', label: 'Guests, events & hospitality' },
    { key: 'clothes-spaces', label: 'Clothes, spaces & interiors' },
    { key: 'fixing-hands', label: 'Fixing & making with my hands' }
  ];

  // One question = one card. Cards only change presentation order;
  // every answer still writes to the same draft fields as the old
  // 12 steps, so scoring/results/PDF are identical for identical answers.
  const F = (id, label, path, options) => ({ id, label, path, options });
  const CARD_DEFS = [
    { id: 'basics-who', step: 1, kind: 'fields', section: 'About You', title: 'Who is finding their direction?', subtitle: 'Your name and current stage personalise your Career DNA report.', fields: [
      { id: 'ga-name', label: 'Full Name *', path: 'basics.fullName', input: 'text', placeholder: 'e.g., Aarav Sharma' },
      F('ga-level', 'Current Education Stage *', 'basics.educationLevel', ['Class 9–10 Student', 'Class 11 Student', 'Class 12 / Appearing', 'Drop Year / Exam Aspirant', 'Undergraduate Student', 'Graduate / Working'])
    ]},
    { id: 'basics-details', step: 1, kind: 'fields', section: 'About You', title: 'A little more about your stage', subtitle: 'This helps match entrance timelines and regional options to you.', fields: [
      { id: 'ga-class', label: 'Current Class / Year', path: 'basics.currentClass', input: 'text', placeholder: 'e.g., Class 12 / B.Tech Year 1' },
      F('ga-board', 'Board / University', 'basics.board', ['CBSE', 'ICSE / ISC', 'State Board', 'IB / Cambridge (IGCSE/A-Levels)', 'NIOS / Open Schooling', 'Central / State / Private University']),
      F('ga-year', 'Target Admission / Milestone Year', 'basics.academicYear', ['2026', '2027', '2028', '2029', '2030+']),
      { id: 'ga-location', label: 'Home State / Preferred Region', path: 'basics.preferredLocation', input: 'text', placeholder: 'e.g., Maharashtra, Delhi NCR, Tamil Nadu' }
    ]},
    { id: 'academics-stream', step: 2, kind: 'fields', section: 'Academics', title: 'What is your academic stream?', subtitle: 'Your subject combination affects entrance eligibility (NEET, JEE, UCEED, CUET).', fields: [
      F('ga-stream', 'Academic Stream *', 'academics.stream', ['Science (PCM)', 'Science (PCB)', 'Science (PCMB)', 'Commerce with Maths', 'Commerce without Maths', 'Humanities / Arts', 'Engineering / Tech UG', 'Pure Science / General UG', 'Exploring / Undecided']),
      { id: 'ga-marks10', label: 'Class 10 Percentage / CGPA (Optional)', path: 'academics.class10Marks', input: 'text', placeholder: 'e.g., 88% or 9.2 CGPA' },
      { id: 'ga-marks12', label: 'Class 12 / Latest Academic Score (Optional)', path: 'academics.class12Marks', input: 'text', placeholder: 'e.g., 84% / Appearing' }
    ]},
    { id: 'academics-subjects', step: 2, kind: 'subjects', section: 'Academics', title: 'Which subjects do you study?', subtitle: 'Tap every subject you currently study or plan to study.' },
    { id: 'strengths-subjects', step: 3, kind: 'fields', section: 'Subject Strengths', title: 'What energises you, what drains you?', subtitle: 'Be honest — there are strong careers for every combination.', fields: [
      F('ga-enjoyed', 'Subject You Enjoy Most *', 'strengths.enjoyedSubject', SUBJECT_OPTIONS),
      F('ga-difficult', 'Subject You Find Most Challenging *', 'strengths.difficultSubject', SUBJECT_OPTIONS)
    ]},
    { id: 'strength-math', step: 3, kind: 'strength', key: 'mathComfort', section: 'Subject Strengths', title: 'Comfort with Mathematics?', subtitle: 'Mathematics & quantitative reasoning — rate yourself honestly.' },
    { id: 'strength-physics', step: 3, kind: 'strength', key: 'physicsComfort', section: 'Subject Strengths', title: 'Comfort with Physics?', subtitle: 'Physics and systems logic — how natural does it feel?' },
    { id: 'strength-chemistry', step: 3, kind: 'strength', key: 'chemistryComfort', section: 'Subject Strengths', title: 'Comfort with Chemistry?', subtitle: 'Chemistry and life sciences — how comfortable are you?' },
    { id: 'strength-writing', step: 3, kind: 'strength', key: 'writingComfort', section: 'Subject Strengths', title: 'Comfort with writing & communication?', subtitle: 'Analytical writing, reading and expressing ideas clearly.' },
    { id: 'learning-style', step: 4, kind: 'fields', section: 'Study Style', title: 'How do you learn best?', subtitle: 'Your preferred way of learning new things.', fields: [
      F('ga-learning-style', 'Preferred Learning Style *', 'learning.learningStyle', ['Balanced (Concept + Real Projects)', 'Hands-On Building, Coding & Prototyping', 'Deep Conceptual Reading & First Principles', 'Visual Thinking, Sketching & Case Studies', 'Group Discussion, Teaching & Debate'])
    ]},
    { id: 'learning-complex', step: 4, kind: 'fields', section: 'Study Style', title: 'Do complex problems excite you?', subtitle: 'Multi-step puzzles with no obvious answer.', fields: [
      F('ga-complex', 'Enjoyment of Complex Multi-Step Problems *', 'learning.complexProblemEnjoyment', ['High — I enjoy multi-step puzzles', 'Moderate — I like clear problems with real-world application', 'Practical — I prefer visual, human, or applied tasks over abstract puzzles'])
    ]},
    { id: 'learning-pressure', step: 4, kind: 'fields', section: 'Study Style', title: 'How do you handle timed exams?', subtitle: 'This balances exam-heavy paths against portfolio and holistic tracks.', fields: [
      F('ga-pressure', 'Handling Timed Competitive Exams *', 'learning.examPressureHandling', ['Strong — I stay focused under timed conditions', 'Moderate — I perform well with mock practice', 'Anxious — High-stakes timed tests cause stress; I prefer continuous/portfolio evaluation'])
    ]},
    { id: 'learning-hours', step: 4, kind: 'fields', section: 'Study Style', title: 'How much do you study daily?', subtitle: 'Realistic self-study time on a normal day.', fields: [
      F('ga-hours', 'Realistic Daily Self-Study Time *', 'learning.dailyStudyHours', ['1–2 Hours / day', '2–3 Hours / day', '3–4 Hours / day', '5–6 Hours / day', '6+ Hours / day (Focused Exam Prep)'])
    ]},
    ...ALL_SCENARIOS.map((sc, i) => ({
      id: 'scenario-' + sc.id, step: i < 3 ? 5 : 6, kind: 'scenario', scenario: sc,
      section: 'Real-World Scenarios',
      title: sc.prompt.replace(/^\d+\.\s*/, ''),
      subtitle: 'Choose the option that feels most genuinely like you — not what sounds most prestigious.'
    })),
    ...TRAITS_ANALYTICAL.map(tr => ({
      id: 'trait-' + tr.key, step: 7, kind: 'trait', trait: tr,
      section: 'Analytical & Execution', title: tr.label, subtitle: tr.desc
    })),
    ...TRAITS_CREATIVE.map(tr => ({
      id: 'trait-' + tr.key, step: 8, kind: 'trait', trait: tr,
      section: 'Creative & People', title: tr.label, subtitle: tr.desc
    })),
    { id: 'values-field', step: 9, kind: 'fields', section: 'Career Field & Values', title: 'Which field pulls you most?', subtitle: 'Your primary field of interest right now.', fields: [
      F('ga-pref-field', 'Primary Field of Interest *', 'values.preferredField', ['Technology & Engineering', 'Science & Research', 'Medicine & Healthcare', 'Business, Finance & Economics', 'Design, Architecture & Media', 'Law, Public Policy & Civil Services', 'Teaching, Education & Guidance', 'Sports, Fitness & Wellness', 'Agriculture, Environment & Animals', 'Hospitality, Tourism, Food & Events', 'Defence, Aviation & Uniformed Services', 'Creative Arts, Film, Music & Writing', 'Skilled Trades & Hands-On Technical Work', 'Open / Interdisciplinary'])
    ]},
    { id: 'values-environment', step: 9, kind: 'fields', section: 'Career Field & Values', title: 'Where do you see yourself working?', subtitle: 'Your preferred work environment and sector.', fields: [
      F('ga-work-env', 'Preferred Work Environment', 'values.workEnvironment', ['Hybrid Product / R&D Studio', 'Laboratory / Research Institute', 'Clinical / Hospital / Direct People Care', 'Corporate / Finance / Strategy Office', 'Design Studio / Independent Creative Practice', 'Public Sector / Field Governance / Courts', 'School / University / Coaching & Mentoring', 'Outdoors — Farm, Forest, Ocean & Field', 'Hotel, Kitchen, Events & Guest Spaces', 'Uniformed / Flying / Sailing / Sports Arena', 'Workshop / Factory / Hands-On Technical Site']),
      F('ga-sector', 'Sector Preference', 'values.sectorPreference', ['Open to both Private & Government', 'Private Product / Tech / Corporate', 'Government Services / PSUs / National Labs', 'Academic Research & Teaching', 'Entrepreneurship / Independent Practice'])
    ]},
    { id: 'values-activities', step: 9, kind: 'activities', section: 'Career Field & Values', title: 'Pick 3 work activities you would love', subtitle: 'This is the strongest signal across all 99+ careers — choose honestly.' },
    { id: 'values-core', step: 9, kind: 'coreValues', section: 'Career Field & Values', title: 'What matters most in your career?', subtitle: 'Choose your top 1–3 career values.' },
    { id: 'values-dislikes', step: 9, kind: 'dislikes', section: 'Career Field & Values', title: 'What do you want to avoid?', subtitle: 'Optional — UNLOST lowers conflicting options instead of forcing generic matches.' },
    { id: 'mobility-degree', step: 10, kind: 'fields', section: 'Degree & Mobility', title: 'Which degree do you want?', subtitle: 'Your preferred undergraduate track and postgraduate openness.', fields: [
      F('ga-degree', 'Preferred Undergraduate Degree *', 'mobility.preferredDegree', ['B.Tech / B.E. (4 Years)', 'B.Sc / B.S. / Integrated BS-MS (3–5 Years)', 'MBBS / BDS / Allied Healthcare (4–5.5 Years)', 'B.Com / BBA / B.A. Economics (3–4 Years)', 'B.Des / B.Arch (4–5 Years)', 'B.A. LL.B / Integrated Law (5 Years)', 'B.A. Humanities / Psychology / Liberal Arts', 'B.Sc Agriculture / Nursing / Allied Health', 'BHM Hotel Management / B.P.Ed Sports / BFA Arts', 'ITI / Diploma / Skill Certification', 'Open / Flexible']),
      F('ga-pg', 'Postgraduate Study Willingness', 'mobility.pgWillingness', ['Yes — Open to M.Tech / MS / MBA / PhD if needed', 'Prefer to start working directly after UG degree', 'Definitely planning PG / Specialization (MD, MS, PhD, MBA)'])
    ]},
    { id: 'mobility-place', step: 10, kind: 'fields', section: 'Degree & Mobility', title: 'Government or private? Near or far?', subtitle: 'Where and what kind of university fits you.', fields: [
      F('ga-ownership', 'Government or Private University?', 'mobility.ownershipPref', ['Open to both Government & Private', 'Government universities preferred', 'Private universities preferred']),
      F('ga-relocate', 'Relocation Comfort in India', 'mobility.relocationOpenness', ['Open anywhere in India', 'Prefer major education hubs / nearby states', 'Prefer staying in my home state / city'])
    ]},
    { id: 'mobility-future', step: 10, kind: 'fields', section: 'Degree & Mobility', title: 'Abroad dreams? Money priority?', subtitle: 'International study and your long-term financial priority.', fields: [
      F('ga-abroad', 'International Study Consideration', 'mobility.studyAbroad', ['Focused on Indian universities', 'Maybe later for Postgraduate / Research', 'Actively considering international UG / PG with scholarships']),
      F('ga-salary', 'Long-Term Financial Priority', 'mobility.salaryExpectation', ['Balanced Early Stability & Long-Term Growth', 'High Early Compensation (competitive tech / finance / consulting focus)', 'Stability & Purpose First (public service, research, medicine, teaching)'])
    ]},
    { id: 'budget-main', step: 11, kind: 'fields', section: 'Budget (Optional)', title: 'What budget feels comfortable?', subtitle: 'Optional — helps highlight affordable public colleges and scholarships.', fields: [
      F('ga-budget', 'Comfortable Annual Education Budget', 'budget.annualBudget', ['Under INR 50,000 / year (Public / Govt Subsidized)', 'INR 50,000 – 1 Lakh / year', 'INR 1–3 Lakhs / year', 'INR 3–6 Lakhs / year', 'INR 6–12 Lakhs / year', 'Flexible / Above INR 12 Lakhs / year']),
      F('ga-hostel', 'Hostel Requirement', 'budget.hostelRequirement', ['Yes — Campus Hostel Preferred', 'Day Scholar / Local Commute Preferred', 'Flexible (Hostel or PG)'])
    ]},
    { id: 'budget-aid', step: 11, kind: 'fields', section: 'Budget (Optional)', title: 'Scholarship & aid planning', subtitle: 'Optional, private, and never affects career fit scores.', fields: [
      F('ga-scholarship', 'Scholarship / Need-Based Aid Relevance', 'budget.scholarshipNeeded', ['Essential — Actively need scholarship / fee waiver', 'Yes — Active Scholarship Support Helps', 'Merit Scholarships Only / Not Essential']),
      F('ga-nonitr', 'Family Income Tax Return (ITR) Status', 'budget.nonItrNeeded', ['No / Family files ITR', 'Yes — Need Non-ITR / State Income Certificate guidance', 'Not Sure Yet'])
    ]}
  ];
  const TOTAL_CARDS = CARD_DEFS.length;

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
      currentCard: 0,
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
        activities: [],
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
    _lastRenderedStep: null,
    _lastRenderedCard: null,
    _autoAdvanceTimer: null,
    _suppressClickUntil: 0,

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
        if (typeof merged.currentCard !== 'number' || merged.currentCard < 0 || merged.currentCard > TOTAL_CARDS) {
          const first = CARD_DEFS.findIndex(c => c.step === merged.currentStep);
          merged.currentCard = merged.currentStep >= 12 ? TOTAL_CARDS : Math.max(0, first);
        }
        merged.currentStep = merged.currentCard >= TOTAL_CARDS ? 12 : CARD_DEFS[merged.currentCard].step;
        if (merged.savedAt && (merged.currentCard > 0 || merged.completedSteps.length > 0)) {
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
            ? `Progress saved at Card ${Math.min(this.draft.currentCard + 1, TOTAL_CARDS)} of ${TOTAL_CARDS}`
            : `Progress saved locally at Card ${Math.min(this.draft.currentCard + 1, TOTAL_CARDS)} of ${TOTAL_CARDS} — resume anytime`
        );
      }
    },

    resetAssessment() {
      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch {}
      this.showResumeBanner = false;
      this.latestResult = null;
      this._lastRenderedCard = null;
      this.draft = defaultDraft();
      this.render();
      if (window.UnlostApp && typeof window.UnlostApp.showToast === 'function') {
        window.UnlostApp.showToast('Started a fresh Career DNA Assessment');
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
          return `Please answer all scenarios in Part II (${SCENARIOS_PART_2.length - missing.length}/${SCENARIOS_PART_2.length} answered).`;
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
        systems: 10, creative: 10, business: 10, leadership: 10, people: 10,
        health: 10, education: 10, sports: 10, nature: 10, hospitality: 10,
        defence: 10, craft: 10, law: 10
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

        // Preferred field match (exact field label assigned to every career)
        if (c.fieldLabel && prefFieldLower === c.fieldLabel.toLowerCase()) score += 20;
        else if (prefFieldLower.includes('open')) score += 2;

        // Values alignment
        if (valuesText.includes('research') && (c.tags || []).includes('research')) score += 5;
        if (valuesText.includes('technical') && (c.tags || []).includes('tech')) score += 5;
        if (valuesText.includes('creative') && (c.tags || []).includes('creative')) score += 6;
        if (valuesText.includes('public') && ((c.tags || []).includes('law') || (c.tags || []).includes('defence'))) score += 6;
        if (valuesText.includes('healthcare') && (c.tags || []).includes('health')) score += 6;
        if (valuesText.includes('entrepreneurship') && (c.tags || []).includes('business')) score += 5;
        if (valuesText.includes('stability') && ['Government','Education','Healthcare','Finance'].includes(c.domain)) score += 4;

        // Stream & subject realism
        if (c.requiresBio) {
          score += hasBio || streamLower.includes('pcb') || streamLower.includes('pcmb') ? 10 : -26;
        }
        if (c.mathIntensity === 'high') {
          score += hasMath ? (d.strengths.mathComfort >= 4 ? 10 : 2) : -14;
        } else if (c.mathIntensity === 'low' && d.strengths.mathComfort <= 2) {
          score += 7;
        }
        const careerSubjects = (c.schoolSubjects || []).map(x => x.toLowerCase());
        if (enjoyedLower && careerSubjects.some(x => x.includes(enjoyedLower.split(' /')[0]) || enjoyedLower.includes(x.split(' /')[0]))) score += 9;
        const studied = (d.academics.subjects || []).map(x => x.toLowerCase());
        score += Math.min(6, careerSubjects.filter(x => studied.some(y => y.includes(x.split(' /')[0]) || x.includes(y.split(' /')[0]))).length * 2);

        // Scenario tag alignment — every career carries 3 interest tags,
        // so all 100 careers can genuinely win for the right student.
        (c.tags || []).forEach((tag, i) => {
          const v = (interestVec[tag] || 10) - 10;
          score += v * (i === 0 ? 0.18 : i === 1 ? 0.12 : 0.07);
        });

        // Work-activity match — differentiates careers inside the same field
        const chosenActivities = Array.isArray(d.values.activities) ? d.values.activities : [];
        const activityHits = (c.activities || []).filter(a => chosenActivities.includes(a)).length;
        // Rarity-weighted: matching a rare activity (e.g. cooking, uniform)
        // is a stronger signal than matching a common one (e.g. coding).
        (c.activities || []).forEach(a => {
          if (chosenActivities.includes(a)) {
            const freq = careers.filter(x => (x.activities || []).includes(a)).length;
            score += 9 + 14 * (1 - freq / Math.max(1, careers.length));
          }
        });
        if (chosenActivities.length >= 2 && activityHits === chosenActivities.length && (c.activities || []).length === chosenActivities.length) score += 16;
        if (chosenActivities.length && activityHits === 0) score -= 6;
        if (enjoyedLower && careerSubjects[0] && careerSubjects[0].includes(enjoyedLower.split(' /')[0])) score += 6;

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

        const fitScore = Math.max(45, Math.min(97, Math.round(score)));

        const reasons = [];
        if (d.strengths.enjoyedSubject) reasons.push(`connects with your interest in ${d.strengths.enjoyedSubject}`);
        if (c.mathIntensity === 'high' && d.strengths.mathComfort >= 4) reasons.push(`uses your strong Mathematics comfort (${d.strengths.mathComfort}/5)`);
        if (d.values.preferredField) reasons.push(`aligns with your selected focus in ${d.values.preferredField}`);
        if (d.values.coreValues && d.values.coreValues[0]) reasons.push(`supports your priority of "${d.values.coreValues[0]}"`);
        reasons.push(`suits your thinking style (${t.analytical >= 4 ? 'structured analytical reasoning' : 'balanced problem-solving'} and ${t.practicalExecution >= 4 ? 'consistent execution' : 'curiosity-driven learning'})`);

        return {
          career: c,
          rawScore: score,
          fitScore,
          matchReason: `Suggested because it ${reasons.slice(0, 3).join(', ')}.`,
          whereNotFit: buildWhereNotFit(c, conflictNotes),
          bestRoadmapId: resolveRoadmapIdForCareer(c.id, d.basics.educationLevel)
        };
      });

      scored.sort((a, b) => b.rawScore - a.rawScore);
      const topPrimary = scored[0];
      const topAlt = scored.find(s => s.career.id !== topPrimary.career.id && (s.career.domain || s.career.category) !== (topPrimary.career.domain || topPrimary.career.category)) || scored[1];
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
        disclaimer: 'Indicative guidance only — this 41-Card Career DNA Assessment is a structured self-reflection tool, not a scientific or clinical diagnosis. It does not guarantee college admission, scholarship awards, or salary outcomes. Always verify live rules and dates on official portals.'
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
            title: `41-Card Career DNA Report — ${topTitle}`,
            summary: `Top 3: ${result.recommendedCareers.map(c => c.title).join(', ')}`,
            payload: result
          }).catch(() => {});
        }
        if (typeof window.UnlostAuth.saveProfileToCloud === 'function') {
          window.UnlostAuth.saveProfileToCloud(result.studentProfile).catch(() => {});
        }
      }
    },

    // ---- Card navigation (one question per card) ----
    currentCardDef() {
      return CARD_DEFS[Math.min(this.draft.currentCard, TOTAL_CARDS - 1)];
    },

    validateCard(card) {
      const d = this.draft;
      if (!card) return null;
      if (card.id === 'basics-who') {
        if (String(d.basics.fullName || '').trim().length < 2) return 'Please enter your full name (at least 2 characters) to personalise your report.';
        if (!d.basics.educationLevel) return 'Please select your current educational stage.';
      }
      if (card.id === 'academics-stream' && !d.academics.stream) return 'Please choose your academic stream.';
      if (card.id === 'academics-subjects' && (!Array.isArray(d.academics.subjects) || d.academics.subjects.length === 0)) {
        return 'Please select at least one subject you study or plan to study.';
      }
      if (card.kind === 'scenario' && !d.scenarios[card.scenario.id]) {
        return 'Pick the option that feels most like you, then swipe or tap Next.';
      }
      if (card.id === 'values-field' && !d.values.preferredField) return 'Please select your preferred career field.';
      if (card.id === 'values-activities' && (!Array.isArray(d.values.activities) || d.values.activities.length === 0)) {
        return 'Please pick at least one work activity you would love.';
      }
      if (card.id === 'values-core' && (!Array.isArray(d.values.coreValues) || d.values.coreValues.length === 0)) {
        return 'Please choose at least one core value that matters to your career.';
      }
      if (card.id === 'mobility-degree' && !d.mobility.preferredDegree) return 'Please select your preferred undergraduate degree track.';
      return null;
    },

    firstMissingCardIndex() {
      for (let i = 0; i < TOTAL_CARDS; i++) {
        if (this.validateCard(CARD_DEFS[i])) return i;
      }
      // Step-level meaning preserved: any step validation failure
      // maps back to that step's first card.
      const status = this.getCompletionStatus();
      if (!status.allValid && status.firstMissing) {
        const idx = CARD_DEFS.findIndex(c => c.step === status.firstMissing);
        if (idx > -1) return idx;
      }
      return -1;
    },

    goToCard(index) {
      if (this._autoAdvanceTimer) { clearTimeout(this._autoAdvanceTimer); this._autoAdvanceTimer = null; }
      const target = Math.max(0, Math.min(index, TOTAL_CARDS));
      const current = this.draft.currentCard;

      if (target > current && current < TOTAL_CARDS) {
        // Validate every card being skipped over, in order.
        for (let i = current; i < target; i++) {
          const err = this.validateCard(CARD_DEFS[i]);
          if (err) {
            if (i !== current) { this.draft.currentCard = i; this.draft.currentStep = CARD_DEFS[i].step; this.saveDraft(false); this.render(); }
            this.showStepError(err);
            return;
          }
        }
        // Crossing a step boundary keeps the old step validation meaning.
        const fromStep = CARD_DEFS[current].step;
        const toStep = target >= TOTAL_CARDS ? 12 : CARD_DEFS[target].step;
        for (let st = fromStep; st < toStep; st++) {
          const err = this.validateStep(st);
          if (err) { this.showStepError(err); return; }
          this.markStepCompleted(st);
        }
      }

      if (target >= TOTAL_CARDS) { this.finishAssessment(); return; }

      this.showResumeBanner = false;
      this.draft.currentCard = target;
      this.draft.currentStep = CARD_DEFS[target].step;
      this.saveDraft(false);
      this.render();
    },

    nextCard() { this.goToCard(this.draft.currentCard + 1); },
    prevCard() { this.goToCard(this.draft.currentCard - 1); },

    finishAssessment() {
      const missing = this.firstMissingCardIndex();
      if (missing > -1) {
        this.draft.currentCard = missing;
        this.draft.currentStep = CARD_DEFS[missing].step;
        this.saveDraft(false);
        this.render();
        this.showStepError(this.validateCard(CARD_DEFS[missing]) || this.validateStep(CARD_DEFS[missing].step) || 'Please complete this card first.');
        return;
      }
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].forEach(n => this.markStepCompleted(n));
      if (!this.draft.budget.skipped) this.markStepCompleted(11);
      const res = this.computeAssessmentResult();
      this.persistCompletedResult(res);
      this.showResumeBanner = false;
      this.draft.currentCard = TOTAL_CARDS;
      this.draft.currentStep = 12;
      this.saveDraft(false);
      this.render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    // Legacy entry point (results "Edit Responses", external links).
    goToStep(targetStep) {
      if (targetStep < 1 || targetStep > 12) return;
      if (targetStep === 12) { this.goToCard(TOTAL_CARDS); return; }
      const idx = CARD_DEFS.findIndex(c => c.step === targetStep);
      if (idx > -1) this.goToCard(idx);
    },

    scheduleAutoAdvance() {
      if (this._autoAdvanceTimer) clearTimeout(this._autoAdvanceTimer);
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const fromCard = this.draft.currentCard;
      this._autoAdvanceTimer = setTimeout(() => {
        this._autoAdvanceTimer = null;
        if (this.draft.currentCard === fromCard) this.nextCard();
      }, reduced ? 180 : 520);
    },

    showStepError(msg) {
      const box = document.getElementById('wizard-error-box');
      if (box) {
        box.textContent = msg;
        box.style.display = 'block';
      }
      // Gentle nudge so a blocked swipe/next is felt, not just read.
      const card = document.getElementById('survey-card');
      if (card) {
        card.classList.remove('is-shaking');
        void card.offsetWidth;
        card.classList.add('is-shaking');
        setTimeout(() => card.classList.remove('is-shaking'), 500);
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

    getPath(path) {
      return path.split('.').reduce((obj, k) => (obj ? obj[k] : undefined), this.draft);
    },

    renderField(field) {
      const value = this.getPath(field.path) ?? '';
      if (field.input) {
        return `
          <div class="form-group survey-field">
            <label class="form-label" for="${field.id}">${esc(field.label)}</label>
            <input type="${field.input}" id="${field.id}" class="form-input survey-input" placeholder="${esc(field.placeholder || '')}" value="${esc(value)}" autocomplete="off">
          </div>`;
      }
      return `
        <div class="form-group survey-field">
          <label class="form-label" for="${field.id}">${esc(field.label)}</label>
          <select id="${field.id}" class="form-select">
            ${field.options.map(v => `<option value="${esc(v)}" ${value === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}
          </select>
        </div>`;
    },

    renderRatingCircles(attrKey, key, val) {
      return `
        <div class="survey-rating" role="group" aria-label="Rate 1 to 5">
          ${[1, 2, 3, 4, 5].map(n => `
            <button type="button" class="comfort-btn survey-rating-btn ${Number(val) === n ? 'is-selected' : ''}" ${attrKey}="${esc(key)}" data-${attrKey === 'data-trait-key' ? 'trait' : 'strength'}-val="${n}" aria-pressed="${Number(val) === n ? 'true' : 'false'}" aria-label="${n} of 5">${n}</button>
          `).join('')}
        </div>
        <div class="survey-rating-scale"><span>1 · Developing</span><span>5 · Strong</span></div>`;
    },

    renderCardBody(card) {
      const d = this.draft;
      if (card.kind === 'fields') {
        return `<div class="survey-fields">${card.fields.map(f => this.renderField(f)).join('')}</div>`;
      }
      if (card.kind === 'subjects') {
        const a = d.academics;
        return `
          <div class="survey-chip-count">${a.subjects.length} selected</div>
          <div class="subject-check-grid survey-chip-grid">
            ${SUBJECT_OPTIONS.map(sub => {
              const selected = (a.subjects || []).includes(sub);
              return `<button type="button" class="subject-toggle ${selected ? 'is-selected' : ''}" data-subject="${esc(sub)}" aria-pressed="${selected ? 'true' : 'false'}">${esc(sub)}</button>`;
            }).join('')}
          </div>`;
      }
      if (card.kind === 'strength') {
        return this.renderRatingCircles('data-strength-key', card.key, d.strengths[card.key]);
      }
      if (card.kind === 'trait') {
        return this.renderRatingCircles('data-trait-key', card.trait.key, d.traits[card.trait.key] || 3);
      }
      if (card.kind === 'scenario') {
        const sc = card.scenario;
        const chosen = d.scenarios[sc.id];
        return `
          <div class="survey-options">
            ${sc.options.map((opt, optIdx) => {
              const isSel = chosen === opt.key;
              return `
                <button type="button" class="scenario-option ${isSel ? 'is-selected' : ''}" data-accent="${optIdx % 5}" data-sc-id="${esc(sc.id)}" data-sc-key="${esc(opt.key)}" aria-pressed="${isSel ? 'true' : 'false'}">
                  <span class="scenario-letter" aria-hidden="true">${esc(opt.key)}</span>
                  <span class="scenario-label">${esc(opt.label)}</span>
                  <span class="scenario-check" aria-hidden="true">&#10003;</span>
                </button>`;
            }).join('')}
          </div>`;
      }
      if (card.kind === 'coreValues') {
        const v = d.values;
        return `
          <div class="survey-chip-count">${(v.coreValues || []).length} of 3 selected</div>
          <div class="subject-check-grid survey-chip-grid survey-chip-grid-wide">
            ${CORE_VALUES.map(val => {
              const sel = (v.coreValues || []).includes(val);
              return `<button type="button" class="subject-toggle ${sel ? 'is-selected' : ''}" data-value-chip="${esc(val)}" aria-pressed="${sel ? 'true' : 'false'}">${esc(val)}</button>`;
            }).join('')}
          </div>`;
      }
      if (card.kind === 'activities') {
        const v = d.values;
        return `
          <div class="survey-chip-count">${(v.activities || []).length} of 3 selected</div>
          <div class="subject-check-grid survey-chip-grid survey-chip-grid-wide">
            ${WORK_ACTIVITIES.map(opt => {
              const sel = (v.activities || []).includes(opt.key);
              return `<button type="button" class="subject-toggle ${sel ? 'is-selected' : ''}" data-activity-chip="${esc(opt.key)}" aria-pressed="${sel ? 'true' : 'false'}">${esc(opt.label)}</button>`;
            }).join('')}
          </div>`;
      }
      if (card.kind === 'dislikes') {
        const v = d.values;
        return `
          <div class="subject-check-grid survey-chip-grid survey-chip-grid-wide">
            ${DISLIKE_OPTIONS.map(opt => {
              const sel = (v.dislikes || []).includes(opt.key);
              return `<button type="button" class="subject-toggle ${sel ? 'is-selected' : ''}" data-dislike-chip="${esc(opt.key)}" aria-pressed="${sel ? 'true' : 'false'}">${esc(opt.label)}</button>`;
            }).join('')}
          </div>`;
      }
      return '';
    },

    render() {
      const root = document.getElementById('guided-assessment-root');
      if (!root) return;

      const cardIndex = Math.min(this.draft.currentCard, TOTAL_CARDS);
      const isResults = cardIndex >= TOTAL_CARDS;
      document.body.classList.toggle('survey-card-mode', !isResults);
      document.body.classList.toggle('survey-results-mode', isResults);

      const enterClass = this._lastRenderedCard === null || cardIndex === this._lastRenderedCard
        ? ''
        : (cardIndex > this._lastRenderedCard ? 'survey-card-enter-next' : 'survey-card-enter-prev');
      this._lastRenderedCard = cardIndex;
      this._lastRenderedStep = this.draft.currentStep;

      if (isResults) {
        root.innerHTML = `
          <div id="wizard-error-box" role="alert" style="display:none;"></div>
          <div class="charcoal-card survey-results-card ${enterClass}" id="survey-card">
            ${this.renderStep12()}
          </div>`;
        this.bindStepInputs();
        return;
      }

      const card = CARD_DEFS[cardIndex];
      const pct = Math.round(((cardIndex + 1) / TOTAL_CARDS) * 100);
      const isLast = cardIndex === TOTAL_CARDS - 1;

      const resumeHtml = this.showResumeBanner ? `
        <div class="wizard-resume-banner survey-resume" role="region" aria-label="Saved assessment draft">
          <div style="font-size:0.88rem;">Welcome back — resumed at <strong>Card ${cardIndex + 1} of ${TOTAL_CARDS}</strong>.</div>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" onclick="window.UnlostGuidedAssessment.dismissResumeBanner()">Continue</button>
            <button type="button" class="btn btn-ghost btn-sm" onclick="window.UnlostGuidedAssessment.resetAssessment()">Start Fresh</button>
          </div>
        </div>` : '';

      root.innerHTML = `
        ${resumeHtml}
        <div class="survey-deck">
          <div class="survey-ghost survey-ghost-back" aria-hidden="true"></div>
          <div class="survey-ghost survey-ghost-mid" aria-hidden="true"></div>
          <article class="charcoal-card survey-card survey-question-card ${enterClass}" id="survey-card" aria-label="Question card ${cardIndex + 1} of ${TOTAL_CARDS}">
            <header class="survey-card-head">
              <div class="survey-card-meta">
                <span class="survey-card-section">${esc(card.section)}</span>
                <span class="survey-card-count">Card ${cardIndex + 1} of ${TOTAL_CARDS}</span>
              </div>
              <div class="survey-progress-track" aria-hidden="true">
                <div class="survey-progress-fill" style="width:${pct}%;"></div>
              </div>
            </header>
            <div class="survey-card-main">
              <h2 class="survey-question">${esc(card.title)}</h2>
              ${card.subtitle ? `<p class="survey-subtitle">${esc(card.subtitle)}</p>` : ''}
              <div class="survey-card-body">
                ${this.renderCardBody(card)}
              </div>
            </div>
            <div id="wizard-error-box" class="survey-error" role="alert" style="display:none;"></div>
            <footer class="survey-card-nav">
              ${cardIndex > 0
                ? `<button type="button" class="btn btn-outline btn-sm survey-nav-btn" onclick="window.UnlostGuidedAssessment.prevCard()">&larr; Back</button>`
                : '<span class="survey-nav-spacer"></span>'}
              <button type="button" class="survey-save-btn" onclick="window.UnlostGuidedAssessment.saveDraft(true)" aria-label="Save progress">Save</button>
              ${card.step === 11 ? `<button type="button" class="survey-skip-btn" onclick="window.UnlostGuidedAssessment.skipBudgetAndFinish()">Skip</button>` : ''}
              <button type="button" class="btn btn-primary survey-nav-btn survey-next-btn" onclick="window.UnlostGuidedAssessment.nextCard()">${isLast ? 'See My Results &rarr;' : 'Next Card &rarr;'}</button>
            </footer>
            <div class="survey-swipe-hint" aria-hidden="true"><span>&larr;</span> Swipe card &middot; left for next, right to go back <span>&rarr;</span></div>
          </article>
        </div>`;

      this.bindStepInputs();
    },

    dismissResumeBanner() {
      this.showResumeBanner = false;
      this.render();
    },

    skipBudgetAndFinish() {
      this.draft.budget.skipped = true;
      this.finishAssessment();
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
          <div class="detail-subhead">Universities Matched To You (from 125 govt + private)</div>
          <p style="font-size:0.85rem; color:var(--text-muted); margin:0 0 0.6rem;">Tap “Add to compare” on any 2–3 matched colleges, then compare them side by side. <a href="./colleges.html" data-compare-open style="font-weight:700;">Open comparison →</a></p>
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
                  <div style="margin-top:auto;display:flex;gap:0.5rem;flex-wrap:wrap;">
                    <a href="./college-details.html?id=${encodeURIComponent(u.id)}" class="btn btn-outline btn-sm" style="flex:1;justify-content:center;">View University</a>
                    <button type="button" class="btn btn-primary btn-sm" style="flex:1;justify-content:center;" data-compare-college="${esc(u.id)}" onclick="window.UnlostGuidedAssessment.toggleCompareCollege('${esc(u.id)}', this)">Add to compare</button>
                  </div>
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

    toggleCompareCollege(collegeId, btn) {
      const KEY = 'unlost_compare_colleges';
      let ids = [];
      try { ids = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { ids = []; }
      if (ids.includes(collegeId)) {
        ids = ids.filter(x => x !== collegeId);
        if (btn) btn.textContent = 'Add to compare';
      } else {
        if (ids.length >= 3) {
          if (window.UnlostApp) window.UnlostApp.showToast('You can compare up to 3 colleges at a time.');
          return;
        }
        ids.push(collegeId);
        if (btn) btn.textContent = 'Comparing ✓';
      }
      try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch (e) {}
      document.querySelectorAll('[data-compare-open]').forEach(link => {
        link.setAttribute('href', './colleges.html' + (ids.length ? '?compare=' + ids.map(encodeURIComponent).join(',') : ''));
        link.textContent = ids.length ? `Compare ${ids.length} selected college${ids.length > 1 ? 's' : ''} →` : 'Open comparison →';
      });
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
          this.scheduleAutoAdvance();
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
          this.scheduleAutoAdvance();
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
          this.scheduleAutoAdvance();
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
      document.querySelectorAll('[data-activity-chip]').forEach(btn => {
        btn.addEventListener('click', () => {
          const key = btn.getAttribute('data-activity-chip');
          let list = Array.isArray(this.draft.values.activities) ? [...this.draft.values.activities] : [];
          const idx = list.indexOf(key);
          if (idx > -1) list.splice(idx, 1);
          else {
            if (list.length >= 3) list = list.slice(1);
            list.push(key);
          }
          this.draft.values.activities = list;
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

      this.bindCardGestures();
    },

    // Swipeable card deck + press-and-hold option glow.
    // Buttons remain the primary navigation; swipe is an addition.
    bindCardGestures() {
      const card = document.getElementById('survey-card');
      if (!card) return;
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // --- Press-and-hold: glow while thinking, pulse if held ---
      let holdTimer = null;
      let heldEl = null;
      const clearHold = () => {
        if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
        if (heldEl) { heldEl.classList.remove('is-holding', 'is-thinking'); heldEl = null; }
      };
      card.querySelectorAll('.scenario-option, .subject-toggle, .comfort-btn').forEach(el => {
        el.addEventListener('pointerdown', () => {
          clearHold();
          heldEl = el;
          el.classList.add('is-holding');
          holdTimer = setTimeout(() => {
            if (heldEl === el) el.classList.add('is-thinking');
          }, 600);
        });
        ['pointerup', 'pointercancel', 'pointerleave'].forEach(evt =>
          el.addEventListener(evt, clearHold));
      });

      // --- Horizontal swipe with drag-follow ---
      let startX = 0, startY = 0, dx = 0, dy = 0;
      let tracking = false, locked = false, pointerId = null;

      const resetCard = (animate) => {
        card.classList.remove('is-dragging');
        if (animate && !reduced) card.classList.add('is-snapping');
        card.style.transform = '';
        if (animate) setTimeout(() => card.classList.remove('is-snapping'), 380);
      };

      card.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        if (e.target.closest('select, input, textarea')) return;
        startX = e.clientX; startY = e.clientY; dx = 0; dy = 0;
        tracking = true; locked = false; pointerId = e.pointerId;
      });

      card.addEventListener('pointermove', (e) => {
        if (!tracking || e.pointerId !== pointerId) return;
        dx = e.clientX - startX;
        dy = e.clientY - startY;
        if (!locked) {
          // Only capture clearly-horizontal drags; vertical = page scroll.
          if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            locked = true;
            clearHold();
            card.classList.add('is-dragging');
            try { card.setPointerCapture(pointerId); } catch {}
          } else if (Math.abs(dy) > 12) {
            tracking = false;
            return;
          } else {
            return;
          }
        }
        if (!reduced) {
          const move = Math.max(-140, Math.min(140, dx * 0.55));
          const tilt = Math.max(-2.4, Math.min(2.4, dx * 0.018));
          card.style.transform = `translateX(${move}px) rotate(${tilt}deg)`;
        }
      });

      const endSwipe = (e) => {
        if (!tracking || (e && e.pointerId !== pointerId)) return;
        tracking = false;
        if (!locked) return;
        locked = false;
        // A real swipe must not also click the option under the finger.
        this._suppressClickUntil = Date.now() + 350;
        resetCard(true);
        if (dx <= -70) {
          this.nextCard(); // validation + shake handled inside
        } else if (dx >= 70) {
          this.prevCard();
        }
        dx = 0; dy = 0;
      };
      card.addEventListener('pointerup', endSwipe);
      card.addEventListener('pointercancel', endSwipe);

      // Swallow the click that follows a swipe so options don't toggle.
      card.addEventListener('click', (e) => {
        if (Date.now() < this._suppressClickUntil) {
          e.preventDefault();
          e.stopPropagation();
        }
      }, true);
    }
  };

  Wizard._scenarios = ALL_SCENARIOS;
  Wizard._totalCards = TOTAL_CARDS;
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
