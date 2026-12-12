/**
 * UNLOST Pure Business Logic & State Calculators
 * Tested via node:test and tsx.
 */

export interface CareerItem {
  id: string;
  title: string;
  category: string;
  industry: string;
  educationLevel: string;
  overview: string;
  whatTheyDo: string[];
  requiredEducation: string[];
  relevantCourses: string[];
  importantSkills: string[];
  entranceExams: string[];
  careerPathways: string[];
  learningResources: { title: string; type: string; url?: string }[];
  relatedCareerIds: string[];
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  phase: string;
  description: string;
  duration: string;
  keyActions: string[];
  completed?: boolean;
}

export interface RoadmapItem {
  id: string;
  careerId: string;
  title: string;
  overview: string;
  milestones: RoadmapMilestone[];
}

export interface AptitudeAnswer {
  questionId: number;
  trait: 'analytical' | 'creative' | 'scientific' | 'social' | 'systematic';
  weight: number;
}

export interface AptitudeResult {
  dominantTrait: string;
  scores: Record<string, number>;
  recommendedCategory: string;
  recommendedCareers: string[];
  disclaimer: string;
}

/**
 * Calculates student aptitude trait scores and mapped career directions
 */
export function calculateCareerAptitudeResult(answers: AptitudeAnswer[]): AptitudeResult {
  const scores: Record<string, number> = {
    analytical: 0,
    creative: 0,
    scientific: 0,
    social: 0,
    systematic: 0,
  };

  answers.forEach((ans) => {
    if (scores[ans.trait] !== undefined) {
      scores[ans.trait] += ans.weight || 1;
    }
  });

  let dominantTrait = 'analytical';
  let maxScore = -1;

  for (const [trait, score] of Object.entries(scores)) {
    if (score > maxScore) {
      maxScore = score;
      dominantTrait = trait;
    }
  }

  const traitCategoryMap: Record<string, { category: string; careers: string[] }> = {
    analytical: {
      category: 'Technology & Software Engineering',
      careers: ['software-engineer', 'data-scientist', 'cybersecurity-analyst'],
    },
    creative: {
      category: 'Design, Media & Innovation',
      careers: ['product-designer', 'ai-ml-specialist', 'software-engineer'],
    },
    scientific: {
      category: 'Medicine, Biology & Pure Sciences',
      careers: ['neurosurgeon', 'bioinformatician', 'aerospace-engineer'],
    },
    social: {
      category: 'Law, Public Administration & Leadership',
      careers: ['corporate-lawyer', 'civil-servant-ias', 'product-designer'],
    },
    systematic: {
      category: 'Finance, Banking & Management',
      careers: ['investment-banker', 'data-scientist', 'corporate-lawyer'],
    },
  };

  const rec = traitCategoryMap[dominantTrait] || traitCategoryMap.analytical;

  return {
    dominantTrait,
    scores,
    recommendedCategory: rec.category,
    recommendedCareers: rec.careers,
    disclaimer: 'These results are exploratory suggestions to help guide your discovery, not a diagnostic or rigid career lock-in.',
  };
}

/**
 * Calculates milestone completion rate and progress metrics
 */
export function calculateRoadmapProgress(
  milestones: { id: string; completed?: boolean }[],
  completedIds: string[] = []
): { completedCount: number; totalCount: number; percentage: number } {
  if (!milestones || milestones.length === 0) {
    return { completedCount: 0, totalCount: 0, percentage: 0 };
  }

  const completedCount = milestones.filter(
    (m) => m.completed || completedIds.includes(m.id)
  ).length;

  const totalCount = milestones.length;
  const percentage = Math.round((completedCount / totalCount) * 100);

  return {
    completedCount,
    totalCount,
    percentage,
  };
}

/**
 * Filters items by query string and category match
 */
export function filterDirectoryItems<T extends { title: string; category?: string; industry?: string; overview?: string }>(
  items: T[],
  query: string,
  categoryFilter?: string
): T[] {
  const cleanQuery = (query || '').toLowerCase().trim();
  const cleanCategory = (categoryFilter || '').toLowerCase().trim();

  return items.filter((item) => {
    const matchesCategory =
      !cleanCategory ||
      cleanCategory === 'all' ||
      (item.category && item.category.toLowerCase() === cleanCategory) ||
      (item.industry && item.industry.toLowerCase() === cleanCategory);

    if (!matchesCategory) return false;

    if (!cleanQuery) return true;

    const matchesTitle = item.title.toLowerCase().includes(cleanQuery);
    const matchesOverview = (item.overview || '').toLowerCase().includes(cleanQuery);

    return matchesTitle || matchesOverview;
  });
}

/**
 * Bookmark toggle state manager
 */
export function toggleSavedItem(
  savedList: string[],
  itemId: string
): { updatedList: string[]; isSaved: boolean } {
  const exists = savedList.includes(itemId);
  if (exists) {
    return {
      updatedList: savedList.filter((id) => id !== itemId),
      isSaved: false,
    };
  } else {
    return {
      updatedList: [...savedList, itemId],
      isSaved: true,
    };
  }
}

export interface StudentSurveyData {
  name: string;
  age?: number | string;
  country?: string;
  state?: string;
  educationLevel: string;
  educationBoard?: string;
  academicStream: string;
  favouriteSubjects: string[];
  difficultSubjects?: string[];
  interests: string[];
  hobbies?: string[];
  strengths: string[];
  skills?: string[];
  workingStyle: string;
  careerAmbition?: string;
  studyHoursPerDay?: number;
  class10Percentage?: number | string;
  class11Percentage?: number | string;
  latestScore?: number | string;
  subjectScores?: Record<string, number | string>;
}

