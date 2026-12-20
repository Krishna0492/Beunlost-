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
  dislikes?: string[];
  hobbies?: string[];
  strengths: string[];
  skills?: string[];
  workingStyle: string;
  careerAmbition?: string;
  studyHoursPerDay?: number;
  budgetRange?: string;
  needsScholarship?: string;
  class10Percentage?: number | string;
  class11Percentage?: number | string;
  latestScore?: number | string;
  subjectScores?: Record<string, number | string>;
}

export interface CareerRecommendation {
  id: string;
  name: string;
  roadmapId: string;
  matchPercentage: number;
  description: string;
  whyMatch: string;
  whereNotFit: string;
  financialNote?: string;
  requiredEducation: string;
  entranceExams: string[];
  skills: string[];
  institutes: string[];
  officialSource: string;
  officialUrl?: string;
}

export interface SurveyAnalysisResult {
  dominantProfile: string;
  strengths: string[];
  growthAreas: string[];
  avoidedFactors: string[];
  recommendedCareers: CareerRecommendation[];
  disclaimer: string;
}

interface CareerArchetype extends CareerRecommendation {
  tags: string[];
  avoidTags: string[];
  streams: string[];
  styles: string[];
}

const CAREER_ARCHETYPES: CareerArchetype[] = [
  {
    id: 'software-engineer',
    roadmapId: 'roadmap-software-engineer',
    name: 'Software Engineer & Systems Architect',
    matchPercentage: 90,
    description: 'Designs, builds, and scales web platforms, cloud infrastructure, and software products.',
    whyMatch: 'Aligns with quantitative reasoning, structured logic, and building functional digital systems.',
    whereNotFit: 'May feel draining if you dislike extended daily screen time, debugging edge cases, or rapid continuous re-learning.',
    requiredEducation: 'B.Tech / B.E. or B.Sc / BCA in Computer Science + practical engineering portfolio',
    entranceExams: ['JEE Main', 'JEE Advanced', 'BITSAT', 'CUET UG', 'State CETs'],
    skills: ['Python / TypeScript / Java', 'Data Structures & Algorithms', 'System Design', 'Git & Testing'],
    institutes: ['IIT Bombay', 'IIT Delhi', 'IIT Madras', 'IIIT Hyderabad', 'NIT Trichy', 'State Public Engineering Colleges'],
    officialSource: 'JoSAA & NTA — josaa.nic.in',
    officialUrl: 'https://josaa.nic.in',
    tags: ['technology', 'software', 'coding', 'computer science', 'math', 'physics', 'engineering', 'building'],
    avoidTags: ['continuous screen coding', 'desk-bound analytical work'],
    streams: ['pcm', 'science', 'computer'],
    styles: ['analytical', 'systematic', 'structured'],
  },
  {
    id: 'ai-ml-specialist',
    roadmapId: 'roadmap-ai-ml',
    name: 'Artificial Intelligence & Applied ML Specialist',
    matchPercentage: 87,
    description: 'Develops statistical models, computer vision systems, and evaluated machine learning workflows.',
    whyMatch: 'Combines strong mathematical curiosity (linear algebra & probability) with algorithmic experimentation.',
    whereNotFit: 'Not ideal if you dislike abstract math, statistical uncertainty, or long model-evaluation cycles.',
    requiredEducation: 'B.Tech / B.Sc (Hons) in AI, Data Science, Mathematics & Computing, or CS',
    entranceExams: ['JEE Main', 'JEE Advanced', 'ISI / CMI', 'BITSAT', 'IITM BS Qualifier'],
    skills: ['Python', 'Linear Algebra & Probability', 'PyTorch / Scikit-Learn', 'Evaluation Rigor'],
    institutes: ['IIT Hyderabad', 'IISc Bangalore', 'IIT Madras', 'IIIT Hyderabad', 'ISI Kolkata'],
    officialSource: 'National Testing Agency (NTA) — nta.ac.in',
    officialUrl: 'https://nta.ac.in',
    tags: ['ai', 'machine learning', 'mathematics', 'statistics', 'research', 'technology', 'data'],
    avoidTags: ['heavy math & formulas', 'continuous screen coding', 'academic research'],
    streams: ['pcm', 'science'],
    styles: ['analytical', 'research', 'scientific'],
  },
  {
    id: 'data-scientist',
    roadmapId: 'roadmap-data-scientist',
    name: 'Data Science & Quantitative Analyst',
    matchPercentage: 84,
    description: 'Transforms messy operational and scientific datasets into reliable forecasts and evidence-based decisions.',
    whyMatch: 'Pairs structured numerical analysis with communicating real-world insights clearly.',
    whereNotFit: 'May not suit you if you dislike cleaning imperfect spreadsheets/data or prefer physical hands-on creation.',
    requiredEducation: 'B.Tech / B.Sc / B.Stat in Data Science, Economics, Statistics, or Mathematics',
    entranceExams: ['CUET UG', 'ISI Admission Test', 'IITM BS Qualifier', 'JEE Main'],
    skills: ['SQL & Python', 'Probability & Statistics', 'Data Cleaning', 'Evidence Communication'],
    institutes: ['ISI Kolkata / Delhi', 'IIT Madras (BS Data Science)', 'Delhi University', 'IIT Kanpur'],
    officialSource: 'ISI & NTA — isical.ac.in',
    officialUrl: 'https://www.isical.ac.in',
    tags: ['data', 'economics', 'statistics', 'analytics', 'commerce', 'math', 'finance', 'business'],
    avoidTags: ['heavy math & formulas', 'desk-bound analytical work'],
    streams: ['pcm', 'commerce', 'science'],
    styles: ['analytical', 'systematic'],
  },
  {
    id: 'product-designer',
    roadmapId: 'roadmap-product-designer',
    name: 'Product Design & Human-Computer Interaction',
    matchPercentage: 86,
    description: 'Shapes intuitive user flows, interfaces, and accessible digital/physical systems rooted in human behavior.',
    whyMatch: 'Unites visual composition, user empathy, and practical product problem-solving.',
    whereNotFit: 'Not ideal if you want purely deterministic right/wrong answers or dislike iterative critique cycles.',
    requiredEducation: 'B.Des (Bachelor of Design) or Interdisciplinary UX Portfolio Track',
    entranceExams: ['UCEED', 'NID DAT', 'NIFT', 'CEED'],
    skills: ['Information Architecture', 'Figma & Prototyping', 'User Research', 'Accessibility Standards'],
    institutes: ['IDC School of Design (IIT Bombay)', 'NID Ahmedabad', 'IIT Delhi', 'IIITDM Jabalpur'],
    officialSource: 'UCEED Office, IIT Bombay — uceed.iitb.ac.in',
    officialUrl: 'https://uceed.iitb.ac.in',
    tags: ['design', 'art', 'creative', 'psychology', 'media', 'ui', 'ux', 'visual'],
    avoidTags: ['open-ended subjective critique', 'continuous screen coding'],
    streams: ['arts', 'humanities', 'pcm', 'commerce', 'any'],
    styles: ['creative', 'visual', 'people'],
  },
  {
    id: 'neurosurgeon',
    roadmapId: 'roadmap-medicine',
    name: 'Clinical Medicine & Healthcare Specialist',
    matchPercentage: 90,
    description: 'Diagnoses and treats human illnesses through evidence-based clinical practice and hospital care.',
    whyMatch: 'Directly fulfills strong biology aptitude, disciplined long-term study, and hands-on service.',
    whereNotFit: 'Demands 8–11+ years of intense academic commitment, irregular emergency shifts, and comfort with clinical pressure.',
    requiredEducation: 'MBBS (5.5 years) followed by MD/MS residency; allied healthcare alternatives include BPT/B.Pharm/B.Sc Nursing',
    entranceExams: ['NEET UG', 'NEET PG', 'INI-CET'],
    skills: ['Clinical Anatomy & Physiology', 'Diagnostic Reasoning', 'Empathy Under Pressure', 'Stamina'],
    institutes: ['AIIMS New Delhi', 'CMC Vellore', 'JIPMER Puducherry', 'Government Medical Colleges'],
    officialSource: 'National Medical Commission (NMC) — nmc.org.in',
    officialUrl: 'https://www.nmc.org.in',
    tags: ['biology', 'medicine', 'healthcare', 'clinical', 'pcb', 'chemistry', 'helping people'],
    avoidTags: ['long study & clinical years', 'high-pressure emergencies', 'heavy memorization'],
    streams: ['pcb', 'biology', 'science'],
    styles: ['scientific', 'people', 'systematic'],
  },
  {
    id: 'bioinformatician',
    roadmapId: 'roadmap-biotech',
    name: 'Biotechnology & Computational Biology Researcher',
    matchPercentage: 85,
    description: 'Bridges genetics, wet-lab biology, and computation to analyze molecular systems and therapeutics.',
    whyMatch: 'Ideal if you love biological discovery and research without wanting exclusively hospital bedside practice.',
    whereNotFit: 'Research fellowships take patience and postgraduate study (M.Sc/Ph.D.); entry industry roles can start modestly.',
    requiredEducation: 'B.Sc / B.Tech in Biotechnology, Life Sciences, or Bioinformatics + M.Sc / Ph.D.',
    entranceExams: ['IAT (IISER)', 'NEST', 'CUET UG', 'GAT-B', 'GATE'],
    skills: ['Molecular Biology', 'Biostatistics', 'Python / R', 'Scientific Literature Synthesis'],
    institutes: ['IISc Bangalore', 'IISER Pune / Kolkata', 'JNU New Delhi', 'ICT Mumbai'],
    officialSource: 'IISER Admissions & DBT — iiseradmission.in',
    officialUrl: 'https://iiseradmission.in',
    tags: ['biology', 'chemistry', 'research', 'genetics', 'biotech', 'science'],
    avoidTags: ['academic research', 'heavy memorization'],
    streams: ['pcb', 'pcm', 'science'],
    styles: ['scientific', 'analytical', 'research'],
  },
  {
    id: 'investment-banker',
    roadmapId: 'roadmap-finance',
    name: 'Corporate Finance, Valuation & Chartered Accountancy',
    matchPercentage: 88,
    description: 'Analyzes balance sheets, capital allocation, public markets, and financial compliance for organizations.',
    whyMatch: 'Matches comfort with accounting, economics, structured risk analysis, and commercial decisions.',
    whereNotFit: 'Involves demanding deadline periods, audit/spreadsheet repetition, and strict professional exam bottlenecks.',
    requiredEducation: 'B.Com (Hons) / BBA / Economics (Hons) + CA / CFA / MBA Finance',
    entranceExams: ['CUET UG', 'CA Foundation', 'IPMAT', 'CAT'],
    skills: ['Financial Accounting', 'Valuation Modeling', 'Excel & Economics', 'Regulatory Integrity'],
    institutes: ['SRCC Delhi', 'St. Xavier’s Mumbai', 'IIM Indore (IPM)', 'IIM Ahmedabad / Bangalore'],
    officialSource: 'ICAI & SEBI Financial Education — icai.org',
    officialUrl: 'https://www.icai.org',
    tags: ['finance', 'commerce', 'accounting', 'economics', 'business', 'math', 'management'],
    avoidTags: ['heavy math & formulas', 'high-pressure deadlines', 'desk-bound analytical work'],
    streams: ['commerce', 'pcm', 'humanities'],
    styles: ['systematic', 'analytical', 'leadership'],
  },
  {
    id: 'corporate-lawyer',
    roadmapId: 'roadmap-law',
    name: 'Law, Constitutional Advocacy & Regulatory Policy',
    matchPercentage: 87,
    description: 'Interprets statutes, drafts contracts or legal briefs, and defends rights across courts and institutions.',
    whyMatch: 'Fits strengths in critical reading, structured debate, ethics, and persuasive writing.',
    whereNotFit: 'Requires extensive reading of dense legal text and builds slowly in litigation before steady independence.',
    requiredEducation: '5-Year Integrated BA LLB / BBA LLB (Hons) or 3-Year LLB after graduation',
    entranceExams: ['CLAT UG', 'AILET', 'MH CET Law', 'CUET PG Law'],
    skills: ['Legal Reasoning', 'Statutory Reading', 'Structured Writing', 'Argumentation'],
    institutes: ['NLSIU Bengaluru', 'NALSAR Hyderabad', 'NLU Delhi', 'Faculty of Law DU'],
    officialSource: 'Consortium of NLUs — consortiumofnlus.ac.in',
    officialUrl: 'https://consortiumofnlus.ac.in',
    tags: ['law', 'humanities', 'writing', 'debate', 'policy', 'governance', 'commerce', 'reading'],
    avoidTags: ['heavy reading & writing', 'high-pressure arguments'],
    streams: ['arts', 'humanities', 'commerce', 'any'],
    styles: ['social', 'analytical', 'leadership'],
  },
  {
    id: 'civil-servant-ias',
    roadmapId: 'roadmap-civil-services',
    name: 'Public Policy, Governance & Civil Services (UPSC / State PSC)',
    matchPercentage: 85,
    description: 'Administers district programs, economic welfare, and public institutions for civic development.',
    whyMatch: 'Resonates with broad curiosity across society, economics, ethics, and public-service impact.',
    whereNotFit: 'Extremely low selection ratio (<0.2% in UPSC CSE); always pair with a solid parallel degree or career plan.',
    requiredEducation: 'Bachelor’s degree in any discipline + structured parallel skill/PG backup',
    entranceExams: ['CUET UG (for strong UG foundation)', 'UPSC CSE', 'State PSC', 'RBI Grade B'],
    skills: ['Policy Analysis', 'Balanced Essay Writing', 'Economics & Polity', 'Ethical Execution'],
    institutes: ['Delhi University', 'JNU New Delhi', 'Presidency University', 'State Central Universities'],
    officialSource: 'Union Public Service Commission — upsc.gov.in',
    officialUrl: 'https://upsc.gov.in',
    tags: ['government', 'policy', 'humanities', 'history', 'political science', 'economics', 'leadership'],
    avoidTags: ['heavy reading & writing', 'long uncertain exam prep'],
    streams: ['arts', 'humanities', 'commerce', 'pcm', 'pcb'],
    styles: ['social', 'leadership', 'systematic'],
  },
  {
    id: 'clinical-psychologist',
    roadmapId: 'roadmap-psychology',
    name: 'Psychology, Counseling & Behavioral Research',
    matchPercentage: 83,
    description: 'Studies human cognition, adolescent/workplace well-being, and user behavior through research and care.',
    whyMatch: 'Aligns with deep empathy, active listening, and curiosity about why people think and act as they do.',
    whereNotFit: 'Clinical licensing in India (RCI) requires M.A./M.Sc + M.Phil/PsyD; early pay requires patience.',
    requiredEducation: 'B.A. / B.Sc (Hons) Psychology + M.A./M.Sc Clinical or Organizational Psychology',
    entranceExams: ['CUET UG', 'CUET PG', 'NIMHANS / TISS Entrance'],
    skills: ['Empathic Listening', 'Research Methods', 'Psychometric Assessment', 'Ethical Boundaries'],
    institutes: ['Lady Shri Ram College (DU)', 'TISS Mumbai', 'Christ University', 'NIMHANS Bengaluru'],
    officialSource: 'Rehabilitation Council of India & NCERT — rehabcouncil.nic.in',
    officialUrl: 'https://rehabcouncil.nic.in',
    tags: ['psychology', 'humanities', 'biology', 'people', 'counseling', 'research'],
    avoidTags: ['emotional care load', 'academic research'],
    streams: ['arts', 'humanities', 'pcb'],
    styles: ['social', 'people', 'scientific'],
  },
  {
    id: 'entrepreneurship-product',
    roadmapId: 'roadmap-entrepreneurship',
    name: 'Product Management & Entrepreneurship',
    matchPercentage: 82,
    description: 'Identifies unmet user problems, coordinates engineering/design/business trade-offs, and ships solutions.',
    whyMatch: 'Suits curious generalists who enjoy ownership, persuasion, business logic, and cross-team building.',
    whereNotFit: 'Ambiguity and income risk are high when starting out; success depends on real execution over credentials.',
    requiredEducation: 'Any rigorous UG degree (Engineering, Economics, Design, Business) + launched projects',
    entranceExams: ['CUET UG', 'IPMAT', 'JEE Main', 'CAT'],
    skills: ['User Discovery', 'Unit Economics', 'Prioritization', 'Clear Communication'],
    institutes: ['IIM Indore / Rohtak', 'BITS Pilani', 'IITs / NITs', 'Plaksha / Ashoka (with financial aid)'],
    officialSource: 'Startup India Learning Hub — startupindia.gov.in',
    officialUrl: 'https://www.startupindia.gov.in',
    tags: ['entrepreneurship', 'business', 'product', 'design', 'technology', 'leadership', 'media'],
    avoidTags: ['sales & persuasion', 'income uncertainty'],
    streams: ['commerce', 'pcm', 'arts', 'humanities', 'any'],
    styles: ['leadership', 'creative', 'people'],
  },
];

