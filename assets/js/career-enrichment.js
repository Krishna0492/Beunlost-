/**
 * UNLOST — Complete A–H Career Profile Enrichment Layer
 * Enriches all 30 careers in window.UNLOST_DATA.careers with zero empty sections:
 * A. Introduction (what, why, where used)
 * B. Daily Work (responsibilities, real-world projects, tools & tech, work environment)
 * C. Educational Roadmap (Class 10 -> 11–12 -> UG -> PG -> Exams -> Alternative Pathways)
 * D. Categorized Skills (Technical, Math, Communication, Logical, Creativity, Practical)
 * E. Realistic Salary & Opportunities (Entry, Mid, Experienced, India, International, Govt/Private)
 * F. Career Challenges (Difficulties, Competition, Costs, Hardest Skills, Long-Term Prospects)
 * G. Career Action Plan (Learn First, Projects, Certifications, Internships, Portfolio)
 * H. Further Exploration (Clickable Related Careers, Degrees, Colleges, Exams, Scholarships)
 */

(function () {
  function detectGlassIcon(c) {
    const text = ((c.id || '') + ' ' + (c.title || '') + ' ' + (c.category || '') + ' ' + (c.industry || '')).toLowerCase();
    if (text.includes('ai') || text.includes('machine') || text.includes('data')) return 'ai';
    if (text.includes('software') || text.includes('cyber') || text.includes('cloud')) return 'programming';
    if (text.includes('vlsi') || text.includes('semiconductor') || text.includes('electronics') || text.includes('robotics')) return 'electronics';
    if (text.includes('math') || text.includes('quant') || text.includes('actuar')) return 'mathematics';
    if (text.includes('physic') || text.includes('aerospace')) return 'physics';
    if (text.includes('medic') || text.includes('doctor') || text.includes('neuro') || text.includes('bio') || text.includes('psych')) return 'medicine';
    if (text.includes('chem') || text.includes('environ')) return 'science';
    if (text.includes('research') || text.includes('academ')) return 'research';
    if (text.includes('design') || text.includes('archit') || text.includes('media')) return 'creativity';
    if (text.includes('law') || text.includes('ias') || text.includes('civil') || text.includes('policy')) return 'law';
    if (text.includes('financ') || text.includes('econ') || text.includes('bank') || text.includes('ca') || text.includes('manag') || text.includes('entrep')) return 'business';
    return 'engineering';
  }

  function matchExamIds(c) {
    const exams = window.UNLOST_EXAMS_31 || (window.UNLOST_DATA && window.UNLOST_DATA.entranceExams) || [];
    const examText = ((c.entranceExams || []).join(' ') + ' ' + (c.title || '') + ' ' + (c.category || '')).toLowerCase();
    const matched = [];
    const rules = [
      { id: 'jee-advanced', keys: ['jee advanced', 'iit', 'aerospace', 'semiconductor', 'vlsi', 'robotics', 'software', 'ai', 'physics'] },
      { id: 'jee-main', keys: ['jee main', 'jee', 'b.tech', 'engineering', 'computer', 'electronics', 'cloud', 'cyber'] },
      { id: 'bitsat', keys: ['bitsat', 'b.tech', 'software', 'electronics', 'ai'] },
      { id: 'viteee', keys: ['viteee', 'software', 'engineering', 'cloud', 'cyber'] },
      { id: 'met', keys: ['met', 'manipal', 'engineering'] },
      { id: 'mht-cet', keys: ['mht cet', 'mht-cet', 'engineering'] },
      { id: 'neet-ug', keys: ['neet', 'mbbs', 'medicine', 'doctor', 'physician', 'neuro', 'surgeon'] },
      { id: 'iiser-iat', keys: ['iiser', 'iat', 'physics', 'chemistry', 'bioinformatics', 'environmental', 'research', 'academic', 'mathematics'] },
      { id: 'nest', keys: ['nest', 'niser', 'physics', 'chemistry', 'research', 'bioinformatics'] },
      { id: 'uceed', keys: ['uceed', 'design', 'ui', 'ux', 'product design'] },
      { id: 'nid-dat', keys: ['nid', 'design', 'media', 'creative'] },
      { id: 'clat', keys: ['clat', 'law', 'legal', 'policy'] },
      { id: 'ipmat', keys: ['ipmat', 'management', 'finance', 'business', 'economics', 'entrepreneur'] },
      { id: 'cuet-ug', keys: ['cuet', 'economics', 'psychology', 'social', 'media', 'commerce', 'finance', 'ca', 'chemistry', 'math'] },
      { id: 'cat', keys: ['cat', 'mba', 'management', 'finance', 'investment', 'product', 'entrepreneur'] },
      { id: 'gate', keys: ['gate', 'm.tech', 'psu', 'vlsi', 'aerospace', 'robotics', 'ai', 'data', 'engineering', 'research'] },
      { id: 'upsc-cse', keys: ['upsc', 'ias', 'civil service', 'policy', 'economics'] },
      { id: 'nda-na', keys: ['nda', 'defence', 'aerospace'] }
    ];

    rules.forEach((rule) => {
      if (rule.keys.some((k) => examText.includes(k))) {
        const found = exams.find((e) => e.id === rule.id);
        if (found && !matched.some((m) => m.id === found.id)) {
          matched.push(found);
        }
      }
    });

    if (!matched.length && exams.length) {
      const cuet = exams.find((e) => e.id === 'cuet-ug') || exams[0];
      matched.push(cuet);
    }
    return matched.slice(0, 5);
  }

  function matchColleges(c) {
    const colleges = (window.UNLOST_DATA && window.UNLOST_DATA.colleges) || [];
    const cat = String(c.category || '').toLowerCase();
    const title = String(c.title || '').toLowerCase();
    const matched = colleges.filter((col) => {
      const hay = ((col.name || '') + ' ' + (col.type || '') + ' ' + (col.popularCourses || []).join(' ') + ' ' + (col.examsAccepted || []).join(' ')).toLowerCase();
      if (title.includes('medic') || title.includes('neuro') || title.includes('doctor')) return hay.includes('aiims') || hay.includes('mbbs') || hay.includes('neet');
      if (title.includes('law')) return hay.includes('nlsiu') || hay.includes('law') || hay.includes('clat');
      if (title.includes('design')) return hay.includes('nid') || hay.includes('uceed') || hay.includes('design');
      if (title.includes('archit')) return hay.includes('spa') || hay.includes('arch');
      if (cat.includes('business') || cat.includes('finance') || title.includes('econ')) return hay.includes('iim') || hay.includes('srcc') || hay.includes('economics') || hay.includes('commerce');
      if (cat.includes('science') || cat.includes('research') || title.includes('physic') || title.includes('chem') || title.includes('math')) return hay.includes('iisc') || hay.includes('iiser') || hay.includes('isi') || hay.includes('cmi') || hay.includes('bs');
      return hay.includes('iit') || hay.includes('nit') || hay.includes('iiit') || hay.includes('bits') || hay.includes('b.tech');
    });
    return (matched.length ? matched : colleges).slice(0, 4);
  }

  function matchScholarships(c) {
    const sch = (window.UNLOST_DATA && window.UNLOST_DATA.scholarships) || [];
    const cat = String(c.category || '').toLowerCase();
    const matched = sch.filter((s) => {
      const hay = ((s.name || '') + ' ' + (s.eligibility || '') + ' ' + (s.category || '')).toLowerCase();
      if (cat.includes('science') || cat.includes('research')) return hay.includes('inspire') || hay.includes('kvpy') || hay.includes('nsp') || hay.includes('merit');
      if (cat.includes('technology') || cat.includes('engineering')) return hay.includes('aicte') || hay.includes('pragati') || hay.includes('reliance') || hay.includes('nsp') || hay.includes('pm-usp');
      return true;
    });
    return (matched.length ? matched : sch).slice(0, 3);
  }

  function buildDomainProfile(c) {
    const title = c.title || 'This Career';
    const cat = String(c.category || '');
    const lowerCat = cat.toLowerCase();
    const lowerTitle = title.toLowerCase();
    const isTech = lowerCat.includes('technology') || lowerCat.includes('engineering');
    const isSci = lowerCat.includes('science') || lowerCat.includes('research') || lowerTitle.includes('bio') || lowerTitle.includes('medic') || lowerTitle.includes('neuro');
    const isBiz = lowerCat.includes('business') || lowerCat.includes('finance') || lowerTitle.includes('econ');
    const isMed = lowerTitle.includes('doctor') || lowerTitle.includes('physician') || lowerTitle.includes('neuro') || lowerTitle.includes('medic');
    const isDesign = lowerTitle.includes('design') || lowerTitle.includes('archit') || lowerTitle.includes('media');
    const isLawGov = lowerTitle.includes('law') || lowerTitle.includes('civil') || lowerTitle.includes('ias') || lowerTitle.includes('policy');

    // A. Introduction
    const whyItExists = isMed
      ? `${title} exists to protect human life, diagnose complex clinical conditions accurately, and deliver evidence-based patient care where every decision carries real consequence.`
      : isTech
        ? `${title} exists because modern economies, infrastructure, communication networks, and digital platforms rely on reliable, scalable, and secure engineering systems.`
        : isSci
          ? `${title} exists to expand verified scientific understanding, validate hypotheses through data and experiments, and translate discovery into durable industrial or medical breakthroughs.`
          : isBiz
            ? `${title} exists to allocate capital efficiently, evaluate institutional risk, guide strategy, and ensure organizations operate sustainably in competitive markets.`
            : isDesign
              ? `${title} exists to bridge human psychology, aesthetics, and practical usability so products, spaces, and stories solve real human needs intuitively.`
              : `${title} exists to uphold institutional integrity, solve complex societal problems, and build fair, evidence-led frameworks for citizens and organizations.`;

    const whereUsed = isMed
      ? 'Hospitals (AIIMS, multi-specialty chains, district health centers), clinical research institutes, public health organizations, and medical technology advisory teams.'
      : isTech
        ? 'Global product technology companies, R&D labs, semiconductor/hardware hubs, fintech platforms, aerospace/defence PSUs (ISRO, DRDO), startups, and remote global teams.'
        : isSci
          ? 'National research institutes (IISc, IISERs, CSIR, TIFR, DRDO, ISRO), biotech/pharma R&D divisions, climate labs, quantitative analytics teams, and international universities.'
          : isBiz
            ? 'Investment banks, corporate finance divisions, consulting firms, RBI/SEBI/policy think tanks, venture capital funds, and high-growth operating companies.'
            : isDesign
              ? 'Product design studios, consumer tech companies, urban planning & architectural practices, media houses, and independent creative consultancies.'
              : 'Courts, corporate legal teams, ministries, public policy research institutes, civil administration, educational institutions, and international development bodies.';

    // B. Daily Work
    const dailyProjects = isMed
      ? [
          'Evaluating patient histories, ordering diagnostic imaging/lab panels, and formulating treatment protocols.',
          'Documenting clinical progress, coordinating multidisciplinary surgical or ward care, and auditing patient outcomes.',
          'Reviewing peer-reviewed clinical trials and participating in hospital case conferences.'
        ]
      : isTech
        ? [
            `Designing, implementing, and stress-testing core ${c.industry || 'engineering'} modules with measurable performance benchmarks.`,
            'Conducting code/design reviews, diagnosing root causes of production faults, and writing technical architecture documentation.',
            'Collaborating with product, hardware, or research counterparts to ship reliable releases on realistic timelines.'
          ]
        : isSci
          ? [
              'Formulating testable research hypotheses, designing controlled experiments or mathematical models, and collecting reproducible data.',
              'Running statistical or computational analyses (Python/R/MATLAB) and validating anomalies against published literature.',
              'Drafting technical reports, grant proposals, and peer-reviewed research manuscripts.'
            ]
          : isBiz
            ? [
                'Building financial/economic models, stress-testing market assumptions, and auditing unit economics or balance sheets.',
                'Synthesizing regulatory filings, macroeconomic indicators, and competitor intelligence into executive decision memos.',
                'Presenting structured recommendations to leadership, clients, or investment committees.'
              ]
            : [
                `Executing end-to-end ${c.industry || 'domain'} deliverables from initial discovery research to final stakeholder review.`,
                'Critiquing existing drafts, laws, designs, or policies to uncover blind spots and improve real-world clarity.',
                'Communicating complex trade-offs clearly across diverse teams and decision-makers.'
              ];

    const toolsAndTech = isMed
      ? ['Electronic Health Records (EHR)', 'Diagnostic Imaging Systems (MRI/CT/Ultrasound)', 'PubMed & Evidence-Based Clinical Databases', 'Biostatistics & Clinical Audit Software']
      : isTech
        ? ['Git, Linux & Cloud Tooling', 'Python / C++ / TypeScript (domain-specific stack)', 'Automated Testing, Telemetry & Simulation Suites', 'System Architecture & Design Docs']
        : isSci
          ? ['Python (NumPy, SciPy), R or MATLAB', 'LaTeX & Reference Managers (Zotero)', 'Laboratory Instrumentation / Simulation Environments', 'Statistical & Data Visualization Suites']
          : isBiz
            ? ['Microsoft Excel (Financial Modeling) & SQL', 'Bloomberg / Screener / Regulatory Filings', 'Python/BI Dashboards (Power BI / Tableau)', 'Structured Memo & Valuation Frameworks']
            : isDesign
              ? ['Figma, Prototyping & Design Systems', 'Adobe Creative Cloud / CAD / BIM (role-specific)', 'Usability Testing & User Research Toolkits', 'Accessibility & Visual Typography Standards']
              : ['Legal/Policy Databases (SCC Online, Manupatra, PRS)', 'Structured Analytical Writing & Citation Tools', 'Statistical / Qualitative Research Methods', 'Public Governance & Compliance Frameworks'];

    const workEnvironment = isMed
      ? 'Hospital wards, outpatient clinics, operating theatres, or clinical research labs; structured shifts with high responsibility and on-call duties during training.'
      : isTech
        ? 'Hybrid or studio engineering offices, hardware/cleanroom labs (for ECE/VLSI/Robotics/Aerospace), or remote global product teams; collaborative sprint cycles.'
        : isSci
          ? 'University/national laboratories, computational research centers, and occasional field sites; deep autonomous focus combined with international collaboration.'
          : isBiz
            ? 'Corporate headquarters, financial districts, consulting offices, or hybrid analytics teams; deadline-driven during earnings, deals, or policy cycles.'
            : 'Design studios, courts/chambers, field districts, policy offices, or hybrid collaborative environments blending deep independent work with client/public engagement.';

    // C. Educational Roadmap
    const roadmapByStage = [
      {
        stage: 'Class 10 Foundation',
        detail: `Build strong conceptual clarity in ${(c.schoolSubjects || ['Core School Subjects']).slice(0, 3).join(', ')}. Avoid rote learning—focus on reading comprehension, numerical reasoning, and curiosity-driven mini projects.`
      },
      {
        stage: 'Class 11–12 Stream & Subjects',
        detail: `Recommended subjects: ${(c.schoolSubjects || ['Aligned Stream Subjects']).join(', ')}. Maintain strong board fundamentals (aiming 75%+ to stay eligible across premier national portals).`
      },
      {
        stage: 'Undergraduate Degree',
        detail: `${c.educationLevel || 'Relevant 3–4 year undergraduate degree'}. Core coursework typically covers ${(c.relevantCourses || ['Foundational domain courses']).slice(0, 4).join(', ')}.`
      },
      {
        stage: 'Postgraduate / Specialisation (Optional or Required)',
        detail: (c.requiredEducation && c.requiredEducation.length > 1)
          ? c.requiredEducation.slice(1).join(' | ')
          : `Optional Master's (M.Tech / M.Sc / MBA / LL.M / MD / PhD depending on specialization) for leadership, R&D, or international mobility.`
      },
      {
        stage: 'Alternative & Backup Pathways',
        detail: (c.alternativePathways || []).join(' • ') || 'Portfolio-led transition, state university honors degree + open certifications, or interdisciplinary postgraduate pivot.'
      }
    ];

    // D. Categorized Skills
    const baseSkills = c.importantSkills || [];
    const categorizedSkills = {
      technical: baseSkills.slice(0, 3).length ? baseSkills.slice(0, 3) : ['Core Domain Fundamentals', 'Modern Industry Tools', 'Quality Verification'],
      mathematical: c.mathIntensity === 'high'
        ? ['Calculus, Linear Algebra & Probability', 'Quantitative Modeling & Statistical Inference', 'Algorithmic / Numerical Precision']
        : c.mathIntensity === 'medium'
          ? ['Applied Statistics & Data Interpretation', 'Quantitative Estimation & Financial/Metric Literacy']
          : ['Basic Data Literacy & Logical Numeracy', 'Structured Evidence Evaluation'],
      communication: ['Clear Technical & Executive Writing', 'Structured Presentation & Stakeholder Listening', 'Cross-Disciplinary Collaboration'],
      logical: ['First-Principles Problem Decomposition', 'Root-Cause Analysis & Hypothesis Testing', 'Evaluating Trade-Offs Under Uncertainty'],
      creativity: ['Original Solution Framing', 'Translating User/Societal Needs into Practical Ideas', 'Iterative Prototyping & Continuous Improvement'],
      practical: ['Shipping Real End-to-End Projects', 'Time & Priority Execution Without Hand-Holding', 'Learning Directly from Documentation & Feedback']
    };

    // E. Realistic Compensation & Market Mobility (General Guidance — no promised LPA figures)
    const salaryTiers = isMed
      ? {
          entry: 'General Guidance: Resident stipend or junior medical officer pay scales per Central/State pay commissions or hospital norms; confirm official stipend schedules.',
          mid: 'General Guidance: Progression grows substantially after MD/MS specialization, clinical residency hours, and hospital tier.',
          experienced: 'General Guidance: Senior consultants, super-specialists, and independent practitioners build autonomy over 10+ years.',
          indianMarket: 'Consistent demand across public hospitals, private healthcare networks, and tier-2/3 cities where specialists remain scarce.',
          international: 'High global mobility after clearing licensing exams (USMLE, PLAB/UKMLA, AMC) with significant preparation investment.',
          sectorSplit: 'Both Government (AIIMS, Central/State Health Services, AFMC) and Private/Independent Practice.'
        }
      : isTech
        ? {
            entry: 'General Guidance: Starting pay varies widely across service firms, product startups, and R&D teams; verify real median outcomes on official placement cells.',
            mid: 'General Guidance: Compensation typically rises with verifiable system design ownership, production reliability, and domain specialization.',
            experienced: 'General Guidance: Principal engineers, architects, and technical leads command strong leverage tied to measurable impact.',
            indianMarket: 'Bengaluru, Hyderabad, Pune, NCR, Chennai & remote roles; strong preference for demonstrable project depth over degree name alone.',
            international: 'Strong remote and global mobility for deep systems, security, and applied engineering specialists.',
            sectorSplit: 'Predominantly Private Product & R&D companies, plus Government PSUs (ISRO, DRDO, BARC, C-DAC) via GATE.'
          }
        : isSci
          ? {
              entry: 'General Guidance: Early years typically follow standardized JRF/SRF/PhD fellowships or junior lab analyst bands; check CSIR/UGC/DST stipend notifications.',
              mid: 'General Guidance: Scientist-C/D, Assistant Professor, or industrial R&D roles grow alongside peer-reviewed publications and patents.',
              experienced: 'General Guidance: Principal Scientists, Tenured Faculty, and R&D Directors lead national labs or specialized deep-tech divisions.',
              indianMarket: 'Central institutes (IISc, IISERs, CSIR, ISRO, DAE), pharma/biotech hubs, and deep-tech startups.',
              international: 'Very strong global PhD, postdoc, and industrial R&D pathways in Europe, US, Japan, and Singapore.',
              sectorSplit: 'Balanced between Government Research Institutes/Universities and Private R&D / Deep-Tech.'
            }
          : isBiz
            ? {
                entry: 'General Guidance: Entry roles depend heavily on internship track record, analytical rigor, and college/credential tier rather than degree title alone.',
                mid: 'General Guidance: Progression tracks measurable revenue/analytical ownership, CA/CFA/MBA milestones, and sector depth.',
                experienced: 'General Guidance: Partners, CFOs, Policy Leads, and Founders tie earnings directly to organizational scale and performance.',
                indianMarket: 'Mumbai, Bengaluru, NCR, GIFT City, Hyderabad; high weight on analytical rigor, internships, and credentials.',
                international: 'Global finance and strategy mobility via recognized credentials (CA, CFA, global MBA) and verifiable work.',
                sectorSplit: 'Major Private sector plus prestigious Public institutions (RBI, SEBI, IES, NITI Aayog).'
              }
            : {
                entry: 'General Guidance: Entry compensation differs sharply between Pay-Commission government roles, boutique studios, chambers, and corporate teams.',
                mid: 'General Guidance: Mid-career progression rewards specialized portfolios, client/case ownership, and institutional credibility.',
                experienced: 'General Guidance: Senior partners, design directors, counsel, and senior administrators achieve high autonomy over time.',
                indianMarket: 'Growing demand for high-clarity specialists in metros and national institutions; lower-tier supply is crowded.',
                international: 'Selective global mobility via international master’s degrees, global studios, or multilateral organizations.',
                sectorSplit: isLawGov
                  ? 'Strong blend of Government/Judiciary/Civil Services and Private Advisory/Chambers.'
                  : 'Predominantly Private studios/firms with public-sector & institutional consulting opportunities.'
              };

    // F. Career Challenges
    const challengeDetails = {
      competition: isMed || isLawGov
        ? 'Extremely high entrance selectivity (acceptance rates under 1–5% at top government institutions); requires disciplined multi-year execution and honest Plan B options.'
        : 'High entry-level volume across India; standing out requires verifiable skill depth, internships, and genuine portfolio work rather than degree certificates alone.',
      educationCost: c.affordablePathway !== false
        ? 'Affordable public pathways exist (Central/State universities, IITs/NITs/IISERs/AIIMS/NLUs with fee waivers & NSP/state scholarships), though private colleges can cost INR 10–25+ Lakhs.'
        : 'Private education or international specialization can be capital-intensive (INR 15–60+ Lakhs); prioritize government seats, scholarships, and clear ROI planning.',
      hardestSkills: (c.challenges && c.challenges.length)
        ? c.challenges.join(' • ')
        : 'Maintaining consistent focus through long learning curves, adapting to rapid industry change, and bridging textbook theory with real-world messy problems.',
      longTermOutlook: c.futureDemand || 'Long-term stability favors professionals who combine deep foundational mastery with adaptability to AI-assisted workflows and interdisciplinary problem solving.'
    };

    // G. Career Action Plan
    const actionPlan = {
      learnFirst: `Master the core foundation in ${(c.schoolSubjects || ['core concepts']).slice(0, 2).join(' & ')} and complete at least one structured beginner course from ${(c.learningResources && c.learningResources[0]) ? c.learningResources[0].title : 'NPTEL / MIT OCW / NCERT fundamentals'}.`,
      projects: isTech
        ? 'Build 3 original end-to-end projects (documented cleanly on GitHub with problem statement, architecture diagram, tests, and live demo) instead of copying tutorial clones.'
        : isSci
          ? 'Complete a literature review + reproducible data/lab mini-project, apply for summer fellowships (IASc-INSA-NASI, IISER/IIT internships), and present findings clearly.'
          : isBiz
            ? 'Publish 3 independent company/sector equity or economic research memos with clean Excel models and sensitivity tables.'
            : isDesign
              ? 'Publish 3 case studies showing real user research, wireframes/sketches, iterations, and measurable usability improvements.'
              : 'Produce 3 structured domain artifacts—research essays, moot/case analyses, community initiatives, or shadowed project logs showing verified execution.',
      certifications: isTech
        ? 'Focus on recognized fundamentals only after building projects (e.g., NPTEL honours, Linux/Cloud/Security associate certs, or open-source contributions).'
        : isBiz
          ? 'Consider structured credentials aligned with your track (NISM modules, CFA Level 1 in final year, CA/FRM, or SQL/Power BI proficiency).'
          : 'Prioritize accredited university electives (NPTEL/SWAYAM), national olympiads/competitions, and verified institutional workshops over paid certificate mills.',
      internships: 'Target early micro-internships, faculty research assistantships, or structured summer internships after Year 1–2; reach out with specific work samples rather than generic resumes.',
      portfolioGuide: 'Keep a crisp 1-page resume + public proof-of-work hub (GitHub, Notion/Behance portfolio, published notes, or lab reports) updated every 90 days.'
    };

    return {
      glassIconKey: detectGlassIcon(c),
      whyItExists,
      whereUsed,
      dailyProjects,
      toolsAndTech,
      workEnvironment,
      roadmapByStage,
      categorizedSkills,
      salaryTiers,
      challengeDetails,
      actionPlan,
      linkedExams: matchExamIds(c),
      linkedColleges: matchColleges(c),
      linkedScholarships: matchScholarships(c)
    };
  }

  function enrichAllCareers() {
    if (!window.UNLOST_DATA || !Array.isArray(window.UNLOST_DATA.careers)) return;
    window.UNLOST_DATA.careers.forEach((career) => {
      if (career._enrichedV2) return;
      const profile = buildDomainProfile(career);
      Object.assign(career, profile);
      career._enrichedV2 = true;
    });
  }

  window.UnlostCareerEnricher = {
    enrichAll: enrichAllCareers,
    getEnriched(career) {
      if (!career) return null;
      if (!career._enrichedV2) {
        Object.assign(career, buildDomainProfile(career));
        career._enrichedV2 = true;
      }
      return career;
    }
  };

  enrichAllCareers();
})();