export interface CareerRecommendation {
  id: string;
  name: string;
  matchPercentage: number;
  description: string;
  whyMatch: string;
  requiredEducation: string;
  entranceExams: string[];
  skills: string[];
  institutes: string[];
  officialSource: string;
}

export interface SurveyAnalysisResult {
  dominantProfile: string;
  strengths: string[];
  growthAreas: string[];
  recommendedCareers: CareerRecommendation[];
  disclaimer: string;
}

/**
 * Analyzes multi-step student survey and generates 3 tailored career recommendations
 */
export function analyzeSurveyAndRecommend(data: Partial<StudentSurveyData>): SurveyAnalysisResult {
  const stream = (data.academicStream || '').toLowerCase();
  const subjects = (data.favouriteSubjects || []).map((s) => s.toLowerCase());
  const interests = (data.interests || []).map((i) => i.toLowerCase());
  const style = (data.workingStyle || '').toLowerCase();
  const strengths = data.strengths && data.strengths.length > 0
    ? data.strengths
    : ['Logical reasoning', 'Analytical thinking', 'Problem-solving persistence'];

  const growthAreas = [
    'Deep revision of foundational subjects before advanced topics',
    'Balancing entrance exam preparation with regular school coursework',
    'Developing hands-on project work and portfolio beyond theoretical syllabus',
  ];

  let dominantProfile = 'Analytical & Systems Thinking';
  let recommended: CareerRecommendation[] = [];

  if (stream.includes('pcb') || subjects.some((s) => s.includes('bio'))) {
    dominantProfile = 'Life Sciences & Clinical Medicine';
    recommended = [
      {
        id: 'neurosurgeon',
        name: 'Clinical Medicine & Neurosciences',
        matchPercentage: 94,
        description: 'Diagnoses and treats conditions affecting the nervous system, brain, and spinal column through clinical medicine.',
        whyMatch: 'Matches your interest in biology, patient healthcare impact, and deep scientific inquiry.',
        requiredEducation: 'MBBS (5.5 years) + MS/DNB General Surgery + MCh/DrNB Neurosurgery',
        entranceExams: ['NEET UG', 'NEET PG / INI-CET', 'NEET SS'],
        skills: ['Clinical Diagnosis', 'Surgical Dexterity', 'Emergency Decision Making', 'Patient Empathy'],
        institutes: ['AIIMS New Delhi', 'CMC Vellore', 'JIPMER Puducherry', 'KGMU Lucknow'],
        officialSource: 'National Medical Commission (NMC) — nmc.org.in',
      },
      {
        id: 'bioinformatician',
        name: 'Biotechnology & Computational Biology',
        matchPercentage: 88,
        description: 'Applies computation, machine learning, and statistical genetics to unravel genomic architectures and design novel therapeutics.',
        whyMatch: 'Combines biological curiosity with systematic research and cutting-edge biotechnology.',
        requiredEducation: 'B.Tech / B.Sc in Biotechnology / Bioinformatics followed by M.Tech / M.Sc / Ph.D.',
        entranceExams: ['JEE Main / Advanced', 'CUET UG', 'GATE', 'GAT-B'],
        skills: ['Python / R', 'Genomic Sequence Alignment', 'Molecular Modeling', 'Biostatistics'],
        institutes: ['IISc Bangalore', 'IIT Delhi', 'JNU New Delhi', 'Institute of Chemical Technology (ICT) Mumbai'],
        officialSource: 'Department of Biotechnology (DBT), Govt of India — dbtindia.gov.in',
      },
      {
        id: 'data-scientist',
        name: 'Healthcare Analytics & Data Science',
        matchPercentage: 82,
        description: 'Extracts predictive signals and epidemiology trends from medical imaging, clinical trials, and healthcare datasets.',
        whyMatch: 'Bridges life sciences with analytical methodologies and predictive modeling.',
        requiredEducation: 'B.Sc / B.Tech in Data Science, Statistics, or Computational Biology',
        entranceExams: ['CUET UG', 'JEE Main', 'State CETs'],
        skills: ['Python', 'SQL', 'Biostatistics', 'Epidemiology Modeling'],
        institutes: ['Indian Statistical Institute (ISI)', 'IIT Madras', 'IISc Bangalore'],
        officialSource: 'Indian Council of Medical Research (ICMR) — icmr.nic.in',
      },
    ];
  } else if (stream.includes('commerce') || subjects.some((s) => s.includes('account') || s.includes('econ') || s.includes('business'))) {
    dominantProfile = 'Commerce, Quantitative Finance & Strategy';
    recommended = [
      {
        id: 'investment-banker',
        name: 'Investment Banking & Corporate Finance',
        matchPercentage: 93,
        description: 'Advises corporations and institutions on mergers and acquisitions (M&A), equity underwriting, and valuation modeling.',
        whyMatch: 'Aligns with your numerical aptitude, commerce fundamentals, and strategic market interest.',
        requiredEducation: 'B.Com / BBA / Economics (Hons) followed by MBA in Finance or CFA charter',
        entranceExams: ['CUET UG', 'IPMAT', 'CAT', 'GMAT'],
        skills: ['Financial Modeling (DCF, Multiples)', 'Corporate Valuation', 'Excel Mastery', 'M&A Due Diligence'],
        institutes: ['SRCC Delhi', 'IIM Ahmedabad', 'IIM Bangalore', 'St. Xavier’s College Mumbai'],
        officialSource: 'Securities and Exchange Board of India (SEBI) — sebi.gov.in',
      },
      {
        id: 'corporate-lawyer',
        name: 'Corporate Law & Commercial Governance',
        matchPercentage: 87,
        description: 'Structures commercial agreements, resolves contractual disputes, and ensures regulatory compliance for enterprises.',
        whyMatch: 'Combines commerce acumen with critical statutory interpretation and high-stakes negotiation.',
        requiredEducation: '5-Year Integrated BBA LLB / BA LLB (Hons)',
        entranceExams: ['CLAT UG', 'AILET', 'SLAT'],
        skills: ['Contract Drafting', 'Statutory Interpretation', 'Regulatory Compliance', 'Commercial Negotiation'],
        institutes: ['NLSIU Bengaluru', 'NALSAR Hyderabad', 'WBNUJS Kolkata', 'NLU Delhi'],
        officialSource: 'Consortium of National Law Universities — consortiumofnlus.ac.in',
      },
      {
        id: 'data-scientist',
        name: 'FinTech Analytics & Quantitative Modeling',
        matchPercentage: 81,
        description: 'Applies statistical mathematics and algorithmic trading models to capital markets and risk management.',
        whyMatch: 'Leverages mathematics, commerce principles, and statistical decision-making.',
        requiredEducation: 'B.Sc / B.Com in Financial Technology, Economics or Statistics',
        entranceExams: ['CUET UG', 'State CETs', 'IPMAT'],
        skills: ['Quantitative Modeling', 'Python / R', 'Econometrics', 'Risk Analytics'],
        institutes: ['Delhi School of Economics', 'St. Stephen’s College', 'Loyola College Chennai'],
        officialSource: 'Reserve Bank of India (RBI) Academy — rbi.org.in',
      },
    ];
  } else if (
    stream.includes('arts') ||
    stream.includes('humanities') ||
    style.includes('creative') ||
    interests.some((i) => i === 'art' || i.includes('fine art') || i.includes('visual art') || i.includes('design'))
  ) {
    dominantProfile = 'Creative Innovation, Design & Governance';
    recommended = [
      {
        id: 'product-designer',
        name: 'Product Design & UI/UX Specialist',
        matchPercentage: 95,
        description: 'Shapes user journeys, visual design systems, and frictionless interactions for consumer and enterprise software.',
        whyMatch: 'Integrates creative taste, empathy for users, and visual problem-solving.',
        requiredEducation: 'Bachelor of Design (B.Des) or equivalent degree',
        entranceExams: ['UCEED', 'NID DAT', 'NIFT', 'CEED'],
        skills: ['Figma / Prototyping', 'Design Thinking', 'Visual Hierarchy', 'User Research'],
        institutes: ['National Institute of Design (NID) Ahmedabad', 'IDC School of Design, IIT Bombay', 'IIT Delhi', 'Srishti Institute'],
        officialSource: 'UCEED Office, IIT Bombay — uceed.iitb.ac.in',
      },
      {
        id: 'civil-servant-ias',
        name: 'Public Policy & Civil Services (IAS / IPS / IFS)',
        matchPercentage: 89,
        description: 'Formulates public welfare policies, oversees district administration, and drives socioeconomic governance.',
        whyMatch: 'Resonates with your appreciation for humanities, governance, ethics, and national impact.',
        requiredEducation: 'Bachelor’s degree in any discipline from a recognised university',
        entranceExams: ['UPSC Civil Services Examination (Prelims + Mains + Interview)'],
        skills: ['Public Administration', 'Analytical Writing', 'Ethics & Integrity', 'Crisis Leadership'],
        institutes: ['JNU New Delhi', 'Delhi University (Hindu, Miranda, St. Stephen’s)', 'Presidency University'],
        officialSource: 'Union Public Service Commission (UPSC) — upsc.gov.in',
      },
      {
        id: 'corporate-lawyer',
        name: 'Constitutional & International Law',
        matchPercentage: 84,
        description: 'Champions legal rights, intellectual property, constitutional liberties, and arbitration.',
        whyMatch: 'Builds upon critical essay writing, argumentative logic, and societal awareness.',
        requiredEducation: '5-Year Integrated BA LLB (Hons)',
        entranceExams: ['CLAT UG', 'AILET'],
        skills: ['Constitutional Law', 'Legal Research', 'Moot Court Advocacy', 'Drafting'],
        institutes: ['NLSIU Bengaluru', 'NALSAR Hyderabad', 'NLU Delhi', 'NUJS Kolkata'],
        officialSource: 'Consortium of NLUs — consortiumofnlus.ac.in',
      },
    ];
  } else {
    // Default: Science PCM / Technology / Engineering
    dominantProfile = 'Engineering, Computer Science & Emerging Tech';
    recommended = [
      {
        id: 'software-engineer',
        name: 'Software Engineer & Systems Architect',
        matchPercentage: 96,
        description: 'Designs, builds, and scales cloud systems, web platforms, and software engines powering modern digital infrastructure.',
        whyMatch: 'Directly aligns with your PCM stream, quantitative reasoning, and passion for building functional systems.',
        requiredEducation: 'B.Tech / B.E. in Computer Science, Software Engineering, or related fields',
        entranceExams: ['JEE Main', 'JEE Advanced', 'BITSAT', 'WBJEE', 'MHT CET'],
        skills: ['TypeScript / Python / Java', 'Data Structures & Algorithms', 'System Architecture', 'Git & Cloud Infrastructure'],
        institutes: ['IIT Bombay', 'IIT Delhi', 'IIT Madras', 'BITS Pilani', 'IIIT Hyderabad', 'NIT Trichy'],
        officialSource: 'Joint Seat Allocation Authority (JoSAA) — josaa.nic.in',
      },
      {
        id: 'ai-ml-specialist',
        name: 'Artificial Intelligence & Machine Learning Specialist',
        matchPercentage: 91,
        description: 'Constructs neural networks, multimodal generative algorithms, and statistical models enabling computers to learn and predict.',
        whyMatch: 'Leverages strong mathematical fundamentals, calculus, and programming curiosity.',
        requiredEducation: 'B.Tech in AI / Computer Science / Mathematics & Computing',
        entranceExams: ['JEE Advanced', 'JEE Main', 'BITSAT'],
        skills: ['Python', 'PyTorch / TensorFlow', 'Linear Algebra & Calculus', 'Model Fine-Tuning'],
        institutes: ['IIT Hyderabad', 'IIT Bombay', 'IISc Bangalore', 'IIIT Hyderabad'],
        officialSource: 'National Testing Agency (NTA) — nta.ac.in',
      },
      {
        id: 'product-designer',
        name: 'Product Design & Human-Computer Interaction',
        matchPercentage: 85,
        description: 'Merges technical software architecture with user psychology, wireframes, and design aesthetics.',
        whyMatch: 'Balances technical understanding with creative UI/UX instincts.',
        requiredEducation: 'B.Des / B.Tech with HCI specialization',
        entranceExams: ['UCEED', 'JEE Main Paper 2', 'NID DAT'],
        skills: ['Figma', 'UI/UX Prototyping', 'Component Architecture', 'Usability Testing'],
        institutes: ['IIT Bombay (IDC)', 'IIT Delhi', 'NID Ahmedabad', 'IIITDM Jabalpur'],
        officialSource: 'UCEED — uceed.iitb.ac.in',
      },
    ];
  }

  return {
    dominantProfile,
    strengths,
    growthAreas,
    recommendedCareers: recommended,
    disclaimer: 'These recommendations are based on your self-reported academic stream, performance, and personal interests. They are intended as structured directional guidance, not as a rigid limitation of your potential.',
  };
}