function computeArchetypeScore(archetype: CareerArchetype, data: Partial<StudentSurveyData>): number {
  const stream = (data.academicStream || '').toLowerCase();
  const subjects = (data.favouriteSubjects || []).map((s) => s.toLowerCase());
  const interests = (data.interests || []).map((i) => i.toLowerCase());
  const dislikes = (data.dislikes || []).map((d) => d.toLowerCase());
  const style = (data.workingStyle || '').toLowerCase();
  const hardSubjects = (data.difficultSubjects || []).map((s) => s.toLowerCase());

  let score = 62;

  // Stream alignment
  if (stream) {
    if (archetype.streams.some((st) => st === 'any' || stream.includes(st))) {
      score += 18;
    } else if (stream.includes('pcb') && archetype.id === 'software-engineer') {
      score -= 12;
    } else if ((stream.includes('commerce') || stream.includes('arts')) && (archetype.id === 'neurosurgeon' || archetype.id === 'bioinformatician')) {
      score -= 18;
    }
  }

  // Subject and interest overlap
  const combinedSignals = [...subjects, ...interests];
  combinedSignals.forEach((sig) => {
    if (archetype.tags.some((t) => sig.includes(t) || t.includes(sig))) {
      score += 6;
    }
  });

  // Working style alignment
  if (style && archetype.styles.some((st) => style.includes(st))) {
    score += 7;
  }

  // Penalize areas flagged under dislikes / what to avoid
  dislikes.forEach((dislike) => {
    if (archetype.avoidTags.some((a) => dislike.includes(a) || a.includes(dislike) || dislike.split(/\s+/).some((w) => w.length > 3 && a.includes(w)))) {
      score -= 18;
    }
  });

  // Soft penalty if core subject for this path is marked difficult
  if (hardSubjects.some((h) => h.includes('math')) && ['ai-ml-specialist', 'data-scientist', 'investment-banker'].includes(archetype.id)) {
    score -= 9;
  }
  if (hardSubjects.some((h) => h.includes('bio')) && ['neurosurgeon', 'bioinformatician'].includes(archetype.id)) {
    score -= 14;
  }

  return Math.max(42, Math.min(97, score));
}

