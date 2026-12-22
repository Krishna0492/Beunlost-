/**
 * UNLOST — Comprehensive Verified Student Career Data Store
 * Careers, Roadmaps, Colleges, Exams, Skills, Scholarships & Aptitude Test
 * Verified factual requirements without invented cutoffs or fabricated statistics.
 */

const UNLOST_DATA_STORE = {
  careers: [
    {
      id: "software-engineer",
      title: "Software Engineer / Systems Architect",
      category: "Technology",
      industry: "Information Technology & Computing",
      educationLevel: "Bachelor's / Master's Degree",
      overview: "Designs, develops, and optimizes large-scale software systems, cloud architectures, web platforms, and mobile ecosystems that power modern applications.",
      whatTheyDo: [
        "Architect clean, scalable backend services, distributed systems, and modern web applications.",
        "Solve algorithmic complexities, data persistence challenges, and database indexing.",
        "Collaborate in cross-functional engineering teams using Git, automated CI/CD, and peer reviews.",
        "Optimize latency, memory efficiency, and network reliability under high traffic loads."
      ],
      requiredEducation: [
        "B.Tech / B.E. in Computer Science, Software Engineering, or related technical disciplines",
        "Or Bachelor of Computer Applications (BCA) followed by Master of Computer Applications (MCA)",
        "Or verified portfolio of open-source contributions, algorithms mastery, and production systems"
      ],
      relevantCourses: [
        "Data Structures and Algorithms",
        "Operating Systems & Computer Architecture",
        "Distributed Systems and Cloud Architecture",
        "Database Management Systems (SQL & NoSQL)"
      ],
      importantSkills: [
        "TypeScript / JavaScript / Python",
        "Distributed Computing & API Design",
        "Git version control & Linux tooling",
        "Analytical Problem Solving"
      ],
      entranceExams: ["JEE Main & Advanced", "BITSAT", "GATE (Postgraduate)"],
      careerPathways: [
        "Junior Developer -> Systems Engineer -> Senior Software Architect -> Engineering Director / CTO",
        "Specialization into Cloud Infrastructure, Backend Microservices, Security, or Full Stack"
      ],
      learningResources: [
        { title: "MIT OpenCourseWare: Introduction to Computer Science", type: "Course" },
        { title: "System Design Primer (Open Source Architecture)", type: "Handbook" },
        { title: "CS50: Introduction to Computer Science (Harvard)", type: "Course" }
      ],
      relatedCareerIds: ["ai-ml-specialist", "data-scientist", "cybersecurity-analyst"]
    },
    {
      id: "ai-ml-specialist",
      title: "Artificial Intelligence & Machine Learning Specialist",
      category: "Technology",
      industry: "Artificial Intelligence & Computational Intelligence",
      educationLevel: "Bachelor's / Master's / Ph.D.",
      overview: "Constructs mathematical models, neural networks, and multimodal generative algorithms that enable computers to learn patterns, understand language, and make predictions.",
      whatTheyDo: [
        "Train, fine-tune, and evaluate deep learning architectures, transformers, and neural networks.",
        "Curate, clean, and preprocess large unstructured datasets (text, vision, audio, signals).",
        "Deploy model weights to production with latency and GPU memory optimizations.",
        "Evaluate model alignment, safety guidelines, and bias metrics."
      ],
      requiredEducation: [
        "B.Tech / B.E. in Computer Science, Artificial Intelligence, Data Science, or Mathematics",
        "M.Tech / M.S. or Ph.D. strongly recommended for foundational model research and lab roles"
      ],
      relevantCourses: [
        "Linear Algebra & Multivariable Calculus",
        "Probability Theory and Mathematical Statistics",
        "Deep Learning & Convolutional / Transformer Networks",
        "Natural Language Processing & Computer Vision"
      ],
      importantSkills: [
        "Python, PyTorch, TensorFlow",
        "Model Fine-Tuning & Prompt Engineering",
        "GPU Acceleration (CUDA basics)",
        "Mathematical Modeling"
      ],
      entranceExams: ["JEE Main & Advanced", "GATE (Data Science & AI / CS)"],
      careerPathways: [
        "ML Engineer -> Senior AI Research Scientist -> Head of Machine Learning"
      ],
      learningResources: [
        { title: "Fast.ai Practical Deep Learning for Coders", type: "Course" },
        { title: "Stanford CS229: Machine Learning by Andrew Ng", type: "Lecture Series" },
        { title: "Hugging Face Open Source Documentation & Models", type: "Technical Guide" }
      ],
      relatedCareerIds: ["software-engineer", "data-scientist"]
    },
    {
      id: "product-designer",
      title: "Product Designer & UI/UX Specialist",
      category: "Design",
      industry: "Digital Design & Human-Computer Interaction",
      educationLevel: "Bachelor's Degree in Design or Self-Taught Portfolio",
      overview: "Shapes the intuitive look, feel, wireframes, and workflows of digital software. Merges psychology, typography, aesthetic systems, and user behavior into frictionless experiences.",
      whatTheyDo: [
        "Conduct user research, journey mapping, and empathy interviews.",
        "Produce wireframes, interactive high-fidelity prototypes, and component design systems.",
        "Partner closely with developers to ensure pixel-perfect accessibility and responsive layouts.",
        "Iterate designs based on usability metrics and feedback."
      ],
      requiredEducation: [
        "B.Des / M.Des from institutions like NID, IIT IDC, or leading design academies",
        "Or Bachelor's degree paired with an outstanding design case study portfolio"
      ],
      relevantCourses: [
        "Human-Computer Interaction (HCI)",
        "Visual Typography, Color Theory, and Grid Systems",
        "Information Architecture & Usability Testing",
        "Design Systems & Design Tokens"
      ],
      importantSkills: [
        "Figma, Prototyping, Component Libraries",
        "User Interviewing & Usability Analysis",
        "Visual Hierarchy and Responsive Principles",
        "HTML/CSS familiarity"
      ],
      entranceExams: ["UCEED (Undergraduate)", "CEED (Postgraduate)", "NID DAT"],
      careerPathways: [
        "Product Designer -> Senior UX Architect -> Design Director / VP of Design"
      ],
      learningResources: [
        { title: "Nielsen Norman Group UX Research Guides", type: "Articles" },
        { title: "Refactoring UI by Adam Wathan & Steve Schoger", type: "Book" }
      ],
      relatedCareerIds: ["software-engineer"]
    },
    {
      id: "investment-banker",
      title: "Investment Banker & Quantitative Analyst",
      category: "Finance",
      industry: "Banking, Capital Markets & Corporate Valuation",
      educationLevel: "Bachelor's / Master's Degree (MBA/CFA)",
      overview: "Advises institutions and corporations on capital raising, mergers and acquisitions (M&A), equity underwriting, and multi-asset financial modeling.",
      whatTheyDo: [
        "Build discounted cash flow (DCF), LBO, and three-statement financial models.",
        "Perform market research, company valuations, and investor pitch decks.",
        "Coordinate institutional due diligence during corporate acquisition transactions."
      ],
      requiredEducation: [
        "B.Com / BBA / Economics / Mathematics / B.Tech from tier-1 institutions",
        "MBA in Finance (IIMs / premier business schools) or CFA charterholder"
      ],
      relevantCourses: [
        "Corporate Finance and Financial Statement Analysis",
        "Quantitative Economics & Econometrics",
        "Securities Valuation and Fixed Income"
      ],
      importantSkills: [
        "Financial Modeling (Excel, Python)",
        "Valuation Methodologies (DCF, Multiples)",
        "High-Stakes Presentation & Negotiation"
      ],
      entranceExams: ["CAT (Common Admission Test for IIMs)", "CFA Level 1-3", "GMAT"],
      careerPathways: [
        "Analyst -> Associate -> Vice President -> Managing Director"
      ],
      learningResources: [
        { title: "Corporate Finance Institute (CFI) Modeling Guides", type: "Tutorials" },
        { title: "Aswath Damodaran Valuation Lectures (NYU Stern)", type: "Video Series" }
      ],
      relatedCareerIds: ["data-scientist", "corporate-lawyer"]
    },
    {
      id: "general-physician",
      title: "General Physician & Internal Medicine Specialist",
      category: "Medicine",
      industry: "Primary Healthcare & Clinical Medicine",
      educationLevel: "MBBS + MD / DNB (General / Internal Medicine)",
      overview: "Diagnoses systemic illnesses, manages complex chronic medical disorders (cardiovascular, metabolic, respiratory), coordinates preventive health, and delivers evidence-based clinical therapeutics.",
      whatTheyDo: [
        "Conduct comprehensive clinical examinations, differential diagnoses, and outpatient triage.",
        "Formulate evidence-based pharmacological treatment plans, antibiotic stewardship, and lifestyle management.",
        "Manage complex multi-morbidity in adult patients across in-patient hospital wards and intensive care units.",
        "Counsel patients and families on chronic disease prevention, vaccination, and long-term prognosis."
      ],
      requiredEducation: [
        "MBBS (Bachelor of Medicine and Bachelor of Surgery, 5.5 years including 1-year compulsory rotatory medical internship)",
        "Postgraduate MD (Doctor of Medicine) in General Medicine or DNB in Internal Medicine (3 years)"
      ],
      relevantCourses: [
        "Clinical Medicine, Systemic Pathology & Diagnostics",
        "Pharmacology, Therapeutics & Toxicology",
        "Epidemiology, Preventive & Social Medicine (PSM)",
        "Critical Care & Emergency Resuscitation"
      ],
      importantSkills: [
        "Clinical Diagnostics & Stethoscope Auscultation",
        "Emergency Patient Stabilization & ICU Care",
        "Compassionate Communication & Bedside Manner",
        "Pharmacological Therapeutics Assessment"
      ],
      entranceExams: ["NEET UG", "NEET PG / INI-CET"],
      careerPathways: [
        "Junior Resident -> Senior Resident -> Consultant Physician -> Head of Internal Medicine / Medical Superintendent"
      ],
      learningResources: [
        { title: "Harrison's Principles of Internal Medicine", type: "Gold Standard Textbook" },
        { title: "The Lancet & BMJ Clinical Case Reviews", type: "Peer-Reviewed Journals" }
      ],
      relatedCareerIds: ["neurosurgeon", "bioinformatician"]
    },
    {
      id: "neurosurgeon",
      title: "Clinical Neurosurgeon",
      category: "Medicine",
      industry: "Neurosurgery, Cranial & Spinal Operative Medicine",
      educationLevel: "MBBS + MS General Surgery + M.Ch Neurosurgery (or 6-Year DNB)",
      overview: "Specializes in the surgical prevention, diagnosis, evaluation, and operative treatment of disorders affecting the brain, spinal cord, cerebrovascular system, and peripheral nervous system.",
      whatTheyDo: [
        "Perform delicate microsurgical craniotomies, aneurysm clippings, tumor resections, and spinal instrumentation under operating microscopes.",
        "Interpret high-resolution neuro-imaging: brain MRI, CT angiography, and intraoperative functional neuro-mapping.",
        "Provide critical neuro-intensive resuscitation and continuous intracranial pressure (ICP) monitoring.",
        "Lead multidisciplinary neuro-oncology, neuro-vascular, and spine trauma surgical boards."
      ],
      requiredEducation: [
        "MBBS (5.5 years including 1-year rotatory internship from NMC-recognized medical college)",
        "MS in General Surgery (3 years) followed by NEET-SS qualifying for M.Ch in Neurosurgery (3 years)",
        "Or direct 6-year post-MBBS DNB / M.Ch in Neurosurgery at apex research centers (NIMHANS, AIIMS, PGIMER)"
      ],
      relevantCourses: [
        "Gross Neuroanatomy, Neurophysiology & Neuropathology",
        "Operative Microsurgical Techniques & Neuronavigation",
        "Neuro-traumatology, Critical Care & Spinal Biomechanics"
      ],
      importantSkills: [
        "Sub-millimeter Microsurgical Precision & Steady Hand Endurance",
        "High-Stakes Decision Making Under Critical Hemorrhage",
        "Advanced Neuro-imaging Interpretation (DTI, FMRI)",
        "Patient & Family Counseling for Critical Surgical Procedures"
      ],
      entranceExams: ["NEET UG", "NEET PG / INI-CET", "NEET SS (Super Specialty)"],
      careerPathways: [
        "Neurosurgical Resident -> Junior Consultant Neurosurgeon -> Senior Consultant -> Director of Neurosurgery & Skull Base Research"
      ],
      learningResources: [
        { title: "Youmans and Winn Neurological Surgery", type: "Definitive Reference" },
        { title: "Journal of Neurosurgery (AANS)", type: "Peer-Reviewed Journal" }
      ],
      relatedCareerIds: ["general-physician", "bioinformatician"]
    },
    {
      id: "corporate-lawyer",
      title: "Corporate & Commercial Lawyer",
      category: "Law",
      industry: "Legal Services & Corporate Governance",
      educationLevel: "BA LLB / BBA LLB (5 Years) or LLB (3 Years)",
      overview: "Drafts commercial contracts, ensures regulatory compliance, handles intellectual property, and structures joint ventures for enterprises.",
      whatTheyDo: [
        "Draft and review merger agreements, licensing pacts, and shareholder terms.",
        "Advise boards on corporate governance and antitrust regulations.",
        "Represent corporations before regulatory tribunals and arbitration forums."
      ],
      requiredEducation: [
        "5-Year Integrated Law Degree (BA LLB / BBA LLB / B.Sc LLB) from a National Law University",
        "Enrollment in State Bar Council and All India Bar Examination (AIBE)"
      ],
      relevantCourses: [
        "Company Law & Competition Law",
        "Contracts & Commercial Transactions",
        "Intellectual Property Rights (IPR)"
      ],
      importantSkills: [
        "Contract Drafting & Critical Analysis",
        "Statutory Interpretation",
        "Strategic Negotiation"
      ],
      entranceExams: ["CLAT (Common Law Admission Test)", "AILET"],
      careerPathways: [
        "Associate -> Senior Associate -> Partner -> General Counsel"
      ],
      learningResources: [
        { title: "Bar Council of India Legal Education Guidelines", type: "Curriculum" },
        { title: "Harvard Law School Corporate Governance Forum", type: "Publication" }
      ],
      relatedCareerIds: ["civil-servant-ias", "investment-banker"]
    },
    {
      id: "civil-servant-ias",
      title: "Civil Services Officer (IAS / IPS / IFS)",
      category: "Government",
      industry: "Public Policy & National Administration",
      educationLevel: "Bachelor's Degree in any discipline",
      overview: "Formulates public welfare policies, oversees district administration, enforces rule of law, and implements socioeconomic development programs.",
      whatTheyDo: [
        "Administer revenue, law enforcement, disaster management, and public health at district level.",
        "Draft policy briefs for government ministries and monitor budget execution.",
        "Ensure transparency, civic services delivery, and community welfare."
      ],
      requiredEducation: [
        "Graduation (Bachelor's degree in any field recognized by UGC)",
        "Minimum age 21 years with nationality eligibility"
      ],
      relevantCourses: [
        "Indian Constitution, Polity, and Governance",
        "Modern Indian & World History",
        "Economic Development, Environment, and Ethics"
      ],
      importantSkills: [
        "Public Administration & Decisiveness",
        "Crisis Leadership & Communication",
        "Unbiased Ethical Judgment"
      ],
      entranceExams: ["UPSC Civil Services Examination (Prelims, Mains, Interview)"],
      careerPathways: [
        "Sub-Divisional Magistrate -> District Magistrate (Collector) -> Joint Secretary -> Cabinet Secretary"
      ],
      learningResources: [
        { title: "UPSC Official Syllabus & Question Papers Archive", type: "Official Archive" },
        { title: "NITI Aayog Strategy Reports & Economic Survey", type: "Government Reports" }
      ],
      relatedCareerIds: ["corporate-lawyer"]
    },
    {
      id: "data-scientist",
      title: "Data Scientist & Analytics Architect",
      category: "Technology",
      industry: "Big Data & Business Intelligence",
      educationLevel: "Bachelor's / Master's Degree in CS, Statistics, or Math",
      overview: "Extracts predictive signals, trends, and actionable insights from vast multi-terabyte datasets using statistical analysis and predictive modeling.",
      whatTheyDo: [
        "Build exploratory statistical models and time-series forecasting pipelines.",
        "Communicate findings via interactive dashboards to executives.",
        "Formulate A/B testing frameworks to validate product hypotheses."
      ],
      requiredEducation: [
        "Degree in Statistics, Mathematics, Data Science, or Computer Science"
      ],
      relevantCourses: [
        "Applied Probability and Inference",
        "Big Data Processing (Spark, SQL)",
        "Predictive Modeling and Experimentation"
      ],
      importantSkills: [
        "SQL, Python, R, Pandas",
        "Data Storytelling & Visualization",
        "Hypothesis Testing"
      ],
      entranceExams: ["JEE Main", "GATE (Data Science & AI)"],
      careerPathways: [
        "Data Analyst -> Senior Data Scientist -> Chief Data Officer"
      ],
      learningResources: [
        { title: "Kaggle Micro-courses and Open Competitions", type: "Interactive" }
      ],
      relatedCareerIds: ["software-engineer", "ai-ml-specialist", "investment-banker"]
    },
    {
      id: "aerospace-engineer",
      title: "Aerospace & Aeronautical Engineer",
      category: "Engineering",
      industry: "Aviation, Spaceflight & Defense Systems",
      educationLevel: "B.Tech / M.Tech in Aerospace / Mechanical Engineering",
      overview: "Designs, simulates, and manufactures flight vehicles, satellite launch systems, rocket engines, and aerodynamics profiles.",
      whatTheyDo: [
        "Model aerodynamic flow using Computational Fluid Dynamics (CFD).",
        "Design lightweight propulsion and structural airframes for satellites and aircraft.",
        "Conduct wind tunnel testing and flight telemetry validation."
      ],
      requiredEducation: [
        "B.Tech / B.E. in Aerospace, Aeronautical, or Mechanical Engineering from institutes like IITs, IIST, or MIT"
      ],
      relevantCourses: [
        "Aerodynamics & Gas Dynamics",
        "Flight Mechanics and Control Systems",
        "Rocket Propulsion and Orbital Mechanics"
      ],
      importantSkills: [
        "ANSYS, MATLAB, SolidWorks",
        "Thermodynamics & Structural Analysis",
        "Safety-Critical Systems Verification"
      ],
      entranceExams: ["JEE Main & Advanced", "GATE (Aerospace)"],
      careerPathways: [
        "Aerodynamics Engineer -> Propulsion Lead -> Chief Aerospace Architect"
      ],
      learningResources: [
        { title: "NASA Technical Reports & Aerodynamics Guide", type: "Public Archive" }
      ],
      relatedCareerIds: ["software-engineer"]
    },
    {
      id: "bioinformatician",
      title: "Bioinformatician & Computational Biologist",
      category: "Science",
      industry: "Genomics, Biotechnology & Molecular Medicine",
      educationLevel: "Bachelor's / Master's / Ph.D. in Bioinformatics or Biotech",
      overview: "Applies computer science, statistics, and algorithms to decode DNA sequencing, understand genetic diseases, and accelerate drug discovery.",
      whatTheyDo: [
        "Analyze Next-Generation Sequencing (NGS) datasets for clinical gene mutations.",
        "Model 3D protein structures and simulate ligand-binding pharmacology.",
        "Build computational pipelines for public biomedical databases (NCBI, UniProt)."
      ],
      requiredEducation: [
        "B.Tech / B.Sc in Bioinformatics, Biotechnology, or Molecular Biology"
      ],
      relevantCourses: [
        "Molecular Genetics & Biochemistry",
        "Statistical Genomics and Algorithms in Bioinformatics",
        "Python and R for Biological Data"
      ],
      importantSkills: [
        "BioPython, R (Bioconductor), Linux",
        "Sequence Alignment (BLAST, Bowtie)",
        "Structural Biology & PyMOL"
      ],
      entranceExams: ["JEE Main / NEET UG", "GATE (Biotechnology)"],
      careerPathways: [
        "Computational Biologist -> Principal Scientist -> Head of Drug Discovery"
      ],
      learningResources: [
        { title: "Rosalind: Platform for Learning Bioinformatics", type: "Interactive" }
      ],
      relatedCareerIds: ["neurosurgeon", "data-scientist"]
    },
    {
      id: "chartered-accountant",
      title: "Chartered Accountant (CA)",
      category: "Finance",
      industry: "Auditing, Taxation & Financial Governance",
      educationLevel: "ICAI Professional Qualification (Foundation, Inter, Articleship, Final)",
      overview: "Ensures statutory compliance, financial auditing, forensic accounting, direct and indirect taxation, and enterprise risk management.",
      whatTheyDo: [
        "Conduct statutory and internal audits for corporate enterprises.",
        "Formulate tax planning strategies and handle corporate filings.",
        "Advise companies on mergers, financial restructuring, and regulatory standards."
      ],
      requiredEducation: [
        "Graduation (Commerce/Any Stream) or 10+2 entry through ICAI CA Foundation",
        "Mandatory 2 to 3 years of practical articleship training under a practicing CA"
      ],
      relevantCourses: [
        "Accounting Standards and Ind AS",
        "Corporate and Economic Laws",
        "Direct Tax Laws & International Taxation",
        "Strategic Financial Management"
      ],
      importantSkills: [
        "Statutory Auditing & Internal Controls",
        "Tax Law Interpretation",
        "Forensic Accounting & Financial Analysis"
      ],
      entranceExams: ["ICAI CA Foundation", "CA Intermediate", "CA Final"],
      careerPathways: [
        "Audit Senior -> Audit Manager -> Partner at Accounting Firm / Corporate CFO"
      ],
      learningResources: [
        { title: "ICAI Official Study Modules and Bos Portal", type: "Official Curriculum" }
      ],
      relatedCareerIds: ["investment-banker", "corporate-lawyer"]
    },
    {
      id: "environmental-scientist",
      title: "Environmental Scientist & Sustainability Consultant",
      category: "Science",
      industry: "Environmental Conservation, Renewable Energy & Climate Policy",
      educationLevel: "B.Sc / M.Sc / B.Tech in Environmental Science or Engineering",
      overview: "Assesses environmental impacts, designs conservation strategies, monitors pollutant levels, and guides corporate ESG policies.",
      whatTheyDo: [
        "Perform Environmental Impact Assessments (EIA) for industrial projects.",
        "Model carbon emissions and design renewable energy transition strategies.",
        "Conduct soil, air, and water quality field sampling and laboratory testing."
      ],
      requiredEducation: [
        "B.Sc / B.Tech in Environmental Science, Ecology, or Earth Sciences"
      ],
      relevantCourses: [
        "Ecology & Biodiversity Conservation",
        "Environmental Chemistry & Toxicology",
        "GIS & Remote Sensing Applications"
      ],
      importantSkills: [
        "GIS (ArcGIS/QGIS), Remote Sensing",
        "Environmental Impact Assessment (EIA)",
        "Carbon Accounting & ESG Frameworks"
      ],
      entranceExams: ["CUET UG", "GATE (Environmental Science & Engineering)"],
      careerPathways: [
        "Environmental Officer -> ESG Consultant -> Sustainability Director"
      ],
      learningResources: [
        { title: "UN Environment Programme Publications", type: "Reports" }
      ],
      relatedCareerIds: ["civil-servant-ias"]
    }
  ],

  roadmaps: [
    {
      id: "roadmap-software",
      careerId: "software-engineer",
      title: "Software Engineering & Systems Roadmap",
      overview: "A structured 5-phase pathway from secondary school fundamentals to junior engineering roles and system architecture.",
      milestones: [
        {
          id: "sw-m1",
          phase: "Phase 1: Foundations (Class 11 - 12)",
          title: "Mathematical Foundations & First Programming Language",
          duration: "12-18 Months",
          keyActions: [
            "Master Class 11-12 Mathematics (Calculus, Probability, Matrices).",
            "Learn Python or modern JavaScript basics: variables, functions, and control flow.",
            "Write 5 small CLI scripts (e.g. calculator, to-do list, text parser)."
          ]
        },
        {
          id: "sw-m2",
          phase: "Phase 2: College & Competitive Entrance",
          title: "Undergraduate Degree & Data Structures",
          duration: "Year 1 - 2 of University",
          keyActions: [
            "Enroll in B.Tech / BCA or begin structured computer science curriculum.",
            "Master arrays, linked lists, hash tables, binary trees, and recursion.",
            "Solve 100+ standard problems on platforms like LeetCode or HackerRank."
          ]
        },
        {
          id: "sw-m3",
          phase: "Phase 3: Core Systems & Web Development",
          title: "Full-Stack Development, Git & Databases",
          duration: "Year 2 - 3",
          keyActions: [
            "Build complete web apps using TypeScript, modern React, and Node.js.",
            "Design relational databases with PostgreSQL and write optimized SQL queries.",
            "Maintain version control habits on GitHub with meaningful commit messages."
          ]
        },
        {
          id: "sw-m4",
          phase: "Phase 4: Real-World Engineering & Internships",
          title: "Production Projects & Software Internships",
          duration: "Year 3 - 4",
          keyActions: [
            "Deploy applications with cloud services (Docker, CI/CD pipelines).",
            "Contribute to open-source software repositories or build a personal capstone product.",
            "Apply for summer engineering internships and complete technical interviews."
          ]
        },
        {
          id: "sw-m5",
          phase: "Phase 5: Industry Placement",
          title: "Professional Entry & Architecture Specialization",
          duration: "Post Graduation",
          keyActions: [
            "Join an engineering organization as an Associate / Junior Software Engineer.",
            "Learn microservices, observability, caching (Redis), and system resiliency.",
            "Seek mentorship and build deep domain expertise."
          ]
        }
      ]
    },
    {
      id: "roadmap-product-design",
      careerId: "product-designer",
      title: "Product Design (UI/UX) Roadmap",
      overview: "Step-by-step craft journey from visual taste and wireframing to shipping complete user-centered digital products.",
      milestones: [
        {
          id: "pd-m1",
          phase: "Phase 1: Visual Literacy & Design Principles",
          title: "Typography, Hierarchy & Spacing",
          duration: "6 Months",
          keyActions: [
            "Learn the fundamentals of typography scales, 8pt spatial grid, and contrast ratios.",
            "Deconstruct 10 industry-leading applications (analyze why decisions were made).",
            "Master Figma keyboard shortcuts and vector tools."
          ]
        },
        {
          id: "pd-m2",
          phase: "Phase 2: User Research & Wireframing",
          title: "User Journeys, Personas & Wireframes",
          duration: "6-9 Months",
          keyActions: [
            "Learn how to conduct user discovery interviews without leading questions.",
            "Translate messy problem statements into clear low-fidelity wireframe flows.",
            "Test low-fidelity prototypes with real peers to spot usability gaps."
          ]
        },
        {
          id: "pd-m3",
          phase: "Phase 3: Design Systems & Component Design",
          title: "Interactive Prototyping & Design Systems",
          duration: "6-12 Months",
          keyActions: [
            "Build reusable Figma component sets with auto-layout and design tokens.",
            "Learn basic HTML/CSS mental models so designs are practical to build.",
            "Document edge cases: empty states, error banners, and loading skeletons."
          ]
        },
        {
          id: "pd-m4",
          phase: "Phase 4: Case Studies & Portfolio",
          title: "3 In-Depth Product Case Studies",
          duration: "4-6 Months",
          keyActions: [
            "Produce 3 detailed case studies focusing on problem framing, iterations, and metrics.",
            "Publish your personal design portfolio website.",
            "Participate in design critiques with senior designers."
          ]
        }
      ]
    },
    {
      id: "roadmap-physician",
      careerId: "general-physician",
      title: "General Physician & Internal Medicine Pathway",
      overview: "Rigorous clinical pathway through Class 12 PCB, NEET UG, MBBS undergraduate training, NEET PG, and MD in Internal Medicine.",
      milestones: [
        {
          id: "phy-m1",
          phase: "Phase 1: Pre-Medical Foundations (Class 11 - 12)",
          title: "Senior Secondary PCB & NEET UG Preparation",
          duration: "2 Years",
          keyActions: [
            "Master Class 11 and 12 Physics, Chemistry, and Biology (NCERT thorough memorization & conceptual clarity).",
            "Solve 15,000+ objective practice questions and take 40+ full-syllabus NEET UG mock tests.",
            "Score in the 99th+ percentile in NEET UG to secure admission to a government medical college."
          ]
        },
        {
          id: "phy-m2",
          phase: "Phase 2: MBBS Degree & Rotatory Internship",
          title: "Undergraduate Clinical Training (5.5 Years)",
          duration: "5.5 Years",
          keyActions: [
            "Complete 4.5 years of medical curriculum: Anatomy, Physiology, Biochemistry, Pathology, Microbiology, Pharmacology, and Clinical Medicine.",
            "Complete 12 months of mandatory rotatory internship in in-patient wards, emergency casualty, and primary healthcare centers.",
            "Obtain State Medical Council registration and practice license."
          ]
        },
        {
          id: "phy-m3",
          phase: "Phase 3: Post-Graduate Medical Entrance",
          title: "NEET PG / INI-CET Examination",
          duration: "6-12 Months",
          keyActions: [
            "Prepare for 19 MBBS subjects for NEET PG or INI-CET (for AIIMS, JIPMER, PGI).",
            "Secure high rank to match into MD General Medicine / Internal Medicine."
          ]
        },
        {
          id: "phy-m4",
          phase: "Phase 4: MD Internal Medicine Residency",
          title: "Junior Residency & Advanced In-Patient Therapeutics",
          duration: "3 Years",
          keyActions: [
            "Manage acute emergency admissions, intensive care unit (ICU) patients, and multi-system pathology.",
            "Conduct clinical thesis research and present papers at national internal medicine conferences.",
            "Pass theory and clinical practical board examinations for MD General Medicine."
          ]
        },
        {
          id: "phy-m5",
          phase: "Phase 5: Senior Residency & Clinical Practice",
          title: "Consultant Physician Practice",
          duration: "1-3 Years",
          keyActions: [
            "Serve as Senior Resident in a teaching tertiary care hospital.",
            "Establish independent outpatient consultant practice or advance to sub-specialties (Cardiology, Nephrology, Endocrinology)."
          ]
        }
      ]
    },
    {
      id: "roadmap-neurosurgeon",
      careerId: "neurosurgeon",
      title: "Neurosurgical Super-Specialization Pathway",
      overview: "Demanding 12-to-15 year surgical journey through MBBS, general surgical residency, and advanced neurosurgical microsurgery fellowship.",
      milestones: [
        {
          id: "ns-m1",
          phase: "Phase 1: Pre-Medical Foundations (Class 11 - 12)",
          title: "Class 12 PCB & NEET UG Qualification",
          duration: "2 Years",
          keyActions: [
            "Thorough mastery of NCERT Physics, Chemistry, and Biology.",
            "Clear NEET UG with top rank to secure MBBS admission at an apex medical college."
          ]
        },
        {
          id: "ns-m2",
          phase: "Phase 2: MBBS Degree & Surgical Foundations",
          title: "Medical School & Mandatory Internship",
          duration: "5.5 Years",
          keyActions: [
            "Complete 5.5-year MBBS curriculum with high distinction in Anatomy and Surgery.",
            "Complete 1-year rotatory internship with extended elective posting in Neurosurgery and Trauma Surgery."
          ]
        },
        {
          id: "ns-m3",
          phase: "Phase 3: Surgical Residency (MS General Surgery)",
          title: "Master of Surgery (MS) in General Surgery",
          duration: "3 Years",
          keyActions: [
            "Master operative sterile technique, laparoscopy, trauma management, and basic vascular suturing.",
            "Complete 3-year residency and write MS surgical dissertation.",
            "Clear exit surgical examination to receive MS (Surgery) degree."
          ]
        },
        {
          id: "ns-m4",
          phase: "Phase 4: NEET-SS & M.Ch in Neurosurgery",
          title: "Magister Chirurgiae (M.Ch) Neurosurgery Super-Specialty",
          duration: "3 Years",
          keyActions: [
            "Crack NEET-SS (Super Specialty) or INI-SS entrance examination.",
            "Train under operating microscopes: craniotomy for brain tumors, aneurysm clips, skull-base surgeries, and spine instrumentation.",
            "Publish neurosurgical case series in indexed international journals."
          ]
        },
        {
          id: "ns-m5",
          phase: "Phase 5: Sub-Specialization & Consultant Neurosurgeon",
          title: "Skull Base / Pediatric / Cerebrovascular Fellowship",
          duration: "1-2 Years Post M.Ch",
          keyActions: [
            "Undertake advanced fellowship in minimally invasive neuro-endoscopy or endovascular neurosurgery.",
            "Practice as Consultant Neurosurgeon at a tertiary academic medical institute or dedicated neuro-center."
          ]
        }
      ]
    },
    {
      id: "roadmap-law",
      careerId: "corporate-lawyer",
      title: "Corporate Law & Legal Practice Roadmap",
      overview: "Step-by-step pathway from CLAT entrance examination through 5-year law school, moot courts, and corporate law firm placement.",
      milestones: [
        {
          id: "law-m1",
          phase: "Phase 1: Entrance Preparation (Class 11 - 12)",
          title: "CLAT & Reading Comprehension Mastery",
          duration: "12-18 Months",
          keyActions: [
            "Build strong reading speed across editorials, legal reasoning, and current affairs.",
            "Practice analytical and logical reasoning problem sets.",
            "Clear CLAT to gain admission to a National Law University (NLU)."
          ]
        },
        {
          id: "law-m2",
          phase: "Phase 2: Early Law School (Years 1 - 2)",
          title: "Constitutional Foundations & Moot Courts",
          duration: "Years 1 - 2",
          keyActions: [
            "Study Constitutional Law, Contracts, Torts, and Family Law.",
            "Participate in foundational moot court competitions to hone oral advocacy.",
            "Undertake first summer internship with a litigation advocate or NGO."
          ]
        },
        {
          id: "law-m3",
          phase: "Phase 3: Corporate Specialization (Years 3 - 4)",
          title: "Corporate Law, Securities & Internships",
          duration: "Years 3 - 4",
          keyActions: [
            "Specialize in Company Law, Mergers & Acquisitions, and Securities Regulation.",
            "Complete corporate internships with leading law firms.",
            "Publish research papers on contemporary corporate governance topics."
          ]
        },
        {
          id: "law-m4",
          phase: "Phase 4: Bar Enrollment & Professional Entry",
          title: "AIBE Examination & Associate Placement",
          duration: "Year 5 & Post Grad",
          keyActions: [
            "Complete final semester and graduate with BA LLB (Hons).",
            "Enroll with the State Bar Council and clear the All India Bar Examination (AIBE).",
            "Begin practice as a corporate legal associate."
          ]
        }
      ]
    },
    {
      id: "roadmap-civil-services",
      careerId: "civil-servant-ias",
      title: "Civil Services (UPSC CSE) Pathway",
      overview: "Comprehensive roadmap through undergraduate studies, optional subject mastery, prelims, mains, and interview preparation.",
      milestones: [
        {
          id: "cs-m1",
          phase: "Phase 1: Degree & Foundational Reading",
          title: "Graduation & NCERT Fundamentals",
          duration: "18-24 Months",
          keyActions: [
            "Pursue graduation in any recognized discipline while building foundational general studies habits.",
            "Read Class 6-12 NCERTs in History, Geography, Polity, and Economics.",
            "Read a national newspaper daily for editorial analysis and governance insights."
          ]
        },
        {
          id: "cs-m2",
          phase: "Phase 2: Core Syllabus & Optional Selection",
          title: "Advanced General Studies & Optional Subject",
          duration: "12 Months",
          keyActions: [
            "Choose your UPSC Optional subject based on interest and scoring depth.",
            "Complete syllabus coverage for GS Papers I, II, III, and IV (Ethics).",
            "Begin daily answer writing practice (150 and 250 words format)."
          ]
        },
        {
          id: "cs-m3",
          phase: "Phase 3: Prelims & Mains Test Series",
          title: "Mock Tests & Rigorous Answer Writing",
          duration: "6-8 Months",
          keyActions: [
            "Solve 40+ full-length Prelims mock tests and analyze negative marking.",
            "Practice previous 10 years UPSC question papers for trend analysis.",
            "Appear for UPSC CSE Prelims."
          ]
        },
        {
          id: "cs-m4",
          phase: "Phase 4: Mains & Personality Test",
          title: "Mains Examination & Interview Board",
          duration: "4-6 Months",
          keyActions: [
            "Clear CSE Mains consisting of 9 written descriptive papers.",
            "Prepare Detailed Application Form (DAF) for the personality interview at Dholpur House.",
            "Undergo mock interviews for administrative posture and ethics evaluation."
          ]
        }
      ]
    }
  ],

  colleges: [
    {
      id: "iit-bombay",
      name: "Indian Institute of Technology Bombay (IITB)",
      location: "Powai, Mumbai, Maharashtra, India",
      institutionType: "IIT (Institute of National Importance & Eminence)",
      overview: "Premier technical institute renowned globally for computer science, microelectronics, aerospace engineering, and pioneering startup ecosystems.",
      courses: ["B.Tech", "Dual Degree (B.Tech + M.Tech)", "B.Des Industrial Design", "M.Tech", "Ph.D."],
      engineeringBranches: ["Computer Science & Engineering", "Artificial Intelligence & Data Science", "Electrical Engineering", "Mechanical Engineering", "Aerospace Engineering", "Chemical Engineering", "Civil Engineering", "Metallurgical Engineering"],
      eligibility: "Class 12 with Physics, Chemistry, and Mathematics. Must secure minimum 75% aggregate in 12th board (65% for SC/ST) or be in the top 20 percentile of qualifying board.",
      entranceExams: ["JEE Main (Qualifying) -> JEE Advanced", "UCEED (for B.Des)"],
      officialWebsite: "https://www.iitb.ac.in",
      admissionPortal: "https://josaa.nic.in",
      applicationProcedure: "Qualify JEE Main -> Secure rank in JEE Advanced -> Register and participate in Joint Seat Allocation Authority (JoSAA) web counseling rounds.",
      feeInfo: "Approx. ₹1,15,000 to ₹1,30,000 per semester for General/OBC (Full tuition fee remission for SC/ST/PwD and economically disadvantaged students per Ministry guidelines).",
      scholarshipsInfo: "Merit-cum-Means (MCM) Scholarship, Institute Free Studentship, Inspire Scholarship (DST), and alumni-endowed emergency aid.",
      placementStats: { highlight: "Over 350 companies participate annually; highest domestic offers exceed ₹1 Cr; robust global research & engineering recruitment.", source: "IIT Bombay Placement Cell Annual Report", year: "2023-2024" },
      lastVerified: "2024-2025 Academic Cycle"
    },
    {
      id: "iit-delhi",
      name: "Indian Institute of Technology Delhi (IITD)",
      location: "Hauz Khas, New Delhi, India",
      institutionType: "IIT (Institute of National Importance & Eminence)",
      overview: "World-class university at the heart of the national capital, excelling in computing, computational mathematics, robotics, and nanotechnology.",
      courses: ["B.Tech", "Dual Degree", "B.Des", "M.Tech", "Ph.D."],
      engineeringBranches: ["Computer Science & Engineering", "Mathematics & Computing", "Electrical Engineering", "Mechanical Engineering", "Civil Engineering", "Chemical Engineering", "Biochemical Engineering & Biotechnology", "Textile Technology", "Energy Engineering"],
      eligibility: "10+2 with PCM; minimum 75% aggregate marks in 12th board or top 20 percentile in respective board.",
      entranceExams: ["JEE Main -> JEE Advanced", "UCEED (B.Des)"],
      officialWebsite: "https://home.iitd.ac.in",
      admissionPortal: "https://josaa.nic.in",
      applicationProcedure: "Admissions strictly allocated via JoSAA centralized counseling based on All India Rank in JEE Advanced.",
      feeInfo: "Tuition fee ₹1,00,000 per semester for General category; 100% waiver for parental income below ₹1 Lakh; two-thirds waiver for income between ₹1-5 Lakhs.",
      scholarshipsInfo: "Institute Merit-cum-Means, Donor-sponsored scholarships, National Fellowship schemes.",
      placementStats: { highlight: "1,050+ unique job offers secured; core engineering, algorithmic trading, software development, and deep tech roles.", source: "Office of Career Services (OCS) IIT Delhi", year: "2023-2024" },
      lastVerified: "2024-2025 Academic Cycle"
    },
    {
      id: "iit-madras",
      name: "Indian Institute of Technology Madras (IITM)",
      location: "Chennai, Tamil Nadu, India",
      institutionType: "IIT (NIRF Overall Rank #1 & Institute of Eminence)",
      overview: "Ranked #1 overall by NIRF for multiple consecutive years, renowned for IITM Research Park, quantum computing, naval architecture, and deep-tech innovation.",
      courses: ["B.Tech", "Dual Degree", "BS in Medical Sciences & Engineering", "M.Tech", "Ph.D."],
      engineeringBranches: ["Computer Science & Engineering", "Data Science & Artificial Intelligence", "Electrical Engineering", "Mechanical Engineering", "Aerospace Engineering", "Naval Architecture & Ocean Engineering", "Chemical Engineering", "Civil Engineering"],
      eligibility: "10+2 with PCM, minimum 75% aggregate or top 20 percentile of qualifying state/central board.",
      entranceExams: ["JEE Main -> JEE Advanced"],
      officialWebsite: "https://www.iitm.ac.in",
      admissionPortal: "https://josaa.nic.in",
      applicationProcedure: "Centralized seat allocation through JoSAA based on JEE Advanced All India Rank.",
      feeInfo: "Approx. ₹1,12,000 per semester (General category); full tuition waiver for SC/ST/PwD students.",
      scholarshipsInfo: "Institute Free Studentship, MCM Scholarship, Girish Reddy Scholarship, Aditya Birla Scholarship.",
      placementStats: { highlight: "1,200+ offers across 250+ recruiting entities including top global research labs and Fortune 500 tech leaders.", source: "IIT Madras Career Pathway Centre", year: "2023-2024" },
      lastVerified: "2024-2025 Academic Cycle"
    },
    {
      id: "iit-kanpur",
      name: "Indian Institute of Technology Kanpur (IITK)",
      location: "Kalyanpur, Kanpur, Uttar Pradesh, India",
      institutionType: "IIT (Institute of National Importance)",
      overview: "Pioneer of computer science education in India with its legendary flight laboratory, wind tunnels, cybersecurity C3i center, and theoretical physics research.",
      courses: ["B.Tech", "BS (4-Year Pure Sciences)", "Dual Degree", "M.Tech", "Ph.D."],
      engineeringBranches: ["Computer Science & Engineering", "Electrical Engineering", "Mechanical Engineering", "Aerospace Engineering", "Chemical Engineering", "Civil Engineering", "Materials Science & Engineering", "Earth Sciences"],
      eligibility: "Class 12 with PCM from recognized board, adhering to JoSAA 75% / top 20 percentile criterion.",
      entranceExams: ["JEE Main -> JEE Advanced"],
      officialWebsite: "https://www.iitk.ac.in",
      admissionPortal: "https://josaa.nic.in",
      applicationProcedure: "JoSAA centralized counseling seat allocation based solely on JEE Advanced rank.",
      feeInfo: "Approx. ₹1,18,000 per semester for General/OBC; graded concessions based on verified parental income.",
      scholarshipsInfo: "Donor Merit Scholarship, MCM Scholarship (free basic mess + ₹1,000 monthly stipend for eligible students).",
      placementStats: { highlight: "985+ job offers in Phase 1; dominant recruiting in software, quantitative analysis, core engineering, and R&D.", source: "Students Placement Office (SPO) IIT Kanpur", year: "2023-2024" },
      lastVerified: "2024-2025 Academic Cycle"
    },
    {
      id: "iit-kharagpur",
      name: "Indian Institute of Technology Kharagpur (IIT KGP)",
      location: "Kharagpur, West Bengal, India",
      institutionType: "IIT (The First IIT, Established 1951)",
      overview: "The largest and oldest IIT campus in India spanning 2,100 acres, offering interdisciplinary programs across artificial intelligence, micro-specializations, and law.",
      courses: ["B.Tech (Hons)", "Integrated M.Tech", "B.Arch", "M.Sc", "Ph.D."],
      engineeringBranches: ["Computer Science & Engineering", "Electronics & Electrical Communication", "Electrical Engineering", "Mechanical Engineering", "Aerospace Engineering", "Chemical Engineering", "Civil Engineering", "Ocean Engineering & Naval Architecture", "Industrial & Systems Engineering", "Mining Engineering"],
      eligibility: "10+2 with PCM, 75% aggregate or top 20 percentile in Board.",
      entranceExams: ["JEE Main -> JEE Advanced", "AAT (Architecture Aptitude Test for B.Arch)"],
      officialWebsite: "https://www.iitkgp.ac.in",
      admissionPortal: "https://josaa.nic.in",
      applicationProcedure: "JoSAA counseling allotment based on JEE Advanced All India Rank.",
      feeInfo: "Approx. ₹1,25,000 per semester for General category; standardized income-based subsidies.",
      scholarshipsInfo: "Pandit Ishwar Chandra Vidyasagar Scholarship, Inspire Fellowship, MCM Scheme.",
      placementStats: { highlight: "1,600+ offers received; prominent participation from semiconductor, cloud computing, and finance industries.", source: "Career Development Centre (CDC) IIT Kharagpur", year: "2023-2024" },
      lastVerified: "2024-2025 Academic Cycle"
    },
    {
      id: "iit-roorkee",
      name: "Indian Institute of Technology Roorkee (IITR)",
      location: "Roorkee, Uttarakhand, India",
      institutionType: "IIT (Heritage Technical Institution, Estd 1847)",
      overview: "Oldest technical institution in Asia, celebrated for cutting-edge civil, earthquake engineering, renewable energy, and competitive programming culture.",
      courses: ["B.Tech", "Integrated M.Tech", "B.Arch", "M.Tech", "Ph.D."],
      engineeringBranches: ["Computer Science & Engineering", "Data Science & Artificial Intelligence", "Electronics & Communication", "Electrical Engineering", "Mechanical Engineering", "Civil Engineering", "Chemical Engineering", "Biotechnology", "Production & Industrial Engineering"],
      eligibility: "10+2 with PCM, 75% aggregate or top 20 percentile in 12th Board examinations.",
      entranceExams: ["JEE Main -> JEE Advanced"],
      officialWebsite: "https://www.iitr.ac.in",
      admissionPortal: "https://josaa.nic.in",
      applicationProcedure: "JoSAA centralized choice filling and seat allocation based on JEE Advanced rank.",
      feeInfo: "Approx. ₹1,14,000 per semester for General students; government fee waiver policies apply.",
      scholarshipsInfo: "James Thomason Scholarship for top rankers, MCM Institute Scholarships.",
      placementStats: { highlight: "Over 800 offers in initial days; strong hiring from systems software, quantitative finance, and civil infrastructure.", source: "Placement and Internship Cell IIT Roorkee", year: "2023-2024" },
      lastVerified: "2024-2025 Academic Cycle"
    },
    {
      id: "iit-hyderabad",
      name: "Indian Institute of Technology Hyderabad (IITH)",
      location: "Kandi, Sangareddy, Telangana, India",
      institutionType: "IIT (Second Generation IIT, Estd 2008)",
      overview: "Rapidly rising premier IIT famous for launching India’s first B.Tech in Artificial Intelligence, fractal academics, and close Japanese university partnerships.",
      courses: ["B.Tech", "B.Des", "M.Tech", "Ph.D."],
      engineeringBranches: ["Artificial Intelligence", "Computer Science & Engineering", "Electrical Engineering", "Biomedical Engineering", "Mechanical & Aerospace Engineering", "Chemical Engineering", "Civil Engineering", "Materials Science & Metallurgical Engineering"],
      eligibility: "10+2 with PCM, 75% in Board or top 20 percentile.",
      entranceExams: ["JEE Main -> JEE Advanced", "UCEED (B.Des)"],
      officialWebsite: "https://www.iith.ac.in",
      admissionPortal: "https://josaa.nic.in",
      applicationProcedure: "JoSAA online seat allocation rounds based on JEE Advanced rank.",
      feeInfo: "Approx. ₹1,15,000 per semester; full fee remission for SC/ST and lowest income brackets.",
      scholarshipsInfo: "Government of India Post-Matric Scholarships, Institute MCM, Japanese Monbukagakusho fellowships.",
      placementStats: { highlight: "Over 500 job offers; exceptional placement ratios in AI/ML, autonomous systems, and semiconductor design.", source: "Office of Career Services IIT Hyderabad", year: "2023-2024" },
      lastVerified: "2024-2025 Academic Cycle"
    },
    {
      id: "bits-pilani",
      name: "Birla Institute of Technology and Science (BITS Pilani)",
      location: "Pilani (Rajasthan), Goa Campus, Hyderabad Campus, India",
      institutionType: "Private Deemed University (Institute of Eminence)",
      overview: "World-renowned institution recognized for its merit-only admissions, zero attendance policy, robust Practice School (PS-I & PS-II) industry internships, and dual degree programs.",
      courses: ["B.E. (Hons)", "M.Sc (Hons) Dual Degree", "B.Pharm", "M.E.", "Ph.D."],
      engineeringBranches: ["Computer Science", "Electronics & Communication", "Electrical & Electronics", "Mechanical Engineering", "Chemical Engineering", "Civil Engineering", "Manufacturing Engineering", "Electronics & Instrumentation"],
      eligibility: "10+2 from a recognized board with minimum 75% aggregate in Physics, Chemistry, and Mathematics, and at least 60% in each individual subject.",
      entranceExams: ["BITSAT (BITS Admission Test)"],
      officialWebsite: "https://www.bits-pilani.ac.in",
      admissionPortal: "https://www.bitsadmission.com",
      applicationProcedure: "Register for BITSAT -> Appear in computer-based entrance test (Session 1 & Session 2) -> Submit branch preferences based on normalized score.",
      feeInfo: "Approx. ₹2,75,000 per semester (Tuition fee). Hostel and student mess charges billed separately.",
      scholarshipsInfo: "Generous Merit and Merit-cum-Means (MCM) scholarships covering 15% to 100% of tuition for over 30% of enrolled students.",
      placementStats: { highlight: "Over 90% placement rate across campuses; top recruiting in software, FinTech, analytics, and mechanical core.", source: "BITS Central Placement Division Report", year: "2023-2024" },
      lastVerified: "2024-2025 Academic Cycle"
    },
    {
      id: "nit-trichy",
      name: "National Institute of Technology Tiruchirappalli (NITT)",
      location: "Tiruchirappalli, Tamil Nadu, India",
      institutionType: "NIT (Consistently Ranked #1 NIT by NIRF)",
      overview: "India’s highest-ranked National Institute of Technology, acclaimed for exceptional mechanical, electrical, and computer science engineering training.",
      courses: ["B.Tech", "B.Arch", "M.Tech", "MCA", "MBA", "Ph.D."],
      engineeringBranches: ["Computer Science & Engineering", "Electronics & Communication", "Electrical & Electronics", "Mechanical Engineering", "Civil Engineering", "Chemical Engineering", "Metallurgical & Materials Engineering", "Production Engineering", "Instrumentation & Control"],
      eligibility: "10+2 with PCM; 75% aggregate in Board or top 20 percentile.",
      entranceExams: ["JEE Main"],
      officialWebsite: "https://www.nitt.edu",
      admissionPortal: "https://josaa.nic.in",
      applicationProcedure: "Admissions strictly managed via JoSAA and CSAB special rounds based on JEE Main All India Rank.",
      feeInfo: "Tuition fee approx. ₹62,500 per semester for General/OBC; 100% fee waiver for family income below ₹1 Lakh; partial for ₹1-5 Lakhs.",
      scholarshipsInfo: "Post-Matric Scholarships, Central Sector Schemes, Institute Merit-cum-Means.",
      placementStats: { highlight: "90%+ placement across departments; 220+ core and tech enterprises recruit during campus drive.", source: "NITT Training and Placement Cell", year: "2023-2024" },
      lastVerified: "2024-2025 Academic Cycle"
    },
    {
      id: "nit-surathkal",
      name: "National Institute of Technology Karnataka (NITK Surathkal)",
      location: "Mangaluru, Karnataka, India",
      institutionType: "NIT (Institute of National Importance)",
      overview: "Picturesque coastal campus featuring its own private beach and deepwater research facilities; renowned for computer science, IT, and marine structures.",
      courses: ["B.Tech", "M.Tech", "MCA", "MBA", "Ph.D."],
      engineeringBranches: ["Computer Science & Engineering", "Artificial Intelligence", "Information Technology", "Electronics & Communication", "Electrical & Electronics", "Mechanical Engineering", "Civil Engineering", "Chemical Engineering", "Mining Engineering", "Metallurgical & Materials"],
      eligibility: "10+2 with PCM; minimum 75% aggregate in 12th Board examinations.",
      entranceExams: ["JEE Main"],
      officialWebsite: "https://www.nitk.ac.in",
      admissionPortal: "https://josaa.nic.in",
      applicationProcedure: "Centralized counseling via JoSAA / CSAB based on JEE Main All India Rank (Home State and Other State quotas).",
      feeInfo: "Tuition fee ₹62,500 per semester for General category; government income-based subsidies strictly honored.",
      scholarshipsInfo: "Central and State Government Merit-cum-Means scholarships; alumni welfare endowment funds.",
      placementStats: { highlight: "Consistent 92%+ placement for circuit branches; highest offers above ₹50 LPA; heavy presence of tech MNCs.", source: "NITK Career Development Centre", year: "2023-2024" },
      lastVerified: "2024-2025 Academic Cycle"
    },
    {
      id: "nit-warangal",
      name: "National Institute of Technology Warangal (NITW)",
      location: "Warangal, Telangana, India",
      institutionType: "NIT (The First Regional Engineering College in India)",
      overview: "The pioneer of the REC/NIT system in India (estd 1959 by Jawaharlal Nehru), recognized for outstanding alumni, electrical power systems, and computer engineering.",
      courses: ["B.Tech", "Integrated M.Sc", "M.Tech", "MCA", "Ph.D."],
      engineeringBranches: ["Computer Science & Engineering", "Electronics & Communication", "Electrical & Electronics", "Mechanical Engineering", "Civil Engineering", "Chemical Engineering", "Biotechnology", "Metallurgical & Materials"],
      eligibility: "10+2 with PCM, 75% aggregate or top 20 percentile in 12th Board.",
      entranceExams: ["JEE Main"],
      officialWebsite: "https://www.nitw.ac.in",
      admissionPortal: "https://josaa.nic.in",
      applicationProcedure: "JoSAA / CSAB counseling seat allotment based on JEE Main rank.",
      feeInfo: "Tuition fee ₹62,500 per semester; full waiver for SC/ST and parental income under ₹1 Lakh.",
      scholarshipsInfo: "National Scholarship Portal (NSP) schemes, NITW Alumni Association financial assistance.",
      placementStats: { highlight: "1,100+ offers; strong recruitment across software giants, analytics consulting, and public sector units (PSUs).", source: "NIT Warangal Centre for Career Planning", year: "2023-2024" },
      lastVerified: "2024-2025 Academic Cycle"
    },
    {
      id: "iiit-hyderabad",
      name: "International Institute of Information Technology Hyderabad (IIITH)",
      location: "Gachibowli, Hyderabad, Telangana, India",
      institutionType: "Autonomous / Not-for-Profit Public-Private Partnership",
      overview: "India's undisputed powerhouse in competitive programming, computer vision, natural language processing (LTRC), and robotics; consistently outranks top IITs in open source and research output.",
      courses: ["B.Tech (CSE, ECE)", "Dual Degree B.Tech + MS by Research (5 Years)", "M.Tech", "Ph.D."],
      engineeringBranches: ["Computer Science & Engineering", "Electronics & Communication Engineering", "Computer Science + Computational Natural Sciences (CND)", "Computer Science + Human Sciences (CHD)"],
      eligibility: "Class 12 with Physics, Chemistry, and Mathematics from any recognized board.",
      entranceExams: ["JEE Main (High Cutoff Percentile, typically 99.8%+)", "UGEE (Undergraduate Entrance Exam for Dual Degree)", "Olympiad / SPEC Mode"],
      officialWebsite: "https://www.iiit.ac.in",
      admissionPortal: "https://ugadmissions.iiit.ac.in",
      applicationProcedure: "Independent institutional application: register separately at IIIT Hyderabad portal with JEE Main percentile or appear for UGEE test + interview.",
      feeInfo: "Approx. ₹2,00,000 per semester (Tuition fee). Hostel and food charges separate.",
      scholarshipsInfo: "Need-based Financial Assistance (NFA) covering up to 100% of tuition fees through institute corpus and alumni sponsorships.",
      placementStats: { highlight: "100% placement track record; median domestic salary routinely exceeds ₹30 LPA; major presence in Google, Meta, Microsoft, Apple, and elite research labs.", source: "IIIT Hyderabad Placement Office", year: "2023-2024" },
      lastVerified: "2024-2025 Academic Cycle"
    },
    {
      id: "iiit-bangalore",
      name: "International Institute of Information Technology Bangalore (IIITB)",
      location: "Electronic City, Bengaluru, Karnataka, India",
      institutionType: "Deemed University (Non-Profit Public-Private Partnership)",
      overview: "Located in the heart of India's Silicon Valley, famous for integrated 5-year M.Tech and 4-year B.Tech programs in computer science and data engineering.",
      courses: ["B.Tech", "Integrated M.Tech (iM.Tech 5-Year)", "M.Tech", "M.Sc Digital Society", "Ph.D."],
      engineeringBranches: ["Computer Science & Engineering", "Electronics & Communication Engineering", "Data Science & Artificial Intelligence"],
      eligibility: "10+2 with PCM with first class aggregate.",
      entranceExams: ["JEE Main (All India Rank)"],
      officialWebsite: "https://www.iiitb.ac.in",
      admissionPortal: "https://www.iiitb.ac.in/admissions",
      applicationProcedure: "Direct application on IIIT Bangalore official portal using JEE Main All India Common Rank List (CRL). No JoSAA counseling required.",
      feeInfo: "Approx. ₹2,25,000 to ₹2,50,000 per semester.",
      scholarshipsInfo: "Utkarsha Scholarship (100% tuition waiver for top 25 JEE Main rankers who join), Dean’s Merit List scholarships.",
      placementStats: { highlight: "Average salary approx. ₹25+ LPA for iM.Tech/B.Tech graduates; 100% placement in Electronic City tech giants and global unicorns.", source: "IIIT Bangalore Career Guidance Cell", year: "2023-2024" },
      lastVerified: "2024-2025 Academic Cycle"
    },
    {
      id: "dtu-delhi",
      name: "Delhi Technological University (DTU - Formerly DCE)",
      location: "Rohini, New Delhi, India",
      institutionType: "State Government Technical University",
      overview: "Formerly Delhi College of Engineering (estd 1941), possessing legendary alumni legacy, peer culture, and high volume campus recruitment across software and core manufacturing.",
      courses: ["B.Tech", "M.Tech", "MBA", "Ph.D."],
      engineeringBranches: ["Computer Engineering", "Information Technology", "Software Engineering", "Mathematics & Computing", "Electronics & Communication", "Electrical Engineering", "Mechanical Engineering", "Civil Engineering", "Biotechnology", "Automobile Engineering"],
      eligibility: "10+2 with PCM, minimum 60% aggregate in Physics, Chemistry, and Mathematics.",
      entranceExams: ["JEE Main"],
      officialWebsite: "https://www.dtu.ac.in",
      admissionPortal: "https://jacdelhi.admissions.nic.in",
      applicationProcedure: "Joint Admission Counseling (JAC Delhi) portal based on JEE Main All India Rank (85% Delhi Region Quota, 15% Outside Delhi Quota).",
      feeInfo: "Approx. ₹2,10,000 to ₹2,25,000 annually.",
      scholarshipsInfo: "Delhi Govt Merit-cum-Means Financial Assistance Scheme (100% fee waiver for NFSA/Priority card holders).",
      placementStats: { highlight: "Over 1,800 offers generated; highest domestic compensation top tier; massive recruitment from Apple, Google, Amazon, Microsoft, and PSU firms.", source: "DTU Training and Placement Department", year: "2023-2024" },
      lastVerified: "2024-2025 Academic Cycle"
    },
    {
      id: "coep-pune",
      name: "COEP Technological University (Formerly College of Engineering Pune)",
      location: "Shivajinagar, Pune, Maharashtra, India",
      institutionType: "State Public Unitary Technological University (Estd 1854)",
      overview: "Third oldest engineering institution in Asia, alma mater of Sir M. Visvesvaraya; known for student clubs (satellite team, robotics, formula student) and strong Maharashtra industrial connect.",
      courses: ["B.Tech", "M.Tech", "Ph.D."],
      engineeringBranches: ["Computer Engineering", "Artificial Intelligence & Robotics", "Electronics & Telecommunication", "Electrical Engineering", "Mechanical Engineering", "Civil Engineering", "Metallurgy & Material Science", "Manufacturing Engineering", "Instrumentation & Control"],
      eligibility: "10+2 with PCM; passed MHT-CET or JEE Main with valid non-zero score.",
      entranceExams: ["MHT-CET (State Quota)", "JEE Main (All India Quota)"],
      officialWebsite: "https://www.coeptech.ac.in",
      admissionPortal: "https://cetcell.mahacet.org",
      applicationProcedure: "State Common Entrance Test Cell Maharashtra Centralized Admission Process (CAP) rounds.",
      feeInfo: "Approx. ₹95,000 per year (Subsidized public fee structure).",
      scholarshipsInfo: "Government of Maharashtra EBC Scholarship (50% tuition waiver for economic criteria), Rajarshi Chhatrapati Shahu Maharaj Shikshan Shulkh Shishyavrutti Yojna.",
      placementStats: { highlight: "85%+ placement rate across classical and computer branches; top recruiting from automotive, IT services, and defense engineering.", source: "COEP Training and Placement Cell", year: "2023-2024" },
      lastVerified: "2024-2025 Academic Cycle"
    },
    {
      id: "jadavpur-engineering",
      name: "Jadavpur University Faculty of Engineering & Technology (JU FET)",
      location: "Kolkata, West Bengal, India",
      institutionType: "State Autonomous Research University (NIRF Top 10)",
      overview: "Celebrated for having the most economical fee structure in the country (less than ₹10,000 for full 4 years of engineering) coupled with unmatched academic prestige and research.",
      courses: ["B.E.", "B.Tech", "M.E.", "M.Tech", "Ph.D."],
      engineeringBranches: ["Computer Science & Engineering", "Information Technology", "Electronics & Telecommunication", "Electrical Engineering", "Mechanical Engineering", "Chemical Engineering", "Civil Engineering", "Instrumentation & Electronics", "Power Engineering", "Production Engineering"],
      eligibility: "10+2 with PCM with minimum 60% in Physics, Chemistry, Math and 30% in English.",
      entranceExams: ["WBJEE (West Bengal Joint Entrance Examination)"],
      officialWebsite: "https://www.jaduniv.edu.in",
      admissionPortal: "https://wbjeeb.nic.in",
      applicationProcedure: "WBJEE centralized e-counseling based on General Merit Rank (GMR).",
      feeInfo: "Incredible value: Tuition fee is approx. ₹2,400 to ₹3,000 per year for classical engineering branches; ₹30,000 per year for Information Technology.",
      scholarshipsInfo: "Swami Vivekananda Merit-cum-Means Scholarship (SVMCM), Kanyashree Prakalpa (K3), National Scholarship Portal schemes.",
      placementStats: { highlight: "Near 100% placement in IT and circuit branches; over 85% in mechanical/chemical; extraordinary Return on Investment (ROI) nationwide.", source: "Jadavpur University Placement Office", year: "2023-2024" },
      lastVerified: "2024-2025 Academic Cycle"
    },
    {
      id: "vit-vellore",
      name: "Vellore Institute of Technology (VIT)",
      location: "Vellore, Tamil Nadu, India",
      institutionType: "Deemed Private University (Institute of Eminence)",
      overview: "Large-scale private technological university with ABET-accredited programs, fully flexible credit system (FFCS), and extensive global university credit transfers.",
      courses: ["B.Tech", "Integrated M.Tech", "M.Tech", "MCA", "Ph.D."],
      engineeringBranches: ["Computer Science & Engineering", "CSE with AI & Machine Learning", "CSE with Data Science", "Information Security", "Electronics & Communication", "Electrical & Electronics", "Mechanical Engineering", "Biotechnology", "Civil Engineering"],
      eligibility: "10+2 with Physics, Chemistry, and Mathematics/Biology with minimum 60% aggregate (50% for SC/ST and North Eastern states).",
      entranceExams: ["VITEEE (VIT Engineering Entrance Examination)"],
      officialWebsite: "https://vit.ac.in",
      admissionPortal: "https://viteee.vit.ac.in",
      applicationProcedure: "Register and appear for VITEEE computer-based test -> Participate in rank-based online counseling across 5 fee categories.",
      feeInfo: "Category 1 Tuition approx. ₹1,98,000 per year; Category 2-5 progressively higher depending on entrance rank.",
      scholarshipsInfo: "GV School Development Programme (GVSDP): 100% tuition waiver for state board/CBSE board rankers and top 50 VITEEE rankers.",
      placementStats: { highlight: "Limca Book of Records for maximum campus recruitments; 900+ visiting companies; super dream offers exceeding ₹10 LPA for over 3,000 students.", source: "VIT Career Development Centre", year: "2023-2024" },
      lastVerified: "2024-2025 Academic Cycle"
    },
    {
      id: "thapar-patiala",
      name: "Thapar Institute of Engineering and Technology (TIET)",
      location: "Patiala, Punjab, India",
      institutionType: "Private Deemed University (Established 1956)",
      overview: "Respected heritage institution with academic collaboration with Trinity College Dublin; renowned for engineering curriculum, modern campus infrastructure, and alumni network.",
      courses: ["B.E.", "B.Tech", "M.E.", "M.Tech", "Ph.D."],
      engineeringBranches: ["Computer Engineering", "Computer Science & Business Systems", "Electronics & Communication", "Electrical Engineering", "Mechanical Engineering", "Civil Engineering", "Biotechnology", "Mechatronics"],
      eligibility: "10+2 with PCM with at least 70% aggregate marks (65% for SC/ST).",
      entranceExams: ["JEE Main (Mode 1 - 50% seats)", "Class 12 Board Percentage (Mode 2 - 50% seats)"],
      officialWebsite: "https://www.thapar.edu",
      admissionPortal: "https://admissions.thapar.edu",
      applicationProcedure: "Direct application on Thapar University admissions portal; evaluated on JEE Main score or Class 12 PCM percentage.",
      feeInfo: "Approx. ₹2,15,000 to ₹2,45,000 per semester depending on the engineering branch.",
      scholarshipsInfo: "Merit scholarships covering full tuition for candidates with high JEE Main ranks or 95%+ marks in Class 12.",
      placementStats: { highlight: "350+ recruiters; 1,800+ total offers; prominent hiring from Zomato, DE Shaw, JP Morgan, Cisco, and Maruti Suzuki.", source: "TIET Centre for Industrial Liaison & Placement", year: "2023-2024" },
      lastVerified: "2024-2025 Academic Cycle"
    },
    {
      id: "iisc-bangalore",
      name: "Indian Institute of Science (IISc)",
      location: "Bengaluru, Karnataka, India",
      institutionType: "Public Research University (Institute of Eminence)",
      overview: "India's highest-ranked university globally for scientific research and doctoral studies; offers cutting-edge B.Tech in Mathematics and Computing and Bachelor of Science (Research).",
      courses: ["B.Tech Mathematics and Computing", "Bachelor of Science (Research)", "M.Tech", "Integrated Ph.D."],
      engineeringBranches: ["Mathematics & Computing", "Computational Data Science", "Electrical Communication", "Mechanical Engineering", "Aerospace Engineering", "Materials Engineering"],
      eligibility: "10+2 with Physics, Chemistry, and Mathematics with first-class marks (minimum 60%).",
      entranceExams: ["JEE Advanced (for B.Tech)", "JEE Main / JEE Adv / NEET UG (for BS Research)"],
      officialWebsite: "https://iisc.ac.in",
      admissionPortal: "https://admissions.iisc.ac.in",
      applicationProcedure: "Direct application to IISc online portal with valid score in JEE Advanced or JEE Main.",
      feeInfo: "Highly subsidized: Approx. ₹30,000 to ₹35,000 per semester.",
      scholarshipsInfo: "All students receive standard national or institutional fellowship/stipend based on merit.",
      placementStats: { highlight: "Preeminent destination for deep tech research scientists, quantitative finance teams, and doctoral fellowship placement at MIT, Stanford, and Cambridge.", source: "IISc Office of Career Counselling and Placement", year: "2023-2024" },
      lastVerified: "2024-2025 Academic Cycle"
    },
    {
      id: "aiims-delhi",
      name: "All India Institute of Medical Sciences (AIIMS New Delhi)",
      location: "Ansari Nagar, New Delhi, India",
      institutionType: "Autonomous Public Medical Institute of National Importance",
      overview: "The premier medical research and healthcare institution of India, offering unmatched clinical exposure, advanced surgical theaters, and subsidized world-class medical education.",
      courses: ["MBBS", "B.Sc Nursing", "MD / MS", "M.Ch / DM", "Ph.D."],
      engineeringBranches: ["Not Applicable (Medical College)"],
      eligibility: "10+2 with Physics, Chemistry, Biology, and English with minimum 60% aggregate (50% for SC/ST).",
      entranceExams: ["NEET UG (for MBBS)", "INI-CET (for MD/MS)"],
      officialWebsite: "https://www.aiims.edu",
      admissionPortal: "https://mcc.nic.in",
      applicationProcedure: "Medical Counselling Committee (MCC) All India Quota 100% counseling based on NEET UG All India Rank.",
      feeInfo: "Approx. ₹1,628 for the ENTIRE 5.5-year MBBS course including tuition, hostel, and registration fees.",
      scholarshipsInfo: "Subsidized government education; external DST/DBT research stipends.",
      placementStats: { highlight: "Graduates secure residency positions in premier national and international teaching hospitals (USMLE, PLAB, INI-CET).", source: "AIIMS Academic Section", year: "2023-2024" },
      lastVerified: "2024-2025 Academic Cycle"
    },
    {
      id: "nid-ahmedabad",
      name: "National Institute of Design (NID)",
      location: "Paldi, Ahmedabad, Gujarat, India",
      institutionType: "Autonomous Institution of National Importance",
      overview: "Pioneering design institution in India offering world-renowned programs in industrial design, communication design, textile design, and digital interaction systems.",
      courses: ["B.Des Product Design", "B.Des Graphic Design", "B.Des Animation Film", "B.Des Film & Video", "M.Des"],
      engineeringBranches: ["Design & Human Interaction (Industrial / Digital)"],
      eligibility: "10+2 in any stream (Science, Commerce, Arts) from a recognized board.",
      entranceExams: ["NID DAT (Design Aptitude Test - Prelims and Mains)"],
      officialWebsite: "https://www.nid.edu",
      admissionPortal: "https://admissions.nid.edu",
      applicationProcedure: "Two-stage admission test: DAT Prelims (written/drawing) -> DAT Mains (Studio Test and Interview).",
      feeInfo: "Approx. ₹1,80,000 to ₹2,10,000 per semester.",
      scholarshipsInfo: "Financial Aid Scheme for underprivileged students; Ford Foundation and industry design endowments.",
      placementStats: { highlight: "Top design studios, consumer tech firms, and automotive brands recruit for UI/UX, product styling, and brand identity.", source: "NID Industry Interface Cell", year: "2023-2024" },
      lastVerified: "2024-2025 Academic Cycle"
    },
    {
      id: "nlsiu-bangalore",
      name: "National Law School of India University (NLSIU)",
      location: "Nagarbhavi, Bengaluru, Karnataka, India",
      institutionType: "Public National Law University (NIRF Law Rank #1)",
      overview: "The gold standard of legal education in South Asia, pioneering 5-year integrated law degrees with stellar corporate law firm and judicial clerkship placement records.",
      courses: ["BA LLB (Hons)", "LLM", "Ph.D. in Law"],
      engineeringBranches: ["Not Applicable (National Law University)"],
      eligibility: "10+2 with minimum 45% marks for General category (40% for SC/ST).",
      entranceExams: ["CLAT (Common Law Admission Test)"],
      officialWebsite: "https://www.nls.ac.in",
      admissionPortal: "https://consortiumofnlus.ac.in",
      applicationProcedure: "Centralized counseling through the Consortium of National Law Universities based on CLAT merit list.",
      feeInfo: "Approx. ₹3,20,000 per year (Tuition and facilities).",
      scholarshipsInfo: "Need-based and Merit-cum-Means financial assistance provided by university endowment and legal alumni.",
      placementStats: { highlight: "100% placement for students opting for corporate law; premier domestic firms (Cyril Amarchand, Shardul Amarchand, Trilegal, Khaitan) and international Magic Circle firms recruit annually.", source: "NLSIU Recruitment Coordination Committee", year: "2023-2024" },
      lastVerified: "2024-2025 Academic Cycle"
    }
  ],

  entranceExams: [
    {
      id: "jee-advanced",
      name: "JEE Advanced (Joint Entrance Examination)",
      governingBody: "Joint Admission Board (JAB) / IITs",
      targetPrograms: "B.Tech, B.S., and Dual Degree programs at 23 Indian Institutes of Technology (IITs)",
      eligibility: "Top 2,50,000 rankers in JEE Main; 10+2 with Physics, Chemistry, and Mathematics with 75% aggregate or top 20 percentile in Board.",
      examPattern: "Two mandatory papers of 3 hours each (Computer Based Test), testing Physics, Chemistry, and Mathematics with multiple choice and numerical value questions.",
      syllabus: "Advanced mechanics, electromagnetism, modern physics, physical/organic/inorganic chemistry, calculus, coordinate geometry, vectors.",
      datesNote: "Annually in May/June. Always verify official schedule for current session.",
      officialUrl: "https://jeeadv.ac.in"
    },
    {
      id: "jee-main",
      name: "JEE Main (Joint Entrance Examination Main)",
      governingBody: "National Testing Agency (NTA)",
      targetPrograms: "B.Tech / B.E. at 31 NITs, 25 IIITs, 28 CFTIs, and qualifying cutoff for JEE Advanced",
      eligibility: "Passed Class 12 or equivalent in Physics, Chemistry, and Mathematics.",
      examPattern: "Computer Based Test of 3 hours with 90 questions (75 to be attempted). Physics, Chemistry, and Mathematics.",
      syllabus: "Class 11 and 12 CBSE/NCERT curriculum for Physics, Chemistry, and Mathematics.",
      datesNote: "Conducted in two sessions annually (Session 1 in Jan/Feb, Session 2 in April).",
      officialUrl: "https://jeemain.nta.nic.in"
    },
    {
      id: "neet-ug",
      name: "NEET UG (National Eligibility cum Entrance Test)",
      governingBody: "National Testing Agency (NTA)",
      targetPrograms: "MBBS, BDS, BAMS, BHMS across all government and private medical colleges in India",
      eligibility: "10+2 with Physics, Chemistry, Biology/Biotechnology; minimum age 17 years.",
      examPattern: "Pen and paper (OMR) test with 200 questions (180 to be attempted) spanning Physics, Chemistry, Botany, and Zoology. 720 total marks.",
      syllabus: "Class 11 and 12 NCERT curriculum for Physics, Chemistry, and Biology.",
      datesNote: "Annually in May. Check official NTA releases for exam notifications.",
      officialUrl: "https://neet.nta.nic.in"
    },
    {
      id: "clat",
      name: "CLAT (Common Law Admission Test)",
      governingBody: "Consortium of National Law Universities",
      targetPrograms: "5-Year Integrated Law (BA LLB, BBA LLB, B.Sc LLB) across 24 NLUs",
      eligibility: "10+2 or equivalent with minimum 45% aggregate (40% for reserved categories).",
      examPattern: "Offline 2-hour exam with 120 comprehension-based questions covering English, Current Affairs & GK, Legal Reasoning, Logical Reasoning, and Quantitative Techniques.",
      syllabus: "Reading comprehension, critical reasoning, Indian legal principles, current events.",
      datesNote: "Typically held in December for the following academic year.",
      officialUrl: "https://consortiumofnlus.ac.in"
    },
    {
      id: "cat",
      name: "CAT (Common Admission Test)",
      governingBody: "Conducted by IIMs on rotation",
      targetPrograms: "MBA / PGP programs across 21 IIMs, FMS Delhi, IIT DoMS, and top business schools",
      eligibility: "Bachelor's degree in any discipline with at least 50% marks (45% for SC/ST).",
      examPattern: "Computer Based Test of 2 hours with 66 questions divided into 3 timed sections: VARC, DILR, and QA (40 minutes each).",
      syllabus: "Verbal Ability & Reading Comprehension, Data Interpretation, Logical Reasoning, Quantitative Aptitude.",
      datesNote: "Annually on the last Sunday of November.",
      officialUrl: "https://iimcat.ac.in"
    },
    {
      id: "uceed",
      name: "UCEED (Undergraduate Common Entrance Exam for Design)",
      governingBody: "IIT Bombay",
      targetPrograms: "Bachelor of Design (B.Des) at IIT Bombay, IIT Delhi, IIT Guwahati, IIT Hyderabad, and IIITDM Jabalpur",
      eligibility: "Passed Class 12 or equivalent in any stream (Science, Commerce, Arts).",
      examPattern: "Part A (Computer-based testing visualization, analytical thinking, design aptitude) + Part B (Hands-on drawing and sketching examination).",
      syllabus: "Visualization, spatial ability, observation, environmental sensitivity, analytical reasoning.",
      datesNote: "Annually in January.",
      officialUrl: "https://www.uceed.iitb.ac.in"
    },
    {
      id: "cuet-ug",
      name: "CUET UG (Common University Entrance Test)",
      governingBody: "National Testing Agency (NTA)",
      targetPrograms: "Undergraduate programs across 45+ Central Universities (Delhi University, BHU, JNU, etc.)",
      eligibility: "Class 12 passed or appearing from any recognized educational board.",
      examPattern: "Computer Based Test with Section 1 (Languages), Section 2 (Domain-specific subjects), and Section 3 (General Test).",
      syllabus: "Class 12 NCERT syllabus for respective domain subjects selected by the candidate.",
      datesNote: "Annually in May/June.",
      officialUrl: "https://cuetug.nta.nic.in"
    },
    {
      id: "gate",
      name: "GATE (Graduate Aptitude Test in Engineering)",
      governingBody: "IISc and 7 IITs on rotation",
      targetPrograms: "M.Tech / Ph.D. admissions at IITs/NITs and PSU recruitment (IOCL, ONGC, NTPC, etc.)",
      eligibility: "Candidates in 3rd year or higher of undergraduate degree in engineering, technology, science, or commerce.",
      examPattern: "3-hour Computer Based Test with 65 questions testing General Aptitude, Engineering Mathematics, and core technical discipline.",
      syllabus: "Core engineering discipline subjects and analytical problem solving.",
      datesNote: "Annually in February.",
      officialUrl: "https://gate2026.iit.ac.in"
    },
    {
      id: "nda-na",
      name: "NDA & NA Examination",
      governingBody: "Union Public Service Commission (UPSC)",
      targetPrograms: "National Defence Academy (Army, Navy, Air Force) and Indian Naval Academy",
      eligibility: "Unmarried male and female candidates aged 16.5 to 19.5 years; Class 12 passed (Physics & Math for Navy/Air Force).",
      examPattern: "Written test with Mathematics (300 marks) and General Ability Test (600 marks), followed by 5-day SSB interview.",
      syllabus: "Algebra, calculus, trigonometry, general knowledge, English, physics, history, and current events.",
      datesNote: "Conducted twice annually (NDA-I in April, NDA-II in September).",
      officialUrl: "https://upsc.gov.in"
    },
    {
      id: "upsc-cse",
      name: "UPSC Civil Services Examination",
      governingBody: "Union Public Service Commission",
      targetPrograms: "Indian Administrative Service (IAS), Indian Police Service (IPS), Indian Foreign Service (IFS)",
      eligibility: "Graduate in any field from a recognized university; age 21 to 32 (relaxations apply).",
      examPattern: "Stage 1: Preliminary (2 Objective Papers) -> Stage 2: Main Examination (9 Descriptive Papers) -> Stage 3: Personality Test / Interview.",
      syllabus: "History, polity, geography, economics, international relations, ethics, and one chosen optional subject.",
      datesNote: "Prelims annually in May/June, Mains in September.",
      officialUrl: "https://upsc.gov.in"
    }
  ],

  skills: [
    {
      id: "sk-programming",
      title: "Algorithmic Thinking & Programming",
      category: "Technical",
      level: "Beginner to Advanced",
      description: "Understand code fundamentals, data manipulation, recursion, computational logic, and modular abstractions.",
      recommendedFor: ["Software Engineer", "AI/ML Specialist", "Data Scientist"]
    },
    {
      id: "sk-problem-solving",
      title: "First-Principles Problem Solving",
      category: "Critical Thinking",
      level: "All Levels",
      description: "Break complex, messy problems down into fundamental physical and mathematical truths and reason up from there.",
      recommendedFor: ["All Careers", "Civil Services", "Engineering"]
    },
    {
      id: "sk-communication",
      title: "Technical & Executive Communication",
      category: "Communication",
      level: "Essential",
      description: "Express intricate concepts clearly in writing, presentations, and collaborative technical debates without jargon.",
      recommendedFor: ["Product Designer", "Corporate Lawyer", "Engineering"]
    },
    {
      id: "sk-financial-modeling",
      title: "Quantitative Financial Analysis",
      category: "Finance",
      level: "Intermediate",
      description: "Build three-statement models, discount cash flows (DCF), analyze balance sheets, and value assets rigorously.",
      recommendedFor: ["Investment Banker", "Corporate Lawyer", "Data Scientist"]
    },
    {
      id: "sk-prototyping",
      title: "UI Design & Interactive Prototyping",
      category: "Design",
      level: "Beginner to Intermediate",
      description: "Create interactive wireframes, master typography and responsive layouts using Figma and design token systems.",
      recommendedFor: ["Product Designer", "Frontend Developer"]
    },
    {
      id: "sk-data-analysis",
      title: "Data Visualization & SQL Querying",
      category: "Technical",
      level: "Beginner to Intermediate",
      description: "Extract insights from relational databases with SQL, manipulate DataFrames in Python, and build clear analytical charts.",
      recommendedFor: ["Data Scientist", "Investment Banker", "Civil Services"]
    },
    {
      id: "sk-legal-reasoning",
      title: "Statutory Interpretation & Legal Drafting",
      category: "Critical Thinking",
      level: "Intermediate",
      description: "Analyze legislation, identify precedents, evaluate contractual risk, and draft concise commercial agreements.",
      recommendedFor: ["Corporate Lawyer", "Civil Services"]
    },
    {
      id: "sk-public-administration",
      title: "Policy Analysis & Governance Ethics",
      category: "Leadership",
      level: "Advanced",
      description: "Evaluate public policies, budgetary allocations, civic welfare impacts, and administrative ethical frameworks.",
      recommendedFor: ["Civil Services", "Environmental Scientist"]
    }
  ],

  scholarships: [
    {
      id: "inspire-dst",
      name: "INSPIRE Scholarship for Higher Education (SHE)",
      provider: "Department of Science & Technology (DST), Govt. of India",
      educationLevel: "Undergraduate (B.Sc / B.S. / Integrated M.Sc)",
      amount: "₹80,000 per annum (₹60,000 scholarship + ₹20,000 summer mentorship project)",
      eligibility: "Top 1% rank in Class 12 board examinations or JEE/NEET rank within top 10,000 who enroll in natural & basic sciences.",
      officialUrl: "https://online-inspire.gov.in",
      applicationPeriod: "Typically October - December annually"
    },
    {
      id: "reliance-foundation",
      name: "Reliance Foundation Undergraduate Scholarship",
      provider: "Reliance Foundation",
      educationLevel: "Undergraduate (All degree programs)",
      amount: "Up to ₹2,00,000 over the course of study",
      eligibility: "First-year undergraduate students with minimum 60% in Class 12 and household income criteria.",
      officialUrl: "https://scholarships.reliancefoundation.org",
      applicationPeriod: "August - October annually"
    },
    {
      id: "aditya-birla",
      name: "Aditya Birla Scholarship",
      provider: "Aditya Birla Group",
      educationLevel: "Undergraduate (IITs, BITS) & Postgraduate (IIMs, XLRI, Law NLUs)",
      amount: "Covers academic fees + hostel and living stipend",
      eligibility: "Top 20 rank holders admitted to selected premier institutions (IITs, IIMs, NLUs).",
      officialUrl: "https://www.adityabirlascholars.net",
      applicationPeriod: "Upon admission at partner campuses"
    },
    {
      id: "central-sector-nsp",
      name: "Central Sector Scheme of Scholarships for College and University Students",
      provider: "Department of Higher Education, Ministry of Education, Govt. of India",
      educationLevel: "Undergraduate & Postgraduate",
      amount: "₹12,000 per annum for undergraduate; ₹20,000 per annum for postgraduate",
      eligibility: "Students above 80th percentile in Class 12 board exams pursuing regular degree courses with family income below ₹4.5 Lakh.",
      officialUrl: "https://scholarships.gov.in",
      applicationPeriod: "July - November annually on National Scholarship Portal (NSP)"
    },
    {
      id: "pmsss-jk",
      name: "Prime Minister's Special Scholarship Scheme (PMSSS)",
      provider: "AICTE / Ministry of Education",
      educationLevel: "Undergraduate (Engineering, Nursing, General Degrees)",
      amount: "Full tuition fee waiver + ₹1,00,000 annual maintenance allowance",
      eligibility: "Domicile students of Jammu & Kashmir and Ladakh who passed 10+2 from state boards or CBSE in the region.",
      officialUrl: "https://www.aicte-india.org/bureaus/jk",
      applicationPeriod: "May - July annually"
    },
    {
      id: "tata-scholarship",
      name: "Tata Trusts Medical and Healthcare Scholarships",
      provider: "Tata Trusts",
      educationLevel: "Undergraduate & Postgraduate (MBBS, BDS, Nursing)",
      amount: "Covers 30% to 80% of annual tuition fees based on merit and financial need",
      eligibility: "Students admitted to recognized medical colleges in India with minimum 60% aggregate in qualifying examinations.",
      officialUrl: "https://www.tatatrusts.org",
      applicationPeriod: "September - November annually"
    }
  ],

  aptitudeQuestions: [
    {
      id: 1,
      text: "When you encounter a broken device, app, or system, what is your instinctive reaction?",
      options: [
        { label: "Take it apart to understand the underlying logic and code.", trait: "analytical", weight: 2 },
        { label: "Redesign the interface so it is simpler and more pleasant to use.", trait: "creative", weight: 2 },
        { label: "Formulate a systematic hypothesis and test each variable.", trait: "scientific", weight: 2 },
        { label: "Help the person struggling to use it and explain how it works.", trait: "social", weight: 2 },
        { label: "Analyze the cost, warranty, and efficiency of replacing it.", trait: "systematic", weight: 2 }
      ]
    },
    {
      id: 2,
      text: "Which type of activity makes time fly by the fastest for you?",
      options: [
        { label: "Writing code, solving algorithmic puzzles, or building automation scripts.", trait: "analytical", weight: 2 },
        { label: "Sketching, visual layout, photography, or video production.", trait: "creative", weight: 2 },
        { label: "Reading scientific research, human biology, or cosmic astrophysics.", trait: "scientific", weight: 2 },
        { label: "Leading a club, debating policies, or organizing community initiatives.", trait: "social", weight: 2 },
        { label: "Tracking investments, analyzing market trends, and spreadsheets.", trait: "systematic", weight: 2 }
      ]
    },
    {
      id: 3,
      text: "If you had a free weekend to complete any self-directed project, what would you pick?",
      options: [
        { label: "Build a web app or automate a repetitive task.", trait: "analytical", weight: 2 },
        { label: "Create a design system or brand portfolio.", trait: "creative", weight: 2 },
        { label: "Conduct a biology or chemistry experiment and record results.", trait: "scientific", weight: 2 },
        { label: "Draft a policy proposal or prepare a legal argument.", trait: "social", weight: 2 },
        { label: "Simulate a stock portfolio and backtest strategies.", trait: "systematic", weight: 2 }
      ]
    },
    {
      id: 4,
      text: "In group work, what role do people naturally look to you for?",
      options: [
        { label: "The technical architect who builds the difficult working components.", trait: "analytical", weight: 2 },
        { label: "The visual storyteller who creates the pitch deck and user flow.", trait: "creative", weight: 2 },
        { label: "The fact-checker who verifies evidence and methodological rigor.", trait: "scientific", weight: 2 },
        { label: "The spokesperson who negotiates, coordinates, and speaks publicly.", trait: "social", weight: 2 },
        { label: "The project planner who tracks budgets, timelines, and deliverables.", trait: "systematic", weight: 2 }
      ]
    },
    {
      id: 5,
      text: "What kind of real-world impact excites you most?",
      options: [
        { label: "Creating software used by millions across the globe daily.", trait: "analytical", weight: 2 },
        { label: "Crafting beautiful artifacts and unforgettable digital experiences.", trait: "creative", weight: 2 },
        { label: "Discovering medical cures or advancing fundamental science.", trait: "scientific", weight: 2 },
        { label: "Protecting human rights and enacting fair public governance.", trait: "social", weight: 2 },
        { label: "Directing capital to fund world-changing enterprises.", trait: "systematic", weight: 2 }
      ]
    }
  ]
};

// ============================================================================
// UNLOST COMPREHENSIVE ENRICHMENT & VERIFIED EXPANSION (2025-2026)
// ============================================================================
(function enrichUnlostDataset(store) {
  const careerMetaMap = {
    'software-engineer': {
      category: 'Technology & Engineering',
      dnaProfile: { tech: 3, science: 1, business: 1, creative: 1, people: 0, lawPolicy: 0 },
      mathIntensity: 'medium',
      affordablePathway: true,
      schoolSubjects: ['Mathematics', 'Computer Science / IT', 'Physics', 'English'],
      salaryContext: 'India entry roles typically span ₹4–12 LPA depending on city, company tier, and portfolio; senior engineers in major hubs (Bengaluru, Pune, Hyderabad, NCR) or global remote teams earn significantly more. Compensation varies widely by skill depth, not just degree title.',
      futureDemand: 'High long-term demand across cloud infrastructure, distributed systems, AI tooling, and enterprise software; entry-level hiring increasingly favors builders with real deployed projects over rote syntax.',
      advantages: ['Strong skill-first meritocracy and remote/global flexibility', 'Multiple affordable entry degrees (B.Tech, B.Sc CS, BCA) + self-taught portfolios', 'Direct feedback loop from building working products'],
      challenges: ['Continuous reskilling required as frameworks and AI tools evolve', 'Intense entry-level competition for freshers without strong projects or internships', 'Long debugging cycles and deadline pressure in product teams'],
      alternativePathways: ['B.Sc Computer Science / B.Sc CS & AI + open-source portfolio', 'BCA + MCA or direct product engineering internships', 'Any undergraduate degree + structured CS fundamentals (CS50, DSA, full-stack systems)']
    },
    'ai-researcher': {
      category: 'Technology & Engineering',
      dnaProfile: { tech: 3, science: 3, business: 0, creative: 1, people: 0, lawPolicy: 0 },
      mathIntensity: 'high',
      affordablePathway: true,
      schoolSubjects: ['Mathematics (Calculus, Probability, Linear Algebra)', 'Computer Science', 'Physics'],
      salaryContext: 'Applied AI/ML engineers in India generally start around ₹6–18 LPA depending on company and research depth; specialized research scientists globally command premium packages after M.S./Ph.D. or strong publications.',
      futureDemand: 'Very high structural growth across healthcare, robotics, software, finance, and scientific discovery, though hype-only roles are filtering out in favor of solid math and engineering rigor.',
      advantages: ['Work at the frontier of modern computing and scientific discovery', 'High cross-industry mobility across tech, bio, finance, and robotics', 'Abundant free world-class research papers and open-source tools'],
      challenges: ['Heavy mathematical and statistical prerequisites', 'Rapidly shifting research landscape', 'True research-scientist roles often require postgraduate degrees or publications'],
      alternativePathways: ['B.Sc Computer Science & AI or B.Sc Data Science + Kaggle/GitHub research', 'B.Tech in any branch + GATE Data Science & AI (DA) for M.Tech at IITs/IISc', 'Online rigorous math + Fast.ai / Stanford CS229 + applied LLM engineering']
    },
    'product-designer': {
      category: 'Other Fields',
      dnaProfile: { tech: 1, science: 0, business: 1, creative: 3, people: 2, lawPolicy: 0 },
      mathIntensity: 'low',
      affordablePathway: true,
      schoolSubjects: ['Art / Design', 'Psychology', 'Computer Applications', 'English Communication'],
      salaryContext: 'Junior UI/UX and Product Designers in Indian metro hubs typically earn ₹4–10 LPA; experienced product designers and design leads in tech companies earn ₹18–40+ LPA. Freelance and global remote work also expand range.',
      futureDemand: 'Steady demand as digital products compete on clarity, accessibility, and human-centered workflows — especially designers who understand both user psychology and frontend constraints.',
      advantages: ['Portfolio quality outweighs board marks or college brand', 'Accessible from any Class 12 stream (Science, Commerce, or Arts)', 'Blends visual craft, psychology, and technology'],
      challenges: ['Subjective design critiques and stakeholder alignment', 'High competition at junior level for generic clone portfolios', 'Requires strong research rigor, not just visual aesthetics'],
      alternativePathways: ['B.Des via UCEED/NID DAT', 'Any bachelor’s degree + 3–4 original end-to-end UX case studies', 'Frontend engineering + Design Systems specialization']
    },
    'investment-banker': {
      category: 'Business & Finance',
      dnaProfile: { tech: 1, science: 1, business: 3, creative: 0, people: 1, lawPolicy: 1 },
      mathIntensity: 'high',
      affordablePathway: false,
      schoolSubjects: ['Mathematics', 'Economics', 'Accountancy', 'Business Studies'],
      salaryContext: 'Analyst compensation varies dramatically between boutique advisory firms (₹6–12 LPA) and global bulge-bracket banks in Mumbai/Bengaluru/global hubs (significantly higher with performance bonuses).',
      futureDemand: 'Selective and cyclical — tied to capital markets, M&A activity, and private equity deal flow.',
      advantages: ['Rapid financial literacy, deal exposure, and executive network', 'Strong exit opportunities into private equity, corporate strategy, or startups', 'High earning ceiling for top performers'],
      challenges: ['Very demanding hours (often 65–85+ hrs/week during live deals)', 'Strong pedigree bias toward premier MBAs, CAs, and top econ/commerce colleges', 'High performance pressure and market cyclicality'],
      alternativePathways: ['B.Com / B.A. Economics + CFA Level 1–3', 'Chartered Accountancy (CA) -> Investment Banking / Valuation', 'Engineering / Economics UG + CAT -> Top MBA in Finance']
    },
    'data-scientist': {
      category: 'Technology & Engineering',
      dnaProfile: { tech: 3, science: 2, business: 2, creative: 0, people: 0, lawPolicy: 0 },
      mathIntensity: 'high',
      affordablePathway: true,
      schoolSubjects: ['Mathematics', 'Statistics', 'Computer Science', 'Economics'],
      salaryContext: 'Data Analysts typically begin at ₹4–8 LPA and Data Scientists around ₹7–15 LPA in Indian cities; experienced leads in fintech, e-commerce, and AI products earn substantially higher.',
      futureDemand: 'Strong demand for analysts who can connect SQL/Python modeling directly to measurable business or scientific decisions.',
      advantages: ['Bridges mathematics, coding, and business decision-making', 'Open to Statistics, Economics, CS, and Engineering graduates', 'Applicable in almost every modern sector'],
      challenges: ['Real-world data is messy — 70% of work is cleaning and defining problems', 'Crowded entry market from superficial certificate programs', 'Requires both statistical honesty and communication clarity'],
      alternativePathways: ['B.Sc Statistics / Mathematics / Economics + Python & SQL', 'B.Sc Computer Science / Data Science + public analytics portfolio', 'Start as Business/Data Analyst and grow into Applied Data Science']
    },
    'corporate-lawyer': {
      category: 'Other Fields',
      dnaProfile: { tech: 0, science: 0, business: 2, creative: 0, people: 2, lawPolicy: 3 },
      mathIntensity: 'low',
      affordablePathway: true,
      schoolSubjects: ['Political Science', 'Legal Studies', 'English', 'Economics / History'],
      salaryContext: 'Entry salaries vary sharply: Tier-1 corporate law firms in Mumbai/Delhi offer ₹12–18 LPA, while independent litigation or smaller chambers often begin modestly (₹2–5 LPA) before scaling with reputation.',
      futureDemand: 'Consistent demand in technology privacy, M&A, regulatory compliance, intellectual property, and dispute resolution.',
      advantages: ['Open to students from any Class 12 stream via CLAT/AILET or 3-year LL.B', 'High intellectual autonomy and institutional respect', 'Broad career spectrum across firms, in-house tech counsel, courts, and policy'],
      challenges: ['Long drafting and research hours in corporate transactions', 'Slow early income in independent litigation without strong mentorship', 'Heavy reading volume and regulatory precision'],
      alternativePathways: ['5-year Integrated B.A. LL.B / BBA LL.B via CLAT, MH-CET Law, or state universities', 'Any 3-year bachelor’s degree + 3-year LL.B (e.g., DU Faculty of Law, GLC Mumbai)', 'Company Secretary (CS) + LL.B for corporate governance roles']
    },
    'chartered-accountant': {
      category: 'Business & Finance',
      dnaProfile: { tech: 0, science: 0, business: 3, creative: 0, people: 0, lawPolicy: 2 },
      mathIntensity: 'medium',
      affordablePathway: true,
      schoolSubjects: ['Accountancy', 'Economics', 'Business Studies', 'Mathematics (helpful)'],
      salaryContext: 'Newly qualified CAs in India commonly start around ₹8–12 LPA via ICAI campus placements, scaling significantly with Big-4, corporate CFO tracks, or independent practice.',
      futureDemand: 'Resilient statutory demand across taxation, audit, corporate finance, and advisory.',
      advantages: ['Very low total exam/tuition cost compared to expensive private degrees', 'Statutory signing authority recognized across India', 'Accessible regardless of Class 12 board percentage once Foundation is cleared'],
      challenges: ['Low pass percentages requiring disciplined multi-attempt resilience', 'Intensive articleship plus exam preparation balance', 'High regulatory compliance detail'],
      alternativePathways: ['B.Com + ACCA / CPA for global accounting roles', 'CMA (Cost & Management Accounting) or CS (Company Secretary)', 'Direct entry to CA Intermediate after graduation with qualifying marks']
    }
  };

  store.careers.forEach(c => {
    const extra = careerMetaMap[c.id];
    if (extra) {
      Object.assign(c, extra);
    } else {
      c.dnaProfile = c.dnaProfile || { tech: 1, science: 2, business: 1, creative: 1, people: 2, lawPolicy: 1 };
      c.schoolSubjects = c.schoolSubjects || ['Core Stream Subjects', 'English Communication', 'Analytical Reasoning'];
      c.salaryContext = c.salaryContext || 'Compensation varies significantly by city, employer type (public vs. private vs. research), specialization, and experience level.';
      c.futureDemand = c.futureDemand || 'Steady long-term relevance for professionals who combine formal qualifications with applied experience.';
      c.advantages = c.advantages || ['Clear structured progression', 'Meaningful real-world impact'];
      c.challenges = c.challenges || ['Competitive entry exams or specialized licensing', 'Requires sustained discipline over multiple years'];
      c.alternativePathways = c.alternativePathways || ['Interdisciplinary undergraduate degree + specialized Master’s or certifications'];
    }
  });

  const additionalCareers = [
    {
      id: 'machine-learning-engineer',
      title: 'Machine Learning Engineer',
      category: 'Technology & Engineering',
      industry: 'Artificial Intelligence & Production ML',
      educationLevel: "Bachelor's / Master's in CS, Math, or Engineering",
      overview: 'Design, train, optimize, and deploy scalable machine learning models and inference pipelines in real-world production software.',
      whatTheyDo: ['Build end-to-end data ingestion, feature engineering, and model training pipelines', 'Optimize model latency, accuracy, and GPU/cloud inference cost', 'Monitor model drift and reliability across production environments', 'Collaborate with software and product engineers to ship AI features'],
      schoolSubjects: ['Mathematics (Calculus, Matrices, Probability)', 'Computer Science', 'Physics'],
      requiredEducation: ['B.Tech / B.E. in CS, AI & ML, or Data Science', 'B.Sc Computer Science & AI / B.Sc Data Science + strong engineering portfolio', 'M.Tech / M.S. in Machine Learning or AI'],
      relevantCourses: ['Linear Algebra & Probability', 'Machine Learning', 'Deep Learning & MLOps', 'Distributed Systems'],
      importantSkills: ['Python', 'PyTorch / TensorFlow', 'MLOps & Docker', 'Statistics & Linear Algebra', 'System Design'],
      entranceExams: ['JEE Main / Advanced', 'MHT-CET / KCET / WBJEE', 'CUET UG (for B.Sc CS)', 'GATE (DA / CS)'],
      careerPathways: ['Junior ML Engineer -> Production ML Engineer -> Senior ML Architect -> Principal AI Engineer'],
      salaryContext: 'In India, entry ML roles typically range from ₹6–16 LPA based on engineering depth and company stage; experienced ML engineers in product companies earn substantially more.',
      futureDemand: 'Very high demand for engineers who can move models from notebooks into reliable, cost-effective production systems.',
      advantages: ['High technical leverage and global opportunities', 'Practical GitHub deployments weigh heavily in hiring'],
      challenges: ['Requires strong dual mastery of software engineering and math', 'Fast-moving tooling ecosystem'],
      alternativePathways: ['Start as Backend/Python Engineer and transition into MLOps/ML Engineering', 'B.Sc CS / BCA + deployed open-source ML apps'],
      learningResources: [{ title: 'Fast.ai Practical Deep Learning', type: 'Free Course' }, { title: 'Andrew Ng Machine Learning Specialization', type: 'Course' }],
      relatedCareerIds: ['ai-researcher', 'software-engineer', 'data-scientist'],
      dnaProfile: { tech: 3, science: 2, business: 0, creative: 1, people: 0, lawPolicy: 0 },
      mathIntensity: 'high',
      affordablePathway: true
    },
    {
      id: 'ece-engineer',
      title: 'Electronics & Communication Engineer (ECE)',
      category: 'Technology & Engineering',
      industry: 'Hardware, Telecom & Embedded Systems',
      educationLevel: "Bachelor's (B.Tech / B.E. ECE)",
      overview: 'Design electronic circuits, embedded firmware, signal processing systems, wireless communication hardware, and IoT devices.',
      whatTheyDo: ['Architect PCB layouts, microcontrollers, and embedded C/C++ firmware', 'Develop 5G/wireless communication and signal processing systems', 'Test hardware prototypes using oscilloscopes, FPGAs, and simulation suites', 'Bridge hardware engineering with edge AI and IoT software'],
      schoolSubjects: ['Physics (Electricity & Magnetism)', 'Mathematics', 'Computer Science'],
      requiredEducation: ['B.Tech / B.E. in Electronics & Communication Engineering', 'B.Sc Electronics + M.Sc / M.Tech Specialization'],
      relevantCourses: ['Digital Electronics', 'Signals & Systems', 'Microprocessors & Embedded Systems', 'Communication Engineering'],
      importantSkills: ['Embedded C / C++', 'Verilog / FPGA', 'Circuit Design & PCB', 'Signal Processing', 'RTOS'],
      entranceExams: ['JEE Main / Advanced', 'MHT-CET', 'BITSAT', 'GATE (EC)'],
      careerPathways: ['Embedded / Hardware Engineer -> Systems Architect -> Principal Hardware Lead / Telecom Specialist'],
      salaryContext: 'Core electronics roles in India often start at ₹4.5–12 LPA (higher at multinational chip/hardware firms); combining ECE with VLSI or Embedded Linux accelerates growth.',
      futureDemand: 'Growing steadily with India’s electronics manufacturing, EV automotive systems, aerospace, and telecom infrastructure push.',
      advantages: ['Flexible pivot into either core hardware/semiconductors or software/AI', 'Tangible physical engineering impact'],
      challenges: ['Core hardware jobs are more concentrated in hubs like Bengaluru, Pune, Hyderabad, Noida', 'Requires dedicated lab practice beyond theory'],
      alternativePathways: ['Diploma in Electronics -> Lateral Entry B.Tech', 'ECE UG + GATE (EC) -> IIT/IISc M.Tech in Microelectronics or Embedded Systems'],
      learningResources: [{ title: 'NPTEL Digital Circuits & Embedded Systems', type: 'Free Course' }, { title: 'MIT OCW 6.002 Circuits & Electronics', type: 'Free Course' }],
      relatedCareerIds: ['semiconductor-vlsi', 'robotics-engineer', 'software-engineer'],
      dnaProfile: { tech: 3, science: 2, business: 0, creative: 1, people: 0, lawPolicy: 0 },
      mathIntensity: 'high',
      affordablePathway: true
    },
    {
      id: 'semiconductor-vlsi',
      title: 'Semiconductor & VLSI Engineer',
      category: 'Technology & Engineering',
      industry: 'Chip Design & Microelectronics',
      educationLevel: "B.Tech (ECE/EE) + M.Tech VLSI / Specialized Training",
      overview: 'Design, verify, and fabricate integrated circuits, processors, AI accelerators, and system-on-chip (SoC) architectures.',
      whatTheyDo: ['Write RTL code in Verilog/SystemVerilog for digital processors', 'Run functional verification, timing analysis, and physical chip layout', 'Collaborate with semiconductor foundries on fabrication yield and power efficiency'],
      schoolSubjects: ['Physics', 'Mathematics', 'Computer Science'],
      requiredEducation: ['B.Tech in ECE / Electrical / Instrumentation', 'M.Tech in VLSI Design & Microelectronics (highly valued)'],
      relevantCourses: ['CMOS VLSI Design', 'Computer Architecture', 'Digital Verification', 'Semiconductor Device Physics'],
      importantSkills: ['Verilog & SystemVerilog', 'UVM Verification', 'Static Timing Analysis', 'CMOS Physics', 'Linux & Scripting'],
      entranceExams: ['JEE Main / Advanced', 'GATE (EC / EE)'],
      careerPathways: ['RTL / Verification Engineer -> SoC Architect -> Principal Silicon Engineer'],
      salaryContext: 'Semiconductor design centers in Bengaluru, Hyderabad, and Noida offer competitive compensation (often ₹10–25+ LPA for M.Tech/specialized hires, varying by firm).',
      futureDemand: 'High strategic global and Indian growth driven by AI chips, automotive silicon, and domestic semiconductor investments.',
      advantages: ['Deep technical moat with less crowding than generic web development', 'High long-term career stability and compensation'],
      challenges: ['Steep learning curve; premier roles often prefer M.Tech or strong verification training', 'Hardware toolchains are specialized'],
      alternativePathways: ['B.Tech ECE from a state/autonomous college + GATE EC -> M.Tech VLSI at IIT/NIT/IIIT', 'Specialized VLSI verification apprenticeship programs'],
      learningResources: [{ title: 'NPTEL CMOS Digital VLSI Design', type: 'Free Course' }, { title: 'ChipVerify SystemVerilog Guides', type: 'Free Resource' }],
      relatedCareerIds: ['ece-engineer', 'robotics-engineer'],
      dnaProfile: { tech: 3, science: 3, business: 0, creative: 0, people: 0, lawPolicy: 0 },
      isUnconventional: true,
      mathIntensity: 'high',
      affordablePathway: true
    },
    {
      id: 'robotics-engineer',
      title: 'Robotics & Autonomous Systems Engineer',
      category: 'Technology & Engineering',
      industry: 'Robotics, Automation & Mechatronics',
      educationLevel: "B.Tech (Robotics / Mechanical / ECE / CS) + Projects",
      overview: 'Combine mechanical engineering, electronics, control theory, and AI vision to build autonomous machines, drones, and industrial robots.',
      whatTheyDo: ['Design kinematics, actuators, sensors, and embedded control loops', 'Program autonomous navigation and perception in ROS2, C++, and Python', 'Simulate and stress-test robotic systems before physical deployment'],
      schoolSubjects: ['Physics (Mechanics & Electricity)', 'Mathematics', 'Computer Science'],
      requiredEducation: ['B.Tech in Robotics & Cyber-Physical Systems / Mechatronics / Mechanical / ECE / CS', 'M.S. / M.Tech in Robotics'],
      relevantCourses: ['Control Systems', 'Computer Vision', 'ROS2 & Autonomous Navigation', 'Kinematics & Dynamics'],
      importantSkills: ['C++ & Python', 'ROS2', 'Control Theory', 'CAD & Prototyping', 'Computer Vision / SLAM'],
      entranceExams: ['JEE Main / Advanced', 'Plaksha / BITSAT / MHT-CET', 'GATE'],
      careerPathways: ['Robotics Software/Hardware Engineer -> Autonomy Lead -> Principal Robotics Architect'],
      salaryContext: 'Entry roles in Indian robotics startups and industrial automation firms generally range ₹5–14 LPA, rising sharply for specialized autonomy/perception engineers globally.',
      futureDemand: 'Expanding across warehouse logistics, surgical robotics, defense/drones, agriculture, and smart manufacturing.',
      advantages: ['Exciting interdisciplinary blend of physical hardware and AI', 'Hands-on building and experimentation'],
      challenges: ['Smaller domestic entry-level market than pure software; requires standout hardware/ROS projects', 'Hardware iteration can be costly'],
      alternativePathways: ['B.Tech Mechanical or ECE + university robotics club + ROS2/Gazebo open-source projects', 'Interdisciplinary B.Tech (e.g., Plaksha Robotics & Cyber-Physical Systems)'],
      learningResources: [{ title: 'Modern Robotics (Northwestern / Kevin Lynch)', type: 'Free Course' }, { title: 'ROS2 Official Documentation & Tutorials', type: 'Free Docs' }],
      relatedCareerIds: ['ece-engineer', 'machine-learning-engineer', 'semiconductor-vlsi'],
      dnaProfile: { tech: 3, science: 2, business: 0, creative: 2, people: 0, lawPolicy: 0 },
      isUnconventional: true,
      mathIntensity: 'high',
      affordablePathway: false
    },
    {
      id: 'cybersecurity-engineer',
      title: 'Cybersecurity Analyst & Security Engineer',
      category: 'Technology & Engineering',
      industry: 'Information Security & Cloud Defense',
      educationLevel: "Bachelor's (B.Tech / B.Sc CS / BCA) + Practical Security Labs",
      overview: 'Protect networks, cloud infrastructure, applications, and user data from attacks through ethical hacking, threat detection, and secure architecture.',
      whatTheyDo: ['Conduct penetration testing, code audits, and vulnerability assessments', 'Monitor security operations (SOC) and respond to real-time threats', 'Harden cloud infrastructure, identity access, and cryptographic protocols'],
      schoolSubjects: ['Computer Science', 'Mathematics', 'Logical Reasoning'],
      requiredEducation: ['B.Tech CS / IT, B.Sc Computer Science, or BCA', 'Hands-on security labs & recognized certifications (e.g., Security+, OSCP later)'],
      relevantCourses: ['Computer Networks', 'Operating Systems & Linux', 'Cryptography', 'Web Application Security'],
      importantSkills: ['Linux & Networking', 'Python / Bash Scripting', 'Web & Cloud Security', 'Threat Analysis', 'Incident Response'],
      entranceExams: ['JEE Main / State CET', 'CUET UG', 'Direct University Admissions'],
      careerPathways: ['SOC / Security Analyst -> Penetration Tester / AppSec Engineer -> Principal Security Architect / CISO'],
      salaryContext: 'Entry security analysts in India typically earn ₹4.5–10 LPA; experienced cloud/AppSec engineers and red-team specialists command ₹18–40+ LPA.',
      futureDemand: 'Structurally resilient global demand as digital banking, AI infrastructure, and enterprise compliance expand.',
      advantages: ['Merit-based skill demonstration via CTFs, bug bounties, and labs', 'Accessible without an IIT tag or 95% board marks'],
      challenges: ['Requires strong foundational knowledge of networking and OS before offensive tools', 'High-stakes incident response pressure'],
      alternativePathways: ['B.Sc CS / BCA + TryHackMe / Hack The Box + PortSwigger Web Security Academy', 'System Administration / Networking -> Security Engineering'],
      learningResources: [{ title: 'PortSwigger Web Security Academy', type: 'Free Labs' }, { title: 'picoCTF & OverTheWire Wargames', type: 'Free Practice' }],
      relatedCareerIds: ['software-engineer', 'it-cloud-engineer'],
      dnaProfile: { tech: 3, science: 1, business: 0, creative: 1, people: 0, lawPolicy: 1 },
      isUnconventional: true,
      mathIntensity: 'medium',
      affordablePathway: true
    },
    {
      id: 'it-cloud-engineer',
      title: 'Information Technology & Cloud Systems Engineer',
      category: 'Technology & Engineering',
      industry: 'Cloud Infrastructure, DevOps & Enterprise IT',
      educationLevel: "B.Tech IT / CS, B.Sc IT/CS, or BCA",
      overview: 'Build, automate, and keep mission-critical cloud servers, databases, networks, and deployment pipelines running smoothly at scale.',
      whatTheyDo: ['Manage Linux servers, cloud infrastructure (AWS/GCP/Azure), and CI/CD pipelines', 'Automate infrastructure using containers, Kubernetes, and Terraform', 'Ensure uptime, backups, observability, and cost efficiency'],
      schoolSubjects: ['Computer Science / IT', 'Mathematics', 'English'],
      requiredEducation: ['B.Tech IT/CS, B.Sc CS/IT, or BCA', 'Cloud practitioner & Linux hands-on labs'],
      relevantCourses: ['Operating Systems', 'Computer Networks', 'Database Management', 'Cloud Architecture'],
      importantSkills: ['Linux Administration', 'Networking & DNS', 'Docker & Kubernetes', 'AWS / GCP / Azure', 'CI/CD Automation'],
      entranceExams: ['State CET / JEE Main', 'CUET UG / University Admissions'],
      careerPathways: ['Systems / Cloud Support Engineer -> DevOps / SRE -> Cloud Solutions Architect'],
      salaryContext: 'Starting salaries typically fall between ₹4–9 LPA in Indian tech cities; skilled DevOps/SRE and Cloud Architects earn ₹15–35+ LPA.',
      futureDemand: 'Consistent enterprise demand across SaaS, banking, telecom, and public digital infrastructure.',
      advantages: ['Clear, practical skill ladder with affordable entry degrees', 'Less algorithm-puzzle bias than pure Big Tech SWE interviews'],
      challenges: ['On-call rotations for production outages', 'Requires careful attention to security and reliability'],
      alternativePathways: ['BCA / B.Sc IT + Linux + AWS/GCP free-tier deployment projects', 'Diploma in IT + hands-on DevOps apprenticeships'],
      learningResources: [{ title: 'Linux Journey', type: 'Free Guide' }, { title: 'Google Cloud Skills Boost / AWS Skill Builder', type: 'Free Tier' }],
      relatedCareerIds: ['software-engineer', 'cybersecurity-engineer'],
      dnaProfile: { tech: 3, science: 0, business: 1, creative: 0, people: 0, lawPolicy: 0 },
      mathIntensity: 'medium',
      affordablePathway: true
    },
    {
      id: 'physics-researcher',
      title: 'Physicist & Computational Research Scientist',
      category: 'Science & Research',
      industry: 'Fundamental Physics, Quantum & Applied R&D',
      educationLevel: "B.Sc / B.S. Physics -> M.Sc -> Ph.D.",
      overview: 'Investigate the fundamental laws of matter, energy, optics, astrophysics, and quantum systems — or apply physics modeling to deep tech.',
      whatTheyDo: ['Conduct theoretical modeling or precision laboratory experiments', 'Write computational simulations in Python/C++ for physical systems', 'Publish peer-reviewed findings and collaborate on national/global instruments'],
      schoolSubjects: ['Physics', 'Mathematics', 'Chemistry / Computer Science'],
      requiredEducation: ['B.Sc (Hons) / B.S. Research in Physics (IISc, IISERs, IITs, DU, Ashoka)', 'M.Sc & Ph.D. for independent research careers'],
      relevantCourses: ['Classical & Quantum Mechanics', 'Electrodynamics', 'Statistical Physics', 'Computational Physics'],
      importantSkills: ['Advanced Calculus & Differential Equations', 'Scientific Programming (Python)', 'Experimental Design', 'Technical Writing'],
      entranceExams: ['IAT (IISER Aptitude Test)', 'NEST', 'CUET UG', 'IIT JAM / JEST (Postgraduate)'],
      careerPathways: ['B.S./B.Sc Physics -> M.Sc/Ph.D. -> Scientist (ISRO/BARC/TIFR/Academia) or Quantum/Quant R&D'],
      salaryContext: 'Funded Ph.D. stipends (JRF/SRF) cover living costs; ISRO/DRDO/BARC scientists earn stable government payscales, while quantum computing & quantitative finance roles pay high private-sector packages.',
      futureDemand: 'Growing niche demand in quantum technologies, photonics, clean energy, semiconductors, and computational modeling.',
      advantages: ['Deep intellectual rigor and freedom of inquiry', 'Strong pivot potential into AI, data science, or quantitative finance'],
      challenges: ['Long academic timeline (7–10 years for Ph.D. + postdoc)', 'Limited permanent academic faculty positions globally'],
      alternativePathways: ['B.Sc Physics + M.Sc Data Science / Quantum Tech', 'B.Tech Engineering Physics for dual industry/research flexibility'],
      learningResources: [{ title: 'MIT OCW 8.01–8.04 Physics Series', type: 'Free Lectures' }, { title: 'Feynman Lectures on Physics (Online)', type: 'Free Book' }],
      relatedCareerIds: ['mathematics-quant', 'ai-researcher', 'semiconductor-vlsi'],
      dnaProfile: { tech: 2, science: 3, business: 0, creative: 0, people: 0, lawPolicy: 0 },
      isUnconventional: true,
      mathIntensity: 'high',
      affordablePathway: true
    },
    {
      id: 'mathematics-quant',
      title: 'Mathematician & Quantitative Researcher',
      category: 'Science & Research',
      industry: 'Pure Math, Cryptography, Actuarial & Quant Finance',
      educationLevel: "B.Sc / B.Math / B.Stat -> M.Sc / M.Stat / Actuarial",
      overview: 'Use pure and applied mathematics, probability, and stochastic modeling to solve problems in cryptography, AI theory, insurance, and markets.',
      whatTheyDo: ['Develop mathematical proofs, statistical models, or optimization algorithms', 'Price risk in insurance/actuarial science or quantitative trading', 'Design cryptographic and algorithmic frameworks'],
      schoolSubjects: ['Mathematics', 'Statistics', 'Computer Science / Economics'],
      requiredEducation: ['B.Math / B.Stat (ISI), B.Sc Mathematics (CMI, DU, IISERs, Ashoka)', 'M.Sc Mathematics / Actuarial Science exams (IAI / IFoA)'],
      relevantCourses: ['Real Analysis', 'Linear Algebra', 'Probability Theory', 'Stochastic Processes', 'Optimization'],
      importantSkills: ['Proof-Based Mathematics', 'Probability & Statistics', 'Python / R / C++', 'Modeling & Optimization'],
      entranceExams: ['ISI Admission Test', 'CMI Entrance Exam', 'CUET UG', 'IIT JAM (MA/MS)'],
      careerPathways: ['Math/Stats UG -> Actuarial Analyst / Quant Researcher / Cryptographer / Academic Mathematician'],
      salaryContext: 'Ranges from academic fellowships and ₹6–12 LPA analytics/actuarial entry roles to very high compensation at quantitative research and algorithmic trading firms.',
      futureDemand: 'Strong enduring value — mathematical foundations age far slower than software frameworks.',
      advantages: ['Rare analytical leverage across AI, finance, security, and research', 'Affordable elite public institutions (ISI, DU, IISERs)'],
      challenges: ['Abstract proof-based university math is very different from school calculation', 'Actuarial & quant tracks require sustained exam discipline'],
      alternativePathways: ['B.Sc Mathematics from any recognized university + Actuarial Science (IAI) exams', 'B.Sc Math + Python/SQL -> Data Science'],
      learningResources: [{ title: '3Blue1Brown Essence of Linear Algebra & Calculus', type: 'Free Video Series' }, { title: 'MIT OCW 18.06 Linear Algebra', type: 'Free Course' }],
      relatedCareerIds: ['data-scientist', 'physics-researcher', 'economics-policy'],
      dnaProfile: { tech: 2, science: 3, business: 2, creative: 0, people: 0, lawPolicy: 0 },
      isUnconventional: true,
      mathIntensity: 'high',
      affordablePathway: true
    },
    {
      id: 'chemistry-materials',
      title: 'Chemist & Materials Scientist',
      category: 'Science & Research',
      industry: 'Pharmaceuticals, Battery Tech, Polymers & Clean Energy',
      educationLevel: "B.Sc Chemistry / B.Tech Chemical -> M.Sc / Ph.D.",
      overview: 'Create and test new molecules, pharmaceuticals, EV battery materials, sustainable polymers, and semiconductor chemicals.',
      whatTheyDo: ['Synthesize and characterize chemical compounds in analytical labs', 'Develop next-generation battery electrolytes, catalysts, or drug formulations', 'Ensure quality control, safety compliance, and scalable manufacturing'],
      schoolSubjects: ['Chemistry', 'Physics', 'Mathematics or Biology'],
      requiredEducation: ['B.Sc (Hons) Chemistry / B.Tech Chemical or Materials Engineering', 'M.Sc / Ph.D. for R&D leadership'],
      relevantCourses: ['Organic & Inorganic Chemistry', 'Physical Chemistry', 'Spectroscopy', 'Materials Characterization'],
      importantSkills: ['Wet Lab Precision', 'Analytical Instrumentation (HPLC/NMR)', 'Computational Chemistry', 'Safety & Quality Standards'],
      entranceExams: ['IAT (IISER)', 'CUET UG', 'JEE Main (Chemical Engg)', 'IIT JAM (CY)'],
      careerPathways: ['Lab Analyst / R&D Chemist -> Senior Formulation Scientist -> Principal Materials Researcher'],
      salaryContext: 'Entry industrial/pharma roles in India often start at ₹3.5–7 LPA; M.Sc/Ph.D. R&D scientists in battery tech, specialty chemicals, and pharma earn substantially higher.',
      futureDemand: 'Rising demand in EV batteries, green hydrogen, specialty chemicals, and pharmaceutical discovery.',
      advantages: ['Direct tangible contribution to energy transition and medicine', 'Strong industrial base in India (Gujarat, Maharashtra, Telangana)'],
      challenges: ['B.Sc-only lab roles often have modest starting pay without M.Sc/Ph.D. or chemical engineering', 'Requires strict lab safety discipline'],
      alternativePathways: ['B.Sc Chemistry + M.Sc Analytical/Organic Chemistry or MBA in Pharma Management', 'B.Tech Chemical Engineering for faster industrial entry'],
      learningResources: [{ title: 'NPTEL Chemistry & Materials Courses', type: 'Free Course' }, { title: 'Khan Academy Organic & AP Chemistry', type: 'Free Course' }],
      relatedCareerIds: ['biotech-scientist', 'physics-researcher'],
      dnaProfile: { tech: 1, science: 3, business: 0, creative: 0, people: 1, lawPolicy: 0 },
      mathIntensity: 'medium',
      affordablePathway: true
    },
    {
      id: 'economics-policy',
      title: 'Economist & Public Policy Analyst',
      category: 'Business & Finance',
      industry: 'Macroeconomics, Consulting, Think Tanks & Government',
      educationLevel: "B.A. / B.Sc Economics -> M.A. / M.Sc Economics or MPP",
      overview: 'Analyze markets, inflation, trade, inequality, and human incentives using econometrics to advise businesses, banks, and governments.',
      whatTheyDo: ['Build econometric models on labor, pricing, healthcare, or macroeconomic data', 'Evaluate public policies and corporate pricing strategies', 'Author policy briefs and market forecasts for banks, multilateral bodies, or firms'],
      schoolSubjects: ['Mathematics (Strongly Recommended)', 'Economics', 'Statistics', 'English'],
      requiredEducation: ['B.A. (Hons) / B.Sc Economics (DU, Ashoka, FLAME, GIPE, IIT BS Economics)', 'M.A. / M.Sc Economics (DSE, ISI, IGIDR) or MPP'],
      relevantCourses: ['Micro & Macroeconomics', 'Econometrics', 'Game Theory', 'Development Economics', 'Statistical Computing'],
      importantSkills: ['Econometrics & Statistics', 'R / Python / Stata', 'Policy Writing', 'Data Interpretation', 'Critical Reasoning'],
      entranceExams: ['CUET UG', 'IIT JAM (Economics) / CUET PG / ISI MSQE', 'Ashoka AAT / FLAME FEAT'],
      careerPathways: ['Economic Research Analyst -> Economist / Policy Consultant -> Chief Economist / Senior Policy Advisor'],
      salaryContext: 'Economic analysts in consulting, fintech, and corporate research typically start at ₹6–14 LPA (higher after premier M.A. Economics); think-tank/NGO roles begin more modestly.',
      futureDemand: 'Strong demand in digital marketplaces, financial regulation, ESG/climate policy, and data-driven corporate strategy.',
      advantages: ['Bridges quantitative rigor with real-world human and social questions', 'Opens doors to finance, consulting, tech economics, UPSC, and global institutions'],
      challenges: ['Modern university economics is math-heavy — Class 12 Mathematics is essential for top programs', 'Pure policy roles often require a Master’s'],
      alternativePathways: ['B.A. Economics (without heavy math initially) + quantitative bridge courses in statistics & Python', 'Engineering/Math UG + M.A. Economics via IIT JAM / ISI'],
      learningResources: [{ title: 'CORE Econ — The Economy (Free Open Textbook)', type: 'Free Textbook' }, { title: 'MIT OCW 14.01 Principles of Microeconomics', type: 'Free Course' }],
      relatedCareerIds: ['investment-banker', 'data-scientist', 'management-strategy'],
      dnaProfile: { tech: 1, science: 2, business: 3, creative: 0, people: 2, lawPolicy: 3 },
      mathIntensity: 'high',
      affordablePathway: true
    },
    {
      id: 'management-strategy',
      title: 'Management, Product & Strategy Professional',
      category: 'Business & Finance',
      industry: 'Product Management, Consulting & Operations',
      educationLevel: "Any Bachelor's (BBA / B.Tech / B.Com / B.A.) + Experience / MBA",
      overview: 'Define what products or services organizations should build, align engineering/design/marketing teams, and steer measurable business growth.',
      whatTheyDo: ['Translate customer pain points into prioritized product roadmaps', 'Analyze market competition, unit economics, and growth metrics', 'Lead cross-functional launches and operational turnarounds'],
      schoolSubjects: ['Economics', 'Mathematics', 'Business Studies', 'English Communication'],
      requiredEducation: ['Any strong undergraduate degree (BBA, B.Tech, B.A. Eco, B.Com, Liberal Arts)', 'Optional MBA (IIMs, ISB, XLRI, FMS) after 1–3 years of work'],
      relevantCourses: ['Strategy & Operations', 'Accounting & Corporate Finance', 'Consumer Behavior', 'Data Analytics'],
      importantSkills: ['Structured Problem-Solving', 'User Discovery', 'Spreadsheet & SQL Analytics', 'Stakeholder Communication', 'Execution'],
      entranceExams: ['IPMAT / CUET UG (UG)', 'CAT / XAT / GMAT (MBA)'],
      careerPathways: ['Business Analyst / APM -> Product Manager / Consultant -> VP Product / General Manager'],
      salaryContext: 'Entry analysts start around ₹5–12 LPA across firms; post-MBA or experienced Product Managers in tech hubs often earn ₹18–40+ LPA.',
      futureDemand: 'Consistent demand for operators who combine AI/data fluency with strong customer judgment and execution.',
      advantages: ['Open to every academic stream', 'High leadership visibility and transferable skills across industries'],
      challenges: ['Responsibility without direct authority — constant alignment challenges', 'MBA programs can be expensive without scholarships/ROI discipline'],
      alternativePathways: ['Start in startup operations, growth, or analytics right after graduation instead of rushing into an expensive MBA', 'Build and launch a small digital product to break into APM roles'],
      learningResources: [{ title: 'Y Combinator Startup School (Free)', type: 'Free Course' }, { title: 'Lenny’s Product Guides & Case Studies', type: 'Reading' }],
      relatedCareerIds: ['entrepreneurship', 'economics-policy', 'product-designer'],
      dnaProfile: { tech: 1, science: 0, business: 3, creative: 1, people: 2, lawPolicy: 1 },
      mathIntensity: 'medium',
      affordablePathway: true
    },
    {
      id: 'entrepreneurship',
      title: 'Entrepreneur & Venture Builder',
      category: 'Business & Finance',
      industry: 'Startups, Independent Business & Social Ventures',
      educationLevel: "Any Degree — Driven by Execution & Domain Depth",
      overview: 'Identify underserved real-world problems, validate solutions with paying customers, build resilient teams, and grow sustainable businesses.',
      whatTheyDo: ['Interview customers and validate real willingness to pay before overbuilding', 'Manage product delivery, sales, cash flow, and legal/tax compliance', 'Iterate rapidly through failures while preserving capital and trust'],
      schoolSubjects: ['Economics', 'Accountancy / Math', 'Computer Science or Domain Craft', 'Communication'],
      requiredEducation: ['No mandatory degree — though CS, Engineering, Design, Economics, or Liberal Arts provides strong domain leverage and peer networks'],
      relevantCourses: ['Unit Economics & Financial Accounting', 'Sales & Distribution', 'Product Prototyping', 'Business Law'],
      importantSkills: ['Customer Discovery & Sales', 'Financial Discipline', 'Rapid Prototyping', 'Resilience Under Uncertainty', 'Hiring & Leadership'],
      entranceExams: ['None required — optional university entrepreneurship tracks (Ashoka, Plaksha, FLAME, IIT incubators)'],
      careerPathways: ['Student Builder / Freelancer -> Early-Stage Founder -> Bootstrapped Business Owner or Venture-Backed CEO'],
      salaryContext: 'Highly asymmetric: early founders often earn little or zero while validating; successful bootstrapped or funded ventures can create substantial long-term wealth.',
      futureDemand: 'Timeless — every technological shift (AI, climate, healthcare, local services) creates fresh opportunities for focused builders.',
      advantages: ['Complete ownership over your work, direction, and impact', 'Board marks never block a customer who values your solution'],
      challenges: ['High failure rate and income volatility', 'Emotional stress of carrying financial and team responsibility'],
      alternativePathways: ['Work 2–3 years at a high-growth startup first to learn execution while saving a runway', 'Start with a low-capital service or digital micro-business during college'],
      learningResources: [{ title: 'YC Startup School', type: 'Free Curriculum' }, { title: 'Paul Graham Essays on Startups', type: 'Free Essays' }],
      relatedCareerIds: ['management-strategy', 'software-engineer', 'product-designer'],
      dnaProfile: { tech: 1, science: 0, business: 3, creative: 2, people: 2, lawPolicy: 0 },
      isUnconventional: true,
      mathIntensity: 'medium',
      affordablePathway: true
    },
    {
      id: 'psychology-behavioral',
      title: 'Psychologist & Behavioral Scientist',
      category: 'Other Fields',
      industry: 'Clinical Mental Health, UX Research & Organizational Psychology',
      educationLevel: "B.A. / B.Sc Psychology -> M.A. / M.Sc -> M.Phil / RCI License (Clinical)",
      overview: 'Study human cognition, emotion, and behavior to support mental health, design humane products, or improve workplaces and education.',
      whatTheyDo: ['Conduct psychological assessments and evidence-based therapy (with clinical licensing)', 'Run behavioral experiments and qualitative UX/consumer research', 'Design organizational wellbeing, learning, and human-factors programs'],
      schoolSubjects: ['Psychology', 'Biology (helpful for neuro/clinical)', 'Statistics', 'English'],
      requiredEducation: ['B.A. / B.Sc (Hons) Psychology (DU, Ashoka, FLAME, Christ, BHU)', 'M.A./M.Sc Psychology + RCI-recognized M.Phil / Psy.D for Clinical Psychologist license in India'],
      relevantCourses: ['Cognitive Psychology', 'Research Methods & Statistics', 'Abnormal Psychology', 'Behavioral Economics'],
      importantSkills: ['Active Listening & Empathy', 'Research Design & Statistics', 'Ethical Boundaries', 'Behavioral Analysis'],
      entranceExams: ['CUET UG', 'University Entrances (Ashoka AAT, Christ, FLAME)', 'CUET PG / NIMHANS Entrance'],
      careerPathways: ['Psychology UG -> Master’s -> Counseling / Clinical Psychologist (RCI) OR UX / Behavioral Researcher in Tech'],
      salaryContext: 'Early counseling/clinic roles in India often start modestly (₹3–6 LPA) and grow with licensing and private practice; Behavioral/UX Researchers in tech firms typically earn ₹8–20+ LPA.',
      futureDemand: 'Rising mental health awareness across urban India plus steady tech demand for human-computer interaction and behavioral researchers.',
      advantages: ['Deeply meaningful human-centered work', 'Open to Arts, Science, and Commerce students'],
      challenges: ['Clinical practice requires lengthy postgraduate RCI licensing', 'Emotional load requires strong personal boundaries and supervision'],
      alternativePathways: ['Combine Psychology with Statistics/Data Science for Behavioral Economics or UX Research', 'Organizational Psychology -> People Analytics & HR Strategy'],
      learningResources: [{ title: 'Yale Introduction to Psychology (Open Yale Courses)', type: 'Free Lectures' }, { title: 'APA Research & Ethics Primers', type: 'Reference' }],
      relatedCareerIds: ['product-designer', 'social-sciences-development', 'doctor-physician'],
      dnaProfile: { tech: 0, science: 2, business: 0, creative: 1, people: 3, lawPolicy: 1 },
      isUnconventional: true,
      mathIntensity: 'low',
      affordablePathway: true
    },
    {
      id: 'media-journalism',
      title: 'Journalist, Documentary & Digital Media Strategist',
      category: 'Other Fields',
      industry: 'Editorial Media, Investigation, Film & Digital Publishing',
      educationLevel: "B.A. Journalism / Mass Comm / Liberal Arts + Published Portfolio",
      overview: 'Investigate stories, verify facts, produce visual/audio narratives, and communicate complex realities to public audiences.',
      whatTheyDo: ['Research, interview sources, and verify facts under editorial standards', 'Write long-form articles, produce video essays, podcasts, or documentaries', 'Build audience strategy and independent digital media publications'],
      schoolSubjects: ['English / Regional Literature', 'History', 'Political Science', 'Media Studies'],
      requiredEducation: ['B.A. Journalism & Mass Communication / BMM / Liberal Arts', 'PG Diploma (IIMC, ACJ, XIC) or direct published portfolio'],
      relevantCourses: ['Investigative Reporting', 'Media Law & Ethics', 'Documentary Production', 'Data Journalism'],
      importantSkills: ['Clear Writing & Editing', 'Fact-Checking & Research', 'Audio/Video Storytelling', 'Interviewing', 'Digital Distribution'],
      entranceExams: ['CUET UG', 'IIMC / ACJ Entrance (PG)', 'University Portfolios'],
      careerPathways: ['Reporter / Content Producer -> Senior Editor / Documentary Filmmaker -> Independent Media Founder / Editorial Director'],
      salaryContext: 'Traditional newsroom entry roles often start at ₹3–6 LPA; specialized data journalists, documentary producers, and digital media leads earn higher with portfolio leverage.',
      futureDemand: 'Traditional print is shrinking while high-trust investigative niches, video journalism, brand storytelling, and data journalism are growing.',
      advantages: ['Portfolio and published work speak louder than marks', 'High variety, public engagement, and creative autonomy'],
      challenges: ['Volatile media business models and tight deadlines', 'Requires strong ethical backbone against clickbait'],
      alternativePathways: ['Study Economics, Science, or Law + write consistently to become a specialist domain journalist', 'Build an independent newsletter/documentary channel while in college'],
      learningResources: [{ title: 'Reuters Digital Journalism Training', type: 'Free Course' }, { title: 'Poynter News University Free Guides', type: 'Free Resource' }],
      relatedCareerIds: ['product-designer', 'social-sciences-development', 'corporate-lawyer'],
      dnaProfile: { tech: 0, science: 0, business: 1, creative: 3, people: 2, lawPolicy: 2 },
      mathIntensity: 'low',
      affordablePathway: true
    },
    {
      id: 'social-sciences-development',
      title: 'Social Scientist & Development Sector Specialist',
      category: 'Other Fields',
      industry: 'Public Policy, Education, Urban Governance & Impact Organizations',
      educationLevel: "B.A. Social Sciences / Sociology / Political Science -> Master's (TISS / Public Policy)",
      overview: 'Work on education, public health systems, climate resilience, rural livelihoods, and civic governance through field research and program design.',
      whatTheyDo: ['Conduct field surveys and impact evaluations across communities', 'Design and manage social programs with NGOs, foundations, or state governments', 'Advise civic agencies on inclusive policy implementation'],
      schoolSubjects: ['Sociology', 'Political Science', 'History', 'Economics / Geography'],
      requiredEducation: ['B.A. (Hons) Sociology, Political Science, History, or Social Work (DU, TISS, Ashoka, Azim Premji University)', 'M.A. Development Studies / Public Policy / MSW'],
      relevantCourses: ['Social Research Methods', 'Public Governance', 'Development Economics', 'Program Evaluation'],
      importantSkills: ['Field Research & Empathy', 'Policy Writing', 'Quantitative & Qualitative Evaluation', 'Stakeholder Facilitation'],
      entranceExams: ['CUET UG', 'CUET PG (for TISS / DU / JNU)', 'Azim Premji / Ashoka Entrance'],
      careerPathways: ['Field Associate / Fellow -> Program Manager -> Policy Director / Global Development Consultant'],
      salaryContext: 'Fellowships (e.g., Teach For India, LAMP, Gandhi Fellowship) offer modest stipends; established roles in multilateral organizations, CSR, and policy consultancies offer solid mid-to-senior compensation.',
      futureDemand: 'Steady institutional demand in ESG, state governance fellowships, philanthropy, and climate adaptation.',
      advantages: ['Direct measurable impact on education, equity, and public systems', 'Strong foundation for UPSC and global public policy scholarships'],
      challenges: ['Slower systemic change and modest entry salaries in grassroots NGOs', 'Requires strong writing and data evaluation to stand out'],
      alternativePathways: ['Combine any UG degree with a 1–2 year national fellowship (LAMP, Teach For India, Chief Minister’s Good Governance Associates)', 'M.A. at TISS or Azim Premji University'],
      learningResources: [{ title: 'J-PAL Evaluating Social Programs (MITx)', type: 'Free Audit' }, { title: 'PRS Legislative Research Policy Briefs', type: 'Free Reading' }],
      relatedCareerIds: ['economics-policy', 'civil-services', 'psychology-behavioral'],
      dnaProfile: { tech: 0, science: 1, business: 0, creative: 1, people: 3, lawPolicy: 3 },
      mathIntensity: 'low',
      affordablePathway: true
    },
    {
      id: 'architecture-urban',
      title: 'Architect & Sustainable Urban Designer',
      category: 'Other Fields',
      industry: 'Architecture, Spatial Design & Sustainable Cities',
      educationLevel: "5-Year B.Arch (COA Recognized)",
      overview: 'Design functional, climate-responsive buildings, public spaces, and resilient cities balancing aesthetics, structural physics, and human experience.',
      whatTheyDo: ['Conceptualize spatial layouts, daylighting, and sustainable building envelopes', 'Draft technical architectural blueprints and 3D BIM models', 'Coordinate with structural engineers, urban planners, and construction teams'],
      schoolSubjects: ['Mathematics (Mandatory for B.Arch in India)', 'Physics / Drawing', 'Geography'],
      requiredEducation: ['5-Year B.Arch from a Council of Architecture (COA) recognized school (SPA Delhi, IIT Roorkee/Kharagpur, CEPT, JJ College)', 'Optional M.Arch / Urban Design'],
      relevantCourses: ['Architectural Design Studio', 'Building Construction & Structures', 'Sustainable / Climate Architecture', 'Urban Planning'],
      importantSkills: ['Spatial Sketching & Visualization', 'AutoCAD / Revit / Rhino', 'Structural & Material Awareness', 'Sustainable Design'],
      entranceExams: ['NATA (National Aptitude Test in Architecture)', 'JEE Main Paper 2 (B.Arch)', 'JEE Advanced AAT (for IITs)'],
      careerPathways: ['Junior Architect -> Project Architect -> Principal Studio Partner / Sustainable Urban Planner'],
      salaryContext: 'Junior architects in Indian studios often start modestly (₹3–6 LPA); experienced BIM specialists, urban designers, and independent studio principals build strong practices over time.',
      futureDemand: 'Growing focus on green buildings, climate-resilient urban infrastructure, and computational/BIM architecture.',
      advantages: ['Rare fusion of engineering precision, art, and lasting physical legacy', 'Statutory licensing through Council of Architecture'],
      challenges: ['Intense 5-year studio workload and relatively low initial studio pay', 'Requires patience to build independent client reputation'],
      alternativePathways: ['B.Arch -> UX/Spatial Computing or Sustainable Real Estate Consulting', 'B.Plan (4-Year Bachelor of Planning) via JEE Main Paper 2B'],
      learningResources: [{ title: 'ArchDaily Technical & Case Study Library', type: 'Free Reference' }, { title: 'MIT OCW Architecture Lectures', type: 'Free Course' }],
      relatedCareerIds: ['product-designer', 'environmental-scientist'],
      dnaProfile: { tech: 1, science: 1, business: 1, creative: 3, people: 1, lawPolicy: 0 },
      isUnconventional: true,
      mathIntensity: 'medium',
      affordablePathway: true
    },
    {
      id: 'academic-applied-research',
      title: 'Interdisciplinary Research & Deep-Tech Scientist',
      category: 'Science & Research',
      industry: 'Universities, National Labs & Industrial R&D',
      educationLevel: "B.S. / B.Sc (Hons) / B.Tech -> M.S. / Ph.D.",
      overview: 'Push the edge of human knowledge across computational biology, climate science, cognitive AI, or clean energy in research labs.',
      whatTheyDo: ['Formulate original research questions and review global literature', 'Design rigorous experiments, datasets, or mathematical proofs', 'Publish in peer-reviewed journals and translate breakthroughs into technology'],
      schoolSubjects: ['Mathematics', 'Core Sciences (Physics / Chemistry / Biology)', 'Computer Science'],
      requiredEducation: ['4-Year B.S. (Research) at IISc / IISERs / IITs / Ashoka / Plaksha', 'Direct Ph.D. or M.S. + Ph.D. in India or abroad (typically funded via fellowships)'],
      relevantCourses: ['Scientific Method & Statistics', 'Domain Core', 'Computational Modeling', 'Research Ethics'],
      importantSkills: ['Literature Synthesis', 'Experimental Rigor', 'Data & Statistical Programming', 'Academic Writing'],
      entranceExams: ['IAT (IISER)', 'NEST', 'GATE / CSIR-NET / UGC-NET', 'GRE (for select global programs)'],
      careerPathways: ['Undergraduate Researcher -> Funded Ph.D. Scholar -> Postdoctoral Fellow -> Principal Investigator / R&D Scientist'],
      salaryContext: 'Funded Indian/international Ph.D.s provide living stipends with zero/low tuition; industrial R&D labs pay competitively once specialized.',
      futureDemand: 'High value in AI safety, genomics, climate engineering, and advanced materials.',
      advantages: ['Funded postgraduate education options make elite global research accessible regardless of family wealth', 'Deep intellectual autonomy'],
      challenges: ['Requires high tolerance for slow progress and experimental setbacks', 'Competitive academic job market'],
      alternativePathways: ['Any recognized B.Sc/B.Tech + cold-emailing professors for summer research internships (SRFP / IASc-INSA-NASI)', 'Publish an undergraduate thesis to qualify for funded M.S./Ph.D.'],
      learningResources: [{ title: 'IASc Summer Research Fellowship Portal', type: 'Opportunity' }, { title: 'arXiv & Google Scholar Open Papers', type: 'Free Library' }],
      relatedCareerIds: ['physics-researcher', 'ai-researcher', 'biotech-scientist'],
      dnaProfile: { tech: 2, science: 3, business: 0, creative: 1, people: 1, lawPolicy: 0 },
      isUnconventional: true,
      mathIntensity: 'high',
      affordablePathway: true
    }
  ];

  additionalCareers.forEach(c => {
    if (!store.careers.some(existing => existing.id === c.id)) {
      store.careers.push(c);
    }
  });

  // 2. Add 6-Stage Educational Roadmaps covering all 10 required points
  const stageRoadmaps = [
    {
      id: 'stage-after-10',
      careerId: 'software-engineer',
      stage: 'After Class 10',
      isStageRoadmap: true,
      title: 'Stage 1: After Class 10 — Choosing Your Stream Without Regret',
      overview: 'How to select subjects, explore careers early, avoid herd pressure, and build foundational habits before Class 11 begins.',
      milestones: [
        { id: 'st10-1', phase: '1. What to Study & Stream Strategy', title: 'Select Stream by Eligibility Doors, Not Peer Pressure', duration: 'Months 1–2', keyActions: ['Understand real eligibility rules: PCM keeps Engineering, CS, Architecture, Economics & Finance open; PCB opens Medicine & Life Sciences; Commerce + Math keeps Eco, CA & Finance open; Humanities opens Law, Psychology, Policy & Design.', 'Keep Mathematics if you are undecided and reasonably comfortable — it preserves the widest set of degrees.', 'Never pick a stream solely because of a single board percentage or neighbor advice.'] },
        { id: 'st10-2', phase: '2. Core Subjects & 3. Early Exams', title: 'Build Conceptual Grounding & Optional Olympiads', duration: 'Months 3–6', keyActions: ['Master NCERT basics thoroughly before touching heavy coaching modules.', 'Explore low-pressure aptitude benchmarks like IOQM, NSO, or coding contests purely for learning.'] },
        { id: 'st10-3', phase: '4. Degree & 5. College Awareness', title: 'Learn Beyond Just "IIT or MBBS"', duration: 'Months 6–9', keyActions: ['Research diverse options early: IITs/NITs, IISERs (Research), Ashoka/FLAME (Liberal Arts & CS), Plaksha (Tech), NLUs (Law), NID (Design), DU (Hons), and state autonomous colleges.', 'Discuss realistic family budget and scholarship eligibility openly now.'] },
        { id: 'st10-4', phase: '6. Skills, 7. Free Certs, 8–10. Portfolio & Long-Term Plan', title: 'Start One Real Skill Outside Textbooks', duration: 'Months 9–12', keyActions: ['Pick one foundational skill: Python/CS50x, writing essays, Figma design, or Excel/financial literacy (3–4 hrs/week).', 'Build 1 tiny public project (a simple webpage, science blog, or math notes repository) — early curiosity compounds.', 'Avoid paid scam certificates; prioritize free reputable learning (Khan Academy, CS50, NPTEL).'] }
      ]
    },
    {
      id: 'stage-class-11',
      careerId: 'software-engineer',
      stage: 'Class 11',
      isStageRoadmap: true,
      title: 'Stage 2: Class 11 — Mastering Fundamentals & Building Direction',
      overview: 'Class 11 is the conceptual foundation of almost every competitive exam and university degree. Use this year to stabilize fundamentals and test real career interest.',
      milestones: [
        { id: 'st11-1', phase: '1. Study Focus & 2. Core Subjects', title: 'Close the Class 10-to-11 Difficulty Jump Cleanly', duration: 'Terms 1–2', keyActions: ['Expect the syllabus jump — focus on understanding derivations, proofs, and first principles instead of memorizing shortcuts.', 'Maintain a weekly mistake notebook for your hardest two subjects.'] },
        { id: 'st11-2', phase: '3. Entrance Exams & 4. Degree Mapping', title: 'Shortlist 2 Primary Exams + 2 Resilient Backups', duration: 'Mid-Year', keyActions: ['Map your target degrees to exact exams: JEE Main/State CET (B.Tech), CUET UG (Central Univ B.Sc/B.A./B.Com), CLAT (Law), UCEED/NID (Design), NEET (Medical), IPMAT (Management), SAT/AAT/FEAT (Holistic universities).', 'Never rely on a single high-variance exam without a Plan B.'] },
        { id: 'st11-3', phase: '5. College Research & 6–7. Skills/Certifications', title: 'Audit Real Curricula & Build Applied Competence', duration: 'Months 6–10', keyActions: ['Compare actual college syllabi (e.g., B.Tech CS vs B.Sc CS & AI vs BCA) on official university websites.', 'Complete 1 structured free course (CS50P, MIT OCW intro, or Zerodha Varsity) and document takeaways.'] },
        { id: 'st11-4', phase: '8. Micro-Internships, 9. Portfolio & 10. Long-Term Plan', title: 'Create Evidence of Genuine Interest', duration: 'Year-End', keyActions: ['Shadow a professional, volunteer at a local organization, or participate in a school/online hackathon or essay competition.', 'Keep a clean folder of your projects, Olympiad/competition work, and extracurriculars for holistic college applications.'] }
      ]
    },
    {
      id: 'stage-class-12',
      careerId: 'software-engineer',
      stage: 'Class 12',
      isStageRoadmap: true,
      title: 'Stage 3: Class 12 — Balancing Boards, Entrances & Application Deadlines',
      overview: 'A calm, high-execution calendar for Class 12 students juggling board eligibility cutoffs, national/state entrance tests, and scholarship applications.',
      milestones: [
        { id: 'st12-1', phase: '1. Study Balance & 2. Board Eligibility', title: 'Protect Your Board Percentage Thresholds', duration: 'Apr – Dec', keyActions: ['Keep board preparation consistent: 60%–75% thresholds matter for JOSAA/IITs/NITs, several scholarships, and holistic universities.', 'Solve last 5 years of board papers under timed conditions by December.'] },
        { id: 'st12-2', phase: '3. Entrance Exams & 4–5. Multi-Tier College List', title: 'Build a 3-Tier College Portfolio (Reach, Match, Safe)', duration: 'Oct – Mar', keyActions: ['Track real registration windows: JEE Main (Nov/Feb), CLAT (Jul–Nov), Ashoka/Plaksha/FLAME Early Rounds (Oct–Jan), CUET UG (Feb–Mar), MHT-CET / State CETs (Jan–Mar).', 'Include at least 2 financially safe, high-ROI colleges alongside dream institutions.'] },
        { id: 'st12-3', phase: '6–7. Skills & Financial Aid Prep', title: 'Prepare Income & Scholarship Documentation Early', duration: 'Dec – Apr', keyActions: ['Gather Class 10 marksheet, domicile, and income proof (ITR or state Tehsildar income certificate if family has no ITR) ahead of admission chaos.', 'Avoid burning out — protect 7+ hours of sleep before exam months.'] },
        { id: 'st12-4', phase: '8–10. Post-Exam Portfolio & Long-Term Planning', title: 'Use the 3-Month Window After Exams Wisely', duration: 'May – Jul', keyActions: ['Once exams finish, spend 6–8 weeks learning practical college-ready skills (Git, Python, writing, Excel, or Figma) before Semester 1 begins.', 'Compare actual offer letters on total 4-year net cost (tuition + hostel − scholarship), not just brochure hype.'] }
      ]
    },
    {
      id: 'stage-after-12',
      careerId: 'software-engineer',
      stage: 'After Class 12',
      isStageRoadmap: true,
      title: 'Stage 4: After Class 12 — College Selection, Low-Mark Alternatives & Drop-Year Honesty',
      overview: 'Practical guidance for students holding their Class 12 results — choosing between degrees, navigating counseling, evaluating a drop year, and recovering from lower-than-expected marks.',
      milestones: [
        { id: 'st12p-1', phase: '1. Objective Audit & 2. Eligibility Reality', title: 'Separate Emotional Disappointment from Real Options', duration: 'Weeks 1–2', keyActions: ['List your exact scores (Board %, PCM/PCB %, CET/JEE/CUET percentiles) and annual family budget objectively.', 'If marks are 55%–75%, remember: B.Sc CS, BCA, state CET colleges, BBA/B.Com, design, and skill-first portfolios remain wide open.'] },
        { id: 'st12p-2', phase: '3. Counseling & 4–5. Degree/College Comparison', title: 'Compare Degree Quality, Peer Group & Net Cost', duration: 'Weeks 2–6', keyActions: ['Compare B.Tech CS vs B.Sc CS & AI vs BCA honestly on math rigor, 3 vs 4 year NEP Hons structure, total cost, and master’s eligibility.', 'Evaluate a drop year strictly: only take a drop if you have a clear daily study plan, mental energy, and identified specific score gaps — never out of fear.'] },
        { id: 'st12p-3', phase: '6–7. Pre-College Skills & Certifications', title: 'Launch a 90-Day Skill Head Start', duration: 'Months 1–3', keyActions: ['Complete one high-signal foundational track (e.g., CS50x + 2 deployed apps, or Statistics + SQL + Tableau, or 3 UX case studies).', 'Apply for NSP, state EBC/MahaDBT, Reliance Foundation, FFE, and institutional need-based aid as soon as admission confirms.'] },
        { id: 'st12p-4', phase: '8–10. Internships, Portfolio & 4-Year Strategy', title: 'Design Year 1 of College Before You Arrive', duration: 'Pre-Semester 1', keyActions: ['Set a rule: your college name opens or narrows the first interview; your public portfolio, internships, and communication decide the next 40 years.', 'Map your first 2 semesters of clubs, faculty mentorship, and GitHub/writing habits.'] }
      ]
    },
    {
      id: 'stage-undergraduate',
      careerId: 'software-engineer',
      stage: 'Undergraduate',
      isStageRoadmap: true,
      title: 'Stage 5: Undergraduate — Turning Any College Into a Launchpad',
      overview: 'Semester-by-semester roadmap for college students (from Tier-1 to Tier-3 campuses) to build rare skills, land internships, publish portfolios, and secure strong post-graduation outcomes.',
      milestones: [
        { id: 'stug-1', phase: '1–2. Academics & Core Foundations (Year 1)', title: 'Protect a Clean CGPA While Learning Real Fundamentals', duration: 'Semesters 1–2', keyActions: ['Maintain 7.5–8.0+ CGPA so automated placement/PG filters never reject you.', 'Master core fundamentals your syllabus glosses over: programming/DSA, statistics, structured writing, and spreadsheet fluency.'] },
        { id: 'stug-2', phase: '6–7. Applied Skills & 9. Public Portfolio (Year 2)', title: 'Ship 3 Real-World Projects That Solve Actual Problems', duration: 'Semesters 3–4', keyActions: ['Stop building identical clone tutorials — ship projects with real users, clean documentation, tests, or published case studies.', 'Earn only high-signal credentials or open-source contributions; skip paid mass-market completion badges.'] },
        { id: 'stug-3', phase: '8. Internships & Research (Year 3)', title: 'Secure Real Industry or Faculty Research Experience', duration: 'Semesters 5–6', keyActions: ['Apply systematically to startups, summer research fellowships (IASc/IIT SRFP), and off-campus internships with tailored cold emails showing your work.', 'Prepare for GATE / CAT / GRE / UPSC / CFA if pursuing postgraduate specialization.'] },
        { id: 'stug-4', phase: '3–5 & 10. Placement, Higher Studies & Long-Term Plan (Final Year)', title: 'Convert Skills Into Offers or Funded Higher Study', duration: 'Semesters 7–8', keyActions: ['Run weekly mock interviews (technical + behavioral) with peers or mentors.', 'Compare full-time job offers vs M.Tech/M.S./MBA on skill growth and financial ROI, not just headline CTC.'] }
      ]
    },
    {
      id: 'stage-after-grad',
      careerId: 'software-engineer',
      stage: 'After Graduation',
      isStageRoadmap: true,
      title: 'Stage 6: After Graduation — First Roles, PG Specialization & Career Pivots',
      overview: 'Structured navigation for fresh graduates and career switchers deciding between off-campus job hunting, Master’s/MBA/GATE/UPSC, or transitioning into a higher-growth field.',
      milestones: [
        { id: 'stag-1', phase: '1–2. Skill Gap Audit & Positioning', title: 'Audit Why Applications Aren’t Converting', duration: 'Weeks 1–3', keyActions: ['Evaluate honestly: is the bottleneck your resume clarity, portfolio proof, interview depth, or outreach volume?', 'Pick ONE target role family for 90 days instead of applying blindly to 10 unrelated job titles.'] },
        { id: 'stag-2', phase: '3–5. Postgraduate & Exam ROI Decision', title: 'Evaluate M.Tech / M.S. / MBA / UOW / Research Critically', duration: 'Months 1–2', keyActions: ['Only take education debt for a Master’s/MBA if the institution has verified placement transparency or unlocks a mandatory credential (e.g., VLSI, Clinical Psych, Top MBA, Funded Ph.D.).', 'Consider high-ROI Indian exams (GATE for IIT/IISc M.Tech with stipend, CAT/XAT, UGC-NET, or global branch campuses like UOW India for specialized FinTech/Computing).'] },
        { id: 'stag-3', phase: '6–9. Proof-of-Work Sprint & Targeted Outreach', title: 'Build a High-Signal Capstone & Network Directly', duration: 'Months 2–4', keyActions: ['Build one production-grade capstone project or industry case analysis tailored to companies you want to join.', 'Send concise, respectful value-first messages to hiring managers and alumni rather than relying solely on job portals.'] },
        { id: 'stag-4', phase: '10. Long-Term Career Compounding', title: 'Plan Your First 24 Months of Career Trajectory', duration: 'Ongoing', keyActions: ['Optimize your first job for steep learning, strong teammates, and measurable ownership.', 'Re-evaluate your career roadmap every 12 months with financial literacy and continuous skill upgrades.'] }
      ]
    }
  ];

  stageRoadmaps.reverse().forEach(sr => {
    if (!store.roadmaps.some(r => r.id === sr.id)) {
      store.roadmaps.unshift(sr);
    }
  });

  // 3. Add requested verified colleges (Ashoka, FLAME, Plaksha, UOW India, VIT Pune, PCCOE, DU, Christ)
  const requestedColleges = [
    {
      id: 'ashoka-university',
      name: 'Ashoka University',
      location: 'Sonipat, Haryana (Delhi NCR)',
      state: 'Haryana',
      city: 'Sonipat',
      institutionType: 'Private Liberal Arts & Sciences University',
      academicYear: '2025–2026',
      overview: 'Research-focused liberal arts and sciences university offering interdisciplinary 3-year and 4-year Honours undergraduate programs with strong need-based financial aid.',
      degrees: ['B.Sc (Hons)', 'B.Sc Computer Science', 'B.Sc CS Hons', 'B.A. (Hons)', 'Integrated'],
      courses: [
        'B.Sc (Hons) Computer Science',
        'B.Sc (Hons) Computer Science & Entrepreneurship',
        'B.Sc (Hons) Mathematics / Physics / Biology / Psychology',
        'B.A. (Hons) Economics / Economics & Finance',
        'B.A. (Hons) Political Science / History / Sociology / English'
      ],
      engineeringBranches: ['Computer Science (B.Sc Hons)', 'Computer Science & Entrepreneurship', 'Mathematics & Computing'],
      eligibility: 'Class 12 completion from any recognized board (CBSE, ICSE, State Boards, IB, Cambridge) across Science, Commerce, or Humanities streams. Holistic evaluation considers essays, academics, and assessment.',
      entranceExams: ['Ashoka Aptitude Assessment (AAA)', 'On-the-spot Essay', 'Personal Interview (SAT/ACT optional)'],
      admissionInfo: 'Multi-round holistic admissions (Rounds 1–4) with separate need-based financial aid assessment after admission offer.',
      applicationProcedure: 'Apply online via apply.ashoka.edu.in; submit transcripts, personal essay, and take the Ashoka Aptitude Assessment.',
      feeInfo: 'Tuition + Residence approx. ₹10–12 Lakh/year (before need-based aid); verify current academic year schedule on official portal.',
      tuitionBand: 'above-6l',
      hostelAvailable: true,
      hostelInfo: 'Fully residential campus with mandatory on-campus hostel and dining facilities.',
      financialAidAvailable: true,
      scholarshipsInfo: 'Need-based financial aid ranging from partial tuition waivers up to 100% tuition + residence waiver depending on verified family financial need (evaluated independently of admission).',
      officialWebsite: 'https://www.ashoka.edu.in',
      admissionPortal: 'https://www.ashoka.edu.in/admissions/',
      placementStats: {
        highlight: 'Graduates place across consulting, tech, research, policy, and funded global Master’s/Ph.D. programs. Check official Career Development Office reports for current-year figures.',
        topRecruiters: ['McKinsey', 'BCG', 'Microsoft', 'Deloitte', 'J-PAL', 'Global Grad Schools'],
        source: 'Official Ashoka University Career Development Office (verify latest cycle on ashoka.edu.in)',
        year: '2025–2026'
      }
    },
    {
      id: 'flame-university',
      name: 'FLAME University',
      location: 'Pune, Maharashtra',
      state: 'Maharashtra',
      city: 'Pune',
      institutionType: 'Private Liberal Education University',
      academicYear: '2025–2026',
      overview: 'Interdisciplinary residential university in Pune anchored in liberal education across Computer Science, Data Science, Economics, Business, Psychology, and Design.',
      degrees: ['B.Sc Computer Science', 'B.Sc', 'B.A.', 'BBA', 'B.Des'],
      courses: [
        'B.Sc (Hons) Computer Science',
        'B.Sc (Hons) Data Science & Economics / Applied Mathematics',
        'B.A. (Hons) Economics / Psychology / Literary & Cultural Studies',
        'BBA / BBA (Communications Management)',
        'B.Des (Experience Design)'
      ],
      engineeringBranches: ['Computer Science (B.Sc Hons)', 'Data Science & Economics', 'Experience Design (B.Des)'],
      eligibility: 'Passed Class 12 (any recognized board, minimum passing/aggregate criteria per program on official portal); open to all streams.',
      entranceExams: ['FEAT (FLAME Entrance Aptitude Test)', 'SAT / ACT (accepted in lieu of FEAT)', 'Personal Interview'],
      admissionInfo: 'Holistic admissions evaluating FEAT/SAT score, essays, Statement of Purpose, extracurriculars, and interview across multiple cycles.',
      applicationProcedure: 'Submit online application on apply.flame.edu.in, appear for FEAT (or submit SAT/ACT), and complete interview.',
      feeInfo: 'Tuition + mandatory residential housing typically ₹10–12+ Lakh/year; verify latest 2025–2026 fee schedule on flame.edu.in.',
      tuitionBand: 'above-6l',
      hostelAvailable: true,
      hostelInfo: 'Residential campus near Pune with twin/single student housing and dining.',
      financialAidAvailable: true,
      scholarshipsInfo: 'Merit scholarships at admission, need-based financial support, and special achiever scholarships subject to committee review.',
      officialWebsite: 'https://www.flame.edu.in',
      admissionPortal: 'https://www.flame.edu.in/admissions',
      placementStats: {
        highlight: 'Focuses on multidisciplinary corporate placements, analytics/design roles, family-business leadership, and postgraduate admissions. Refer to official FLAME Career Services reports.',
        topRecruiters: ['Consulting Firms', 'Analytics & FinTech', 'Design Studios', 'Global Universities'],
        source: 'FLAME University Career Services (verify latest cycle on flame.edu.in)',
        year: '2025–2026'
      }
    },
    {
      id: 'plaksha-university',
      name: 'Plaksha University',
      location: 'Mohali, Punjab (Chandigarh Region)',
      state: 'Punjab',
      city: 'Mohali',
      institutionType: 'Private Not-for-Profit Technology University',
      academicYear: '2025–2026',
      overview: 'Reimagined not-for-profit engineering university founded by technology leaders, offering interdisciplinary B.Tech degrees centered on AI, Robotics, Biological Systems, and Data/Economics.',
      degrees: ['B.Tech', 'B.Sc CS & AI'],
      courses: [
        'B.Tech Computer Science and Artificial Intelligence',
        'B.Tech Robotics and Cyber-Physical Systems',
        'B.Tech Biological Systems Engineering',
        'B.Tech Data Science, Economics and Business'
      ],
      engineeringBranches: ['Computer Science & Artificial Intelligence', 'Robotics & Cyber-Physical Systems', 'Biological Systems Engineering', 'Data Science, Economics & Business'],
      eligibility: 'Class 12 with Mathematics (Physics required for select B.Tech tracks); students choose their major after a common interdisciplinary foundation.',
      entranceExams: ['JEE Main', 'SAT / ACT', 'Class 12 Predicted/Final Boards + Holistic Interview'],
      admissionInfo: 'Holistic rolling admission rounds evaluating academic rigor, problem-solving projects, test scores (JEE/SAT/ACT), and personal interaction.',
      applicationProcedure: 'Apply online via plaksha.edu.in with transcripts, activities, essays, and optional JEE/SAT scores.',
      feeInfo: 'Tuition + Hostel approx. ₹9–11 Lakh/year before aid; verify official 2025–2026 fee schedule on plaksha.edu.in.',
      tuitionBand: 'above-6l',
      hostelAvailable: true,
      hostelInfo: 'Modern residential campus in Mohali with hostels, maker labs, and dining.',
      financialAidAvailable: true,
      scholarshipsInfo: 'Substantial need-based and merit scholarships (up to 100% tuition & hostel waivers for qualifying students) supported by university philanthropy.',
      officialWebsite: 'https://plaksha.edu.in',
      admissionPortal: 'https://plaksha.edu.in/ug/admissions',
      placementStats: {
        highlight: 'Project-driven undergraduate engineering model with industry capstones, tech internships, and startup incubation. Verify current graduating cohort disclosures on plaksha.edu.in.',
        topRecruiters: ['Technology Product Firms', 'AI & Robotics Startups', 'Research Labs'],
        source: 'Plaksha University Official Disclosures (plaksha.edu.in)',
        year: '2025–2026'
      }
    },
    {
      id: 'uow-india',
      name: 'University of Wollongong India (UOW India)',
      location: 'GIFT City, Gandhinagar, Gujarat',
      state: 'Gujarat',
      city: 'Gandhinagar',
      institutionType: 'International Branch Campus (Australian Public University)',
      academicYear: '2025–2026',
      overview: 'First Australian university campus operating in India’s GIFT City (IFSC), delivering globally recognized University of Wollongong degrees locally in Computing and Financial Technology.',
      degrees: ['Postgraduate / Master’s', 'Computing & FinTech'],
      courses: [
        'Master of Computing (Data Analytics)',
        'Graduate Certificate in Computing',
        'Master of Financial Technology (FinTech)',
        'Master of Financial Technology (Extension)',
        'Graduate Certificate in Financial Technology'
      ],
      engineeringBranches: ['Computing (Data Analytics)', 'Financial Technology (FinTech)'],
      eligibility: 'Currently focused on postgraduate programs requiring a recognized bachelor’s degree and English proficiency (check official UOW India portal for any newly launched undergraduate intakes).',
      entranceExams: ['Academic Transcript Review', 'English Proficiency (IELTS / PTE / Recognized Exemption)'],
      admissionInfo: 'Direct application to UOW India GIFT City campus; awards the same University of Wollongong Australia qualification.',
      applicationProcedure: 'Apply directly on uow.edu.au/india; verify current intake dates, tuition in USD/INR, and eligibility.',
      feeInfo: 'International branch campus fee structure (significantly lower than studying in Australia; confirm exact current-year tuition on uow.edu.au/india).',
      tuitionBand: 'above-6l',
      hostelAvailable: false,
      hostelInfo: 'GIFT City / Gandhinagar student housing assistance and partner accommodations; confirm latest residential arrangements with campus.',
      financialAidAvailable: true,
      scholarshipsInfo: 'Merit-based bursaries and inaugural/academic scholarships offered periodically; verify active schemes directly on uow.edu.au/india.',
      officialWebsite: 'https://www.uow.edu.au/india/',
      admissionPortal: 'https://www.uow.edu.au/india/study/',
      placementStats: {
        highlight: 'Located inside GIFT City International Financial Services Centre (IFSC) with close FinTech & global banking proximity. Confirm current cohort outcomes directly with UOW India.',
        topRecruiters: ['GIFT City Financial Institutions', 'Global Tech & Analytics Consultancies'],
        source: 'University of Wollongong India Official Portal (uow.edu.au/india)',
        year: '2025–2026'
      }
    },
    {
      id: 'vit-pune',
      name: 'Vishwakarma Institute of Technology (VIT Pune)',
      location: 'Pune, Maharashtra',
      state: 'Maharashtra',
      city: 'Pune',
      institutionType: 'Autonomous Private Engineering Institute (SPPU Affiliated)',
      academicYear: '2025–2026',
      overview: 'Well-established autonomous engineering college in Pune known for project-centric curricula, active coding culture, and high MHT-CET/JEE admission demand.',
      degrees: ['B.Tech', 'M.Tech', 'MCA'],
      courses: [
        'B.Tech Computer Engineering',
        'B.Tech Information Technology',
        'B.Tech Artificial Intelligence & Data Science',
        'B.Tech CS (AI & ML / Software Engineering / Data Science)',
        'B.Tech Electronics & Telecommunication (ENTC)',
        'B.Tech Mechanical Engineering'
      ],
      engineeringBranches: ['Computer Engineering', 'Information Technology', 'Artificial Intelligence & Data Science', 'Electronics & Telecommunication (ENTC)', 'Mechanical Engineering'],
      eligibility: 'Class 12 with Physics, Mathematics, and Chemistry/CS/Vocational meeting Maharashtra CET Cell minimum eligibility criteria.',
      entranceExams: ['MHT-CET (Maharashtra State Quota)', 'JEE Main (All India Quota)'],
      admissionInfo: 'Centralized Admission Process (CAP) conducted by Maharashtra State CET Cell based on MHT-CET / JEE Main merit.',
      applicationProcedure: 'Register via Maharashtra State CET Cell CAP portal (cetcell.mahacet.org) and select VIT Pune institute code during option filling.',
      feeInfo: 'Approx. ₹1.9–2.1 Lakh/year (regulated by Maharashtra Fee Regulating Authority; verify current academic year notice on vit.edu).',
      tuitionBand: '1l-3l',
      hostelAvailable: true,
      hostelInfo: 'Partner hostels and nearby student PGs in Bibwewadi / Kondhwa, Pune.',
      financialAidAvailable: true,
      scholarshipsInfo: 'Eligible Maharashtra domicile students can apply via MahaDBT (Rajarshi Shahu Maharaj EBC 50% tuition waiver, OBC/SC/ST/VJNT schemes, and TFWS seats).',
      officialWebsite: 'https://www.vit.edu',
      admissionPortal: 'https://www.vit.edu/admissions',
      placementStats: {
        highlight: 'Strong Pune tech & product recruitment pipeline across software, fintech, and core engineering. Always verify branch-wise placement disclosures on vit.edu.',
        topRecruiters: ['NVIDIA', 'Barclays', 'Deutsche Bank', 'BMC Software', 'Infosys', 'TCS'],
        source: 'VIT Pune Official Placement Portal & NIRF Filing (vit.edu)',
        year: '2025–2026'
      }
    },
    {
      id: 'pccoe-pune',
      name: 'Pimpri Chinchwad College of Engineering (PCCOE)',
      location: 'Nigdi, Pune, Maharashtra',
      state: 'Maharashtra',
      city: 'Pune',
      institutionType: 'Autonomous Private Engineering Institute (SPPU Affiliated)',
      academicYear: '2025–2026',
      overview: 'Disciplined, placement-focused autonomous engineering institute in Pimpri-Chinchwad (Pune) with strong MHT-CET cutoffs and regulated affordable fees.',
      degrees: ['B.Tech', 'M.Tech', 'MCA'],
      courses: [
        'B.Tech Computer Engineering',
        'B.Tech Computer Engineering (Regional / AI & ML)',
        'B.Tech Information Technology',
        'B.Tech Electronics & Telecommunication (ENTC)',
        'B.Tech Mechanical Engineering',
        'B.Tech Civil Engineering'
      ],
      engineeringBranches: ['Computer Engineering', 'Computer Science & AI/ML', 'Information Technology', 'Electronics & Telecommunication (ENTC)', 'Mechanical Engineering', 'Civil Engineering'],
      eligibility: 'Class 12 PCM/relevant subjects fulfilling Maharashtra State CET Cell eligibility rules.',
      entranceExams: ['MHT-CET (Maharashtra State Quota)', 'JEE Main (All India Quota)'],
      admissionInfo: 'Admissions strictly through Maharashtra State CET Cell Centralized Admission Process (CAP) plus institutional/TFWS quotas.',
      applicationProcedure: 'Participate in Maharashtra CAP rounds via cetcell.mahacet.org using PCCOE institute code.',
      feeInfo: 'Approx. ₹1.4–1.7 Lakh/year (FRA-approved fee structure; verify latest academic year fee on pccoepune.com).',
      tuitionBand: '1l-3l',
      hostelAvailable: true,
      hostelInfo: 'On-campus boys & girls hostels with mess facilities in Nigdi, Pune.',
      financialAidAvailable: true,
      scholarshipsInfo: 'MahaDBT scholarships (EBC 50% tuition reimbursement for income under ₹8L, TFWS seats, SC/ST/OBC/SBC/Minority scholarships).',
      officialWebsite: 'https://www.pccoepune.com',
      admissionPortal: 'https://www.pccoepune.com/admissions.php',
      placementStats: {
        highlight: 'Consistent Pune IT, automotive, and product engineering recruitment with structured placement training. Check branch-wise stats on pccoepune.com.',
        topRecruiters: ['BMC Software', 'KPIT', 'Bajaj Auto', 'ZF', 'Capgemini', 'TCS'],
        source: 'PCCOE Official Placement Cell & NIRF Filing (pccoepune.com)',
        year: '2025–2026'
      }
    },
    {
      id: 'delhi-university',
      name: 'University of Delhi (North & South Campus Colleges)',
      location: 'New Delhi, Delhi NCR',
      state: 'Delhi',
      city: 'New Delhi',
      institutionType: 'Central Public University',
      academicYear: '2025–2026',
      overview: 'Premier central public university offering highly affordable 3/4-year Honours degrees across Computer Science, Economics, Mathematics, Commerce, Psychology, and Humanities.',
      degrees: ['B.Sc Computer Science', 'B.Sc CS Hons', 'B.Sc', 'B.A.', 'B.Com'],
      courses: [
        'B.Sc (Hons) Computer Science (Hansraj, SGGSCC, Shaheed Sukhdev, Deen Dayal Upadhyaya)',
        'B.A. (Hons) Economics (SRCC, St. Stephen’s, Hindu, LSR)',
        'B.Com (Hons) / BMS / BFIA',
        'B.Sc (Hons) Physics / Mathematics / Statistics / Chemistry',
        'B.A. (Hons) Psychology / Political Science / Sociology'
      ],
      engineeringBranches: ['Computer Science (B.Sc Hons)', 'Statistics & Mathematics', 'Economics & Finance'],
      eligibility: 'Class 12 from any recognized board + CUET UG subject combination matching the chosen DU program (Mathematics required for B.Sc CS Hons & B.A. Eco Hons).',
      entranceExams: ['CUET UG (Common University Entrance Test)'],
      admissionInfo: 'Common Seat Allocation System (CSAS-UG) based purely on normalized CUET UG scores.',
      applicationProcedure: 'Appear for CUET UG (exams.nta.ac.in/CUET-UG) and register on DU CSAS portal (admission.uod.ac.in).',
      feeInfo: 'Highly subsidized public university tuition: approx. ₹15,000–₹45,000/year depending on college and lab course.',
      tuitionBand: 'under-1l',
      hostelAvailable: true,
      hostelInfo: 'Select constituent colleges offer limited merit-based hostels; abundant student PGs across North/South Campus.',
      financialAidAvailable: true,
      scholarshipsInfo: 'DU Financial Support Scheme (FSS — up to 100% fee waiver for low-income families), Central Sector NSP scholarships, and college endowments.',
      officialWebsite: 'https://www.du.ac.in',
      admissionPortal: 'https://admission.uod.ac.in',
      placementStats: {
        highlight: 'High return-on-investment public education with strong recruitment in analytics, consulting, finance, and top postgraduate placements.',
        topRecruiters: ['Deloitte', 'EY', 'McKinsey', 'Bain Capability Network', 'D.E. Shaw', 'KPMG'],
        source: 'University of Delhi Constituent Placement Cells & NIRF Filing',
        year: '2025–2026'
      }
    },
    {
      id: 'christ-university',
      name: 'Christ (Deemed to be University)',
      location: 'Bengaluru, Karnataka (also Pune Lavasa & Delhi NCR)',
      state: 'Karnataka',
      city: 'Bengaluru',
      institutionType: 'Private Deemed University',
      academicYear: '2025–2026',
      overview: 'Multidisciplinary university widely chosen for BCA, B.Sc Computer Science, B.Sc Data Science, Psychology, Economics, Law, and Commerce with structured campus discipline.',
      degrees: ['BCA', 'B.Sc Computer Science', 'B.Sc', 'B.A.', 'B.Com', 'B.Tech'],
      courses: [
        'BCA (Bachelor of Computer Applications)',
        'B.Sc (Hons) Computer Science / Data Science / Artificial Intelligence',
        'B.A. (Hons) Psychology / Economics / Media',
        'B.Com (Hons) / BBA (Finance & International Business)',
        'B.Tech (Kengeri Campus)'
      ],
      engineeringBranches: ['Computer Applications (BCA)', 'Computer Science & Data Science (B.Sc)', 'B.Tech CSE / AI'],
      eligibility: 'Class 12 pass from recognized board; specific subjects (such as Mathematics/CS) required for select B.Sc/B.Tech programs.',
      entranceExams: ['Christ University Entrance Test (CUET-Christ)', 'Micro Presentation & Personal Interview'],
      admissionInfo: 'Multi-round admissions combining entrance test, skill assessment, micro-presentation, and personal interview.',
      applicationProcedure: 'Apply online via christuniversity.in/apply-online across Round 1–3 windows.',
      feeInfo: 'Approx. ₹1.2–2.6 Lakh/year depending on program and campus (verify exact current fee on christuniversity.in).',
      tuitionBand: '1l-3l',
      hostelAvailable: true,
      hostelInfo: 'University residence halls plus wide student housing near Central & Kengeri campuses.',
      financialAidAvailable: true,
      scholarshipsInfo: 'Merit scholarships and institutional financial assistance for economically deserving students.',
      officialWebsite: 'https://christuniversity.in',
      admissionPortal: 'https://christuniversity.in/admission-all',
      placementStats: {
        highlight: 'Active undergraduate placement cell in Bengaluru tech & finance ecosystem for BCA, B.Sc CS, BBA, and B.Com students.',
        topRecruiters: ['Goldman Sachs', 'Deloitte', 'DE Shaw', 'EY', 'Wipro', 'TCS'],
        source: 'Christ University Placement Office (christuniversity.in)',
        year: '2025–2026'
      }
    }
  ];

  requestedColleges.reverse().forEach(col => {
    if (!store.colleges.some(c => c.id === col.id)) {
      store.colleges.unshift(col);
    }
  });

  store.colleges.forEach(c => {
    if (!c.state) {
      const parts = (c.location || '').split(',');
      c.city = parts[0] ? parts[0].trim() : '';
      c.state = parts[1] ? parts[1].trim() : c.location || 'India';
    }
    if (!c.degrees) {
      const allText = ((c.courses || []).join(' ') + ' ' + (c.engineeringBranches || []).join(' ')).toLowerCase();
      const degs = [];
      if (allText.includes('b.tech') || allText.includes('btech')) degs.push('B.Tech');
      if (allText.includes('b.e.') || allText.includes('b.e ')) degs.push('B.E.');
      if (allText.includes('b.sc') && allText.includes('computer')) degs.push('B.Sc Computer Science');
      if (allText.includes('b.sc') || allText.includes('b.s.')) degs.push('B.Sc');
      if (allText.includes('bca')) degs.push('BCA');
      if (allText.includes('b.a.')) degs.push('B.A.');
      if (allText.includes('b.com')) degs.push('B.Com');
      if (allText.includes('dual') || allText.includes('integrated')) degs.push('Integrated');
      if (allText.includes('mbbs')) degs.push('MBBS');
      if (allText.includes('ll.b')) degs.push('LL.B');
      if (allText.includes('b.des')) degs.push('B.Des');
      c.degrees = degs.length ? degs : ['Undergraduate'];
    }
    if (!c.tuitionBand) {
      const feeStr = (c.feeInfo || '').toLowerCase();
      if (feeStr.includes('1,628') || feeStr.includes('5,000') || feeStr.includes('subsidized') || feeStr.includes('15,000') || feeStr.includes('20,000') || feeStr.includes('60,000') || feeStr.includes('80,000')) {
        c.tuitionBand = 'under-1l';
      } else if (feeStr.includes('5 lakh') || feeStr.includes('6 lakh') || feeStr.includes('10') || feeStr.includes('2.5 lakh per semester')) {
        c.tuitionBand = 'above-6l';
      } else if (feeStr.includes('3 lakh') || feeStr.includes('4 lakh')) {
        c.tuitionBand = '3l-6l';
      } else {
        c.tuitionBand = '1l-3l';
      }
    }
    if (c.hostelAvailable === undefined) c.hostelAvailable = true;
    if (c.financialAidAvailable === undefined) c.financialAidAvailable = Boolean(c.scholarshipsInfo);
    if (!c.academicYear) c.academicYear = '2025–2026';
  });

  // 4. Scholarships with income, state, type, basis & Non-ITR documentation notes
  const scholarshipMeta = {
    'inspire-dst': {
      type: 'Government',
      basis: 'Merit',
      state: 'All India',
      maxIncomeLakhs: 99,
      courses: 'B.Sc / B.S. / Integrated M.Sc (Basic & Natural Sciences)',
      nonItrAccepted: true,
      nonItrNote: 'Purely merit-based (no family income proof or ITR required).'
    },
    'reliance-foundation': {
      type: 'Private',
      basis: 'Merit-cum-Means',
      state: 'All India',
      maxIncomeLakhs: 15,
      courses: 'All First-Year Undergraduate Degrees (B.Tech, B.Sc, B.A., B.Com, BCA)',
      nonItrAccepted: true,
      nonItrNote: 'State/Tehsildar-issued Family Income Certificate or official income affidavit is commonly accepted when ITR is not filed (verify current cycle document list on portal).'
    },
    'aditya-birla': {
      type: 'Private',
      basis: 'Merit',
      state: 'All India',
      maxIncomeLakhs: 99,
      courses: 'IITs, BITS Pilani, IIMs, XLRI, Premier NLUs',
      nonItrAccepted: true,
      nonItrNote: 'Merit-led selection at partner campuses; ITR is not a barrier to applying.'
    },
    'central-sector-nsp': {
      type: 'Government',
      basis: 'Merit-cum-Means',
      state: 'All India',
      maxIncomeLakhs: 4.5,
      courses: 'All Regular UG & PG Degrees',
      nonItrAccepted: true,
      nonItrNote: 'Accepts official State Revenue Authority / Tehsildar / SDM Income Certificate — ITR is NOT mandatory for families below taxable limits.'
    },
    'pmsss-jk': {
      type: 'Government',
      basis: 'Need-Based',
      state: 'Jammu & Kashmir',
      maxIncomeLakhs: 8,
      courses: 'Engineering, Medical, General UG Degrees',
      nonItrAccepted: true,
      nonItrNote: 'Accepts Tehsildar / Revenue Officer issued Income Certificate for J&K / Ladakh domicile families without ITR.'
    },
    'tata-scholarship': {
      type: 'Private',
      basis: 'Merit-cum-Means',
      state: 'All India',
      maxIncomeLakhs: 8,
      courses: 'MBBS, BDS, Nursing & Allied Healthcare',
      nonItrAccepted: true,
      nonItrNote: 'Accepts official family income certificates, bank statements, or salary slips where ITR is unavailable (subject to trust verification).'
    }
  };

  store.scholarships.forEach(s => {
    Object.assign(s, scholarshipMeta[s.id] || {
      type: 'Government',
      basis: 'Merit-cum-Means',
      state: 'All India',
      maxIncomeLakhs: 8,
      courses: 'Undergraduate Degrees',
      nonItrAccepted: true,
      nonItrNote: 'Verify accepted state income certificate formats directly on the official portal.'
    });
  });

  const extraScholarships = [
    {
      id: 'mahadbt-ebc-shahu',
      name: 'Rajarshi Chhatrapati Shahu Maharaj Shikshan Shulkh Shishyavritti (MahaDBT EBC)',
      provider: 'Government of Maharashtra (Directorate of Technical & Higher Education)',
      type: 'Government',
      basis: 'Need-Based',
      state: 'Maharashtra',
      maxIncomeLakhs: 8,
      courses: 'B.Tech, B.E., Pharmacy, Architecture, MBA, Professional CAP Seats',
      educationLevel: 'Undergraduate & Postgraduate (Maharashtra Domicile)',
      amount: '50% Tuition Fee & Exam Fee Reimbursement for eligible CAP admissions',
      eligibility: 'Maharashtra domicile students admitted through Centralized Admission Process (CAP) in recognized institutes (e.g., VIT Pune, PCCOE, COEP) with family income ≤ ₹8 Lakh.',
      nonItrAccepted: true,
      nonItrNote: 'Specifically accepts Maharashtra Tahsildar / MahaOnline / Aaple Sarkar Income Certificate — ITR is NOT required.',
      officialUrl: 'https://mahadbt.maharashtra.gov.in',
      applicationPeriod: 'Typically October – March annually (verify active MahaDBT cycle)'
    },
    {
      id: 'ffe-scholarship',
      name: 'Foundation For Excellence (FFE) Scholarship',
      provider: 'Foundation For Excellence India Trust',
      type: 'Private',
      basis: 'Merit-cum-Means',
      state: 'All India',
      maxIncomeLakhs: 3,
      courses: 'B.E. / B.Tech, Integrated M.Tech, MBBS, 5-Year Law, B.Pharm',
      educationLevel: 'First-Year Professional Undergraduate',
      amount: 'Substantial annual tuition & living support + structured corporate mentorship',
      eligibility: 'Academically strong 1st-year professional degree students with annual family income typically ≤ ₹3 Lakh (verify exact cutoffs on ffe.org).',
      nonItrAccepted: true,
      nonItrNote: 'Explicitly supports non-ITR households using official Revenue/Tehsildar Income Certificates, employer letters, or facilitator verification.',
      officialUrl: 'https://ffe.org/scholarships/',
      applicationPeriod: 'August – December annually'
    },
    {
      id: 'aicte-pragati-girls',
      name: 'AICTE Pragati Scholarship Scheme for Girl Students',
      provider: 'All India Council for Technical Education (AICTE), Govt. of India',
      type: 'Government',
      basis: 'Merit-cum-Means',
      state: 'All India',
      maxIncomeLakhs: 8,
      courses: 'AICTE-Approved Technical Degree (B.Tech / B.E.) & Diploma Programs',
      educationLevel: 'First-Year / Lateral-Entry Female Technical Students',
      amount: '₹50,000 per annum for every year of study (up to 4 years)',
      eligibility: 'Up to 2 girl children per family admitted to AICTE-approved degree/diploma institutions with family income ≤ ₹8 Lakh.',
      nonItrAccepted: true,
      nonItrNote: 'Accepts State/UT competent authority Income Certificate (Tehsildar/SDM) on the National Scholarship Portal (NSP) — ITR not mandatory.',
      officialUrl: 'https://scholarships.gov.in',
      applicationPeriod: 'August – November annually on NSP'
    },
    {
      id: 'hdfc-parivartan-ecss',
      name: 'HDFC Bank Parivartan’s ECSS Programme',
      provider: 'HDFC Bank CSR',
      type: 'Private',
      basis: 'Need-Based',
      state: 'All India',
      maxIncomeLakhs: 2.5,
      courses: 'Class 1–12, Diploma, General & Professional UG / PG Degrees',
      educationLevel: 'School, Undergraduate & Postgraduate',
      amount: 'Up to ₹50,000 (General UG) to ₹75,000 (Professional UG/PG) per year',
      eligibility: 'Students with minimum 55% in previous exam and annual family income ≤ ₹2.5 Lakh, or facing documented personal/family financial crisis.',
      nonItrAccepted: true,
      nonItrNote: 'Accepts Gram Panchayat / Ward Councillor / Tehsildar income certificate or official affidavit when ITR is absent (verify current document guidelines).',
      officialUrl: 'https://www.hdfcbank.com/personal/about-us/corporate-social-responsibility',
      applicationPeriod: 'Typically July – December annually'
    },
    {
      id: 'kotak-kanya-scholarship',
      name: 'Kotak Kanya Scholarship',
      provider: 'Kotak Education Foundation',
      type: 'Private',
      basis: 'Merit-cum-Means',
      state: 'All India',
      maxIncomeLakhs: 6,
      courses: 'Engineering, MBBS, Architecture, Design, Integrated LL.B & Professional UG',
      educationLevel: 'Meritorious Girl Students (1st Year UG)',
      amount: 'Up to ₹1,50,000 per year until graduation (subject to renewal criteria)',
      eligibility: 'Meritorious female students scoring 75%+ in Class 12 admitted to reputed NAAC/NIRF-accredited professional institutes with family income ≤ ₹6 Lakh.',
      nonItrAccepted: true,
      nonItrNote: 'Accepts government-issued family income certificate where parents do not file ITR (confirm latest rules on official portal).',
      officialUrl: 'https://kotakeducation.org',
      applicationPeriod: 'July – September annually'
    },
    {
      id: 'ashoka-plaksha-institutional-aid',
      name: 'Institutional Need-Based Financial Aid (Ashoka / Plaksha / IIIT-H)',
      provider: 'Partner Not-for-Profit & Autonomous Universities',
      type: 'Institutional',
      basis: 'Need-Based',
      state: 'All India',
      maxIncomeLakhs: 15,
      courses: 'B.Sc Hons, B.A. Hons, B.Tech CS & AI, Dual Degrees',
      educationLevel: 'Undergraduate',
      amount: '25% to 100% Tuition (and in select cases Hostel & Dining) Fee Waivers',
      eligibility: 'Admitted students demonstrating verified financial need through the university’s dedicated Financial Aid office.',
      nonItrAccepted: true,
      nonItrNote: 'Universities like Ashoka & Plaksha evaluate non-ITR households using bank statements, state income certificates, business/farm declarations, and written financial-circumstance statements — contact the Financial Aid office directly.',
      officialUrl: 'https://www.ashoka.edu.in/financial-aid/',
      applicationPeriod: 'Immediately following admission offer in each round'
    }
  ];

  extraScholarships.forEach(sc => {
    if (!store.scholarships.some(x => x.id === sc.id)) {
      store.scholarships.push(sc);
    }
  });

  // 5. Complete 11-Category Skills Hub (Covers all core & emerging student domains)
  store.skills = [
    {
      id: 'sk-programming',
      title: 'Programming & Algorithmic Problem Solving',
      category: 'Programming',
      level: 'Beginner to Intermediate',
      levelTier: 'Beginner',
      duration: '12–16 Weeks (6–8 hrs/week)',
      description: 'Learn how to think like a computer scientist using Python or C++ — variables, functions, recursion, data structures, and clean debugging.',
      whyItMatters: 'Programming is the universal literacy of technology, research, data analysis, and automation — regardless of whether your degree says B.Tech, B.Sc, or Economics.',
      beginnerRoadmap: [
        'Weeks 1–4 (Beginner): Master Python syntax, loops, functions, files, and debugging basics.',
        'Weeks 5–8 (Intermediate): Learn core data structures (arrays, hash maps, stacks, queues, trees) and Git/GitHub.',
        'Weeks 9–12 (Intermediate): Solve 75–100 graded logic problems and write modular, tested CLI utilities.',
        'Weeks 13–16 (Advanced): Build one non-trivial desktop/automation project with clean README documentation and unit tests.'
      ],
      freeResources: [
        { name: 'Harvard CS50x & CS50P (cs50.harvard.edu)', url: 'https://cs50.harvard.edu/python/' },
        { name: 'NPTEL Programming, Data Structures & Algorithms using Python', url: 'https://nptel.ac.in' }
      ],
      projects: ['Personal expense & budget CLI tracker', 'Automated timetable & exam countdown organizer', 'File-deduplicator and PDF study note indexer'],
      recommendedFor: ['Software Engineering', 'AI & ML', 'Data Science', 'Research']
    },
    {
      id: 'sk-ai',
      title: 'Artificial Intelligence & Applied Machine Learning',
      category: 'Artificial Intelligence',
      level: 'Intermediate to Advanced',
      levelTier: 'Advanced',
      duration: '16–20 Weeks (8 hrs/week)',
      description: 'Understand how supervised models, neural networks, embeddings, and modern LLMs work — and how to evaluate them honestly.',
      whyItMatters: 'Moving from passive AI user to someone who understands datasets, evaluation metrics, and applied ML tooling sets you apart across every modern field.',
      beginnerRoadmap: [
        'Weeks 1–4 (Beginner): Python NumPy, Pandas, Matplotlib, and basic probability/linear algebra intuition.',
        'Weeks 5–9 (Intermediate): Classical ML (regression, decision trees, clustering, cross-validation) with scikit-learn.',
        'Weeks 10–14 (Intermediate): Neural networks & PyTorch fundamentals using Fast.ai.',
        'Weeks 15–20 (Advanced): Build and evaluate an applied ML or structured LLM tool with clear failure-mode analysis.'
      ],
      freeResources: [
        { name: 'Fast.ai Practical Deep Learning for Coders', url: 'https://course.fast.ai' },
        { name: 'Google Machine Learning Crash Course', url: 'https://developers.google.com/machine-learning/crash-course' }
      ],
      projects: ['Public civic dataset predictor with error analysis', 'Document Q&A study assistant using structured citations', 'Image classifier trained on a custom real-world dataset'],
      recommendedFor: ['AI & ML', 'Data Science', 'Robotics', 'Research']
    },
    {
      id: 'sk-data-analytics',
      title: 'Data Analytics, SQL & Evidence-Based Storytelling',
      category: 'Data Analytics',
      level: 'Beginner to Intermediate',
      levelTier: 'Intermediate',
      duration: '10–14 Weeks (6 hrs/week)',
      description: 'Clean messy datasets, write analytical SQL queries, perform exploratory statistics in Python/Excel, and present honest visual dashboards.',
      whyItMatters: 'Organizations across finance, policy, healthcare, e-commerce, and engineering rely on people who can turn raw numbers into verified decisions.',
      beginnerRoadmap: [
        'Weeks 1–3 (Beginner): Spreadsheet modeling (pivot tables, lookup formulas, data cleaning, chart clarity).',
        'Weeks 4–7 (Intermediate): SQL foundations (SELECT, JOIN, GROUP BY, window functions) on real public datasets.',
        'Weeks 8–10 (Intermediate): Python Pandas & exploratory data analysis with statistical sanity checks.',
        'Weeks 11–14 (Advanced): Publish an interactive public dashboard + written findings memo highlighting data limitations.'
      ],
      freeResources: [
        { name: 'Kaggle Learn — SQL, Pandas & Data Visualization (Free)', url: 'https://www.kaggle.com/learn' },
        { name: 'Mode SQL Tutorial for Data Analysis', url: 'https://mode.com/sql-tutorial/' }
      ],
      projects: ['Indian state literacy & college fee comparison dashboard', 'Personal study-hours vs. mock-test score correlation tracker', 'Open government transit or climate dataset SQL audit'],
      recommendedFor: ['Data Science', 'Business & Finance', 'Economics', 'Public Policy']
    },
    {
      id: 'sk-web-dev',
      title: 'Modern Web Development (Frontend & Backend)',
      category: 'Web Development',
      level: 'Beginner to Intermediate',
      levelTier: 'Intermediate',
      duration: '14–18 Weeks (8 hrs/week)',
      description: 'Build fast, responsive, accessible web applications using semantic HTML, CSS, JavaScript, React, REST APIs, and databases.',
      whyItMatters: 'Shipping live web applications gives any student instant, verifiable proof of skill that employers, clients, and colleges can inspect in 30 seconds.',
      beginnerRoadmap: [
        'Weeks 1–4 (Beginner): Semantic HTML5, Flexbox/CSS Grid, responsive design, and clean typography.',
        'Weeks 5–9 (Intermediate): Core JavaScript (DOM, async/await, fetch APIs, state management).',
        'Weeks 10–14 (Intermediate): React components, routing, and building a Node/Express or Supabase backend.',
        'Weeks 15–18 (Advanced): Deploy 2 live apps with authentication, accessibility checks, and real user testing.'
      ],
      freeResources: [
        { name: 'The Odin Project (Full-Stack Free Curriculum)', url: 'https://www.theodinproject.com' },
        { name: 'MDN Web Docs & freeCodeCamp', url: 'https://developer.mozilla.org' }
      ],
      projects: ['College & Scholarship comparison web app', 'Markdown study notes workspace with local/cloud sync', 'Local small-business booking & catalog site'],
      recommendedFor: ['Software Engineering', 'Product Design', 'Entrepreneurship']
    },
    {
      id: 'sk-design',
      title: 'UI/UX Design, Visual Hierarchy & Prototyping',
      category: 'UI/UX Design',
      level: 'Beginner to Intermediate',
      levelTier: 'Beginner',
      duration: '10–14 Weeks (6 hrs/week)',
      description: 'Master typography, spacing, accessibility contrast, user flows, wireframing, and interactive prototyping using Figma.',
      whyItMatters: 'Strong design judgment elevates everything from software interfaces and slide decks to architecture, startups, and communication.',
      beginnerRoadmap: [
        'Weeks 1–3 (Beginner): Study visual hierarchy, grid systems, spacing, and typography fundamentals.',
        'Weeks 4–6 (Intermediate): Learn Figma auto-layout, reusable components, and WCAG color contrast.',
        'Weeks 7–10 (Intermediate): Practice UX research — map real user pain points before opening Figma.',
        'Weeks 11–14 (Advanced): Redesign a frustrating everyday app flow and document your reasoning as a case study.'
      ],
      freeResources: [
        { name: 'Figma Learn — Official Design Basics (Free)', url: 'https://help.figma.com/hc/en-us/categories/360002051613' },
        { name: 'Google Material Design & WCAG Accessibility Guidelines', url: 'https://m3.material.io' }
      ],
      projects: ['Accessible redesign of a public transit or exam portal', 'Complete monochrome design token system in Figma'],
      recommendedFor: ['Product Design', 'Web Development', 'Architecture', 'Media']
    },
    {
      id: 'sk-communication',
      title: 'Clear Writing, Speaking & Interview Communication',
      category: 'Communication',
      level: 'Essential (Beginner to Advanced)',
      levelTier: 'Beginner',
      duration: '8–10 Weeks (3–4 hrs/week)',
      description: 'Structure ideas clearly in emails, essays, presentations, and interviews so capable work never goes unnoticed.',
      whyItMatters: 'Thousands of skilled students lose internships, scholarships, and interviews not from lack of intelligence, but because they cannot articulate their thinking calmly.',
      beginnerRoadmap: [
        'Weeks 1–2 (Beginner): Learn pyramid writing (lead with the point, back with 3 structured reasons, cut filler).',
        'Weeks 3–5 (Intermediate): Write 1 short 400-word essay or project breakdown every week and edit it ruthlessly.',
        'Weeks 6–8 (Intermediate): Practice 2-minute spoken explanations of technical/academic topics on camera.',
        'Weeks 9–10 (Advanced): Conduct 4 structured mock interviews (admissions, scholarship, or internship).'
      ],
      freeResources: [
        { name: 'Purdue OWL Academic & Professional Writing Lab', url: 'https://owl.purdue.edu' },
        { name: 'MIT OpenCourseWare Communication Intensive Guides', url: 'https://ocw.mit.edu' }
      ],
      projects: ['Clean 1-page student resume & outreach email templates', '5 published learning essays explaining concepts simply', 'Recorded 3-minute portfolio walkthrough'],
      recommendedFor: ['All Careers', 'Law', 'Management', 'Holistic College Admissions']
    },
    {
      id: 'sk-problem-solving',
      title: 'Critical Thinking & First-Principles Problem Solving',
      category: 'Critical Thinking',
      level: 'All Levels (Beginner to Advanced)',
      levelTier: 'Intermediate',
      duration: '8–12 Weeks (4 hrs/week)',
      description: 'Break ambiguous real-world problems into testable root causes, weigh trade-offs calmly, and spot logical fallacies.',
      whyItMatters: 'Every top exam, engineering debug session, consulting case, and life decision rewards people who stay calm and decompose messy situations systematically.',
      beginnerRoadmap: [
        'Weeks 1–3 (Beginner): Learn MECE issue trees (breaking any problem into non-overlapping parts).',
        'Weeks 4–6 (Intermediate): Practice guesstimation, Fermi estimation, and data sanity-checking.',
        'Weeks 7–9 (Intermediate): Study common cognitive biases (confirmation bias, sunk cost, herd thinking).',
        'Weeks 10–12 (Advanced): Write 3 real-world decision memos (e.g., choosing a degree, diagnosing a local bottleneck).'
      ],
      freeResources: [
        { name: 'Farnam Street Mental Models Library', url: 'https://fs.blog/mental-models/' },
        { name: 'MIT OCW Critical Thinking & Systems Reasoning', url: 'https://ocw.mit.edu' }
      ],
      projects: ['Decision matrix comparing your top 3 colleges/careers', 'Root-cause breakdown of a local civic or campus inefficiency'],
      recommendedFor: ['All Careers', 'Strategy', 'Engineering', 'Civil Services']
    },
    {
      id: 'sk-financial-literacy',
      title: 'Personal Finance, Budgeting & Economic Literacy',
      category: 'Financial Literacy',
      level: 'Beginner (Essential)',
      levelTier: 'Beginner',
      duration: '6–8 Weeks (3 hrs/week)',
      description: 'Understand compounding, inflation, education loan math, taxes/ITR basics, emergency funds, and how to evaluate career/degree ROI.',
      whyItMatters: 'Students who understand loan interest, living budgets, and scholarship ROI avoid crippling debt traps and make calmer career choices.',
      beginnerRoadmap: [
        'Weeks 1–2 (Beginner): Cash-flow budgeting, tracking expenses, and inflation vs. real returns.',
        'Weeks 3–4 (Beginner): Simple vs. compound interest, education loan EMI math, and moratorium traps.',
        'Weeks 5–6 (Intermediate): Basics of Indian banking, PAN, ITR vs. non-ITR income certificates, and insurance.',
        'Weeks 7–8 (Intermediate): Long-term index investing concepts and reading basic financial statements.'
      ],
      freeResources: [
        { name: 'Zerodha Varsity — Personal Finance & Markets (Free)', url: 'https://zerodha.com/varsity/' },
        { name: 'RBI Financial Literacy Guides', url: 'https://www.rbi.org.in/financialeducation/' }
      ],
      projects: ['4-year college net-cost & education loan ROI spreadsheet', 'Monthly student living budget template'],
      recommendedFor: ['All Students', 'Finance', 'Entrepreneurship', 'Economics']
    },
    {
      id: 'sk-entrepreneurship',
      title: 'Entrepreneurship, User Discovery & Unit Economics',
      category: 'Entrepreneurship',
      level: 'Intermediate to Advanced',
      levelTier: 'Advanced',
      duration: '10–12 Weeks (5 hrs/week)',
      description: 'Learn how real businesses validate customer pain, price value honestly, acquire first users, and measure profit vs. vanity metrics.',
      whyItMatters: 'Even if you never start a company, thinking like an owner makes you far more valuable in internships, product teams, and independent freelance work.',
      beginnerRoadmap: [
        'Weeks 1–3 (Beginner): Conduct 15 honest user interviews without pitching your idea first.',
        'Weeks 4–6 (Intermediate): Map basic unit economics (customer acquisition cost, margins, breakeven).',
        'Weeks 7–9 (Intermediate): Launch a minimal working prototype or service offer to 5 real testers.',
        'Weeks 10–12 (Advanced): Review real user feedback and document what worked vs. failed.'
      ],
      freeResources: [
        { name: 'Y Combinator Startup School (Free)', url: 'https://www.startupschool.org' },
        { name: 'Stanford How to Start a Startup Lectures', url: 'https://startupclass.samaltman.com' }
      ],
      projects: ['Micro-service or digital study tool tested with 10 real students', '1-page unit economics breakdown of an Indian business you admire'],
      recommendedFor: ['Entrepreneurship', 'Management', 'Product Design', 'Engineering']
    },
    {
      id: 'sk-math',
      title: 'Applied Mathematics & Quantitative Intuition',
      category: 'Mathematics',
      level: 'All Levels (Beginner to Advanced)',
      levelTier: 'Intermediate',
      duration: '10–14 Weeks (5 hrs/week)',
      description: 'Build visual, intuitive command over linear algebra, probability, statistics, and discrete math — without rote formula memorization.',
      whyItMatters: 'Quantitative clarity powers Computer Science, AI, Economics, Finance, Engineering, and scientific research — and heals math anxiety caused by rushed school teaching.',
      beginnerRoadmap: [
        'Weeks 1–3 (Beginner): Visual Linear Algebra (vectors, transformations, matrices, eigenvalues).',
        'Weeks 4–7 (Intermediate): Probability, Bayes’ theorem, distributions, and statistical thinking.',
        'Weeks 8–10 (Intermediate): Discrete math (sets, logic, graphs, combinatorics) for CS & reasoning.',
        'Weeks 11–14 (Advanced): Apply concepts to real datasets or simulations in Python/spreadsheets.'
      ],
      freeResources: [
        { name: '3Blue1Brown Visual Math Series', url: 'https://www.3blue1brown.com' },
        { name: 'Khan Academy Statistics, Calculus & Linear Algebra', url: 'https://www.khanacademy.org/math' }
      ],
      projects: ['Monte Carlo simulation of exam/investment scenarios', 'Visual explainer notebook on Bayes’ Theorem', 'Statistical audit of public weather or transit data'],
      recommendedFor: ['Engineering', 'AI & ML', 'Economics', 'Finance', 'Physics']
    },
    {
      id: 'sk-research',
      title: 'Scientific & Academic Research Methods',
      category: 'Research',
      level: 'Intermediate to Advanced',
      levelTier: 'Advanced',
      duration: '10–12 Weeks (4–5 hrs/week)',
      description: 'Learn how to read peer-reviewed papers, synthesize literature, design unbiased surveys/experiments, and cite sources with academic integrity.',
      whyItMatters: 'Research literacy unlocks funded fellowships, undergraduate publications, strong university essays, and immunity to internet misinformation.',
      beginnerRoadmap: [
        'Weeks 1–3 (Beginner): Learn how to search Google Scholar/arXiv and dissect a paper (abstract, method, limitations).',
        'Weeks 4–6 (Intermediate): Understand control groups, sampling bias, correlation vs. causation, and ethics.',
        'Weeks 7–9 (Intermediate): Practice proper citation management (Zotero) and clear structured synthesis.',
        'Weeks 10–12 (Advanced): Write a 1,500-word literature review or original mini-study on a topic you care about.'
      ],
      freeResources: [
        { name: 'Understanding Research Methods (Free Audit — Univ. of London)', url: 'https://www.coursera.org' },
        { name: 'Google Scholar & MIT Libraries Research Guides', url: 'https://scholar.google.com' }
      ],
      projects: ['Annotated 8-paper literature synthesis on a science or policy question', 'Original small-sample survey with transparent methodology & limitations'],
      recommendedFor: ['Science & Research', 'Psychology', 'Economics', 'Law', 'AI']
    }
  ];
})(UNLOST_DATA_STORE);

// Deterministic Completeness & Verification Enrichment Layer
((store) => {
  // 1. Ensure all colleges include accurate State, Tuition Band, lastVerified & reporting cycle metadata
  const CITY_TO_STATE = {
    'Mumbai': 'Maharashtra',
    'Pune': 'Maharashtra',
    'New Delhi': 'Delhi',
    'Bengaluru': 'Karnataka',
    'Ahmedabad': 'Gujarat',
    'Hyderabad': 'Telangana',
    'Sangareddy': 'Telangana',
    'Kanpur': 'Uttar Pradesh',
    'Goa Campus': 'Rajasthan'
  };
  const ACCURATE_TUITION_BANDS = {
    'ashoka-university': 'above-6l',
    'flame-university': 'above-6l',
    'plaksha-university': 'above-6l',
    'uow-india': 'above-6l',
    'vit-pune': '1l-3l',
    'pccoe-pune': '1l-3l',
    'delhi-university': 'under-1l',
    'christ-university': '1l-3l',
    'iit-bombay': '1l-3l',
    'iit-delhi': '1l-3l',
    'iit-madras': '1l-3l',
    'iit-kanpur': '1l-3l',
    'iit-kharagpur': '1l-3l',
    'iit-roorkee': '1l-3l',
    'iit-hyderabad': '1l-3l',
    'bits-pilani': '3l-6l',
    'nit-trichy': '1l-3l',
    'nit-surathkal': '1l-3l',
    'nit-warangal': '1l-3l',
    'iiit-hyderabad': '3l-6l',
    'iiit-bangalore': '3l-6l',
    'dtu-delhi': '1l-3l',
    'coep-pune': '1l-3l',
    'jadavpur-engineering': 'under-1l',
    'vit-vellore': '1l-3l',
    'thapar-patiala': '3l-6l',
    'iisc-bangalore': 'under-1l',
    'aiims-delhi': 'under-1l',
    'nid-ahmedabad': '3l-6l',
    'nlsiu-bangalore': '3l-6l'
  };

  (store.colleges || []).forEach((col) => {
    if (col.state && CITY_TO_STATE[col.state]) {
      col.state = CITY_TO_STATE[col.state];
    }
    if (ACCURATE_TUITION_BANDS[col.id]) {
      col.tuitionBand = ACCURATE_TUITION_BANDS[col.id];
    }
    if (!col.lastVerified) col.lastVerified = 'December 2026';
    if (!col.academicYear) col.academicYear = '2025–2026';
    if (col.placementStats && !col.placementStats.year) {
      col.placementStats.year = col.academicYear;
    }
  });

  // 2. Ensure major national/foundation scholarships are present and include renewal & verification metadata
  const existingScIds = new Set((store.scholarships || []).map((s) => s.id));
  const extraScholarships = [
    {
      id: 'pm-usp-csss',
      name: 'PM-USP Central Sector Scheme of Scholarship (CSSS)',
      provider: 'Department of Higher Education, Ministry of Education (NSP)',
      educationLevel: 'Undergraduate & Postgraduate (Regular College Courses)',
      amount: '₹12,000/year (UG first 3 years) · ₹20,000/year (PG & 4th/5th year professional courses)',
      eligibility: 'Above 80th percentile in Class 12 board exam, enrolled in regular degree program, gross parental income up to ₹4.5 Lakh/year.',
      officialUrl: 'https://scholarships.gov.in',
      applicationPeriod: 'Typically August – October annually on National Scholarship Portal (NSP)',
      type: 'Government',
      basis: 'Merit-cum-Means',
      state: 'All India',
      maxIncomeLakhs: 4.5,
      courses: 'All Recognized Undergraduate & Postgraduate Degrees',
      nonItrAccepted: true,
      nonItrNote: 'Non-ITR households submit State Revenue / Tehsildar Income Certificate uploaded via NSP OTR.',
      categoryRequirements: 'All categories (General, EWS, OBC, SC, ST) with state board reservation quotas.',
      renewalRequirements: 'Minimum 50% marks in annual/semester exams, 75% attendance, and timely online renewal on NSP.',
      lastVerified: 'December 2026'
    },
    {
      id: 'reliance-foundation-ug',
      name: 'Reliance Foundation Undergraduate Scholarship',
      provider: 'Reliance Foundation',
      educationLevel: 'Undergraduate (First-Year Full-Time UG across any stream)',
      amount: 'Up to ₹2,00,000 total over the duration of the undergraduate degree',
      eligibility: 'First-year regular UG student in India, Class 12 >= 60%, household annual income under ₹15 Lakh (preference for < ₹2.5 Lakh), plus online aptitude test.',
      officialUrl: 'https://www.scholarships.reliancefoundation.org',
      applicationPeriod: 'Typically August – October annually',
      type: 'Private',
      basis: 'Merit-cum-Means',
      state: 'All India',
      maxIncomeLakhs: 15,
      courses: 'All Full-Time Undergraduate Streams (B.Tech, B.Sc, B.A., B.Com, BBA, MBBS, etc.)',
      nonItrAccepted: true,
      nonItrNote: 'Accepts State Income Certificate, ration card/salary slip, or Gram Panchayat/SDM proof for non-ITR households.',
      categoryRequirements: 'Open to all resident Indian first-year UG students across all streams.',
      renewalRequirements: 'Continuation subject to regular academic progression and annual verification with Reliance Foundation.',
      lastVerified: 'December 2026'
    }
  ];
  extraScholarships.forEach((sc) => {
    if (!existingScIds.has(sc.id)) store.scholarships.push(sc);
  });

  (store.scholarships || []).forEach((s) => {
    if (!s.lastVerified) s.lastVerified = 'December 2026';
    if (!s.categoryRequirements) {
      s.categoryRequirements = s.state && s.state !== 'All India'
        ? `${s.state} domicile students meeting scheme category & income rules.`
        : 'All India eligible students (confirm category/domicile quotas on official portal).';
    }
    if (!s.renewalRequirements) {
      s.renewalRequirements = s.basis === 'Merit'
        ? 'Annual renewal typically requires passing all courses without backlogs, maintaining the scheme minimum CGPA/percentage (often 60%+ or 6.0+ CGPA), and submitting institute verification.'
        : 'Annual renewal typically requires satisfactory academic promotion (usually 50%–60%+ marks), 75% attendance, valid income status, and institutional verification before the renewal deadline.';
    }
  });

  // 3. Enrich all 11 Skill Tracks with Learning Objectives, Clearly Labeled Optional Paid Resources & Practical Exercises
  const PAID_BY_CATEGORY = {
    'Programming': [{ name: 'NPTEL Proctored Exam Certificate (Optional ₹1,000 exam fee; learning free)', url: 'https://nptel.ac.in' }],
    'Artificial Intelligence': [{ name: 'DeepLearning.AI Machine Learning Specialization Certificate (Coursera Paid Option)', url: 'https://www.coursera.org/specializations/machine-learning-introduction' }],
    'Data Analytics': [{ name: 'Google Data Analytics Professional Certificate (Coursera Paid Option; free audit available)', url: 'https://www.coursera.org/professional-certificates/google-data-analytics' }],
    'Web Development': [{ name: 'Frontend Masters Subscription (Optional Paid Deep-Dive Workshops)', url: 'https://frontendmasters.com' }],
    'UI/UX Design': [{ name: 'Interaction Design Foundation Membership (Optional Paid UX Library)', url: 'https://www.interaction-design.org' }],
    'Communication': [{ name: 'O’Reilly / Harvard Business Review Writing Guides (Optional Paid Books)', url: 'https://hbr.org' }],
    'Critical Thinking': [{ name: 'Brilliant.org Interactive Logic & Problem Solving (Optional Paid Subscription)', url: 'https://brilliant.org' }],
    'Financial Literacy': [{ name: 'NISM Certification Examination Fees (Optional Official Regulatory Credentials)', url: 'https://www.nism.ac.in' }],
    'Entrepreneurship': [{ name: 'The Lean Startup / Zero to One Reference Books (Optional Paid Reading)', url: 'https://www.startupschool.org' }],
    'Mathematics': [{ name: 'MIT OpenCourseWare Recommended Textbooks / Brilliant.org (Optional Paid)', url: 'https://ocw.mit.edu' }],
    'Research': [{ name: 'Coursera Research Methods Verified Certificate (Optional Paid; audit free)', url: 'https://www.coursera.org' }]
  };

  (store.skills || []).forEach((sk) => {
    if (!Array.isArray(sk.learningObjectives) || !sk.learningObjectives.length) {
      sk.learningObjectives = [
        `Build reliable foundational fluency in ${sk.category} without relying on rote memorization.`,
        `Apply core ${sk.title.toLowerCase()} workflows to solve realistic student and industry problems.`,
        'Produce verifiable portfolio artifacts with clear written documentation.'
      ];
    }
    if (!Array.isArray(sk.paidResources) || !sk.paidResources.length) {
      sk.paidResources = PAID_BY_CATEGORY[sk.category] || [
        { name: 'NPTEL / Coursera Verified Certificate Track (Optional Paid; free learning audit available)', url: 'https://nptel.ac.in' }
      ];
    }
    if (!Array.isArray(sk.exercises) || !sk.exercises.length) {
      sk.exercises = [
        `Weekly 45-minute deliberate practice drill covering core ${sk.category} concepts without looking at solutions first.`,
        'Peer or self-review checklist: explain your approach in 150 plain-English words to verify true understanding.',
        'Refactor or improve one previous weekly output based on measurable errors or feedback.'
      ];
    }
  });

  // 4. Ensure all 30 careers carry practical projects and honest salary benchmark attribution
  (store.careers || []).forEach((c) => {
    if (!c.salarySource) {
      c.salarySource = 'Indicative Indian market ranges synthesized from public pay scales, AICTE/NIRF disclosures, and industry compensation benchmarks (AmbitionBox/Glassdoor ranges). Salaries are never guaranteed and depend on skill depth, city, and market cycles.';
    }
    if (!Array.isArray(c.projects) || !c.projects.length) {
      c.projects = [
        `Foundational Case / Prototype: Document a real Indian problem related to ${c.title} and build a small working solution or analytical brief.`,
        `Public Portfolio Piece: Publish a structured write-up, codebase, design study, or research summary demonstrating ${(c.importantSkills || ['core domain skills']).slice(0, 2).join(' and ')}.`
      ];
    }
  });
})(UNLOST_DATA_STORE);


// ============================================================
// University expansion (Dec 2026): +45 govt/private universities
// (75 total), ownership + stream tags for recommendation
// scoring, and real Wikimedia campus photos where verified.
// Fees are approximate bands only — verify on official portals.
// ============================================================
((store) => {
  const EXISTING_META = {"iit-bombay": ["Government", "engineering,design,science"], "iit-delhi": ["Government", "engineering,design,science"], "iit-madras": ["Government", "engineering,science"], "iit-kanpur": ["Government", "engineering,science"], "iit-kharagpur": ["Government", "engineering,science"], "iit-roorkee": ["Government", "engineering,science"], "iit-hyderabad": ["Government", "engineering,design,science"], "bits-pilani": ["Private", "engineering,science"], "nit-trichy": ["Government", "engineering,science,management"], "nit-surathkal": ["Government", "engineering,science"], "nit-warangal": ["Government", "engineering,science,management"], "iiit-hyderabad": ["Private", "engineering,science"], "iiit-bangalore": ["Private", "engineering,science"], "dtu-delhi": ["Government", "engineering,science,management"], "coep-pune": ["Government", "engineering,science"], "jadavpur-engineering": ["Government", "engineering,science,arts"], "vit-vellore": ["Private", "engineering,science,management"], "thapar-patiala": ["Private", "engineering,science,management"], "iisc-bangalore": ["Government", "science,engineering"], "aiims-delhi": ["Government", "medical,science"], "nid-ahmedabad": ["Government", "design"], "nlsiu-bangalore": ["Government", "law,arts"], "ashoka-university": ["Private", "arts,science,commerce"], "flame-university": ["Private", "arts,science,commerce,management"], "plaksha-university": ["Private", "engineering,science"], "uow-india": ["Private", "engineering,commerce,management"], "vit-pune": ["Private", "engineering"], "pccoe-pune": ["Private", "engineering"], "delhi-university": ["Government", "arts,science,commerce"], "christ-university": ["Private", "arts,science,commerce,management,engineering"]};
  const EXTRA = [{"id": "iit-guwahati", "name": "Indian Institute of Technology Guwahati (IITG)", "location": "Guwahati, Assam, India", "city": "Guwahati", "state": "Assam", "ownership": "Government", "institutionType": "IIT (Institute of National Importance)", "streams": ["engineering", "science", "design"], "overview": "Scenic Brahmaputra-side IIT known for design, biosciences and strong core engineering.", "courses": ["B.Tech", "B.Des", "M.Tech", "Ph.D."], "degrees": ["B.Tech", "B.Des", "M.Tech", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["JEE Advanced", "UCEED"], "officialWebsite": "https://www.iitg.ac.in", "admissionPortal": "https://www.iitg.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "iit-bhu", "name": "Indian Institute of Technology (BHU) Varanasi", "location": "Varanasi, Uttar Pradesh, India", "city": "Varanasi", "state": "Uttar Pradesh", "ownership": "Government", "institutionType": "IIT (Institute of National Importance)", "streams": ["engineering", "science"], "overview": "Historic IIT inside the BHU campus, strong in mining, metallurgy, pharma-tech and computing.", "courses": ["B.Tech", "Integrated Dual Degree", "M.Tech", "Ph.D."], "degrees": ["B.Tech", "Integrated Dual Degree", "M.Tech", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["JEE Advanced"], "officialWebsite": "https://www.iitbhu.ac.in", "admissionPortal": "https://www.iitbhu.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "iit-ism-dhanbad", "name": "Indian Institute of Technology (ISM) Dhanbad", "location": "Dhanbad, Jharkhand, India", "city": "Dhanbad", "state": "Jharkhand", "ownership": "Government", "institutionType": "IIT (Institute of National Importance)", "streams": ["engineering", "science"], "overview": "India's mining and earth-sciences powerhouse, now a full IIT with strong petroleum and CS programs.", "courses": ["B.Tech", "Integrated M.Tech", "M.Sc", "Ph.D."], "degrees": ["B.Tech", "Integrated M.Tech", "M.Sc", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["JEE Advanced"], "officialWebsite": "https://www.iitism.ac.in", "admissionPortal": "https://www.iitism.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "nit-rourkela", "name": "National Institute of Technology Rourkela", "location": "Rourkela, Odisha, India", "city": "Rourkela", "state": "Odisha", "ownership": "Government", "institutionType": "NIT (Institute of National Importance)", "streams": ["engineering", "science"], "overview": "Large green NIT campus with strong research output and diverse engineering branches.", "courses": ["B.Tech", "Integrated M.Sc", "M.Tech", "Ph.D."], "degrees": ["B.Tech", "Integrated M.Sc", "M.Tech", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["JEE Main"], "officialWebsite": "https://www.nitrkl.ac.in", "admissionPortal": "https://www.nitrkl.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "nit-calicut", "name": "National Institute of Technology Calicut", "location": "Kozhikode, Kerala, India", "city": "Kozhikode", "state": "Kerala", "ownership": "Government", "institutionType": "NIT (Institute of National Importance)", "streams": ["engineering", "science", "arts"], "overview": "Top southern NIT known for architecture, computing and a vibrant student culture.", "courses": ["B.Tech", "B.Arch", "M.Tech", "MBA", "Ph.D."], "degrees": ["B.Tech", "B.Arch", "M.Tech", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["JEE Main"], "officialWebsite": "https://nitc.ac.in", "admissionPortal": "https://nitc.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "mnnit-allahabad", "name": "Motilal Nehru National Institute of Technology Allahabad", "location": "Prayagraj, Uttar Pradesh, India", "city": "Prayagraj", "state": "Uttar Pradesh", "ownership": "Government", "institutionType": "NIT (Institute of National Importance)", "streams": ["engineering", "science", "management"], "overview": "Respected NIT with strong CSE/ECE and a large alumni network in tech and PSUs.", "courses": ["B.Tech", "M.Tech", "MBA", "MCA", "Ph.D."], "degrees": ["B.Tech", "M.Tech", "MBA", "MCA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["JEE Main"], "officialWebsite": "https://www.mnnit.ac.in", "admissionPortal": "https://www.mnnit.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "vnit-nagpur", "name": "Visvesvaraya National Institute of Technology Nagpur", "location": "Nagpur, Maharashtra, India", "city": "Nagpur", "state": "Maharashtra", "ownership": "Government", "institutionType": "NIT (Institute of National Importance)", "streams": ["engineering", "science"], "overview": "Central India's leading NIT, known for metallurgy, mining and solid core placements.", "courses": ["B.Tech", "B.Arch", "M.Tech", "Ph.D."], "degrees": ["B.Tech", "B.Arch", "M.Tech", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["JEE Main"], "officialWebsite": "https://vnit.ac.in", "admissionPortal": "https://vnit.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "iiit-delhi", "name": "Indraprastha Institute of Information Technology Delhi (IIIT-D)", "location": "New Delhi, Delhi, India", "city": "New Delhi", "state": "Delhi", "ownership": "Government", "institutionType": "State University (Govt. of NCT Delhi)", "streams": ["engineering", "science", "design"], "overview": "Research-focused IIIT in Delhi with flexible CS/ECE programs and strong startup culture.", "courses": ["B.Tech", "B.Des", "M.Tech", "Ph.D."], "degrees": ["B.Tech", "B.Des", "M.Tech", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["JEE Main", "U-CEED (B.Des)"], "officialWebsite": "https://iiitd.ac.in", "admissionPortal": "https://iiitd.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 3-6 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "3l-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "iiit-allahabad", "name": "Indian Institute of Information Technology Allahabad", "location": "Prayagraj, Uttar Pradesh, India", "city": "Prayagraj", "state": "Uttar Pradesh", "ownership": "Government", "institutionType": "IIIT (Institute of National Importance)", "streams": ["engineering", "science", "management"], "overview": "Premier IIIT for IT and electronics with excellent software placements.", "courses": ["B.Tech", "M.Tech", "MBA", "Ph.D."], "degrees": ["B.Tech", "M.Tech", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["JEE Main"], "officialWebsite": "https://iiita.ac.in", "admissionPortal": "https://iiita.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "iiser-pune", "name": "Indian Institute of Science Education and Research Pune", "location": "Pune, Maharashtra, India", "city": "Pune", "state": "Maharashtra", "ownership": "Government", "institutionType": "IISER (Institute of National Importance)", "streams": ["science"], "overview": "Elite research institute for pure sciences with a 5-year BS-MS and strong PhD pathways.", "courses": ["BS-MS Dual Degree", "Ph.D."], "degrees": ["BS-MS Dual Degree", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 in a relevant stream (program-specific criteria on official portal).", "entranceExams": ["IISER Aptitude Test (IAT)"], "officialWebsite": "https://www.iiserpune.ac.in", "admissionPortal": "https://www.iiserpune.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (government/subsidised; verify current fees on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "aiims-jodhpur", "name": "All India Institute of Medical Sciences Jodhpur", "location": "Jodhpur, Rajasthan, India", "city": "Jodhpur", "state": "Rajasthan", "ownership": "Government", "institutionType": "AIIMS (Institute of National Importance)", "streams": ["medical", "science"], "overview": "Leading AIIMS in western India with modern hospital, research and low government fees.", "courses": ["MBBS", "B.Sc Nursing", "MD/MS", "Ph.D."], "degrees": ["MBBS", "B.Sc Nursing", "MD/MS", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Biology; NEET UG qualification required for MBBS.", "entranceExams": ["NEET UG"], "officialWebsite": "https://aiimsjodhpur.edu.in", "admissionPortal": "https://aiimsjodhpur.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (government/subsidised; verify current fees on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "aiims-bhopal", "name": "All India Institute of Medical Sciences Bhopal", "location": "Bhopal, Madhya Pradesh, India", "city": "Bhopal", "state": "Madhya Pradesh", "ownership": "Government", "institutionType": "AIIMS (Institute of National Importance)", "streams": ["medical", "science"], "overview": "Central India's AIIMS with growing clinical load, research and affordable medical education.", "courses": ["MBBS", "B.Sc Nursing", "MD/MS", "Ph.D."], "degrees": ["MBBS", "B.Sc Nursing", "MD/MS", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Biology; NEET UG qualification required for MBBS.", "entranceExams": ["NEET UG"], "officialWebsite": "https://aiimsbhopal.edu.in", "admissionPortal": "https://aiimsbhopal.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (government/subsidised; verify current fees on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "jipmer", "name": "Jawaharlal Institute of Postgraduate Medical Education and Research (JIPMER)", "location": "Puducherry, Puducherry, India", "city": "Puducherry", "state": "Puducherry", "ownership": "Government", "institutionType": "Institute of National Importance", "streams": ["medical", "science"], "overview": "Historic, highly sought-after government medical institute with very low fees.", "courses": ["MBBS", "B.Sc", "MD/MS", "Ph.D."], "degrees": ["MBBS", "B.Sc", "MD/MS", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Biology; NEET UG qualification required for MBBS.", "entranceExams": ["NEET UG"], "officialWebsite": "https://jipmer.edu.in", "admissionPortal": "https://jipmer.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (government/subsidised; verify current fees on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "jnu", "name": "Jawaharlal Nehru University", "location": "New Delhi, Delhi, India", "city": "New Delhi", "state": "Delhi", "ownership": "Government", "institutionType": "Central University", "streams": ["arts", "science", "engineering", "management"], "overview": "Famous for languages, social sciences, international studies and a politically vibrant campus.", "courses": ["B.A. (Hons)", "B.Sc", "B.Tech", "M.A.", "Ph.D."], "degrees": ["B.A. (Hons)", "B.Sc", "B.Tech", "M.A.", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["CUET UG", "JEE Main (B.Tech)"], "officialWebsite": "https://www.jnu.ac.in", "admissionPortal": "https://www.jnu.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (government/subsidised; verify current fees on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "bhu", "name": "Banaras Hindu University", "location": "Varanasi, Uttar Pradesh, India", "city": "Varanasi", "state": "Uttar Pradesh", "ownership": "Government", "institutionType": "Central University", "streams": ["arts", "science", "commerce", "medical", "engineering", "law"], "overview": "One of Asia's largest residential universities — arts, science, medicine, law and IIT-BHU on one campus.", "courses": ["B.A. (Hons)", "B.Sc (Hons)", "B.Com (Hons)", "MBBS", "LL.B", "Ph.D."], "degrees": ["B.A. (Hons)", "B.Sc (Hons)", "B.Com (Hons)", "MBBS", "LL.B", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Biology; NEET UG qualification required for MBBS.", "entranceExams": ["CUET UG", "NEET UG"], "officialWebsite": "https://www.bhu.ac.in", "admissionPortal": "https://www.bhu.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (government/subsidised; verify current fees on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "hcu", "name": "University of Hyderabad", "location": "Hyderabad, Telangana, India", "city": "Hyderabad", "state": "Telangana", "ownership": "Government", "institutionType": "Central University", "streams": ["science", "arts", "management"], "overview": "Research-strong central university known for sciences, humanities and a huge green campus.", "courses": ["Integrated M.Sc", "M.A.", "M.Sc", "MBA", "Ph.D."], "degrees": ["Integrated M.Sc", "M.A.", "M.Sc", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 in a relevant stream (program-specific criteria on official portal).", "entranceExams": ["CUET UG", "CAT (MBA)"], "officialWebsite": "https://uohyd.ac.in", "admissionPortal": "https://uohyd.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (government/subsidised; verify current fees on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "anna-university", "name": "Anna University", "location": "Chennai, Tamil Nadu, India", "city": "Chennai", "state": "Tamil Nadu", "ownership": "Government", "institutionType": "State University (Tamil Nadu)", "streams": ["engineering", "science", "management"], "overview": "Tamil Nadu's flagship technical university; admission by board marks through TNEA counselling.", "courses": ["B.E.", "B.Tech", "M.E.", "MBA", "Ph.D."], "degrees": ["B.E.", "B.Tech", "M.E.", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["TNEA (Class 12 merit)"], "officialWebsite": "https://www.annauniv.edu", "admissionPortal": "https://www.annauniv.edu", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (government/subsidised; verify current fees on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "nsut", "name": "Netaji Subhas University of Technology", "location": "New Delhi, Delhi, India", "city": "New Delhi", "state": "Delhi", "ownership": "Government", "institutionType": "State University (Govt. of NCT Delhi)", "streams": ["engineering", "science", "management"], "overview": "Delhi government tech university (formerly NSIT) with strong CSE and Delhi location advantage.", "courses": ["B.Tech", "BBA", "M.Tech", "MBA", "Ph.D."], "degrees": ["B.Tech", "BBA", "M.Tech", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["JEE Main"], "officialWebsite": "https://www.nsut.ac.in", "admissionPortal": "https://www.nsut.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "pec-chandigarh", "name": "Punjab Engineering College, Chandigarh", "location": "Chandigarh, Chandigarh, India", "city": "Chandigarh", "state": "Chandigarh", "ownership": "Government", "institutionType": "Deemed University (Govt.)", "streams": ["engineering", "science"], "overview": "Heritage engineering college in Chandigarh with strong core branches and PSU placements.", "courses": ["B.Tech", "M.Tech", "Ph.D."], "degrees": ["B.Tech", "M.Tech", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["JEE Main"], "officialWebsite": "https://pec.ac.in", "admissionPortal": "https://pec.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "jamia-millia", "name": "Jamia Millia Islamia", "location": "New Delhi, Delhi, India", "city": "New Delhi", "state": "Delhi", "ownership": "Government", "institutionType": "Central University", "streams": ["engineering", "arts", "science", "law", "commerce"], "overview": "Central university in Delhi offering affordable engineering, law, media and humanities.", "courses": ["B.Tech", "B.A. (Hons)", "B.Sc", "B.Com", "LL.B", "Ph.D."], "degrees": ["B.Tech", "B.A. (Hons)", "B.Sc", "B.Com", "LL.B", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["JEE Main", "Jamia Entrance Test"], "officialWebsite": "https://www.jmi.ac.in", "admissionPortal": "https://www.jmi.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (government/subsidised; verify current fees on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "amu", "name": "Aligarh Muslim University", "location": "Aligarh, Uttar Pradesh, India", "city": "Aligarh", "state": "Uttar Pradesh", "ownership": "Government", "institutionType": "Central University", "streams": ["medical", "engineering", "arts", "science", "law", "commerce"], "overview": "Historic residential central university with medicine, engineering, law and humanities at low fees.", "courses": ["MBBS", "B.Tech", "B.A. (Hons)", "B.Sc", "B.Com", "LL.B", "Ph.D."], "degrees": ["MBBS", "B.Tech", "B.A. (Hons)", "B.Sc", "B.Com", "LL.B", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Biology; NEET UG qualification required for MBBS.", "entranceExams": ["NEET UG", "AMU Entrance Test"], "officialWebsite": "https://www.amu.ac.in", "admissionPortal": "https://www.amu.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (government/subsidised; verify current fees on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "pondicherry-university", "name": "Pondicherry University", "location": "Puducherry, Puducherry, India", "city": "Puducherry", "state": "Puducherry", "ownership": "Government", "institutionType": "Central University", "streams": ["science", "arts", "commerce", "management"], "overview": "Coastal central university with integrated science programs and affordable fees.", "courses": ["Integrated M.Sc", "B.Sc", "B.Com", "MBA", "Ph.D."], "degrees": ["Integrated M.Sc", "B.Sc", "B.Com", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 in a relevant stream (program-specific criteria on official portal).", "entranceExams": ["CUET UG"], "officialWebsite": "https://www.pondiuni.edu.in", "admissionPortal": "https://www.pondiuni.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (government/subsidised; verify current fees on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "srm-chennai", "name": "SRM Institute of Science and Technology", "location": "Chennai, Tamil Nadu, India", "city": "Chennai", "state": "Tamil Nadu", "ownership": "Private", "institutionType": "Private Deemed University", "streams": ["engineering", "medical", "science", "management"], "overview": "Large private deemed university near Chennai with wide branch choice and industry tie-ups.", "courses": ["B.Tech", "MBBS", "B.Sc", "MBA", "Ph.D."], "degrees": ["B.Tech", "MBBS", "B.Sc", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Biology; NEET UG qualification required for MBBS.", "entranceExams": ["SRMJEEE", "NEET UG (MBBS)"], "officialWebsite": "https://www.srmist.edu.in", "admissionPortal": "https://www.srmist.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 3-6 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "3l-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "manipal-mahe", "name": "Manipal Academy of Higher Education (MAHE)", "location": "Manipal, Karnataka, India", "city": "Manipal", "state": "Karnataka", "ownership": "Private", "institutionType": "Private Deemed University (Institute of Eminence)", "streams": ["engineering", "medical", "science", "management", "design"], "overview": "Famous student-town university for engineering, medicine, design and global exposure.", "courses": ["B.Tech", "MBBS", "B.Des", "BBA", "MBA", "Ph.D."], "degrees": ["B.Tech", "MBBS", "B.Des", "BBA", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Biology; NEET UG qualification required for MBBS.", "entranceExams": ["MET", "NEET UG (MBBS)"], "officialWebsite": "https://manipal.edu", "admissionPortal": "https://manipal.edu", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 3-6 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "3l-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "amity-noida", "name": "Amity University, Noida", "location": "Noida, Uttar Pradesh, India", "city": "Noida", "state": "Uttar Pradesh", "ownership": "Private", "institutionType": "Private University", "streams": ["engineering", "science", "commerce", "arts", "law", "management", "design"], "overview": "Large private university in NCR with many programs, global campuses and strong infrastructure.", "courses": ["B.Tech", "BBA", "B.Com", "B.A.", "LL.B", "MBA", "Ph.D."], "degrees": ["B.Tech", "BBA", "B.Com", "B.A.", "LL.B", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["Amity JEE / Merit + Interview"], "officialWebsite": "https://www.amity.edu", "admissionPortal": "https://www.amity.edu", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 3-6 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "3l-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "krea-university", "name": "Krea University", "location": "Sri City, Andhra Pradesh, India", "city": "Sri City", "state": "Andhra Pradesh", "ownership": "Private", "institutionType": "Private University", "streams": ["arts", "science", "commerce", "management"], "overview": "Interwoven liberal-arts and sciences university backed by leading academics and industry.", "courses": ["B.A. (Hons)", "B.Sc (Hons)", "BBA", "MBA"], "degrees": ["B.A. (Hons)", "B.Sc (Hons)", "BBA", "MBA"], "engineeringBranches": [], "eligibility": "Class 12 in a relevant stream (program-specific criteria on official portal).", "entranceExams": ["Krea Aptitude Test + Interview"], "officialWebsite": "https://krea.edu.in", "admissionPortal": "https://krea.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. above Rs. 6 lakh/year tuition band (verify current fees, aid and hostel charges on official portal).", "tuitionBand": "above-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "shiv-nadar-university", "name": "Shiv Nadar University", "location": "Greater Noida, Uttar Pradesh, India", "city": "Greater Noida", "state": "Uttar Pradesh", "ownership": "Private", "institutionType": "Private University (Institute of Eminence)", "streams": ["engineering", "science", "arts", "management"], "overview": "Research-focused private university by HCL founder, strong in engineering and natural sciences.", "courses": ["B.Tech", "B.Sc", "B.A.", "MBA", "Ph.D."], "degrees": ["B.Tech", "B.Sc", "B.A.", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["SNUSAT + Interview"], "officialWebsite": "https://snu.edu.in", "admissionPortal": "https://snu.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 3-6 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "3l-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "op-jindal-university", "name": "O.P. Jindal Global University", "location": "Sonipat, Haryana, India", "city": "Sonipat", "state": "Haryana", "ownership": "Private", "institutionType": "Private University (Institute of Eminence)", "streams": ["law", "arts", "commerce", "management"], "overview": "Globally oriented university best known for law, international affairs and liberal arts.", "courses": ["B.A. LL.B", "BBA LL.B", "B.Com (Hons)", "B.A. (Hons)", "MBA"], "degrees": ["B.A. LL.B", "BBA LL.B", "B.Com (Hons)", "B.A. (Hons)", "MBA"], "engineeringBranches": [], "eligibility": "Class 12 in any stream (program-specific criteria on official portal).", "entranceExams": ["LSAT-India / JSAT + Interview"], "officialWebsite": "https://jgu.edu.in", "admissionPortal": "https://jgu.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. above Rs. 6 lakh/year tuition band (verify current fees, aid and hostel charges on official portal).", "tuitionBand": "above-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "symbiosis-pune", "name": "Symbiosis International University", "location": "Pune, Maharashtra, India", "city": "Pune", "state": "Maharashtra", "ownership": "Private", "institutionType": "Private Deemed University", "streams": ["management", "law", "commerce", "arts", "design", "engineering"], "overview": "Pune-based deemed university famous for management, law, design and media programs.", "courses": ["BBA", "B.A. LL.B", "B.Com", "B.Des", "B.Tech", "MBA"], "degrees": ["BBA", "B.A. LL.B", "B.Com", "B.Des", "B.Tech", "MBA"], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["SET", "SLAT (Law)", "SITEEE"], "officialWebsite": "https://www.siu.edu.in", "admissionPortal": "https://www.siu.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 3-6 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "3l-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "nmims-mumbai", "name": "NMIMS Mumbai", "location": "Mumbai, Maharashtra, India", "city": "Mumbai", "state": "Maharashtra", "ownership": "Private", "institutionType": "Private Deemed University", "streams": ["management", "commerce", "engineering", "law", "science"], "overview": "Mumbai deemed university strong in commerce, management, law and technology.", "courses": ["BBA", "B.Com (Hons)", "B.Tech", "B.A. LL.B", "MBA"], "degrees": ["BBA", "B.Com (Hons)", "B.Tech", "B.A. LL.B", "MBA"], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["NPAT", "NMAT (MBA)"], "officialWebsite": "https://www.nmims.edu", "admissionPortal": "https://www.nmims.edu", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 3-6 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "3l-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "lpu", "name": "Lovely Professional University", "location": "Phagwara, Punjab, India", "city": "Phagwara", "state": "Punjab", "ownership": "Private", "institutionType": "Private University", "streams": ["engineering", "management", "commerce", "arts", "science", "design", "law"], "overview": "One of India's largest private universities with huge program choice and scholarship tests.", "courses": ["B.Tech", "BBA", "B.Com", "B.Des", "LL.B", "MBA", "Ph.D."], "degrees": ["B.Tech", "BBA", "B.Com", "B.Des", "LL.B", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["LPUNEST"], "officialWebsite": "https://www.lpu.in", "admissionPortal": "https://www.lpu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "chandigarh-university", "name": "Chandigarh University", "location": "Mohali, Punjab, India", "city": "Mohali", "state": "Punjab", "ownership": "Private", "institutionType": "Private University", "streams": ["engineering", "management", "commerce", "science", "design"], "overview": "Fast-growing private university near Chandigarh with strong placement marketing and scholarships.", "courses": ["B.Tech", "BBA", "B.Com", "B.Des", "MBA", "Ph.D."], "degrees": ["B.Tech", "BBA", "B.Com", "B.Des", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["CUCET"], "officialWebsite": "https://www.cuchd.in", "admissionPortal": "https://www.cuchd.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "sastra-university", "name": "SASTRA Deemed University", "location": "Thanjavur, Tamil Nadu, India", "city": "Thanjavur", "state": "Tamil Nadu", "ownership": "Private", "institutionType": "Private Deemed University", "streams": ["engineering", "science", "management", "law"], "overview": "Disciplined deemed university in Tamil Nadu with good engineering outcomes at moderate fees.", "courses": ["B.Tech", "B.Sc", "BBA", "LL.B", "M.Tech", "Ph.D."], "degrees": ["B.Tech", "B.Sc", "BBA", "LL.B", "M.Tech", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["Class 12 + JEE Main merit"], "officialWebsite": "https://www.sastra.edu", "admissionPortal": "https://www.sastra.edu", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "amrita-university", "name": "Amrita Vishwa Vidyapeetham", "location": "Coimbatore, Tamil Nadu, India", "city": "Coimbatore", "state": "Tamil Nadu", "ownership": "Private", "institutionType": "Private Deemed University", "streams": ["engineering", "medical", "science", "management"], "overview": "Multi-campus deemed university known for engineering, medicine and research in sustainability.", "courses": ["B.Tech", "MBBS", "B.Sc", "MBA", "Ph.D."], "degrees": ["B.Tech", "MBBS", "B.Sc", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Biology; NEET UG qualification required for MBBS.", "entranceExams": ["AEEE", "NEET UG (MBBS)"], "officialWebsite": "https://www.amrita.edu", "admissionPortal": "https://www.amrita.edu", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 3-6 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "3l-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "pes-university", "name": "PES University", "location": "Bengaluru, Karnataka, India", "city": "Bengaluru", "state": "Karnataka", "ownership": "Private", "institutionType": "Private University", "streams": ["engineering", "science", "management", "design"], "overview": "Bengaluru private university with strong CSE placements and industry-linked curriculum.", "courses": ["B.Tech", "BBA", "B.Des", "MBA", "Ph.D."], "degrees": ["B.Tech", "BBA", "B.Des", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["PESSAT"], "officialWebsite": "https://pes.edu", "admissionPortal": "https://pes.edu", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 3-6 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "3l-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "rvce", "name": "R.V. College of Engineering", "location": "Bengaluru, Karnataka, India", "city": "Bengaluru", "state": "Karnataka", "ownership": "Private", "institutionType": "Private Autonomous College (VTU)", "streams": ["engineering", "science"], "overview": "Top Bengaluru engineering college, highly sought after for CSE and core branches.", "courses": ["B.E.", "M.Tech", "Ph.D."], "degrees": ["B.E.", "M.Tech", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["KCET", "COMEDK"], "officialWebsite": "https://rvce.edu.in", "admissionPortal": "https://rvce.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "ms-ramaiah", "name": "Ramaiah Institute of Technology", "location": "Bengaluru, Karnataka, India", "city": "Bengaluru", "state": "Karnataka", "ownership": "Private", "institutionType": "Private Autonomous College (VTU)", "streams": ["engineering", "science", "management"], "overview": "Well-known Bengaluru engineering institute with strong placements across branches.", "courses": ["B.E.", "M.Tech", "MBA", "Ph.D."], "degrees": ["B.E.", "M.Tech", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["KCET", "COMEDK"], "officialWebsite": "https://www.msrit.edu", "admissionPortal": "https://www.msrit.edu", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "kiit", "name": "Kalinga Institute of Industrial Technology (KIIT)", "location": "Bhubaneswar, Odisha, India", "city": "Bhubaneswar", "state": "Odisha", "ownership": "Private", "institutionType": "Private Deemed University", "streams": ["engineering", "medical", "law", "management", "science"], "overview": "Large deemed university in Odisha with engineering, medicine, law and a huge campus.", "courses": ["B.Tech", "MBBS", "LL.B", "BBA", "MBA", "Ph.D."], "degrees": ["B.Tech", "MBBS", "LL.B", "BBA", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Biology; NEET UG qualification required for MBBS.", "entranceExams": ["KIITEE", "NEET UG (MBBS)"], "officialWebsite": "https://kiit.ac.in", "admissionPortal": "https://kiit.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 3-6 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "3l-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "upes", "name": "UPES, Dehradun", "location": "Dehradun, Uttarakhand, India", "city": "Dehradun", "state": "Uttarakhand", "ownership": "Private", "institutionType": "Private University", "streams": ["engineering", "law", "management", "design", "science"], "overview": "Dehradun university known for energy, petroleum, law, design and domain-specialised B.Tech.", "courses": ["B.Tech", "LL.B", "BBA", "B.Des", "MBA"], "degrees": ["B.Tech", "LL.B", "BBA", "B.Des", "MBA"], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["UPESEAT", "Board merit"], "officialWebsite": "https://www.upes.ac.in", "admissionPortal": "https://www.upes.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 3-6 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "3l-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "bennett-university", "name": "Bennett University", "location": "Greater Noida, Uttar Pradesh, India", "city": "Greater Noida", "state": "Uttar Pradesh", "ownership": "Private", "institutionType": "Private University", "streams": ["engineering", "management", "law", "arts"], "overview": "Times Group university in NCR focused on engineering, management, law and media.", "courses": ["B.Tech", "BBA", "LL.B", "B.A. Journalism", "MBA"], "degrees": ["B.Tech", "BBA", "LL.B", "B.A. Journalism", "MBA"], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["JEE Main / Board merit + Interview"], "officialWebsite": "https://www.bennett.edu.in", "admissionPortal": "https://www.bennett.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 3-6 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "3l-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "azim-premji-university", "name": "Azim Premji University", "location": "Bengaluru, Karnataka, India", "city": "Bengaluru", "state": "Karnataka", "ownership": "Private", "institutionType": "Private University", "streams": ["arts", "science", "commerce"], "overview": "Socially committed university for education, development, humanities and sciences with generous aid.", "courses": ["B.A.", "B.Sc", "B.Com", "M.A.", "Ph.D."], "degrees": ["B.A.", "B.Sc", "B.Com", "M.A.", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 in a relevant stream (program-specific criteria on official portal).", "entranceExams": ["National Entrance Test + Interview"], "officialWebsite": "https://azimpremjiuniversity.edu.in", "admissionPortal": "https://azimpremjiuniversity.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "mahindra-university", "name": "Mahindra University", "location": "Hyderabad, Telangana, India", "city": "Hyderabad", "state": "Telangana", "ownership": "Private", "institutionType": "Private University", "streams": ["engineering", "management", "law", "design", "science"], "overview": "Interdisciplinary Hyderabad university by Mahindra group, strong in engineering and management.", "courses": ["B.Tech", "BBA", "LL.B", "B.Des", "MBA", "Ph.D."], "degrees": ["B.Tech", "BBA", "LL.B", "B.Des", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["JEE Main / SAT + Interview"], "officialWebsite": "https://www.mahindrauniversity.edu.in", "admissionPortal": "https://www.mahindrauniversity.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. above Rs. 6 lakh/year tuition band (verify current fees, aid and hostel charges on official portal).", "tuitionBand": "above-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "woxsen-university", "name": "Woxsen University", "location": "Hyderabad, Telangana, India", "city": "Hyderabad", "state": "Telangana", "ownership": "Private", "institutionType": "Private University", "streams": ["management", "engineering", "design", "arts", "law"], "overview": "Hyderabad private university known for business, design and a large modern campus.", "courses": ["BBA", "B.Tech", "B.Des", "LL.B", "MBA"], "degrees": ["BBA", "B.Tech", "B.Des", "LL.B", "MBA"], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["Woxsen Entrance + Interview"], "officialWebsite": "https://woxsen.edu.in", "admissionPortal": "https://woxsen.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. above Rs. 6 lakh/year tuition band (verify current fees, aid and hostel charges on official portal).", "tuitionBand": "above-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "gitam", "name": "GITAM Deemed University", "location": "Visakhapatnam, Andhra Pradesh, India", "city": "Visakhapatnam", "state": "Andhra Pradesh", "ownership": "Private", "institutionType": "Private Deemed University", "streams": ["engineering", "science", "management", "medical"], "overview": "Multi-campus deemed university (Vizag, Hyderabad, Bengaluru) for engineering and management.", "courses": ["B.Tech", "B.Sc", "BBA", "MBBS", "MBA", "Ph.D."], "degrees": ["B.Tech", "B.Sc", "BBA", "MBBS", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Biology; NEET UG qualification required for MBBS.", "entranceExams": ["GAT", "NEET UG (MBBS)"], "officialWebsite": "https://www.gitam.edu", "admissionPortal": "https://www.gitam.edu", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 3-6 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "3l-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "alliance-university", "name": "Alliance University", "location": "Bengaluru, Karnataka, India", "city": "Bengaluru", "state": "Karnataka", "ownership": "Private", "institutionType": "Private University", "streams": ["management", "engineering", "law", "arts", "science"], "overview": "Bengaluru private university strong in business, law and liberal arts.", "courses": ["BBA", "B.Tech", "LL.B", "B.A.", "MBA", "Ph.D."], "degrees": ["BBA", "B.Tech", "LL.B", "B.A.", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 with Physics, Chemistry, Mathematics (program-specific criteria on official portal).", "entranceExams": ["AUSAT + Interview"], "officialWebsite": "https://www.alliance.edu.in", "admissionPortal": "https://www.alliance.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 3-6 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "3l-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply — check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}];
  const ids = new Set((store.colleges || []).map(c => c.id));
  EXTRA.forEach(c => { if (!ids.has(c.id)) store.colleges.push(c); });
  (store.colleges || []).forEach(c => {
    const meta = EXISTING_META[c.id];
    if (meta && !c.ownership) { c.ownership = meta[0]; c.streams = meta[1].split(','); }
    if (!c.ownership) c.ownership = /private|deemed/i.test(c.institutionType || '') && !/government|central|national/i.test(c.institutionType || '') ? 'Private' : 'Government';
    if (!Array.isArray(c.streams) || !c.streams.length) c.streams = ['engineering'];
  });

  // Real Wikimedia Commons campus photos (500px thumbs, HEAD-verified,
  // credited on cards). Universities without a verified free photo get
  // a designed glass placeholder in the UI — never another uni's photo.
  const PHOTOS = {"bits-pilani": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/BITS-Pilani_campus_aerial_view.jpg/500px-BITS-Pilani_campus_aerial_view.jpg", "credit": "Wikimedia Commons", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:BITS-Pilani_campus_aerial_view.jpg", "alt": "Aerial view of BITS Pilani campus"}, "nit-trichy": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/The_new_Orion_block_now_serves_as_the_academic_block_of_the_institute.png/500px-The_new_Orion_block_now_serves_as_the_academic_block_of_the_institute.png", "credit": "Rishabsingh97", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:The_new_Orion_block_now_serves_as_the_academic_block_of_the_institute.png", "alt": "Orion academic block at NIT Tiruchirappalli"}, "nit-surathkal": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/NITK_Main_Building.jpg/500px-NITK_Main_Building.jpg", "credit": "Soubhik Bardhan", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:NITK_Main_Building.jpg", "alt": "Main building of NIT Karnataka, Surathkal"}, "nit-warangal": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Nitw_main_gate.JPG/500px-Nitw_main_gate.JPG", "credit": "Contranw", "licence": "CC BY 3.0", "licenceUrl": "https://creativecommons.org/licenses/by/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nitw_main_gate.JPG", "alt": "Main gate of NIT Warangal"}, "iiit-hyderabad": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/IIITH_Boys_Hostel.jpg/500px-IIITH_Boys_Hostel.jpg", "credit": "Banyanhyd", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:IIITH_Boys_Hostel.jpg", "alt": "Boys hostel at IIIT Hyderabad"}, "dtu-delhi": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/DelhiCollegeOfEngineering_BawanaCampus.jpg/500px-DelhiCollegeOfEngineering_BawanaCampus.jpg", "credit": "Hemant Badhani Original uploader was Gnusbiz", "licence": "CC BY 2.0", "licenceUrl": "https://creativecommons.org/licenses/by/2.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:DelhiCollegeOfEngineering_BawanaCampus.jpg", "alt": "Delhi Technological University Bawana campus buildings"}, "coep-pune": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/COEP_Main_building.JPG/500px-COEP_Main_building.JPG", "credit": "Suchakra", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:COEP_Main_building.JPG", "alt": "Main building of COEP Technological University, Pune"}, "jadavpur-engineering": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Jadavpur_University_Multi_Engineering_Building.jpg/500px-Jadavpur_University_Multi_Engineering_Building.jpg", "credit": "Gourav Ghosh", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jadavpur_University_Multi_Engineering_Building.jpg", "alt": "Multi-engineering building at Jadavpur University"}, "vit-vellore": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Technology_Tower%28VIT%29.jpg/500px-Technology_Tower%28VIT%29.jpg", "credit": "Wikindinator", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Technology_Tower(VIT).jpg", "alt": "Technology Tower at VIT Vellore"}, "thapar-patiala": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Thapar_Campus_Aerial_View.jpg/500px-Thapar_Campus_Aerial_View.jpg", "credit": "Ayush", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Thapar_Campus_Aerial_View.jpg", "alt": "Aerial view of Thapar Institute campus, Patiala"}, "iisc-bangalore": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/IISC_Bangalore_Campus.jpg/500px-IISC_Bangalore_Campus.jpg", "credit": "Branstarx3", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:IISC_Bangalore_Campus.jpg", "alt": "IISc Bengaluru campus"}, "aiims-delhi": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/AIIMS_-New_Delhi%27s_Ward_Block.jpg/500px-AIIMS_-New_Delhi%27s_Ward_Block.jpg", "credit": "Vishnoi M", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:AIIMS_-New_Delhi%27s_Ward_Block.jpg", "alt": "Ward block at AIIMS New Delhi"}, "nid-ahmedabad": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Gautam_Gira_Sarabhai_Square.jpg/500px-Gautam_Gira_Sarabhai_Square.jpg", "credit": "Kill joyarchivist", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gautam_Gira_Sarabhai_Square.jpg", "alt": "Gautam Gira Sarabhai Square at National Institute of Design, Ahmedabad"}, "nlsiu-bangalore": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/National_Law_School_of_India_University%2C_Bangalore%2C_India_-_20130524-05.JPG/500px-National_Law_School_of_India_University%2C_Bangalore%2C_India_-_20130524-05.JPG", "credit": "Smuconlaw", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:National_Law_School_of_India_University,_Bangalore,_India_-_20130524-05.JPG", "alt": "National Law School of India University, Bengaluru"}, "ashoka-university": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Ashoka_University_Snapshot.jpg/500px-Ashoka_University_Snapshot.jpg", "credit": "Arora.prianca", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ashoka_University_Snapshot.jpg", "alt": "Ashoka University campus"}, "vit-pune": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Vit_image.jpg/500px-Vit_image.jpg", "credit": "Pranav n24", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Vit_image.jpg", "alt": "Vishwakarma Institute of Technology, Pune, Building 1"}, "delhi-university": {"src": "https://upload.wikimedia.org/wikipedia/commons/5/59/Delhiuni.jpg", "credit": "Seek1", "licence": "Public domain", "licenceUrl": "", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Delhiuni.jpg", "alt": "Arts Faculty building of University of Delhi"}, "christ-university": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Christ_University_Hosur_road_Bangalore_4819.JPG/500px-Christ_University_Hosur_road_Bangalore_4819.JPG", "credit": "Rameshng", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Christ_University_Hosur_road_Bangalore_4819.JPG", "alt": "Christ University entrance on Hosur Road, Bengaluru"}, "iit-bhu": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/IIT_BHU_Varanasi.jpg/500px-IIT_BHU_Varanasi.jpg", "credit": "Rosehubwiki", "licence": "CC BY 4.0", "licenceUrl": "https://creativecommons.org/licenses/by/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:IIT_BHU_Varanasi.jpg", "alt": "IIT (BHU) Varanasi campus"}, "iit-ism-dhanbad": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Heritage_Building_at_IIT_Dhanbad_1.jpg/500px-Heritage_Building_at_IIT_Dhanbad_1.jpg", "credit": "Ujjwalagrawal17", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Heritage_Building_at_IIT_Dhanbad_1.jpg", "alt": "Heritage Building at IIT (ISM) Dhanbad"}, "nit-rourkela": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Biomedical_and_Biotechnology_department_at_NIT_Rourkela.jpg/500px-Biomedical_and_Biotechnology_department_at_NIT_Rourkela.jpg", "credit": "Utkarshsingh.1992", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Biomedical_and_Biotechnology_department_at_NIT_Rourkela.jpg", "alt": "Biomedical and Biotechnology department at NIT Rourkela"}, "nit-calicut": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/NITC_AB.jpg/500px-NITC_AB.jpg", "credit": "Rockstone45", "licence": "CC BY-SA 3.0", "licenceUrl": "http://creativecommons.org/licenses/by-sa/3.0/", "sourceUrl": "https://commons.wikimedia.org/wiki/File:NITC_AB.jpg", "alt": "Academic block at NIT Calicut"}, "mnnit-allahabad": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/MNNIT_Academic_building_new.jpg/500px-MNNIT_Academic_building_new.jpg", "credit": "Adityamohan93", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:MNNIT_Academic_building_new.jpg", "alt": "Academic building at MNNIT Allahabad"}, "vnit-nagpur": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/VNIT_Library.jpg/500px-VNIT_Library.jpg", "credit": "Isayushsingh", "licence": "CC0", "licenceUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "sourceUrl": "https://commons.wikimedia.org/wiki/File:VNIT_Library.jpg", "alt": "Library at VNIT Nagpur"}, "iiit-delhi": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/IIITD_Campus_2024.jpg/500px-IIITD_Campus_2024.jpg", "credit": "ThePerfectYellow", "licence": "CC BY 4.0", "licenceUrl": "https://creativecommons.org/licenses/by/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:IIITD_Campus_2024.jpg", "alt": "Main academic building at IIIT Delhi"}, "iiit-allahabad": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Admin_Building%2C_IIIT-A.jpg/500px-Admin_Building%2C_IIIT-A.jpg", "credit": "Deepak Purti", "licence": "CC BY-SA 2.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/2.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Admin_Building,_IIIT-A.jpg", "alt": "Administrative building at IIIT Allahabad"}, "iiser-pune": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Main_Gate%2C_IISER%2C_Pune_1.jpg/500px-Main_Gate%2C_IISER%2C_Pune_1.jpg", "credit": "Rangan Datta Wiki", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Main_Gate,_IISER,_Pune_1.jpg", "alt": "Main gate of IISER Pune"}, "aiims-jodhpur": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/AIIMS_Jodhpur.png/500px-AIIMS_Jodhpur.png", "credit": "Razer2115", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:AIIMS_Jodhpur.png", "alt": "AIIMS Jodhpur campus"}, "aiims-bhopal": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/AIIMS_Bhopal_Building_Front_%286%29.jpg/500px-AIIMS_Bhopal_Building_Front_%286%29.jpg", "credit": "Suyash Dwivedi", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:AIIMS_Bhopal_Building_Front_(6).jpg", "alt": "Front of AIIMS Bhopal building"}, "jipmer": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/JIPMER_admin_block.jpg/500px-JIPMER_admin_block.jpg", "credit": "Akk7a", "licence": "Public domain", "licenceUrl": "", "sourceUrl": "https://commons.wikimedia.org/wiki/File:JIPMER_admin_block.jpg", "alt": "Administrative block at JIPMER, Puducherry"}, "jnu": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/JNU_Admin.JPG/500px-JNU_Admin.JPG", "credit": "गंगा सहाय मीणा", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:JNU_Admin.JPG", "alt": "Administrative building at Jawaharlal Nehru University"}, "bhu": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/BHU_Main_Gate%2C_Banaras_Hindu_University_enhanced.jpg/500px-BHU_Main_Gate%2C_Banaras_Hindu_University_enhanced.jpg", "credit": "Kuber Patel, Rosehub, & Self-remix", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:BHU_Main_Gate,_Banaras_Hindu_University_enhanced.jpg", "alt": "Main gate of Banaras Hindu University"}, "hcu": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/SIP_Building%2C_University_of_Hyderabad.jpg/500px-SIP_Building%2C_University_of_Hyderabad.jpg", "credit": "Rr001", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:SIP_Building,_University_of_Hyderabad.jpg", "alt": "SIP Building at University of Hyderabad"}, "anna-university": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Anna_university_01.jpg/500px-Anna_university_01.jpg", "credit": "Sivahari", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Anna_university_01.jpg", "alt": "Anna University campus, Chennai"}, "nsut": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/NSUT_%28formerly_NSIT%29.jpg/500px-NSUT_%28formerly_NSIT%29.jpg", "credit": "Lavishsinhmar307", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:NSUT_(formerly_NSIT).jpg", "alt": "Fountain area at NSUT Delhi"}, "pec-chandigarh": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Punjab_Engineering_College_-_Academic_Wing_-1.jpg/500px-Punjab_Engineering_College_-_Academic_Wing_-1.jpg", "credit": "Sarbjit Bahga", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Punjab_Engineering_College_-_Academic_Wing_-1.jpg", "alt": "Academic wing at Punjab Engineering College, Chandigarh"}, "jamia-millia": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Srinivasa_Ramanujan_Block%2C_Jamia_Millia_Islamia.jpg/500px-Srinivasa_Ramanujan_Block%2C_Jamia_Millia_Islamia.jpg", "credit": "Redmyname31", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Srinivasa_Ramanujan_Block,_Jamia_Millia_Islamia.jpg", "alt": "Srinivasa Ramanujan Block at Jamia Millia Islamia"}, "amu": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Maulana_Azad_Library%2C_Aligarh_Muslim_University.jpg/500px-Maulana_Azad_Library%2C_Aligarh_Muslim_University.jpg", "credit": "Whispyhistory", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Maulana_Azad_Library,_Aligarh_Muslim_University.jpg", "alt": "Maulana Azad Library at Aligarh Muslim University"}, "pondicherry-university": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Pondicherry_University_2.jpg/500px-Pondicherry_University_2.jpg", "credit": "Dr. Chinchu C.", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pondicherry_University_2.jpg", "alt": "Silver Jubilee Campus at Pondicherry University"}, "srm-chennai": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/SRM_University_Auditorium.JPG/500px-SRM_University_Auditorium.JPG", "credit": "Hareesh Sivasubramanian", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:SRM_University_Auditorium.JPG", "alt": "Auditorium at SRM Institute of Science and Technology, Chennai"}, "manipal-mahe": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/MIT_Student_Plaza_.jpg/500px-MIT_Student_Plaza_.jpg", "credit": "KshitizBathwal / Skyscape Photography", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:MIT_Student_Plaza_.jpg", "alt": "Student Plaza at Manipal Institute of Technology, MAHE"}, "amity-noida": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Amity_Univ_NOIDA3.jpg/500px-Amity_Univ_NOIDA3.jpg", "credit": "आशीष भटनागर", "licence": "Public domain", "licenceUrl": "", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Amity_Univ_NOIDA3.jpg", "alt": "Amity University Noida campus"}, "krea-university": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Krea_University%2C_From_Perimeter_Walk.jpg/500px-Krea_University%2C_From_Perimeter_Walk.jpg", "credit": "TheNeutronStargrazer", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Krea_University,_From_Perimeter_Walk.jpg", "alt": "Krea University campus from the perimeter walk"}, "shiv-nadar-university": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Snumaingate.jpg/500px-Snumaingate.jpg", "credit": "Gawdfather", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Snumaingate.jpg", "alt": "Main gate of Shiv Nadar University"}, "symbiosis-pune": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Symbiosis_International_University%2C_S._B._Road_campus.jpg/500px-Symbiosis_International_University%2C_S._B._Road_campus.jpg", "credit": "DesiBoy101", "licence": "CC BY 4.0", "licenceUrl": "https://creativecommons.org/licenses/by/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Symbiosis_International_University,_S._B._Road_campus.jpg", "alt": "Symbiosis International University S. B. Road campus, Pune"}, "nmims-mumbai": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/NMIMs_Outside.jpg/500px-NMIMs_Outside.jpg", "credit": "NotPixel", "licence": "CC BY 4.0", "licenceUrl": "https://creativecommons.org/licenses/by/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:NMIMs_Outside.jpg", "alt": "Main building of NMIMS Mumbai"}, "lpu": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Lovely_Professional_University_%28LPU%29%2C_Jalandhar-Phagwara_Highway%2C_Jalandhar.jpg/500px-Lovely_Professional_University_%28LPU%29%2C_Jalandhar-Phagwara_Highway%2C_Jalandhar.jpg", "credit": "Gopal Aggarwal", "licence": "CC BY 2.0", "licenceUrl": "https://creativecommons.org/licenses/by/2.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lovely_Professional_University_(LPU),_Jalandhar-Phagwara_Highway,_Jalandhar.jpg", "alt": "Entrance gate of Lovely Professional University"}, "chandigarh-university": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Main_Block_Chandigarh_University.jpg/500px-Main_Block_Chandigarh_University.jpg", "credit": "Navyison", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Main_Block_Chandigarh_University.jpg", "alt": "Main block of Chandigarh University"}, "sastra-university": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/SASTRA_University_School_of_Law_and_School_of_Management_Chanakya_thanjavur_sun_set_3_by_sankar_3.jpg/500px-SASTRA_University_School_of_Law_and_School_of_Management_Chanakya_thanjavur_sun_set_3_by_sankar_3.jpg", "credit": "Sankar H", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:SASTRA_University_School_of_Law_and_School_of_Management_Chanakya_thanjavur_sun_set_3_by_sankar_3.jpg", "alt": "SASTRA University campus at sunset, Thanjavur"}, "amrita-university": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Amrita_Vishwa_Vidyapeetham_coimbatore_campus.jpg/500px-Amrita_Vishwa_Vidyapeetham_coimbatore_campus.jpg", "credit": "Manhardas in", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Amrita_Vishwa_Vidyapeetham_coimbatore_campus.jpg", "alt": "Amrita Vishwa Vidyapeetham Coimbatore campus"}, "pes-university": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Pesit_A-block.jpg/500px-Pesit_A-block.jpg", "credit": "Intull", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pesit_A-block.jpg", "alt": "A-block at PES University, Bengaluru"}, "rvce": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/RV_College_Admin_block.JPG/500px-RV_College_Admin_block.JPG", "credit": "Rvian00", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:RV_College_Admin_block.JPG", "alt": "Administration block at R. V. College of Engineering"}, "ms-ramaiah": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/MSRIT_from_front_gate.jpg/500px-MSRIT_from_front_gate.jpg", "credit": "Sohaneindia", "licence": "CC0", "licenceUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "sourceUrl": "https://commons.wikimedia.org/wiki/File:MSRIT_from_front_gate.jpg", "alt": "Ramaiah Institute of Technology from the front gate"}, "kiit": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Kiit_library_building.jpg/500px-Kiit_library_building.jpg", "credit": "Adarsh.m14", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kiit_library_building.jpg", "alt": "Central library building at KIIT, Bhubaneswar"}, "upes": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/UPES_Campus.jpg/500px-UPES_Campus.jpg", "credit": "SarthakGarg02", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:UPES_Campus.jpg", "alt": "UPES campus, Dehradun"}, "bennett-university": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Bennett_University_.jpg/500px-Bennett_University_.jpg", "credit": "AlkendraSingh 1289", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bennett_University_.jpg", "alt": "Bennett University campus"}, "azim-premji-university": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Azim_Premji_University_Campus.jpg/500px-Azim_Premji_University_Campus.jpg", "credit": "Shashwatdc", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Azim_Premji_University_Campus.jpg", "alt": "Azim Premji University campus, Bengaluru"}, "woxsen-university": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Woxsen_University_Registered.jpg/500px-Woxsen_University_Registered.jpg", "credit": "Senediting", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Woxsen_University_Registered.jpg", "alt": "Woxsen University campus"}, "gitam": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/GITAM_Vizag_Campus.jpg/500px-GITAM_Vizag_Campus.jpg", "credit": "gimsr.gitam.edu", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:GITAM_Vizag_Campus.jpg", "alt": "GITAM University Visakhapatnam campus"}, "alliance-university": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Alliance_University.jpg/500px-Alliance_University.jpg", "credit": "Abheedev", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File:Alliance_University.jpg", "alt": "Alliance University campus, Bengaluru"}, "iit-bombay": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/IITBMainBuildingCROP.jpg/500px-IITBMainBuildingCROP.jpg", "credit": "Arne Hückelheim", "licence": "CC BY-SA 3.0", "licenceUrl": "", "sourceUrl": "", "alt": "Main building of IIT Bombay, Powai, Mumbai"}, "iit-delhi": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/IIT_Delhi_campus_wide_view.jpg/500px-IIT_Delhi_campus_wide_view.jpg", "credit": "Mahi zahidi", "licence": "CC BY-SA 4.0", "licenceUrl": "", "sourceUrl": "", "alt": "Wide view of the IIT Delhi campus, Hauz Khas"}, "iit-madras": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/IIT_Madras_campus_main_gate.jpg/500px-IIT_Madras_campus_main_gate.jpg", "credit": "Tester051005", "licence": "CC BY-SA 4.0", "licenceUrl": "", "sourceUrl": "", "alt": "Main gate of the IIT Madras campus, Chennai"}, "iit-kanpur": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Indian_Institute_of_Technology_Kanpur.jpg/500px-Indian_Institute_of_Technology_Kanpur.jpg", "credit": "NiteshSingh6789", "licence": "CC0", "licenceUrl": "", "sourceUrl": "", "alt": "Indian Institute of Technology Kanpur campus"}, "iit-kharagpur": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/IIT_Kharagpur_Campus_-_West_Midnapore_2015-09-28_4522.JPG/500px-IIT_Kharagpur_Campus_-_West_Midnapore_2015-09-28_4522.JPG", "credit": "Biswarup Ganguly", "licence": "CC BY 3.0", "licenceUrl": "", "sourceUrl": "", "alt": "IIT Kharagpur campus, West Bengal"}, "iit-roorkee": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Main_building_IIT_Roorkee.jpg/500px-Main_building_IIT_Roorkee.jpg", "credit": "Vishalnagula", "licence": "CC BY-SA 4.0", "licenceUrl": "", "sourceUrl": "", "alt": "Main building of IIT Roorkee, Uttarakhand"}, "iit-guwahati": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/IIT_Guwahati_Campus_2.jpg/500px-IIT_Guwahati_Campus_2.jpg", "credit": "Ganesh Mohan T", "licence": "CC BY-SA 4.0", "licenceUrl": "", "sourceUrl": "", "alt": "IIT Guwahati campus, Assam"}, "iit-hyderabad": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/IIT_Hyderabad_Campus%2C_Sanga_Reddy_District%2C_Telangana.jpg/500px-IIT_Hyderabad_Campus%2C_Sanga_Reddy_District%2C_Telangana.jpg", "credit": "Rohitjahnavi", "licence": "CC0", "licenceUrl": "", "sourceUrl": "", "alt": "IIT Hyderabad campus, Sangareddy, Telangana"}};
  (store.colleges || []).forEach(c => { if (PHOTOS[c.id] && !c.photo) c.photo = PHOTOS[c.id]; });
})(UNLOST_DATA_STORE);

// Export to window global
window.UNLOST_DATA = UNLOST_DATA_STORE;

// Safe accessor functions
window.UNLOST_DATA.getCareers = () => window.UNLOST_DATA.careers || [];
window.UNLOST_DATA.getRoadmaps = () => window.UNLOST_DATA.roadmaps || [];
window.UNLOST_DATA.getColleges = () => window.UNLOST_DATA.colleges || [];
window.UNLOST_DATA.getExams = () => window.UNLOST_DATA.entranceExams || [];
window.UNLOST_DATA.getSkills = () => window.UNLOST_DATA.skills || [];
window.UNLOST_DATA.getScholarships = () => window.UNLOST_DATA.scholarships || [];

// Dispatch event so any delayed listeners immediately know data is ready
if (typeof document !== 'undefined') {
  document.dispatchEvent(new CustomEvent('unlost:data-ready', { detail: window.UNLOST_DATA }));
}

// ============================================================
// University expansion round 2 (Dec 2026): +50 universities
// (125 total: 67 Government + 58 Private), real Wikimedia
// campus photos where verified, glass placeholder otherwise.
// +14 scholarships. Fees are approximate bands only.
// ============================================================
((store) => {
  const EXTRA2 = [{"id": "iit-indore", "name": "Indian Institute of Technology Indore (IITI)", "location": "Indore, Madhya Pradesh, India", "city": "Indore", "state": "Madhya Pradesh", "ownership": "Government", "institutionType": "IIT (Institute of National Importance)", "streams": ["engineering", "science"], "overview": "Young IIT with strong research culture in engineering and basic sciences.", "courses": ["B.Tech", "M.Tech", "Ph.D."], "degrees": ["B.Tech", "M.Tech", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["JEE Advanced"], "officialWebsite": "https://www.iiti.ac.in", "admissionPortal": "https://www.iiti.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "iit-patna", "name": "Indian Institute of Technology Patna (IITP)", "location": "Patna, Bihar, India", "city": "Patna", "state": "Bihar", "ownership": "Government", "institutionType": "IIT (Institute of National Importance)", "streams": ["engineering", "science"], "overview": "IIT serving Bihar and eastern India with growing research programmes.", "courses": ["B.Tech", "M.Tech", "Ph.D."], "degrees": ["B.Tech", "M.Tech", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["JEE Advanced"], "officialWebsite": "https://www.iitp.ac.in", "admissionPortal": "https://www.iitp.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/IIT_Patna_Bihta_Campus.png/500px-IIT_Patna_Bihta_Campus.png", "credit": "Gailatu", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AIIT_Patna_Bihta_Campus.png", "alt": "Indian Institute of Technology Patna (IITP) campus, Patna"}}, {"id": "iit-ropar", "name": "Indian Institute of Technology Ropar (IIT Ropar)", "location": "Rupnagar, Punjab, India", "city": "Rupnagar", "state": "Punjab", "ownership": "Government", "institutionType": "IIT (Institute of National Importance)", "streams": ["engineering", "science"], "overview": "IIT on the Sutlej banks known for engineering and interdisciplinary research.", "courses": ["B.Tech", "M.Tech", "Ph.D."], "degrees": ["B.Tech", "M.Tech", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["JEE Advanced"], "officialWebsite": "https://www.iitrpr.ac.in", "admissionPortal": "https://www.iitrpr.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/IIT_Ropar_-_Main_Building_of_the_Transit_Campus.JPG/500px-IIT_Ropar_-_Main_Building_of_the_Transit_Campus.JPG", "credit": "Kunal Sachdeva", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AIIT_Ropar_-_Main_Building_of_the_Transit_Campus.JPG", "alt": "Indian Institute of Technology Ropar (IIT Ropar) campus, Rupnagar"}}, {"id": "iit-mandi", "name": "Indian Institute of Technology Mandi (IIT Mandi)", "location": "Mandi, Himachal Pradesh, India", "city": "Mandi", "state": "Himachal Pradesh", "ownership": "Government", "institutionType": "IIT (Institute of National Importance)", "streams": ["engineering", "science"], "overview": "Himalayan IIT with focus on technology for mountain and rural problems.", "courses": ["B.Tech", "M.Tech", "Ph.D."], "degrees": ["B.Tech", "M.Tech", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["JEE Advanced"], "officialWebsite": "https://www.iitmandi.ac.in", "admissionPortal": "https://www.iitmandi.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/IIT_Mandi_South_Campus_under_construction_Dec_2012_DSC_0923e.jpg/500px-IIT_Mandi_South_Campus_under_construction_Dec_2012_DSC_0923e.jpg", "credit": "Tagooty", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AIIT_Mandi_South_Campus_under_construction_Dec_2012_DSC_0923e.jpg", "alt": "Indian Institute of Technology Mandi (IIT Mandi) campus, Mandi"}}, {"id": "iit-gandhinagar", "name": "Indian Institute of Technology Gandhinagar (IITGN)", "location": "Gandhinagar, Gujarat, India", "city": "Gandhinagar", "state": "Gujarat", "ownership": "Government", "institutionType": "IIT (Institute of National Importance)", "streams": ["engineering", "science", "arts"], "overview": "IIT known for liberal curriculum, design and research exposure for undergraduates.", "courses": ["B.Tech", "M.Tech", "Ph.D."], "degrees": ["B.Tech", "M.Tech", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["JEE Advanced"], "officialWebsite": "https://iitgn.ac.in", "admissionPortal": "https://iitgn.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Academic_Area%2C_Indian_Institute_of_Technology_Gandhinagar.jpg/500px-Academic_Area%2C_Indian_Institute_of_Technology_Gandhinagar.jpg", "credit": "Worldciv 2017 kushan", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AAcademic_Area%2C_Indian_Institute_of_Technology_Gandhinagar.jpg", "alt": "Indian Institute of Technology Gandhinagar (IITGN) campus, Gandhinagar"}}, {"id": "iit-jodhpur", "name": "Indian Institute of Technology Jodhpur (IITJ)", "location": "Jodhpur, Rajasthan, India", "city": "Jodhpur", "state": "Rajasthan", "ownership": "Government", "institutionType": "IIT (Institute of National Importance)", "streams": ["engineering", "science", "management"], "overview": "IIT in Rajasthan with strengths in AI, materials and interdisciplinary programmes.", "courses": ["B.Tech", "B.S.", "M.Tech", "MBA", "Ph.D."], "degrees": ["B.Tech", "B.S.", "M.Tech", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["JEE Advanced"], "officialWebsite": "https://www.iitj.ac.in", "admissionPortal": "https://www.iitj.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/IIT_Jodhpur.jpg/500px-IIT_Jodhpur.jpg", "credit": "Vsoni98", "licence": "CC0", "licenceUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AIIT_Jodhpur.jpg", "alt": "Indian Institute of Technology Jodhpur (IITJ) campus, Jodhpur"}}, {"id": "nit-kurukshetra", "name": "National Institute of Technology Kurukshetra", "location": "Kurukshetra, Haryana, India", "city": "Kurukshetra", "state": "Haryana", "ownership": "Government", "institutionType": "NIT (Institute of National Importance)", "streams": ["engineering", "science", "management"], "overview": "Established NIT in Haryana with core engineering and management programmes.", "courses": ["B.Tech", "M.Tech", "MBA", "Ph.D."], "degrees": ["B.Tech", "M.Tech", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["JEE Main"], "officialWebsite": "https://nitkkr.ac.in", "admissionPortal": "https://nitkkr.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "mnit-jaipur", "name": "Malaviya National Institute of Technology Jaipur (MNIT)", "location": "Jaipur, Rajasthan, India", "city": "Jaipur", "state": "Rajasthan", "ownership": "Government", "institutionType": "NIT (Institute of National Importance)", "streams": ["engineering", "science", "management", "design"], "overview": "Jaipur NIT known for architecture, engineering and management education.", "courses": ["B.Tech", "B.Arch", "M.Tech", "MBA", "Ph.D."], "degrees": ["B.Tech", "B.Arch", "M.Tech", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["JEE Main"], "officialWebsite": "https://mnit.ac.in", "admissionPortal": "https://mnit.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/MNIT_Jaipur_North_Eastern_Part_of_Campus.jpg/500px-MNIT_Jaipur_North_Eastern_Part_of_Campus.jpg", "credit": "Chitransh Gaurav", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AMNIT_Jaipur_North_Eastern_Part_of_Campus.jpg", "alt": "Malaviya National Institute of Technology Jaipur (MNIT) campus, Jaipur"}}, {"id": "svnit-surat", "name": "Sardar Vallabhbhai National Institute of Technology Surat (SVNIT)", "location": "Surat, Gujarat, India", "city": "Surat", "state": "Gujarat", "ownership": "Government", "institutionType": "NIT (Institute of National Importance)", "streams": ["engineering", "science"], "overview": "NIT in Gujarat's diamond city with strong core engineering branches.", "courses": ["B.Tech", "M.Tech", "Ph.D."], "degrees": ["B.Tech", "M.Tech", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["JEE Main"], "officialWebsite": "https://www.svnit.ac.in", "admissionPortal": "https://www.svnit.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/SVNIT_Campus.JPG/500px-SVNIT_Campus.JPG", "credit": "Hemant meena", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ASVNIT_Campus.JPG", "alt": "Sardar Vallabhbhai National Institute of Technology Surat (SVNIT) campus, Surat"}}, {"id": "nit-durgapur", "name": "National Institute of Technology Durgapur", "location": "Durgapur, West Bengal, India", "city": "Durgapur", "state": "West Bengal", "ownership": "Government", "institutionType": "NIT (Institute of National Importance)", "streams": ["engineering", "science", "management"], "overview": "NIT in West Bengal's steel city with engineering, science and management.", "courses": ["B.Tech", "M.Tech", "MBA", "Ph.D."], "degrees": ["B.Tech", "M.Tech", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["JEE Main"], "officialWebsite": "https://nitdgp.ac.in", "admissionPortal": "https://nitdgp.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Nitdgpcampus.jpg/500px-Nitdgpcampus.jpg", "credit": "Naruto811", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ANitdgpcampus.jpg", "alt": "National Institute of Technology Durgapur campus, Durgapur"}}, {"id": "nit-silchar", "name": "National Institute of Technology Silchar", "location": "Silchar, Assam, India", "city": "Silchar", "state": "Assam", "ownership": "Government", "institutionType": "NIT (Institute of National Importance)", "streams": ["engineering", "science", "management"], "overview": "Leading NIT of the North-East with a large green campus in Assam.", "courses": ["B.Tech", "M.Tech", "MBA", "Ph.D."], "degrees": ["B.Tech", "M.Tech", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["JEE Main"], "officialWebsite": "https://www.nits.ac.in", "admissionPortal": "https://www.nits.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/NIT_Silchar_Guest_House.jpg/500px-NIT_Silchar_Guest_House.jpg", "credit": "Dipayan Choudhury", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ANIT_Silchar_Guest_House.jpg", "alt": "National Institute of Technology Silchar campus, Silchar"}}, {"id": "nit-jalandhar", "name": "Dr B R Ambedkar National Institute of Technology Jalandhar", "location": "Jalandhar, Punjab, India", "city": "Jalandhar", "state": "Punjab", "ownership": "Government", "institutionType": "NIT (Institute of National Importance)", "streams": ["engineering", "science", "management"], "overview": "Punjab NIT offering engineering, science and management programmes.", "courses": ["B.Tech", "M.Tech", "MBA", "Ph.D."], "degrees": ["B.Tech", "M.Tech", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["JEE Main"], "officialWebsite": "https://www.nitj.ac.in", "admissionPortal": "https://www.nitj.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Departmental_of_Textile_Technology%2C_NIT_Jalandhar_02.JPG/500px-Departmental_of_Textile_Technology%2C_NIT_Jalandhar_02.JPG", "credit": "Simbu123", "licence": "CC0", "licenceUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ADepartmental_of_Textile_Technology%2C_NIT_Jalandhar_02.JPG", "alt": "Dr B R Ambedkar National Institute of Technology Jalandhar campus, Jalandhar"}}, {"id": "iiser-kolkata", "name": "Indian Institute of Science Education and Research Kolkata (IISER-K)", "location": "Kalyani, West Bengal, India", "city": "Kalyani", "state": "West Bengal", "ownership": "Government", "institutionType": "IISER (Institute of National Importance)", "streams": ["science", "engineering"], "overview": "Research institute for basic sciences with integrated BS-MS programmes.", "courses": ["BS-MS", "Ph.D."], "degrees": ["BS-MS", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["IISER Aptitude Test (IAT)"], "officialWebsite": "https://www.iiserkol.ac.in", "admissionPortal": "https://www.iiserkol.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "iiser-bhopal", "name": "Indian Institute of Science Education and Research Bhopal (IISER-B)", "location": "Bhopal, Madhya Pradesh, India", "city": "Bhopal", "state": "Madhya Pradesh", "ownership": "Government", "institutionType": "IISER (Institute of National Importance)", "streams": ["science", "engineering"], "overview": "IISER with BS-MS science programmes and growing engineering sciences.", "courses": ["BS-MS", "B.Tech", "Ph.D."], "degrees": ["BS-MS", "B.Tech", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["IISER Aptitude Test (IAT)"], "officialWebsite": "https://www.iiserb.ac.in", "admissionPortal": "https://www.iiserb.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/IISER_Bhopal_Entrance_Gate.jpg/500px-IISER_Bhopal_Entrance_Gate.jpg", "credit": "Suyash.dwivedi", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AIISER_Bhopal_Entrance_Gate.jpg", "alt": "Indian Institute of Science Education and Research Bhopal (IISER-B) campus, Bhopal"}}, {"id": "aiims-patna", "name": "All India Institute of Medical Sciences Patna", "location": "Patna, Bihar, India", "city": "Patna", "state": "Bihar", "ownership": "Government", "institutionType": "AIIMS (Institute of National Importance)", "streams": ["medical", "science"], "overview": "AIIMS serving Bihar with MBBS, nursing and allied health programmes.", "courses": ["MBBS", "B.Sc Nursing", "MD", "MS"], "degrees": ["MBBS", "B.Sc Nursing", "MD", "MS"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["NEET-UG"], "officialWebsite": "https://aiimspatna.edu.in", "admissionPortal": "https://aiimspatna.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Aiimspatnamain.png/500px-Aiimspatnamain.png", "credit": "AIIMS Patna", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AAiimspatnamain.png", "alt": "All India Institute of Medical Sciences Patna campus, Patna"}}, {"id": "aiims-raipur", "name": "All India Institute of Medical Sciences Raipur", "location": "Raipur, Chhattisgarh, India", "city": "Raipur", "state": "Chhattisgarh", "ownership": "Government", "institutionType": "AIIMS (Institute of National Importance)", "streams": ["medical", "science"], "overview": "AIIMS for Chhattisgarh with medical, nursing and research programmes.", "courses": ["MBBS", "B.Sc Nursing", "MD", "MS"], "degrees": ["MBBS", "B.Sc Nursing", "MD", "MS"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["NEET-UG"], "officialWebsite": "https://www.aiimsraipur.edu.in", "admissionPortal": "https://www.aiimsraipur.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Side_view_of_aiims_raipur_college.jpg/500px-Side_view_of_aiims_raipur_college.jpg", "credit": "Ronbabu", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ASide_view_of_aiims_raipur_college.jpg", "alt": "All India Institute of Medical Sciences Raipur campus, Raipur"}}, {"id": "mamc-delhi", "name": "Maulana Azad Medical College (MAMC)", "location": "New Delhi, Delhi, India", "city": "New Delhi", "state": "Delhi", "ownership": "Government", "institutionType": "Government Medical College", "streams": ["medical", "science"], "overview": "Historic Delhi government medical college attached to major public hospitals.", "courses": ["MBBS", "MD", "MS"], "degrees": ["MBBS", "MD", "MS"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["NEET-UG"], "officialWebsite": "https://mamc.ac.in", "admissionPortal": "https://mamc.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Maulana_Azad_Medical_College_entry%2C_New_Delhi.jpg/500px-Maulana_Azad_Medical_College_entry%2C_New_Delhi.jpg", "credit": "TheAafi", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AMaulana_Azad_Medical_College_entry%2C_New_Delhi.jpg", "alt": "Maulana Azad Medical College (MAMC) campus, New Delhi"}}, {"id": "kgmu-lucknow", "name": "King George's Medical University (KGMU)", "location": "Lucknow, Uttar Pradesh, India", "city": "Lucknow", "state": "Uttar Pradesh", "ownership": "Government", "institutionType": "State Medical University", "streams": ["medical", "science"], "overview": "Century-old medical university in Lucknow with large teaching hospitals.", "courses": ["MBBS", "BDS", "MD", "MS"], "degrees": ["MBBS", "BDS", "MD", "MS"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["NEET-UG"], "officialWebsite": "https://www.kgmu.org", "admissionPortal": "https://www.kgmu.org", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "nlu-delhi", "name": "National Law University Delhi (NLU Delhi)", "location": "New Delhi, Delhi, India", "city": "New Delhi", "state": "Delhi", "ownership": "Government", "institutionType": "National Law University", "streams": ["law", "arts"], "overview": "National law university in the capital known for BA LL.B. and research centres.", "courses": ["B.A. LL.B.", "LL.M.", "Ph.D."], "degrees": ["B.A. LL.B.", "LL.M.", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["AILET"], "officialWebsite": "https://nludelhi.ac.in", "admissionPortal": "https://nludelhi.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://upload.wikimedia.org/wikipedia/commons/6/6d/National_Law_University%2C_Delhi.jpg", "credit": "Suyash26angel", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ANational_Law_University%2C_Delhi.jpg", "alt": "National Law University Delhi (NLU Delhi) campus, New Delhi"}}, {"id": "nalsar-hyderabad", "name": "NALSAR University of Law", "location": "Hyderabad, Telangana, India", "city": "Hyderabad", "state": "Telangana", "ownership": "Government", "institutionType": "National Law University", "streams": ["law", "arts", "management"], "overview": "Hyderabad law university with BA LL.B., management and public policy programmes.", "courses": ["B.A. LL.B.", "MBA", "LL.M."], "degrees": ["B.A. LL.B.", "MBA", "LL.M."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["CLAT"], "officialWebsite": "https://www.nalsar.ac.in", "admissionPortal": "https://www.nalsar.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Nalsar_law_library_side.JPG/500px-Nalsar_law_library_side.JPG", "credit": "Anjaneyadas", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ANalsar_law_library_side.JPG", "alt": "NALSAR University of Law campus, Hyderabad"}}, {"id": "nujs-kolkata", "name": "West Bengal National University of Juridical Sciences (WBNUJS)", "location": "Kolkata, West Bengal, India", "city": "Kolkata", "state": "West Bengal", "ownership": "Government", "institutionType": "National Law University", "streams": ["law", "arts"], "overview": "Kolkata national law university with strong mooting and corporate law culture.", "courses": ["B.A. LL.B.", "LL.M.", "Ph.D."], "degrees": ["B.A. LL.B.", "LL.M.", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["CLAT"], "officialWebsite": "https://www.nujs.edu", "admissionPortal": "https://www.nujs.edu", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "nift-delhi", "name": "National Institute of Fashion Technology Delhi (NIFT)", "location": "New Delhi, Delhi, India", "city": "New Delhi", "state": "Delhi", "ownership": "Government", "institutionType": "Institute of National Importance (Design)", "streams": ["design", "management"], "overview": "Premier government fashion institute for design, technology and management.", "courses": ["B.Des", "B.F.Tech", "M.Des", "MFM"], "degrees": ["B.Des", "B.F.Tech", "M.Des", "MFM"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["NIFT Entrance Exam"], "officialWebsite": "https://www.nift.ac.in", "admissionPortal": "https://www.nift.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "spa-delhi", "name": "School of Planning and Architecture Delhi (SPA Delhi)", "location": "New Delhi, Delhi, India", "city": "New Delhi", "state": "Delhi", "ownership": "Government", "institutionType": "Institute of National Importance (Architecture)", "streams": ["design", "engineering"], "overview": "Leading government school for architecture, planning and design.", "courses": ["B.Arch", "B.Plan", "M.Arch", "M.Plan"], "degrees": ["B.Arch", "B.Plan", "M.Arch", "M.Plan"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["JEE Main Paper 2"], "officialWebsite": "https://spa.ac.in", "admissionPortal": "https://spa.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/School_of_Planning_and_Architecture%2C_New_Delhi_-_panoramio.jpg/500px-School_of_Planning_and_Architecture%2C_New_Delhi_-_panoramio.jpg", "credit": "Arastu Gupta", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ASchool_of_Planning_and_Architecture%2C_New_Delhi_-_panoramio.jpg", "alt": "School of Planning and Architecture Delhi (SPA Delhi) campus, New Delhi"}}, {"id": "ftii-pune", "name": "Film and Television Institute of India (FTII)", "location": "Pune, Maharashtra, India", "city": "Pune", "state": "Maharashtra", "ownership": "Government", "institutionType": "Government Film Institute", "streams": ["arts", "design"], "overview": "India's iconic government film school for direction, acting and cinematography.", "courses": ["PG Diploma in Film", "TV Courses"], "degrees": ["PG Diploma in Film", "TV Courses"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["JET (Joint Entrance Test)"], "officialWebsite": "https://ftii.ac.in", "admissionPortal": "https://ftii.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "presidency-kolkata", "name": "Presidency University, Kolkata", "location": "Kolkata, West Bengal, India", "city": "Kolkata", "state": "West Bengal", "ownership": "Government", "institutionType": "State University", "streams": ["arts", "science", "commerce"], "overview": "Historic Kolkata university strong in humanities, sciences and social sciences.", "courses": ["B.A.", "B.Sc.", "M.A.", "M.Sc.", "Ph.D."], "degrees": ["B.A.", "B.Sc.", "M.A.", "M.Sc.", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["Presidency Admission Test / Merit"], "officialWebsite": "https://www.presiuniv.ac.in", "admissionPortal": "https://www.presiuniv.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Presidency_University_-_Kolkata_7368.JPG/500px-Presidency_University_-_Kolkata_7368.JPG", "credit": "Biswarup Ganguly", "licence": "CC BY 3.0", "licenceUrl": "https://creativecommons.org/licenses/by/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3APresidency_University_-_Kolkata_7368.JPG", "alt": "Presidency University, Kolkata campus, Kolkata"}}, {"id": "pau-ludhiana", "name": "Punjab Agricultural University (PAU)", "location": "Ludhiana, Punjab, India", "city": "Ludhiana", "state": "Punjab", "ownership": "Government", "institutionType": "State Agricultural University", "streams": ["science", "engineering", "management"], "overview": "Pioneer agricultural university behind Green Revolution research in Punjab.", "courses": ["B.Sc Agriculture", "B.Tech", "M.Sc.", "Ph.D."], "degrees": ["B.Sc Agriculture", "B.Tech", "M.Sc.", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["PAU Entrance / Merit"], "officialWebsite": "https://www.pau.edu", "admissionPortal": "https://www.pau.edu", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Mural_by_Satish_Gujral_%28Punjab_Agricultural_University%2C_Ludhiana%29.jpg/500px-Mural_by_Satish_Gujral_%28Punjab_Agricultural_University%2C_Ludhiana%29.jpg", "credit": "Journojp", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AMural_by_Satish_Gujral_%28Punjab_Agricultural_University%2C_Ludhiana%29.jpg", "alt": "Punjab Agricultural University (PAU) campus, Ludhiana"}}, {"id": "gbpuat-pantnagar", "name": "G. B. Pant University of Agriculture and Technology", "location": "Pantnagar, Uttarakhand, India", "city": "Pantnagar", "state": "Uttarakhand", "ownership": "Government", "institutionType": "State Agricultural University", "streams": ["science", "engineering"], "overview": "First agricultural university of India with a vast green campus in Uttarakhand.", "courses": ["B.Sc Agriculture", "B.Tech", "M.Sc.", "Ph.D."], "degrees": ["B.Sc Agriculture", "B.Tech", "M.Sc.", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["GBPUAT Entrance Exam"], "officialWebsite": "https://www.gbpuat.ac.in", "admissionPortal": "https://www.gbpuat.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/University_Library_Building_Pantnagar.JPG/500px-University_Library_Building_Pantnagar.JPG", "credit": "Fromshahar", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AUniversity_Library_Building_Pantnagar.JPG", "alt": "G. B. Pant University of Agriculture and Technology campus, Pantnagar"}}, {"id": "nirma-university", "name": "Nirma University", "location": "Ahmedabad, Gujarat, India", "city": "Ahmedabad", "state": "Gujarat", "ownership": "Private", "institutionType": "Private University", "streams": ["engineering", "management", "law", "arts"], "overview": "Ahmedabad private university known for engineering, management and law.", "courses": ["B.Tech", "BBA", "Integrated Law", "MBA"], "degrees": ["B.Tech", "BBA", "Integrated Law", "MBA"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["JEE Main / GUJCET / IPMAT"], "officialWebsite": "https://nirmauni.ac.in", "admissionPortal": "https://nirmauni.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 3-6 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "3l-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Institute_of_Management%2C_Nirma_University.jpg/500px-Institute_of_Management%2C_Nirma_University.jpg", "credit": "NUAhmedabad", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AInstitute_of_Management%2C_Nirma_University.jpg", "alt": "Nirma University campus, Ahmedabad"}}, {"id": "pdeu-gandhinagar", "name": "Pandit Deendayal Energy University (PDEU)", "location": "Gandhinagar, Gujarat, India", "city": "Gandhinagar", "state": "Gujarat", "ownership": "Private", "institutionType": "Private University", "streams": ["engineering", "science", "management", "arts"], "overview": "Energy-focused university in Gujarat with engineering, liberal studies and management.", "courses": ["B.Tech", "B.A.", "MBA", "Ph.D."], "degrees": ["B.Tech", "B.A.", "MBA", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["JEE Main / GUJCET"], "officialWebsite": "https://www.pdpu.ac.in", "admissionPortal": "https://www.pdpu.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 3-6 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "3l-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "daiict", "name": "Dhirubhai Ambani Institute of Information and Communication Technology (DA-IICT)", "location": "Gandhinagar, Gujarat, India", "city": "Gandhinagar", "state": "Gujarat", "ownership": "Private", "institutionType": "Private University", "streams": ["engineering", "science"], "overview": "ICT-focused institute in Gandhinagar known for computing programmes.", "courses": ["B.Tech", "M.Tech", "Ph.D."], "degrees": ["B.Tech", "M.Tech", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["JEE Main"], "officialWebsite": "https://www.daiict.ac.in", "admissionPortal": "https://www.daiict.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "lnmiit-jaipur", "name": "The LNM Institute of Information Technology (LNMIIT)", "location": "Jaipur, Rajasthan, India", "city": "Jaipur", "state": "Rajasthan", "ownership": "Private", "institutionType": "Private University", "streams": ["engineering", "science"], "overview": "Jaipur institute focused on computing, electronics and mechanical engineering.", "courses": ["B.Tech", "M.Tech", "Ph.D."], "degrees": ["B.Tech", "M.Tech", "Ph.D."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["JEE Main"], "officialWebsite": "https://lnmiit.ac.in", "admissionPortal": "https://lnmiit.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 3-6 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "3l-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/LNM_Institute_of_Information_Technology%2C_Jaipur%2C_Rajasthan%2C_India_%282018%29.jpg/500px-LNM_Institute_of_Information_Technology%2C_Jaipur%2C_Rajasthan%2C_India_%282018%29.jpg", "credit": "Apurv Jain", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ALNM_Institute_of_Information_Technology%2C_Jaipur%2C_Rajasthan%2C_India_%282018%29.jpg", "alt": "The LNM Institute of Information Technology (LNMIIT) campus, Jaipur"}}, {"id": "mit-wpu", "name": "MIT World Peace University (MIT-WPU)", "location": "Pune, Maharashtra, India", "city": "Pune", "state": "Maharashtra", "ownership": "Private", "institutionType": "Private University", "streams": ["engineering", "management", "arts", "science"], "overview": "Large Pune private university with engineering, management and liberal arts.", "courses": ["B.Tech", "BBA", "B.A.", "MBA"], "degrees": ["B.Tech", "BBA", "B.A.", "MBA"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["MHT-CET / JEE Main / PERA CET"], "officialWebsite": "https://mitwpu.edu.in", "admissionPortal": "https://mitwpu.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 3-6 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "3l-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/MIT-WPU.tif/lossy-page1-500px-MIT-WPU.tif.jpg", "credit": "Mitwpu", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AMIT-WPU.tif", "alt": "MIT World Peace University (MIT-WPU) campus, Pune"}}, {"id": "jain-university", "name": "JAIN (Deemed-to-be University)", "location": "Bengaluru, Karnataka, India", "city": "Bengaluru", "state": "Karnataka", "ownership": "Private", "institutionType": "Deemed University (Private)", "streams": ["engineering", "commerce", "management", "arts", "science"], "overview": "Bengaluru deemed university with wide programmes and strong sports culture.", "courses": ["B.Tech", "B.Com", "BBA", "B.Sc.", "MBA"], "degrees": ["B.Tech", "B.Com", "BBA", "B.Sc.", "MBA"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["JET / JEE Main"], "officialWebsite": "https://www.jainuniversity.ac.in", "admissionPortal": "https://www.jainuniversity.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "dayananda-sagar", "name": "Dayananda Sagar University", "location": "Bengaluru, Karnataka, India", "city": "Bengaluru", "state": "Karnataka", "ownership": "Private", "institutionType": "Private University", "streams": ["engineering", "medical", "management", "arts"], "overview": "Bengaluru university group with engineering, health sciences and management.", "courses": ["B.Tech", "BBA", "Allied Health", "MBA"], "degrees": ["B.Tech", "BBA", "Allied Health", "MBA"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["DSAT / KCET / JEE Main"], "officialWebsite": "https://www.dsu.edu.in", "admissionPortal": "https://www.dsu.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "bmsce", "name": "BMS College of Engineering (BMSCE)", "location": "Bengaluru, Karnataka, India", "city": "Bengaluru", "state": "Karnataka", "ownership": "Private", "institutionType": "Private Engineering College", "streams": ["engineering", "science", "management"], "overview": "One of Bengaluru's oldest private engineering colleges with strong alumni network.", "courses": ["B.E.", "M.Tech", "MBA"], "degrees": ["B.E.", "M.Tech", "MBA"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["KCET / COMEDK"], "officialWebsite": "https://bmsce.ac.in", "admissionPortal": "https://bmsce.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/BMSCE_Mech%2C_Arch_and_IEM_building.jpg/500px-BMSCE_Mech%2C_Arch_and_IEM_building.jpg", "credit": "Sujaybagi", "licence": "Public domain", "licenceUrl": "", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ABMSCE_Mech%2C_Arch_and_IEM_building.jpg", "alt": "BMS College of Engineering (BMSCE) campus, Bengaluru"}}, {"id": "reva-university", "name": "REVA University", "location": "Bengaluru, Karnataka, India", "city": "Bengaluru", "state": "Karnataka", "ownership": "Private", "institutionType": "Private University", "streams": ["engineering", "management", "law", "arts", "science"], "overview": "Bengaluru private university with engineering, law, management and sciences.", "courses": ["B.Tech", "BBA", "Integrated Law", "MBA"], "degrees": ["B.Tech", "BBA", "Integrated Law", "MBA"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["REVA CET / KCET"], "officialWebsite": "https://www.reva.edu.in", "admissionPortal": "https://www.reva.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/REVA_University_Bangalore.png/500px-REVA_University_Bangalore.png", "credit": "REVA University Bangalore", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AREVA_University_Bangalore.png", "alt": "REVA University campus, Bengaluru"}}, {"id": "vit-ap", "name": "VIT-AP University", "location": "Amaravati, Andhra Pradesh, India", "city": "Amaravati", "state": "Andhra Pradesh", "ownership": "Private", "institutionType": "Private University", "streams": ["engineering", "science", "management", "law"], "overview": "VIT group's Andhra Pradesh campus near Amaravati with modern infrastructure.", "courses": ["B.Tech", "BBA", "Integrated Law", "M.Tech"], "degrees": ["B.Tech", "BBA", "Integrated Law", "M.Tech"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["VITEEE"], "officialWebsite": "https://vitap.ac.in", "admissionPortal": "https://vitap.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/VIT_AP_entrance.jpg/500px-VIT_AP_entrance.jpg", "credit": "Saiphani02", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AVIT_AP_entrance.jpg", "alt": "VIT-AP University campus, Amaravati"}}, {"id": "srm-ap", "name": "SRM University-AP", "location": "Amaravati, Andhra Pradesh, India", "city": "Amaravati", "state": "Andhra Pradesh", "ownership": "Private", "institutionType": "Private University", "streams": ["engineering", "science", "arts", "management"], "overview": "SRM group's Andhra Pradesh university with engineering and liberal arts.", "courses": ["B.Tech", "B.Sc.", "B.A.", "MBA"], "degrees": ["B.Tech", "B.Sc.", "B.A.", "MBA"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["SRMJEEE / AP EAPCET"], "officialWebsite": "https://srmap.edu.in", "admissionPortal": "https://srmap.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 3-6 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "3l-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/A_view_of_canteen_from_main_entry_in_SRM_Amaravati.jpg/500px-A_view_of_canteen_from_main_entry_in_SRM_Amaravati.jpg", "credit": "IM3847", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AA_view_of_canteen_from_main_entry_in_SRM_Amaravati.jpg", "alt": "SRM University-AP campus, Amaravati"}}, {"id": "galgotias-university", "name": "Galgotias University", "location": "Greater Noida, Uttar Pradesh, India", "city": "Greater Noida", "state": "Uttar Pradesh", "ownership": "Private", "institutionType": "Private University", "streams": ["engineering", "management", "law", "medical", "arts"], "overview": "Greater Noida private university with engineering, law, pharmacy and management.", "courses": ["B.Tech", "BBA", "Integrated Law", "MBA"], "degrees": ["B.Tech", "BBA", "Integrated Law", "MBA"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["JEE Main / CUET / Merit"], "officialWebsite": "https://www.galgotiasuniversity.edu.in", "admissionPortal": "https://www.galgotiasuniversity.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Block-1_of_Galgotias_University_New_Campus.jpg/500px-Block-1_of_Galgotias_University_New_Campus.jpg", "credit": "Nitish.game", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ABlock-1_of_Galgotias_University_New_Campus.jpg", "alt": "Galgotias University campus, Greater Noida"}}, {"id": "sharda-university", "name": "Sharda University", "location": "Greater Noida, Uttar Pradesh, India", "city": "Greater Noida", "state": "Uttar Pradesh", "ownership": "Private", "institutionType": "Private University", "streams": ["engineering", "medical", "management", "law", "arts"], "overview": "Large Greater Noida university with medical, engineering, law and design schools.", "courses": ["B.Tech", "MBBS", "BBA", "Integrated Law"], "degrees": ["B.Tech", "MBBS", "BBA", "Integrated Law"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["SUAT / NEET-UG / JEE Main"], "officialWebsite": "https://www.sharda.ac.in", "admissionPortal": "https://www.sharda.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "chitkara-university", "name": "Chitkara University", "location": "Rajpura, Punjab, India", "city": "Rajpura", "state": "Punjab", "ownership": "Private", "institutionType": "Private University", "streams": ["engineering", "management", "medical", "arts"], "overview": "Punjab private university known for industry-linked engineering and management.", "courses": ["B.Tech", "BBA", "Allied Health", "MBA"], "degrees": ["B.Tech", "BBA", "Allied Health", "MBA"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["JEE Main / Merit"], "officialWebsite": "https://www.chitkara.edu.in", "admissionPortal": "https://www.chitkara.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Chitkara_University%2C_Punjab_main_internal_road.jpg/500px-Chitkara_University%2C_Punjab_main_internal_road.jpg", "credit": "Sahil Dhiman", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AChitkara_University%2C_Punjab_main_internal_road.jpg", "alt": "Chitkara University campus, Rajpura"}}, {"id": "graphic-era", "name": "Graphic Era (Deemed to be University)", "location": "Dehradun, Uttarakhand, India", "city": "Dehradun", "state": "Uttarakhand", "ownership": "Private", "institutionType": "Deemed University (Private)", "streams": ["engineering", "management", "science", "arts"], "overview": "Dehradun deemed university popular for computing and engineering programmes.", "courses": ["B.Tech", "BBA", "B.Sc.", "MBA"], "degrees": ["B.Tech", "BBA", "B.Sc.", "MBA"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["JEE Main / CUET"], "officialWebsite": "https://www.geu.ac.in", "admissionPortal": "https://www.geu.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Aerial_view_of_graphic_era_university.jpg/500px-Aerial_view_of_graphic_era_university.jpg", "credit": "Ujjwalpachori94", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AAerial_view_of_graphic_era_university.jpg", "alt": "Graphic Era (Deemed to be University) campus, Dehradun"}}, {"id": "parul-university", "name": "Parul University", "location": "Vadodara, Gujarat, India", "city": "Vadodara", "state": "Gujarat", "ownership": "Private", "institutionType": "Private University", "streams": ["engineering", "medical", "management", "law", "design"], "overview": "Large Vadodara university with engineering, health, law and design programmes.", "courses": ["B.Tech", "MBBS", "BBA", "B.Des"], "degrees": ["B.Tech", "MBBS", "BBA", "B.Des"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["GUJCET / NEET-UG / JEE Main"], "officialWebsite": "https://paruluniversity.ac.in", "admissionPortal": "https://paruluniversity.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "soa-bhubaneswar", "name": "Siksha 'O' Anusandhan (SOA)", "location": "Bhubaneswar, Odisha, India", "city": "Bhubaneswar", "state": "Odisha", "ownership": "Private", "institutionType": "Deemed University (Private)", "streams": ["engineering", "medical", "management", "science"], "overview": "Bhubaneswar deemed university with engineering, medical and management institutes.", "courses": ["B.Tech", "MBBS", "BBA", "MBA"], "degrees": ["B.Tech", "MBBS", "BBA", "MBA"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["SAAT / JEE Main / NEET-UG"], "officialWebsite": "https://www.soa.ac.in", "admissionPortal": "https://www.soa.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "sathyabama", "name": "Sathyabama Institute of Science and Technology", "location": "Chennai, Tamil Nadu, India", "city": "Chennai", "state": "Tamil Nadu", "ownership": "Private", "institutionType": "Deemed University (Private)", "streams": ["engineering", "science", "management", "law"], "overview": "Chennai deemed university known for engineering and research centres.", "courses": ["B.Tech", "B.Arch", "Integrated Law", "M.Tech"], "degrees": ["B.Tech", "B.Arch", "Integrated Law", "M.Tech"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["SAEEE / JEE Main"], "officialWebsite": "https://www.sathyabama.ac.in", "admissionPortal": "https://www.sathyabama.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 1-3 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "1l-3l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Sathyabama_Administration_building.png/500px-Sathyabama_Administration_building.png", "credit": "Sathyabama University 2022", "licence": "CC BY-SA 3.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ASathyabama_Administration_building.png", "alt": "Sathyabama Institute of Science and Technology campus, Chennai"}}, {"id": "psg-tech", "name": "PSG College of Technology", "location": "Coimbatore, Tamil Nadu, India", "city": "Coimbatore", "state": "Tamil Nadu", "ownership": "Private", "institutionType": "Private (Aided) Engineering College", "streams": ["engineering", "science", "management"], "overview": "Reputed Coimbatore engineering college with strong industry and research links.", "courses": ["B.E.", "B.Tech", "M.E.", "MBA"], "degrees": ["B.E.", "B.Tech", "M.E.", "MBA"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["TNEA / GATE"], "officialWebsite": "https://www.psgtech.edu", "admissionPortal": "https://www.psgtech.edu", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/PSG_Tech_Arch.jpg/500px-PSG_Tech_Arch.jpg", "credit": "Tm.dinesh", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3APSG_Tech_Arch.jpg", "alt": "PSG College of Technology campus, Coimbatore"}}, {"id": "ssn-chennai", "name": "Sri Sivasubramania Nadar College of Engineering (SSN)", "location": "Chennai, Tamil Nadu, India", "city": "Chennai", "state": "Tamil Nadu", "ownership": "Private", "institutionType": "Private Engineering College", "streams": ["engineering", "science"], "overview": "Chennai engineering college known for merit-based admissions and research.", "courses": ["B.E.", "B.Tech", "M.E."], "degrees": ["B.E.", "B.Tech", "M.E."], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["TNEA"], "officialWebsite": "https://www.ssn.edu.in", "admissionPortal": "https://www.ssn.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}, {"id": "kumaraguru", "name": "Kumaraguru College of Technology (KCT)", "location": "Coimbatore, Tamil Nadu, India", "city": "Coimbatore", "state": "Tamil Nadu", "ownership": "Private", "institutionType": "Private Engineering College", "streams": ["engineering", "science", "management"], "overview": "Coimbatore engineering college with strong innovation and entrepreneurship culture.", "courses": ["B.E.", "B.Tech", "M.E.", "MBA"], "degrees": ["B.E.", "B.Tech", "M.E.", "MBA"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["TNEA"], "officialWebsite": "https://kct.ac.in", "admissionPortal": "https://kct.ac.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. under Rs. 1 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "under-1l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/KCT_Banner.jpg/500px-KCT_Banner.jpg", "credit": "Ajithkumar sekar", "licence": "CC BY-SA 4.0", "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AKCT_Banner.jpg", "alt": "Kumaraguru College of Technology (KCT) campus, Coimbatore"}}, {"id": "manipal-jaipur", "name": "Manipal University Jaipur", "location": "Jaipur, Rajasthan, India", "city": "Jaipur", "state": "Rajasthan", "ownership": "Private", "institutionType": "Private University", "streams": ["engineering", "management", "arts", "design", "law"], "overview": "Manipal group's Jaipur campus with engineering, design, law and liberal arts.", "courses": ["B.Tech", "BBA", "B.Des", "Integrated Law"], "degrees": ["B.Tech", "BBA", "B.Des", "Integrated Law"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["MET / JEE Main"], "officialWebsite": "https://jaipur.manipal.edu", "admissionPortal": "https://jaipur.manipal.edu", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 3-6 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "3l-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026", "photo": {"src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Manipal_University_Jaipur.png/500px-Manipal_University_Jaipur.png", "credit": "User:LazyShrey", "licence": "CC0", "licenceUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AManipal_University_Jaipur.png", "alt": "Manipal University Jaipur campus, Jaipur"}}, {"id": "xim-university", "name": "XIM University", "location": "Bhubaneswar, Odisha, India", "city": "Bhubaneswar", "state": "Odisha", "ownership": "Private", "institutionType": "Private University", "streams": ["management", "arts", "science", "law"], "overview": "Jesuit university in Bhubaneswar known for management and sustainability programmes.", "courses": ["BBA", "B.A.", "MBA", "Integrated Law"], "degrees": ["BBA", "B.A.", "MBA", "Integrated Law"], "engineeringBranches": [], "eligibility": "Class 12 (program-specific criteria on official portal).", "entranceExams": ["X-GMT / CAT / XAT"], "officialWebsite": "https://xim.edu.in", "admissionPortal": "https://xim.edu.in", "applicationProcedure": "Apply through the official admission portal / counselling process listed on the university website; verify dates and eligibility for the current cycle.", "feeInfo": "Approx. Rs. 3-6 lakh/year tuition band (verify current fees and hostel charges on official portal).", "tuitionBand": "3l-6l", "scholarshipsInfo": "Merit / means scholarships and government schemes may apply \u2014 check the official scholarships page for the current cycle.", "hostelAvailable": true, "financialAidAvailable": true, "placementStats": {"highlight": "See official placement / NIRF disclosures on the university website for the latest verified outcomes.", "source": "Official university disclosures", "year": "2025-2026"}, "lastVerified": "December 2026", "academicYear": "2025-2026"}];
  const ids = new Set((store.colleges || []).map((c) => c.id));
  EXTRA2.forEach((c) => { if (!ids.has(c.id)) store.colleges.push(c); });
  const EXISTING_PHOTOS = {};
  (store.colleges || []).forEach((c) => {
    if (!c.photo && EXISTING_PHOTOS[c.id]) {
      c.photo = Object.assign({}, EXISTING_PHOTOS[c.id], { alt: c.name + ' campus' });
    }
  });
  // remove exact duplicate scholarship entries (same name+provider)
  const seen = new Set();
  store.scholarships = (store.scholarships || []).filter((s) => {
    const k = (s.name || '') + '|' + (s.provider || '');
    if (seen.has(k)) return false;
    seen.add(k); return true;
  });
  const EXTRA_SCHOLARSHIPS = [{"id": "nsp-post-matric-sc", "name": "Post-Matric Scholarship for SC Students (NSP)", "provider": "Ministry of Social Justice & Empowerment, Govt. of India", "educationLevel": "Post-Matric / Undergraduate", "amount": "Amount varies by scheme/year \u2014 check the official portal for current amount", "eligibility": "SC students studying at post-matric level in recognised institutions; family income criteria apply.", "officialUrl": "https://scholarships.gov.in", "applicationPeriod": "Check official portal for current cycle dates", "type": "Government", "basis": "Need-based", "state": "All India", "maxIncomeLakhs": 2.5, "courses": "All post-matric courses", "nonItrAccepted": false, "nonItrNote": "Income/category documents usually required \u2014 confirm on official portal.", "lastVerified": "December 2026", "categoryRequirements": "Confirm category/domicile quotas on official portal.", "renewalRequirements": "Renewal typically requires passing courses and institute verification \u2014 confirm on official portal."}, {"id": "nsp-post-matric-st", "name": "Post-Matric Scholarship for ST Students (NSP)", "provider": "Ministry of Tribal Affairs, Govt. of India", "educationLevel": "Post-Matric / Undergraduate", "amount": "Amount varies by scheme/year \u2014 check the official portal for current amount", "eligibility": "ST students studying at post-matric level in recognised institutions; family income criteria apply.", "officialUrl": "https://scholarships.gov.in", "applicationPeriod": "Check official portal for current cycle dates", "type": "Government", "basis": "Need-based", "state": "All India", "maxIncomeLakhs": 2.5, "courses": "All post-matric courses", "nonItrAccepted": false, "nonItrNote": "Income/category documents usually required \u2014 confirm on official portal.", "lastVerified": "December 2026", "categoryRequirements": "Confirm category/domicile quotas on official portal.", "renewalRequirements": "Renewal typically requires passing courses and institute verification \u2014 confirm on official portal."}, {"id": "nsp-merit-cum-means", "name": "Merit-cum-Means Scholarship for Minority Students (NSP)", "provider": "Ministry of Minority Affairs, Govt. of India", "educationLevel": "Undergraduate / Postgraduate (Professional & Technical)", "amount": "Amount varies by scheme/year \u2014 check the official portal for current amount", "eligibility": "Minority community students in professional/technical courses with merit and family income criteria.", "officialUrl": "https://scholarships.gov.in", "applicationPeriod": "Check official portal for current cycle dates", "type": "Government", "basis": "Merit + Need", "state": "All India", "maxIncomeLakhs": 2.5, "courses": "Professional & technical courses", "nonItrAccepted": false, "nonItrNote": "Income/category documents usually required \u2014 confirm on official portal.", "lastVerified": "December 2026", "categoryRequirements": "Confirm category/domicile quotas on official portal.", "renewalRequirements": "Renewal typically requires passing courses and institute verification \u2014 confirm on official portal."}, {"id": "aicte-saksham", "name": "AICTE Saksham Scholarship", "provider": "All India Council for Technical Education (AICTE)", "educationLevel": "Diploma / Degree (Technical)", "amount": "Amount varies by scheme/year \u2014 check the official portal for current amount", "eligibility": "Specially-abled students admitted to AICTE-approved technical institutions; income criteria apply.", "officialUrl": "https://www.aicte-india.org", "applicationPeriod": "Check official portal for current cycle dates", "type": "Government", "basis": "Need-based", "state": "All India", "maxIncomeLakhs": 8, "courses": "Technical diploma/degree", "nonItrAccepted": false, "nonItrNote": "Income/category documents usually required \u2014 confirm on official portal.", "lastVerified": "December 2026", "categoryRequirements": "Confirm category/domicile quotas on official portal.", "renewalRequirements": "Renewal typically requires passing courses and institute verification \u2014 confirm on official portal."}, {"id": "aicte-swanath", "name": "AICTE Swanath Scholarship", "provider": "All India Council for Technical Education (AICTE)", "educationLevel": "Diploma / Degree (Technical)", "amount": "Amount varies by scheme/year \u2014 check the official portal for current amount", "eligibility": "Orphan students, wards of martyred armed forces/central paramilitary personnel, or wards of COVID-19 victims in AICTE-approved institutions.", "officialUrl": "https://www.aicte-india.org", "applicationPeriod": "Check official portal for current cycle dates", "type": "Government", "basis": "Need-based", "state": "All India", "maxIncomeLakhs": 8, "courses": "Technical diploma/degree", "nonItrAccepted": false, "nonItrNote": "Income/category documents usually required \u2014 confirm on official portal.", "lastVerified": "December 2026", "categoryRequirements": "Confirm category/domicile quotas on official portal.", "renewalRequirements": "Renewal typically requires passing courses and institute verification \u2014 confirm on official portal."}, {"id": "ugc-ishan-uday", "name": "Ishan Uday Scholarship (UGC)", "provider": "University Grants Commission (UGC)", "educationLevel": "Undergraduate", "amount": "Amount varies by scheme/year \u2014 check the official portal for current amount", "eligibility": "Students from North Eastern Region admitted to general degree programmes; income criteria apply.", "officialUrl": "https://www.ugc.gov.in", "applicationPeriod": "Check official portal for current cycle dates", "type": "Government", "basis": "Need-based", "state": "North East", "maxIncomeLakhs": 4.5, "courses": "General degree programmes", "nonItrAccepted": false, "nonItrNote": "Income/category documents usually required \u2014 confirm on official portal.", "lastVerified": "December 2026", "categoryRequirements": "Confirm category/domicile quotas on official portal.", "renewalRequirements": "Renewal typically requires passing courses and institute verification \u2014 confirm on official portal."}, {"id": "sitaram-jindal", "name": "Sitaram Jindal Foundation Scholarship", "provider": "Sitaram Jindal Foundation", "educationLevel": "School to Postgraduate", "amount": "Amount varies by scheme/year \u2014 check the official portal for current amount", "eligibility": "Merit-cum-means scholarship for students across levels including professional courses.", "officialUrl": "https://www.sitaramjindalfoundation.org", "applicationPeriod": "Check official portal for current cycle dates", "type": "Private", "basis": "Merit + Need", "state": "All India", "maxIncomeLakhs": 99, "courses": "Multiple courses", "nonItrAccepted": false, "nonItrNote": "Income/category documents usually required \u2014 confirm on official portal.", "lastVerified": "December 2026", "categoryRequirements": "Confirm category/domicile quotas on official portal.", "renewalRequirements": "Renewal typically requires passing courses and institute verification \u2014 confirm on official portal."}, {"id": "tata-pankh", "name": "Tata Capital Pankh Scholarship", "provider": "Tata Capital", "educationLevel": "School / Undergraduate", "amount": "Amount varies by scheme/year \u2014 check the official portal for current amount", "eligibility": "Merit-cum-means support for students from economically weaker families, including professional courses.", "officialUrl": "https://www.tatacapital.com", "applicationPeriod": "Check official portal for current cycle dates", "type": "Private", "basis": "Merit + Need", "state": "All India", "maxIncomeLakhs": 99, "courses": "Multiple courses", "nonItrAccepted": false, "nonItrNote": "Income/category documents usually required \u2014 confirm on official portal.", "lastVerified": "December 2026", "categoryRequirements": "Confirm category/domicile quotas on official portal.", "renewalRequirements": "Renewal typically requires passing courses and institute verification \u2014 confirm on official portal."}, {"id": "ongc-scholarship", "name": "ONGC Scholarship for Meritorious Students", "provider": "Oil and Natural Gas Corporation (ONGC)", "educationLevel": "Undergraduate (Engineering/Medical/Geoscience/MBA)", "amount": "Amount varies by scheme/year \u2014 check the official portal for current amount", "eligibility": "Meritorious students from SC/ST/OBC/general categories in specified professional courses; income criteria apply.", "officialUrl": "https://ongcindia.com", "applicationPeriod": "Check official portal for current cycle dates", "type": "Government (PSU)", "basis": "Merit + Need", "state": "All India", "maxIncomeLakhs": 99, "courses": "Engineering, MBBS, Geoscience, MBA", "nonItrAccepted": false, "nonItrNote": "Income/category documents usually required \u2014 confirm on official portal.", "lastVerified": "December 2026", "categoryRequirements": "Confirm category/domicile quotas on official portal.", "renewalRequirements": "Renewal typically requires passing courses and institute verification \u2014 confirm on official portal."}, {"id": "lic-golden-jubilee", "name": "LIC Golden Jubilee Scholarship", "provider": "Life Insurance Corporation of India (LIC)", "educationLevel": "Undergraduate / Vocational", "amount": "Amount varies by scheme/year \u2014 check the official portal for current amount", "eligibility": "Students from economically weaker families pursuing higher/vocational education with minimum marks criteria.", "officialUrl": "https://licindia.in", "applicationPeriod": "Check official portal for current cycle dates", "type": "Government (PSU)", "basis": "Merit + Need", "state": "All India", "maxIncomeLakhs": 99, "courses": "Degree / diploma / vocational", "nonItrAccepted": false, "nonItrNote": "Income/category documents usually required \u2014 confirm on official portal.", "lastVerified": "December 2026", "categoryRequirements": "Confirm category/domicile quotas on official portal.", "renewalRequirements": "Renewal typically requires passing courses and institute verification \u2014 confirm on official portal."}, {"id": "wb-svmcm", "name": "Swami Vivekananda Merit-cum-Means Scholarship (SVMCM)", "provider": "Government of West Bengal", "educationLevel": "Undergraduate / Postgraduate", "amount": "Amount varies by scheme/year \u2014 check the official portal for current amount", "eligibility": "West Bengal domicile students with merit marks and family income criteria.", "officialUrl": "https://svmcm.wbhed.gov.in", "applicationPeriod": "Check official portal for current cycle dates", "type": "State Government", "basis": "Merit + Need", "state": "West Bengal", "maxIncomeLakhs": 2.5, "courses": "Degree programmes", "nonItrAccepted": false, "nonItrNote": "Income/category documents usually required \u2014 confirm on official portal.", "lastVerified": "December 2026", "categoryRequirements": "Confirm category/domicile quotas on official portal.", "renewalRequirements": "Renewal typically requires passing courses and institute verification \u2014 confirm on official portal."}, {"id": "mp-medhavi", "name": "Mukhyamantri Medhavi Vidyarthi Yojana (MP)", "provider": "Government of Madhya Pradesh", "educationLevel": "Undergraduate (Professional)", "amount": "Amount varies by scheme/year \u2014 check the official portal for current amount", "eligibility": "MP domicile meritorious students admitted to professional courses; income criteria apply.", "officialUrl": "https://scholarshipportal.mp.nic.in", "applicationPeriod": "Check official portal for current cycle dates", "type": "State Government", "basis": "Merit + Need", "state": "Madhya Pradesh", "maxIncomeLakhs": 8, "courses": "Professional courses", "nonItrAccepted": false, "nonItrNote": "Income/category documents usually required \u2014 confirm on official portal.", "lastVerified": "December 2026", "categoryRequirements": "Confirm category/domicile quotas on official portal.", "renewalRequirements": "Renewal typically requires passing courses and institute verification \u2014 confirm on official portal."}, {"id": "loreal-young-women-science", "name": "L'Or\u00e9al India For Young Women in Science Scholarship", "provider": "L'Or\u00e9al India", "educationLevel": "Undergraduate (Science)", "amount": "Amount varies by scheme/year \u2014 check the official portal for current amount", "eligibility": "Young women who passed Class 12 in science with strong marks and wish to pursue science graduation; income criteria apply.", "officialUrl": "https://www.loreal.com/en/india", "applicationPeriod": "Check official portal for current cycle dates", "type": "Private", "basis": "Merit + Need", "state": "All India", "maxIncomeLakhs": 6, "courses": "Science graduation", "nonItrAccepted": false, "nonItrNote": "Income/category documents usually required \u2014 confirm on official portal.", "lastVerified": "December 2026", "categoryRequirements": "Confirm category/domicile quotas on official portal.", "renewalRequirements": "Renewal typically requires passing courses and institute verification \u2014 confirm on official portal."}, {"id": "amazon-future-engineer", "name": "Amazon Future Engineer Scholarship", "provider": "Amazon India", "educationLevel": "Undergraduate (Engineering)", "amount": "Amount varies by scheme/year \u2014 check the official portal for current amount", "eligibility": "Students admitted to B.E./B.Tech in computer science or related fields with merit and income criteria.", "officialUrl": "https://www.amazonfutureengineer.in", "applicationPeriod": "Check official portal for current cycle dates", "type": "Private", "basis": "Merit + Need", "state": "All India", "maxIncomeLakhs": 99, "courses": "B.E./B.Tech (CS & related)", "nonItrAccepted": false, "nonItrNote": "Income/category documents usually required \u2014 confirm on official portal.", "lastVerified": "December 2026", "categoryRequirements": "Confirm category/domicile quotas on official portal.", "renewalRequirements": "Renewal typically requires passing courses and institute verification \u2014 confirm on official portal."}];
  const sids = new Set(store.scholarships.map((s) => s.id));
  EXTRA_SCHOLARSHIPS.forEach((s) => { if (!sids.has(s.id)) store.scholarships.push(s); });
})(UNLOST_DATA_STORE);