/**
 * Generates an adaptive personal study timetable based on student level and available hours
 */
export function generateStudyTimetable(data: {
  educationLevel?: string;
  studyHoursPerDay?: number;
  stream?: string;
}): {
  dailySchedule: { time: string; activity: string; focus: string }[];
  weeklyTargets: string[];
  revisionStrategy: string;
  mockTestCadence: string;
} {
  const hours = data.studyHoursPerDay || 4;
  const level = (data.educationLevel || 'Class 12').toLowerCase();

  const dailySchedule = [
    {
      time: '06:00 AM – 07:30 AM',
      activity: 'High-Focus Deep Work',
      focus: 'Core conceptual theory & formula derivation (Mathematics / Physics / Accounting)',
    },
    {
      time: '04:30 PM – 06:00 PM',
      activity: 'Active Problem Solving',
      focus: 'Solving 15–20 numerical problems or analytical case exercises without hints',
    },
    {
      time: '07:00 PM – 08:30 PM',
      activity: 'Secondary Subject & Skill Work',
      focus: 'Practical coding, language comprehension, or secondary theory modules',
    },
    {
      time: '09:30 PM – 10:30 PM',
      activity: 'Daily Revision & Error Log',
      focus: 'Review mistake notebook, summarize key theorems, plan next day goals',
    },
  ];

  if (hours <= 3) {
    dailySchedule.splice(2, 1);
  }

  return {
    dailySchedule,
    weeklyTargets: [
      'Complete 1 full chapter syllabus breakdown with formula summaries',
      'Solve 50–75 chapter-end questions graded by difficulty level',
      'Maintain an active Error Log documenting every mistake and solution',
      'Dedicate 3 hours over the weekend to practical skill building (coding/design)',
    ],
    revisionStrategy: 'Follow the 1-3-7-21 Spaced Repetition Protocol: review new topics after 24 hours, 3 days, 1 week, and 3 weeks.',
    mockTestCadence: level.includes('12') || level.includes('gap')
      ? 'One full-length 3-hour timed mock test every Sunday under strict exam conditions, followed by 2 hours of thorough post-test error analysis.'
      : 'Bi-weekly topic-wise sectional tests to build speed, accuracy, and examination composure.',
  };
}