/**
 * Analyzes multi-step student survey and generates 3 tailored career recommendations
 * respecting explicit dislikes/avoidances and presenting honest trade-offs.
 */
export function analyzeSurveyAndRecommend(data: Partial<StudentSurveyData>): SurveyAnalysisResult {
  const stream = (data.academicStream || '').toLowerCase();
  const subjects = (data.favouriteSubjects || []).map((s) => s.toLowerCase());
  const interests = (data.interests || []).map((i) => i.toLowerCase());
  const dislikes = (data.dislikes || []).filter(Boolean);
  const style = (data.workingStyle || '').toLowerCase();
  const strengths = data.strengths && data.strengths.length > 0
    ? data.strengths
    : ['Logical reasoning', 'Analytical thinking', 'Problem-solving persistence'];

  const growthAreas = [
    'Verify subject and entrance eligibility rules early on official exam portals',
    'Build 1–2 tangible small projects beyond textbook theory before college applications',
    'Keep a balanced backup pathway alongside highly competitive entrance exams',
  ];

  let dominantProfile = 'Analytical & Systems Problem-Solving';
  if (stream.includes('pcb') || subjects.some((s) => s.includes('bio'))) {
    dominantProfile = 'Life Sciences, Healthcare & Applied Research';
  } else if (stream.includes('commerce') || subjects.some((s) => s.includes('account') || s.includes('econ'))) {
    dominantProfile = 'Commerce, Finance & Strategic Decision-Making';
  } else if (stream.includes('arts') || stream.includes('humanities') || style.includes('creative') || interests.some((i) => i.includes('design') || i.includes('law') || i.includes('psych'))) {
    dominantProfile = 'Design, Law, Policy & Human Behavior';
  }

  const budgetText = (data.budgetRange || '').toLowerCase();
  const needsAidNote = Boolean(data.needsScholarship && String(data.needsScholarship).toLowerCase() !== 'no') ||
    budgetText.includes('under') ||
    budgetText.includes('scholarship');

  const ranked = CAREER_ARCHETYPES
    .map((arch) => {
      const matchPercentage = computeArchetypeScore(arch, data);
      const financialNote = needsAidNote
        ? 'Public central/state universities and need-based schemes (NSP, state scholarships, foundation aid) can lower tuition dramatically — confirm exact fees on college portals.'
        : undefined;
      return {
        id: arch.id,
        name: arch.name,
        roadmapId: arch.roadmapId,
        matchPercentage,
        description: arch.description,
        whyMatch: arch.whyMatch,
        whereNotFit: arch.whereNotFit,
        ...(financialNote ? { financialNote } : {}),
        requiredEducation: arch.requiredEducation,
        entranceExams: arch.entranceExams,
        skills: arch.skills,
        institutes: arch.institutes,
        officialSource: arch.officialSource,
        officialUrl: arch.officialUrl,
      } satisfies CareerRecommendation;
    })
    .sort((a, b) => b.matchPercentage - a.matchPercentage)
    .slice(0, 3);

  return {
    dominantProfile,
    strengths,
    growthAreas,
    avoidedFactors: dislikes,
    recommendedCareers: ranked,
    disclaimer:
      'Exploratory educational guidance only: recommendations reflect your self-reported subjects, interests, and dislikes. UNLOST makes no guarantee of admissions, exam rank, job placement, or salary outcome — always verify official eligibility and fees directly.',
  };
}