export interface NewYearCountdownState {
  isArrived: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  label: string;
}

/**
 * Computes time remaining until January 1, 2027 (or celebration state once reached)
 */
export function calculateNewYear2027Countdown(
  nowMs: number,
  targetMs: number = Date.UTC(2027, 0, 1, 0, 0, 0)
): NewYearCountdownState {
  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return {
      isArrived: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      label: 'WELCOME TO 2027 — YOUR NEW CHAPTER BEGINS',
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    isArrived: false,
    days,
    hours,
    minutes,
    seconds,
    label: 'COUNTDOWN TO NEW YEAR 2027',
  };
}

/**
 * Calculates local student profile completion percentage across 9 core fields
 */
export function calculateProfileCompletionPercent(profile: Record<string, unknown> | null | undefined): number {
  if (!profile) return 0;
  const fields = [
    profile.fullName,
    profile.educationLevel,
    profile.state,
    profile.city,
    profile.board || profile.graduationDegree,
    profile.stream || profile.preferredDegree,
    profile.familyIncomeRange,
    profile.educationBudget,
    profile.needsScholarship,
  ];
  const filled = fields.filter((v) => v !== null && v !== undefined && String(v).trim().length > 0).length;
  return Math.round((filled / fields.length) * 100);
}

export interface AskUnlostResponse {
  topic: string;
  headline: string;
  summary: string;
  actionSteps: string[];
  recommendedLinks: { label: string; href: string }[];
  disclaimer: string;
}