const DOMAIN_CATEGORY_ALIASES: Record<string, string> = {
  'software': 'Computer Science',
  'computer science': 'Computer Science',
  'artificial intelligence': 'Computer Science',
  'ai': 'Computer Science',
  'data': 'Computer Science',
  'cyber': 'Computer Science',
  'technology': 'Engineering',
  'engineering': 'Engineering',
  'robotics': 'Engineering',
  'aerospace': 'Engineering',
  'mechanical': 'Engineering',
  'civil engineering': 'Engineering',
  'electronics': 'Engineering',
  'medicine': 'Healthcare',
  'medical': 'Healthcare',
  'health': 'Healthcare',
  'clinical': 'Healthcare',
  'neuro': 'Healthcare',
  'pharma': 'Healthcare',
  'finance': 'Finance',
  'banking': 'Finance',
  'chartered': 'Finance',
  'actuar': 'Finance',
  'business': 'Business',
  'management': 'Business',
  'economics': 'Business',
  'law': 'Law',
  'legal': 'Law',
  'design': 'Design',
  'architecture': 'Design',
  'ux': 'Design',
  'psych': 'Psychology',
  'research': 'Research',
  'science': 'Research',
  'biotech': 'Research',
  'physics': 'Research',
  'government': 'Government',
  'civil service': 'Government',
  'policy': 'Government',
  'media': 'Media',
  'journal': 'Media',
  'film': 'Media',
  'humanities': 'Humanities',
  'history': 'Humanities',
  'social': 'Humanities',
  'education': 'Humanities',
  'entrepreneur': 'Entrepreneurship',
  'founder': 'Entrepreneurship',
  'startup': 'Entrepreneurship',
};