/**
 * Builds structured, honest student guidance for Ask UNLOST AI queries
 */
export function generateAskUnlostGuidance(
  query: string,
  profile?: { educationLevel?: string; stream?: string; class12Marks?: string; itrStatus?: string }
): AskUnlostResponse {
  const q = (query || '').toLowerCase().trim();
  const contextBits = [
    profile?.educationLevel ? `Stage: ${profile.educationLevel}` : '',
    profile?.stream ? `Stream: ${profile.stream}` : '',
    profile?.class12Marks ? `Class 12: ${profile.class12Marks}` : '',
  ].filter(Boolean);
  const contextLine = contextBits.length ? ` Tailored to your local profile (${contextBits.join(' · ')}).` : '';

  if (q.includes('scholarship') || q.includes('itr') || q.includes('fee') || q.includes('budget') || q.includes('income')) {
    return {
      topic: 'Scholarships & Financial Aid',
      headline: 'Verified Scholarship & Non-ITR Aid Strategy',
      summary:
        'A missing Income Tax Return (ITR) does not disqualify you from major Indian government and foundation scholarships. Most schemes accept a Tehsildar / Revenue Office Income Certificate or a notarized family income affidavit alongside bank statements.' +
        contextLine,
      actionSteps: [
        'Apply for an official State Revenue / Tehsildar Income Certificate through your state e-District portal early.',
        'Register on the National Scholarship Portal (scholarships.gov.in) and check Central Sector Scheme, Post-Matric, and State Merit scholarships.',
        'Explore private foundation aid (Reliance Foundation, FFE, HDFC Parivartan, Tata Trusts) which explicitly support non-ITR households.',
        'Compare total 4-year tuition + hostel cost across public central/state universities before committing to high-fee private options.',
      ],
      recommendedLinks: [
        { label: 'Explore Scholarships Directory', href: './scholarships.html' },
        { label: 'Browse Affordable Colleges', href: './colleges.html' },
      ],
      disclaimer: 'Verify latest eligibility criteria and active application deadlines on official scholarship portals before submitting documents.',
    };
  }

  if (q.includes('b.sc') || q.includes('bsc') || q.includes('b.tech') || q.includes('btech') || q.includes('ai') || q.includes('computer') || q.includes('marks')) {
    return {
      topic: 'Degrees, Marks & Computing Pathways',
      headline: 'Comparing B.Tech CS vs. B.Sc CS & AI (and Flexible Entry Paths)',
      summary:
        'A single board percentage never permanently locks you out of technology or AI. Both B.Tech Computer Science and 3/4-year B.Sc (Hons) Computer Science & AI can lead to strong engineering, research, and postgraduate opportunities when paired with real projects.' +
        contextLine,
      actionSteps: [
        'Compare curriculum depth: look for Data Structures, Algorithms, Linear Algebra, Probability, Databases, and Operating Systems.',
        'Evaluate CUET UG, state CETs, and IIT Madras BS in Data Science & Applications alongside JEE Main so you keep multiple verified options open.',
        'Build 2–3 real, deployed coding or ML projects on GitHub during your first two years—employers value verifiable proof of work.',
        'If choosing a 3-year B.Sc, check NEP 4-year Honours availability or plan for MCA / M.Sc / M.Tech via GATE or NIMCET.',
      ],
      recommendedLinks: [
        { label: 'Software & AI Career Profiles', href: './career-explorer.html' },
        { label: 'Entrance Exams Guide', href: './entrance-exams.html' },
        { label: 'Skills Hub Roadmaps', href: './skill-development.html' },
      ],
      disclaimer: 'Admissions cutoffs and degree structures vary by university; confirm latest eligibility directly on institutional portals.',
    };
  }

  if (q.includes('roadmap') || q.includes('90 days') || q.includes('schedule') || q.includes('plan') || q.includes('exam')) {
    return {
      topic: 'Roadmaps & Execution Plan',
      headline: 'Structured 90-Day Direction & Execution Blueprint',
      summary:
        'Clarity grows from small, consistent execution rather than trying to map out the next decade overnight. Focus your next 90 days on validating your interest, building core fundamentals, and shortlisting realistic institutions.' +
        contextLine,
      actionSteps: [
        'Days 1–30: Complete the Career DNA Assessment and shortlist 2–3 realistic careers plus their required entrance exams.',
        'Days 31–60: Commit 60–90 minutes daily to one foundational subject and one practical skill track from the Skills Hub.',
        'Days 61–90: Shortlist 5–8 colleges across aspirational, realistic, and safe tiers, and prepare your scholarship documentation.',
        'Review your weekly checklist every Sunday in your UNLOST Progress Workspace.',
      ],
      recommendedLinks: [
        { label: 'Open Stage & Career Roadmaps', href: './roadmaps.html' },
        { label: 'Take Career DNA Assessment', href: './survey.html' },
        { label: 'Track Weekly Progress', href: './progress.html' },
      ],
      disclaimer: 'Use this 90-day framework as an adaptable guide tailored to your school/college calendar and exam dates.',
    };
  }

  return {
    topic: 'Career Clarity & Discovery',
    headline: 'Finding Your Practical Next Step in 2027',
    summary:
      'You do not need to feel certain about your entire future today. Start by pairing honest self-reflection (what problems you enjoy solving) with factual degree, college, and skill pathways that keep strong options open.' +
      contextLine,
    actionSteps: [
      'Complete the 6-dimension Career DNA Assessment to uncover indicative career matches without any login barrier.',
      'Explore 3 career profiles in depth—read both their daily work and real challenges before deciding.',
      'Review realistic college, exam, and scholarship pathways that fit your academic stage and family budget.',
      'Save your shortlisted careers and colleges locally so you can return and refine your plan anytime.',
    ],
    recommendedLinks: [
      { label: 'Start Career DNA Assessment', href: './survey.html' },
      { label: 'Explore Career Library', href: './career-explorer.html' },
      { label: 'View 8-Step Guidance Framework', href: './guidance.html' },
    ],
    disclaimer: 'UNLOST provides structured educational guidance to support thoughtful student decisions, not guaranteed outcomes.',
  };
}