/**
 * Normalizes a career record into crisp student-recognizable domain filters
 * across Engineering, Computer Science, Healthcare, Business, Finance, Law,
 * Design, Psychology, Research, Government, Media, Humanities, and Entrepreneurship.
 */
export function normalizeCareerDomainCategory(item: {
  title?: string;
  category?: string;
  industry?: string;
}): string {
  const title = (item.title || '').toLowerCase();
  const cat = (item.category || '').toLowerCase();
  const ind = (item.industry || '').toLowerCase();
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

  for (const [needle, mapped] of Object.entries(DOMAIN_CATEGORY_ALIASES)) {
    if (text.includes(needle)) return mapped;
  }
  return 'Research';
}

/**
 * Enforces that PDF Career Dossier downloads unlock ONLY after a student
 * selects a career and reviews its detailed roadmap first.
 */
export function canGenerateCareerPdfReport(input: {
  hasSurveyResult: boolean;
  selectedRoadmapId?: string | null;
  reviewedRoadmapIds?: string[];
}): { unlocked: boolean; reason: string; targetHref: string } {
  if (!input.hasSurveyResult) {
    return {
      unlocked: false,
      reason: 'Complete the guided assessment first to unlock your personalized roadmap and PDF dossier.',
      targetHref: './survey.html',
    };
  }
  const targetId = (input.selectedRoadmapId || '').trim();
  if (!targetId) {
    return {
      unlocked: false,
      reason: 'Select a recommended career path and review its full roadmap before generating your PDF report.',
      targetHref: './roadmaps.html',
    };
  }
  const reviewed = Array.isArray(input.reviewedRoadmapIds) ? input.reviewedRoadmapIds : [];
  if (!reviewed.includes(targetId)) {
    return {
      unlocked: false,
      reason: 'Open and confirm your selected roadmap details first — PDF downloads unlock immediately after roadmap review.',
      targetHref: `./roadmap-details.html?id=${encodeURIComponent(targetId)}`,
    };
  }
  return {
    unlocked: true,
    reason: 'Roadmap reviewed. Your complete PDF dossier is ready to download.',
    targetHref: `./roadmap-details.html?id=${encodeURIComponent(targetId)}`,
  };
}

/**
 * Determines Student Dashboard access strictly without faking cloud sync.
 */
export function resolveDashboardAccessState(input: {
  supabaseConfigured: boolean;
  isAuthenticated: boolean;
}): { mode: 'auth-gate' | 'authenticated' | 'setup-required'; showWorkspace: boolean; showGate: boolean } {
  if (!input.supabaseConfigured) {
    return { mode: 'setup-required', showWorkspace: false, showGate: true };
  }
  if (!input.isAuthenticated) {
    return { mode: 'auth-gate', showWorkspace: false, showGate: true };
  }
  return { mode: 'authenticated', showWorkspace: true, showGate: false };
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
 * Builds structured, honest student guidance for UNLOST Guidance Desk queries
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

export interface ScholarshipReadinessInput {
  marksheets: boolean | null;
  bank: boolean | null;
  incomeProof: boolean | null;
  schemeType?: string;
}

export interface ScholarshipReadinessResult {
  status: 'incomplete' | 'all-set' | 'missing-docs';
  showNonItrGuidance: boolean;
  missingSolutions: ('marksheets' | 'bank' | 'incomeProof')[];
  autoFilterNonItr: boolean;
}

/**
 * Evaluates the Smart Interactive Scholarship Readiness Questionnaire.
 * Never shows non-ITR clutter unless the student explicitly answers No to incomeProof.
 */
export function evaluateScholarshipReadiness(
  input: ScholarshipReadinessInput
): ScholarshipReadinessResult {
  const { marksheets, bank, incomeProof } = input;
  const anyAnswered = marksheets !== null || bank !== null || incomeProof !== null;
  const missingSolutions: ('marksheets' | 'bank' | 'incomeProof')[] = [];

  if (marksheets === false) missingSolutions.push('marksheets');
  if (bank === false) missingSolutions.push('bank');
  if (incomeProof === false) missingSolutions.push('incomeProof');

  if (!anyAnswered) {
    return {
      status: 'incomplete',
      showNonItrGuidance: false,
      missingSolutions: [],
      autoFilterNonItr: false,
    };
  }

  if (missingSolutions.length > 0) {
    return {
      status: 'missing-docs',
      showNonItrGuidance: incomeProof === false,
      missingSolutions,
      autoFilterNonItr: incomeProof === false,
    };
  }

  if (marksheets === true && bank === true && incomeProof === true) {
    return {
      status: 'all-set',
      showNonItrGuidance: false,
      missingSolutions: [],
      autoFilterNonItr: false,
    };
  }

  return {
    status: 'incomplete',
    showNonItrGuidance: false,
    missingSolutions: [],
    autoFilterNonItr: false,
  };
}