export interface AuthValidationResult {
  valid: boolean;
  error?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ALLOWED_INTERNAL_REDIRECTS = new Set([
  'index.html',
  'dashboard.html',
  'profile.html',
  'saved-items.html',
  'progress.html',
  'survey.html',
  'career-explorer.html',
  'career-details.html',
  'colleges.html',
  'college-details.html',
  'scholarships.html',
  'scholarship-details.html',
  'roadmaps.html',
  'roadmap-details.html',
  'entrance-exams.html',
  'exam-details.html',
  'skill-development.html',
  'aptitude-test.html',
  'ask-unlost.html',
  'guidance.html',
  'onboarding.html',
  'settings.html',
]);

/**
 * Validates login email and password fields before calling Supabase
 */
export function validateLoginInput(email: string, password: string): AuthValidationResult {
  const cleanEmail = (email || '').trim();
  const cleanPassword = password || '';

  if (!cleanEmail) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  if (!EMAIL_PATTERN.test(cleanEmail)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (!cleanPassword) {
    return { valid: false, error: 'Please enter your password.' };
  }
  if (cleanPassword.length < 6) {
    return { valid: false, error: 'Password must be at least 6 characters long.' };
  }
  return { valid: true };
}

/**
 * Validates simple registration fields (full name, email, password, confirm password)
 */
export function validateRegisterInput(
  fullName: string,
  email: string,
  password: string,
  confirmPassword: string
): AuthValidationResult {
  const cleanName = (fullName || '').trim();
  const cleanEmail = (email || '').trim();
  const cleanPassword = password || '';
  const cleanConfirm = confirmPassword || '';

  if (cleanName.length < 2) {
    return { valid: false, error: 'Please enter your full name (at least 2 characters).' };
  }
  if (cleanName.length > 100) {
    return { valid: false, error: 'Full name must be 100 characters or fewer.' };
  }
  if (!cleanEmail || !EMAIL_PATTERN.test(cleanEmail)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (cleanPassword.length < 8) {
    return { valid: false, error: 'Password must be at least 8 characters long.' };
  }
  if (!/[A-Za-z]/.test(cleanPassword) || !/[0-9]/.test(cleanPassword)) {
    return { valid: false, error: 'Password must include at least one letter and one number.' };
  }
  if (cleanPassword !== cleanConfirm) {
    return { valid: false, error: 'Passwords do not match. Please re-enter both fields.' };
  }
  return { valid: true };
}

/**
 * Validates new password + confirm password during password reset
 */
export function validateNewPasswordInput(
  password: string,
  confirmPassword: string
): AuthValidationResult {
  const cleanPassword = password || '';
  const cleanConfirm = confirmPassword || '';

  if (cleanPassword.length < 8) {
    return { valid: false, error: 'New password must be at least 8 characters long.' };
  }
  if (!/[A-Za-z]/.test(cleanPassword) || !/[0-9]/.test(cleanPassword)) {
    return { valid: false, error: 'New password must include at least one letter and one number.' };
  }
  if (cleanPassword !== cleanConfirm) {
    return { valid: false, error: 'Passwords do not match.' };
  }
  return { valid: true };
}

/**
 * Sanitizes ?redirect=... values against a strict allowlist of internal HTML pages
 * to prevent open redirect attacks.
 */
export function sanitizeInternalRedirect(
  redirectParam: string | null | undefined,
  fallback: string = './dashboard.html'
): string {
  if (!redirectParam) return fallback;
  const raw = String(redirectParam).trim();
  if (!raw || raw.startsWith('//') || raw.includes('://') || raw.toLowerCase().startsWith('javascript:')) {
    return fallback;
  }

  // Strip optional leading ./ or /
  const stripped = raw.replace(/^\.?\//, '');
  // Split path from optional query string (e.g., career-details.html?id=software-engineer)
  const [pagePart, queryPart] = stripped.split('?');
  if (!pagePart || pagePart.includes('..') || pagePart.includes('/') || pagePart.includes('\\')) {
    return fallback;
  }
  if (!ALLOWED_INTERNAL_REDIRECTS.has(pagePart)) {
    return fallback;
  }

  if (queryPart && /^[a-zA-Z0-9_=&%.-]+$/.test(queryPart)) {
    return `./${pagePart}?${queryPart}`;
  }
  return `./${pagePart}`;
}

/**
 * Translates raw Supabase Auth errors into clear, calm student-facing messages
 */
export function mapSupabaseAuthError(rawMessage: string | null | undefined): string {
  const msg = String(rawMessage || '').trim();
  const lower = msg.toLowerCase();

  if (!msg) {
    return 'Something went wrong while contacting the authentication service. Please try again.';
  }
  if (lower.includes('invalid login credentials') || lower.includes('invalid_credentials')) {
    return 'Incorrect email address or password. Please check your details and try again.';
  }
  if (lower.includes('email not confirmed') || lower.includes('email_not_confirmed')) {
    return 'Your email address is not verified yet. Please check your inbox for the verification link, or request a new one below.';
  }
  if (lower.includes('user already registered') || lower.includes('already been registered') || lower.includes('duplicate')) {
    return 'An account with this email address already exists. Please log in or reset your password.';
  }
  if (lower.includes('provider is not enabled') || lower.includes('unsupported provider')) {
    return 'Google sign-in is not enabled in this Supabase project yet. Please sign in with email and password, or enable the Google provider in your Supabase Auth settings.';
  }
  if (lower.includes('rate limit') || lower.includes('too many requests') || lower.includes('over_email_send_rate_limit')) {
    return 'Too many attempts in a short time. Please wait a minute and try again.';
  }
  if (lower.includes('expired') || lower.includes('invalid_grant') || lower.includes('session_not_found')) {
    return 'Your session or verification link has expired. Please request a fresh link or log in again.';
  }
  if (lower.includes('weak password') || lower.includes('password should be at least')) {
    return 'Please choose a stronger password with at least 8 characters, including letters and numbers.';
  }
  if (lower.includes('failed to fetch') || lower.includes('network')) {
    return 'Unable to reach Supabase right now. Check your internet connection and verify VITE_SUPABASE_URL.';
  }

  return msg;
}

/**
 * Converts Unicode glyphs unsupported by jsPDF's built-in Helvetica font into clean WinAnsi ASCII
 */
export function sanitizePdfAscii(value: unknown): string {
  return String(value ?? '')
    .replace(/\u20B9/g, 'INR ')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2192/g, '->')
    .replace(/[\u2713\u2714]/g, '[OK]')
    .replace(/[\u2715\u2716\u2717]/g, '[X]')
    .replace(/[\u2022\u00B7]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2026/g, '...')
    .replace(/[^\x20-\x7E\n\r\t]/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export interface CollegeFilterCandidate {
  id: string;
  name: string;
  state?: string;
  institutionType?: string;
  entranceExams?: string[];
  tuitionBand?: string;
  hostelAvailable?: boolean;
  financialAidAvailable?: boolean;
}

export function filterCollegesDirectory(
  colleges: CollegeFilterCandidate[],
  filters: {
    institutionType?: 'all' | 'public' | 'private' | 'international';
    exam?: string;
    tuitionBand?: string;
    onlyHostel?: boolean;
    onlyAid?: boolean;
  }
): CollegeFilterCandidate[] {
  return colleges.filter((c) => {
    const t = String(c.institutionType || '').toLowerCase();
    const inst = filters.institutionType || 'all';
    if (inst === 'public' && !(/public|government|central|institute of national|state university|iit|nit|iiit/.test(t) && !/private/.test(t))) {
      return false;
    }
    if (inst === 'private' && !(/private|deemed|autonomous/.test(t) && !/international/.test(t))) {
      return false;
    }
    if (inst === 'international' && !(/international|foreign|global|australia|gift/.test(t) || /international/.test(c.name.toLowerCase()))) {
      return false;
    }

    const exam = (filters.exam || 'all').toLowerCase();
    if (exam !== 'all') {
      const examsText = (c.entranceExams || []).join(' ').toLowerCase();
      if (exam === 'mht-cet' && !/mht-cet|cet|wbjee|kcet|comedk/.test(examsText)) return false;
      else if (exam !== 'mht-cet' && !examsText.includes(exam)) return false;
    }

    if (filters.tuitionBand && filters.tuitionBand !== 'all' && c.tuitionBand !== filters.tuitionBand) return false;
    if (filters.onlyHostel && !c.hostelAvailable) return false;
    if (filters.onlyAid && !c.financialAidAvailable) return false;
    return true;
  });
}

export interface ScholarshipFilterCandidate {
  id: string;
  name: string;
  state?: string;
  maxIncomeLakhs?: number;
  type?: string;
  basis?: string;
  eligibility?: string;
  courses?: string;
  nonItrAccepted?: boolean;
}

export function filterScholarshipsDirectory(
  scholarships: ScholarshipFilterCandidate[],
  filters: {
    incomeCap?: number | null;
    state?: string;
    category?: 'all' | 'open' | 'women' | 'reserved';
    degree?: 'all' | 'engineering' | 'medicine' | 'science' | 'ug' | 'pg';
    onlyNonItr?: boolean;
  }
): ScholarshipFilterCandidate[] {
  return scholarships.filter((s) => {
    if (filters.incomeCap != null && (s.maxIncomeLakhs || 99) < filters.incomeCap) return false;
    if (filters.state && filters.state !== 'all') {
      const st = s.state || 'All India';
      if (st !== filters.state && st !== 'All India') return false;
    }
    if (filters.onlyNonItr && !s.nonItrAccepted) return false;
    const cat = filters.category || 'all';
    const hay = [s.name, s.eligibility, s.courses].join(' ').toLowerCase();
    if (cat === 'women' && !/girl|women|female|pragati|single girl/.test(hay)) return false;
    if (cat === 'reserved' && !/sc|st|obc|minority|ebc|backward|reserved|post-matric/.test(hay)) return false;

    const deg = filters.degree || 'all';
    if (deg === 'engineering' && !/b\.tech|b\.e\.|engineering|technical|computer|technology|all ug|any/.test(hay)) return false;
    if (deg === 'medicine' && !/mbbs|medical|medicine|health|bds|all ug|any/.test(hay)) return false;
    return true;
  });
}

export interface CareerDnaStepDraft {
  name?: string;
  stage?: string;
  stream?: string;
  scenarios?: Record<string, string>;
  fields?: string[];
}

/**
 * Validates required inputs for a given step in the 12-Step Career DNA Assessment
 */
export function validateCareerDnaStep(step: number, draft: CareerDnaStepDraft): { valid: boolean; error?: string } {
  if (step === 1) {
    if (!draft.name || draft.name.trim().length < 2) {
      return { valid: false, error: 'Please enter your name (at least 2 characters) so we can personalise your report.' };
    }
    if (!draft.stage) {
      return { valid: false, error: 'Please select your current academic stage.' };
    }
  }
  if (step === 2 && !draft.stream) {
    return { valid: false, error: 'Please select your current or planned academic stream.' };
  }
  if (step === 5) {
    const s = draft.scenarios || {};
    if (!s.s1 || !s.s2 || !s.s3) {
      return { valid: false, error: 'Please answer all 3 scenarios on this page to continue.' };
    }
  }
  if (step === 6) {
    const s = draft.scenarios || {};
    if (!s.s4 || !s.s5 || !s.s6) {
      return { valid: false, error: 'Please answer all 3 scenarios on this page to continue.' };
    }
  }
  if (step === 9 && (!Array.isArray(draft.fields) || draft.fields.length === 0)) {
    return { valid: false, error: 'Please select at least 1 career field you are curious about.' };
  }
  return { valid: true };
}

/**
 * Computes normalized completion percentage for the 12-Step Career DNA Assessment
 */
export function calculateCareerDnaProgress(currentStep: number, totalSteps: number = 12): number {
  const clamped = Math.max(1, Math.min(totalSteps, Math.round(currentStep)));
  return Math.round((clamped / totalSteps) * 100);
}

export type AuthMascotMood = 'idle' | 'tracking' | 'covering' | 'peeking' | 'happy' | 'concerned';

/**
 * Pure state machine for the interactive student companion on Login/Signup pages.
 */
export function resolveAuthMascotState(input: {
  focusedField: 'none' | 'text' | 'password';
  passwordVisible: boolean;
  hasError?: boolean;
  isSuccessOrReady?: boolean;
  textLength?: number;
}): { mood: AuthMascotMood; gazeOffsetX: number } {
  if (input.hasError) {
    return { mood: 'concerned', gazeOffsetX: 0 };
  }
  if (input.focusedField === 'password') {
    return input.passwordVisible
      ? { mood: 'peeking', gazeOffsetX: 3.5 }
      : { mood: 'covering', gazeOffsetX: 0 };
  }
  if (input.focusedField === 'text') {
    const progress = Math.max(0, Math.min(1, (input.textLength || 0) / 26));
    const gazeOffsetX = Number((-4 + progress * 8.5).toFixed(2));
    return { mood: 'tracking', gazeOffsetX };
  }
  if (input.isSuccessOrReady) {
    return { mood: 'happy', gazeOffsetX: 0 };
  }
  return { mood: 'idle', gazeOffsetX: 0 };
}

export interface SubjectExplorerSummary {
  key: string;
  title: string;
  careerCount: number;
  primaryExam: string;
}

const SUBJECT_SUMMARIES: Record<string, SubjectExplorerSummary> = {
  physics: { key: 'physics', title: 'Physics', careerCount: 3, primaryExam: 'JEE Main & JEE Advanced' },
  chemistry: { key: 'chemistry', title: 'Chemistry', careerCount: 3, primaryExam: 'JEE Main & IAT' },
  mathematics: { key: 'mathematics', title: 'Mathematics', careerCount: 3, primaryExam: 'ISI / CMI / JEE' },
  'computer-science': { key: 'computer-science', title: 'Computer Science', careerCount: 3, primaryExam: 'JEE Main & BITSAT' },
  biology: { key: 'biology', title: 'Biology', careerCount: 3, primaryExam: 'NEET UG' },
  commerce: { key: 'commerce', title: 'Commerce', careerCount: 3, primaryExam: 'CUET UG & CA Foundation' },
  humanities: { key: 'humanities', title: 'Humanities', careerCount: 3, primaryExam: 'CLAT & CUET UG' },
  engineering: { key: 'engineering', title: 'Engineering', careerCount: 3, primaryExam: 'JEE Main & Advanced' },
};

export function getSubjectExplorerSummary(subjectKey: string): SubjectExplorerSummary | null {
  const clean = String(subjectKey || '').trim().toLowerCase();
  return SUBJECT_SUMMARIES[clean] || null;
}




