/**
 * UNLOST — Comprehensive Indian Entrance Examination Database (19 Verified Profiles)
 * Replaces shallow exam records with 31-section structured profiles grounded in official
 * information brochures. Explicitly separates Confirmed structure, Previous-Year reference,
 * and Tentative upcoming-cycle details. Never fabricates 2027 dates or unverified cutoffs.
 */

(function () {
  const LAST_VERIFIED = 'December 2026 (2026 Brochure Baseline — Verify 2027 Notice on Official Portal)';

  const EXAMS_31 = [
    // =========================================================================
    // 1. JEE ADVANCED (ULTRA-DETAILED FLAGSHIP PROFILE)
    // =========================================================================
    {
      id: 'jee-advanced',
      name: 'JEE Advanced',
      shortName: 'JEE Advanced',
      category: 'Engineering & Technology',
      level: 'National (Undergraduate)',
      featured: true,
      lastVerified: LAST_VERIFIED,
      verificationStatus: {
        confirmed: 'Two mandatory 3-hour CBT papers (Paper 1 & Paper 2), Physics/Chemistry/Mathematics syllabus framework, 2 consecutive attempts limit, and JoSAA centralized counselling.',
        previousYear: '2026 organizing IIT schedule, ~2,50,000 JEE Main qualifying pool, category-wise registration fees (Rs. 3,200 General / Rs. 1,600 Female & SC/ST/PwD), and 75% / Top 20 percentile Class 12 admission rule.',
        tentative: 'Exact 2027 exam Sunday in May 2027, organizing IIT announcement, and exact 2027 qualifying cutoff percentiles (published after JEE Main Session 2 results).'
      },
      overview: 'Joint Entrance Examination (Advanced) is the sole entrance examination for admission to undergraduate Engineering, Science, and Architecture programs at the 23 Indian Institutes of Technology (IITs). It tests deep conceptual mastery, multi-concept synthesis, and analytical rigor across Physics, Chemistry, and Mathematics.',
      governingBody: 'Joint Admission Board (JAB) — conducted rotationally by one of the seven zonal IITs (IIT Roorkee, IIT Kanpur, IIT Kharagpur, IIT Delhi, IIT Madras, IIT Bombay, IIT Guwahati)',
      purpose: 'Select academically top-performing candidates from JEE Main for B.Tech, B.S., B.Arch (with AAT), and 5-year Dual Degree programs across all 23 IITs, as well as qualifying consideration for IISc Bengaluru, IISERs, IIST, and RGIPT.',
      targetPrograms: 'B.Tech (4-Year), B.S. (4-Year), B.Arch (5-Year via AAT), Integrated B.Tech-M.Tech & B.S.-M.S. Dual Degrees (5-Year) across 23 IITs',
      coursesOffered: [
        '4-Year B.Tech (CSE, Electrical, Mechanical, Aerospace, Chemical, Civil, Engineering Physics, AI & Data Science, Metallurgy)',
        '4-Year B.S. (Physics, Chemistry, Mathematics & Scientific Computing, Economics, Earth Sciences)',
        '5-Year B.Arch (at IIT Roorkee, IIT Kharagpur, IIT BHU — requires qualifying Architecture Aptitude Test after JEE Advanced)',
        '5-Year Dual Degree (B.Tech + M.Tech) and Integrated M.Sc. / B.S.-M.S. programs'
      ],
      participatingColleges: [
        'All 23 Indian Institutes of Technology (IIT Bombay, IIT Delhi, IIT Madras, IIT Kanpur, IIT Kharagpur, IIT Roorkee, IIT Guwahati, IIT Hyderabad, IIT BHU, IIT Indore, and 13 other IITs)',
        'Indian Institute of Science (IISc Bengaluru) — B.S. Research & B.Tech Mathematics and Computing (via official IISc portal)',
        'Indian Institute of Space Science and Technology (IIST Thiruvananthapuram)',
        'Rajiv Gandhi Institute of Petroleum Technology (RGIPT) & IIPE Visakhapatnam'
      ],
      eligibility: 'Must rank among the top 2,50,000 successful candidates (across all categories) in JEE Main B.E./B.Tech Paper 1, satisfy age & Class 12 passing year rules, and meet the IIT JoSAA 75% (65% SC/ST/PwD) or Top-20 percentile Class 12 board criterion at admission.',
      eligibilityDetailed: {
        jeeMainQualification: 'Top 2,50,000 candidates in JEE Main Paper 1 (B.E./B.Tech). Category-wise quota split in the qualifying pool (Previous-Year/Confirmed JAB structure): Open (GEN) ~40.5% (~1,01,250), GEN-EWS 10% (~25,000), OBC-NCL 27% (~67,500), SC 15% (~37,500), ST 7.5% (~18,750), with 5% horizontal PwD reservation within each category.',
        ageRestrictions: 'Candidates must be born on or after October 1 of the reference year (general 5-year relaxation for SC, ST, and PwD candidates — verify exact cutoff birth date in the 2027 Information Brochure).',
        class12Subjects: 'Physics, Chemistry, and Mathematics (PCM) as compulsory subjects in Class 12 (or equivalent qualifying examination) along with a language and one additional subject (total 5 subjects).',
        minPercentage: 'For IIT admission through JoSAA (not for writing JEE Advanced itself): Minimum 75% aggregate marks in Class 12 board exam (65% for SC, ST, and PwD) OR placement within the Top 20 percentile of the respective education board.',
        categoryEligibility: 'Valid category certificates (GEN-EWS, OBC-NCL issued on or after April 1 of the exam year in central format; SC/ST/PwD UDID or central format) are required during registration and JoSAA verification.',
        attemptsLimit: 'Maximum of 2 attempts in 2 consecutive years only. A candidate who first appeared for Class 12 in year Y can attempt JEE Advanced only in year Y and year Y+1.',
        previousAdmissionRestriction: 'Candidates who were admitted to an IIT earlier (accepted a seat via JoSAA by reporting online/offline, irrespective of whether they continued in the program) are NOT eligible to appear again. Exception: Candidates admitted to a Preparatory Course at an IIT for the first time in the previous year may appear once more.'
      },
      subjectWiseSyllabus: [
        {
          subject: 'Physics',
          summary: 'Conceptual mechanics, electrodynamics, optics, thermal physics, modern physics, and experimental error analysis.',
          chapters: [
            { unit: 'General Physics & Experimental Skills', topics: 'Units & dimensions, dimensional analysis, least count, significant figures, Vernier callipers, screw gauge, simple pendulum, Searle method, meter bridge, post office box, optical bench focal length, error propagation.' },
            { unit: 'Mechanics', topics: 'Kinematics in 1D/2D, projectile & relative motion; Newton’s laws, friction, circular dynamics; Work-energy theorem, conservative forces, potential energy; Center of mass, momentum conservation, elastic/inelastic collisions; Rigid body rotation, moment of inertia, parallel/perpendicular axes, torque, angular momentum, rolling without slipping; Gravitation, Kepler laws, orbital & escape velocity; SHM, damped/forced oscillations; Elasticity (Young/bulk/shear modulus), fluid statics, Pascal & Archimedes laws, Bernoulli theorem, viscosity, Stokes law, surface tension & capillarity.' },
            { unit: 'Thermal Physics', topics: 'Thermal expansion, calorimetry, latent heat; Heat conduction, convection, Newton cooling, Stefan-Boltzmann & Wien displacement laws; Kinetic theory of gases, degrees of freedom, equipartition; First & Second laws of thermodynamics, isothermal/adiabatic/isobaric/isochoric processes, Carnot cycle, entropy basics.' },
            { unit: 'Electricity & Magnetism', topics: 'Coulomb law, electric field & flux, Gauss law, electric potential & dipoles; Conductors, capacitors, dielectrics, energy stored; Ohm law, Kirchhoff rules, RC circuits, heating effect, measuring instruments; Biot-Savart & Ampere laws, Lorentz force, cyclotron, torque on current loop, moving coil galvanometer; Faraday & Lenz laws, self & mutual inductance, LR/LC/LCR AC circuits, resonance, power factor, transformers; Electromagnetic waves & spectrum.' },
            { unit: 'Optics', topics: 'Rectilinear propagation, reflection/refraction at plane & spherical surfaces, total internal reflection, prism deviation & dispersion, thin lenses, combinations, optical instruments; Wave optics: Huygens principle, Young double-slit interference, thin films, Fraunhofer single-slit diffraction, resolving power, polarization & Brewster law.' },
            { unit: 'Modern Physics', topics: 'Photoelectric effect, de Broglie matter waves, Bohr model of hydrogen-like atoms, X-rays (characteristic & continuous, Moseley law); Nuclear structure, binding energy, mass defect, radioactive decay law (alpha, beta, gamma), half-life, nuclear fission & fusion.' }
          ]
        },
        {
          subject: 'Chemistry',
          summary: 'Deep Physical Chemistry quantitative derivations, Inorganic coordination/bonding trends, and multi-step Organic synthesis mechanisms.',
          chapters: [
            { unit: 'Physical Chemistry', topics: 'Mole concept, stoichiometry, concentration terms; Atomic structure (quantum numbers, orbitals, radial/angular nodes, Heisenberg & Schrodinger concepts); Chemical bonding & VSEPR, hybridization, MOT; States of matter (real gases, van der Waals equation, compressibility factor); Chemical thermodynamics (enthalpy, Hess law, entropy, Gibbs free energy, spontaneity); Chemical & Ionic equilibrium (Kp, Kc, Le Chatelier, pH, buffers, hydrolysis, Ksp, titration curves); Electrochemistry (Nernst equation, conductance, Kohlrausch law, electrolysis); Chemical kinetics (order, molecularity, Arrhenius equation, first-order radioactivity); Solid state (unit cells, packing efficiency, defects); Solutions & colligative properties (Raoult law, van’t Hoff factor); Surface chemistry (adsorption isotherms, colloids).' },
            { unit: 'Inorganic Chemistry', topics: 'Periodic classification & periodic trends; Isolation/metallurgy of Fe, Cu, Pb, Mg, Al, Ag, Au (Ellingham diagrams); Hydrogen & s-block elements (alkali & alkaline earth oxides, carbonates, diagonal relationships); p-block elements (Groups 13–18: borax, diborane, silicates, oxides/oxoacids of N, P, S, halogens, interhalogens, noble gas fluorides); d- and f-block transition elements (oxidation states, color, magnetic moments, KMnO4, K2Cr2O7, lanthanoid contraction); Coordination compounds (IUPAC naming, isomerism, VBT, CFT splitting, spectrochemical series, stability, organometallics); Qualitative salt analysis (Groups I–V cations & common anions).' },
            { unit: 'Organic Chemistry', topics: 'General Organic Chemistry (inductive, resonance, hyperconjugation, aromaticity, acidity/basicity, carbocations, carbanions, free radicals); Isomerism (structural, geometric E/Z, optical R/S, diastereomers, meso compounds, conformations of ethane/cyclohexane); Alkanes, Alkenes & Alkynes (free radical halogenation, electrophilic additions, ozonolysis, hydroboration); Benzene & aromatic electrophilic substitution (directing effects, Friedel-Crafts); Haloalkanes & Haloarenes (SN1, SN2, E1, E2, Grignard reagents); Alcohols, Phenols & Ethers (Williamson synthesis, Reimer-Tiemann, Kolbe); Aldehydes & Ketones (nucleophilic addition, aldol, Cannizzaro, Perkin, Wittig, Clemmensen/Wolff-Kishner); Carboxylic acids & derivatives; Amines & Diazonium salts (Hoffmann bromamide, Gabriel phthalimide, Sandmeyer, coupling); Biomolecules (carbohydrates, glucose mutarotation, amino acids, peptides, nucleic acids); Polymers & Practical Organic Chemistry (functional group tests).' }
          ]
        },
        {
          subject: 'Mathematics',
          summary: 'Proof-oriented Algebra, Calculus, Coordinate Geometry, Vectors/3D, and Combinatorics/Probability.',
          chapters: [
            { unit: 'Sets, Relations, Functions & Algebra', topics: 'Sets, equivalence relations, injective/surjective/bijective functions, composition & inverse; Complex numbers (Argand plane, modulus/argument, De Moivre theorem, cube roots of unity, geometry in complex plane); Quadratic equations (nature of roots, location of roots, symmetric functions); Sequences & series (AP, GP, HP, AGP, method of differences); Logarithms; Permutations & combinations (circular, identical objects, derangements, multinomial); Binomial theorem (general term, properties of coefficients); Matrices & Determinants (types, inverse, adjoint, Cramer rule, consistency of linear systems, Cayley-Hamilton basics).' },
            { unit: 'Probability & Statistics', topics: 'Sample space, addition & multiplication rules, conditional probability, total probability theorem, Bayes theorem, independent events, Bernoulli trials & binomial distribution; Measures of central tendency & dispersion (mean, median, variance, standard deviation).' },
            { unit: 'Trigonometry', topics: 'Trigonometric identities, compound/multiple angles, general solutions of trigonometric equations, inverse trigonometric functions (domain, range, principal values, identities), properties of triangles (sine/cosine rules, area, circumradius/inradius).' },
            { unit: 'Analytical Geometry (2D & 3D)', topics: 'Cartesian coordinates, straight lines, family of lines, concurrency, angle bisectors; Circles (tangents, normals, chord of contact, radical axis, orthogonal circles); Conic sections — Parabola, Ellipse, Hyperbola (standard equations, parametric forms, tangents, normals, focal properties); 3D Geometry: direction cosines/ratios, equations of lines & planes, skew lines shortest distance, coplanarity, angle between lines & planes.' },
            { unit: 'Differential & Integral Calculus', topics: 'Limits, continuity, differentiability, L’Hopital rule; Differentiation rules, implicit/parametric/higher-order derivatives; Applications of derivatives (tangent/normal, monotonicity, maxima/minima, Rolle & Lagrange MVT); Indefinite integration (substitution, by parts, partial fractions); Definite integration (Newton-Leibniz, properties, King property, reduction formulas, limit of a sum, Leibniz rule); Area bounded by curves; Ordinary differential equations (variable separable, homogeneous, linear first-order, exact forms).' },
            { unit: 'Vectors', topics: 'Vector addition, scalar (dot) & vector (cross) products, scalar & vector triple products, geometric applications in 3D space.' }
          ]
        }
      ],
      syllabus: 'Full Class 11 & 12 advanced Physics, Chemistry, and Mathematics syllabus including experimental physics, qualitative salt analysis, and multi-concept calculus/algebra.',
      examPattern: 'Two compulsory Computer-Based Test (CBT) papers — Paper 1 (3 hours, 9:00 AM–12:00 PM) and Paper 2 (3 hours, 2:30 PM–5:30 PM) on the same day. Both papers contain Physics, Chemistry, and Mathematics sections.',
      patternDetails: {
        papers: 'Paper 1 (Mandatory, 3 Hours) + Paper 2 (Mandatory, 3 Hours) on a single day. Candidates absent from either paper are not ranked.',
        totalQuestions: 'Typically 51–54 questions per paper (17–18 per subject), totalling ~102–108 questions across both papers (exact count is revealed on exam day per JAB policy).',
        totalMarks: 'Historically 360 marks total (180 marks per paper: 60 Physics + 60 Chemistry + 60 Mathematics); JAB reserves the right to vary total marks per year.',
        duration: '6 Hours total (3 hours Paper 1 + 3 hours Paper 2; 4 hours per paper for eligible PwD candidates using compensatory time).',
        questionTypes: [
          'Single-Correct Multiple Choice Questions (SCQ)',
          'One-or-More-Than-One Correct Multiple Choice Questions (MCQ with partial marking)',
          'Non-Negative Integer / Numerical Value Type Questions (no negative marking in many sections)',
          'Matching List / Paragraph-Based Comprehension Questions'
        ],
        markingScheme: 'Varies by section each year. Common pattern: SCQ (+3 / -1), Multiple-Correct (+4 full, +3/+2/+1 partial if no wrong option selected, -2 for any wrong option), Numerical (+4 / 0), Matching (+3 / -1). Always read on-screen instructions carefully before starting each paper.',
        negativeMarking: 'Yes — typically -1 for SCQ/Matching and -2 for Multiple-Correct MCQs; Numerical/Integer sections often carry 0 negative marking (verify live exam-day instructions).'
      },
      applicationProcess: [
        'Qualify in the top 2,50,000 of JEE Main B.E./B.Tech Paper 1 and obtain your JEE Main Application Number.',
        'Log in to the official JEE Advanced candidate portal (jeeadv.ac.in) when registration opens (typically late April / early May).',
        'Verify personal details fetched from NTA, choose exam cities (usually 8 choices), and select exam language (English or Hindi).',
        'Upload scanned documents (Class 10 certificate, Class 12 marksheet/passing proof if available, category/PwD certificates in JAB format).',
        'Pay the registration fee online and download the confirmation receipt.'
      ],
      requiredDocuments: [
        'Class 10 Certificate / Birth Certificate (for date of birth proof)',
        'Class 12 (or equivalent) Marksheet / Pass Certificate (for candidates who passed earlier)',
        'Category Certificate (GEN-EWS / OBC-NCL issued on or after April 1 of the exam year; SC / ST / PwD certificate in official central format)',
        'JEE Main Scorecard / Application Number and Valid Photo ID (Aadhaar / Passport)'
      ],
      applicationFees: 'Previous-Year Reference (Verify 2027 Brochure): Indian Nationals — Female candidates (all categories): Rs. 1,600; SC/ST/PwD candidates: Rs. 1,600; All other Indian candidates (GEN/EWS/OBC Male): Rs. 3,200. Foreign Nationals & OCI/PIO (F): USD 100 (SAARC) / USD 200 (Non-SAARC).',
      datesNote: 'Tentative 2027 Cycle: Registration typically opens late April / early May 2027 (immediately after JEE Main Session 2 results); Exam typically held on a Sunday in mid-to-late May 2027; Results in early June 2027; JoSAA counselling June–July 2027. Confirm exact 2027 dates on jeeadv.ac.in.',
      admitCardInfo: 'Released online at jeeadv.ac.in roughly 7–10 days before the examination. Candidates must carry a printed copy of the admit card along with an original photo ID to both Paper 1 and Paper 2 sessions.',
      resultProcess: 'Provisional response sheets and answer keys are released ~1 week after the exam, followed by a challenge window. Final All-India Ranks (CRL) and category ranks are declared in early June. Candidates must meet both subject-wise minimum marks and aggregate minimum marks cutoffs to be included in the Rank List.',
      counsellingProcedure: 'Centralized online counselling conducted by the Joint Seat Allocation Authority (JoSAA) at josaa.nic.in across 5–6 rounds (typically June–July). Candidates register once for IITs, NITs, IIITs, and GFTIs together.',
      seatAllocationProcess: 'Order-of-preference choice filling -> Mock seat allocations (2 rounds) -> Choice locking -> Round-by-round seat allotment based on JEE Advanced CRL/Category rank, gender-neutral & female-only supernumerary pools -> Freeze / Float / Slide options -> Online document verification & seat acceptance fee payment.',
      preparationStrategy: [
        'Build rock-solid NCERT and standard conceptual foundations first — JEE Advanced rarely asks direct formula plug-ins; it combines 2–3 concepts in one problem.',
        'Solve the last 15 years of official JEE Advanced Papers (both Paper 1 and Paper 2) under strict 6-hour same-day exam simulation to build mental stamina.',
        'Master Partial Marking strategy on Multiple-Correct MCQs: only mark options you can prove — guessing a single wrong option flips +3 into -2.',
        'Maintain a dedicated error log separating conceptual gaps, silly arithmetic slips, and time-trap questions.'
      ],
      recommendedResources: [
        'Official JEE Advanced Past Question Papers & Syllabus PDF (jeeadv.ac.in)',
        'Physics: Concepts of Physics (H.C. Verma), I.E. Irodov (selective), Physics Galaxy / Pathfinder (advanced drills)',
        'Chemistry: NCERT Class 11 & 12 (mandatory for Inorganic & Organic), N. Awasthi (Physical), M.S. Chouhan / Paula Bruice (Organic), J.D. Lee adapted (Inorganic)',
        'Mathematics: Cengage / Arihant JEE Advanced series, Black Book (Vikas Gupta) for advanced problem synthesis, NPTEL & MIT OCW for conceptual clarity'
      ],
      officialUrl: 'https://jeeadv.ac.in/',
      secondaryLinks: [
        { label: 'JoSAA Official Counselling Portal', url: 'https://josaa.nic.in/' },
        { label: 'NTA JEE Main Portal', url: 'https://jeemain.nta.nic.in/' }
      ]
    },

    // =========================================================================
    // 2. JEE MAIN
    // =========================================================================
    {
      id: 'jee-main',
      name: 'JEE Main',
      shortName: 'JEE Main',
      category: 'Engineering & Technology',
      level: 'National (Undergraduate)',
      lastVerified: LAST_VERIFIED,
      verificationStatus: {
        confirmed: 'Conducted by NTA in two sessions per year (January & April), CBT format, gateway to NITs, IIITs, GFTIs, and qualifying exam for JEE Advanced.',
        previousYear: '2026 pattern: 75 compulsory questions (25 each in Physics, Chemistry, Math; 20 MCQ + 5 Numerical with no optional choice in Section B), 300 total marks, +4/-1 marking.',
        tentative: 'Exact 2027 Session 1 (January) and Session 2 (April) registration & test dates — check jeemain.nta.nic.in.'
      },
      overview: 'Joint Entrance Examination (Main) is India’s primary national engineering entrance exam conducted by the National Testing Agency (NTA). It serves both as the direct admission test for NITs, IIITs, and CFTIs, and as the mandatory qualifying screening stage for JEE Advanced.',
      governingBody: 'National Testing Agency (NTA)',
      purpose: 'Admission to B.E./B.Tech (Paper 1), B.Arch (Paper 2A), and B.Planning (Paper 2B) at NITs, IIITs, GFTIs, and participating state/private universities, plus top-2,50,000 qualification for JEE Advanced.',
      targetPrograms: 'B.E./B.Tech (NITs, IIITs, GFTIs, DTU, NSUT, IIIT-H), B.Arch (SPAs/NITs), B.Planning, and JEE Advanced Qualification',
      coursesOffered: ['B.E. / B.Tech across 31 NITs, 26 IIITs, 38+ GFTIs, and numerous state/private universities', 'B.Arch (Paper 2A)', 'B.Planning (Paper 2B)'],
      participatingColleges: ['All 31 National Institutes of Technology (NIT Trichy, NIT Surathkal, NIT Warangal, MNNIT, VNIT, etc.)', '26 Indian Institutes of Information Technology (IIIT Allahabad, IIIT Gwalior, IIIT Hyderabad via separate form, etc.)', 'DTU, NSUT, IIIT Delhi (via JAC Delhi), PEC Chandigarh, BIT Mesra, COEP / VJTI (All-India quota)'],
      eligibility: 'Passed Class 12 (or equivalent) with Physics, Mathematics, and Chemistry/Biotech/Biology/Technical Vocational subject. No age limit. Eligible for 3 consecutive years from Class 12 passing year.',
      eligibilityDetailed: {
        jeeMainQualification: 'Direct open registration — no prior entrance exam required.',
        ageRestrictions: 'No age limit to appear in JEE Main (participating institutes may have individual age criteria).',
        class12Subjects: 'Paper 1 (B.E./B.Tech): Physics and Mathematics compulsory + one of Chemistry / Biotechnology / Biology / Technical Vocational subject.',
        minPercentage: 'No minimum percentage just to write JEE Main; however, 75% aggregate in Class 12 (65% for SC/ST) or Top 20 percentile is required for NIT/IIIT/GFTI admission via JoSAA/CSAB.',
        categoryEligibility: 'Standard Central Government reservations (GEN-EWS 10%, OBC-NCL 27%, SC 15%, ST 7.5%, PwD 5% horizontal) + 50% Home State / 50% Other State quotas in NITs.',
        attemptsLimit: '3 consecutive years from the year of passing Class 12 (up to 6 sessions total, 2 per year; best NTA percentile score counts).',
        previousAdmissionRestriction: 'No restriction on re-appearing for JEE Main within the 3-year window.'
      },
      subjectWiseSyllabus: [
        {
          subject: 'Physics',
          summary: 'NCERT Class 11 & 12 rationalized syllabus covering Mechanics, Electrodynamics, Optics, Thermodynamics, Modern Physics & Experimental Skills.',
          chapters: [
            { unit: 'Mechanics & Properties of Matter', topics: 'Units & measurements, Kinematics, Laws of Motion, Work/Energy/Power, Rotational Motion, Gravitation, Solids & Fluids, Oscillations & Waves.' },
            { unit: 'Thermal & Electrodynamics', topics: 'Thermodynamics, Kinetic Theory of Gases, Electrostatics, Current Electricity, Magnetic Effects & Magnetism, EMI & Alternating Currents, EM Waves.' },
            { unit: 'Optics, Modern Physics & Electronics', topics: 'Ray & Wave Optics, Dual Nature of Matter, Atoms & Nuclei, Semiconductors (p-n junction, Zener diode, logic gates), Experimental Skills.' }
          ]
        },
        {
          subject: 'Chemistry',
          summary: 'Strictly aligned with rationalized NCERT Class 11 & 12 textbooks across Physical, Inorganic, and Organic Chemistry.',
          chapters: [
            { unit: 'Physical Chemistry', topics: 'Basic Concepts, Atomic Structure, Chemical Bonding, Thermodynamics, Solutions, Equilibrium, Redox & Electrochemistry, Chemical Kinetics.' },
            { unit: 'Inorganic Chemistry', topics: 'Periodic Table, p-Block Elements (selected groups per NTA syllabus), d- and f-Block Elements, Coordination Compounds.' },
            { unit: 'Organic Chemistry', topics: 'Purification & Characterization, Basic Principles & Isomerism, Hydrocarbons, Haloalkanes/Haloarenes, Alcohols/Phenols/Ethers, Aldehydes/Ketones/Carboxylic Acids, Amines, Biomolecules, Practical Chemistry.' }
          ]
        },
        {
          subject: 'Mathematics',
          summary: 'Speed-and-accuracy focused Algebra, Calculus, Coordinate Geometry, Vectors/3D, and Statistics/Probability.',
          chapters: [
            { unit: 'Algebra & Combinatorics', topics: 'Sets/Relations/Functions, Complex Numbers & Quadratics, Matrices & Determinants, Permutations & Combinations, Binomial Theorem, Sequences & Series.' },
            { unit: 'Calculus', topics: 'Limits/Continuity/Differentiability, Applications of Derivatives, Indefinite & Definite Integrals, Area under Curves, Differential Equations.' },
            { unit: 'Coordinate Geometry, Vectors & Probability', topics: 'Straight Lines, Circles, Conic Sections (Parabola, Ellipse, Hyperbola), 3D Geometry, Vector Algebra, Statistics & Probability, Trigonometry.' }
          ]
        }
      ],
      syllabus: 'Rationalized NCERT Class 11 & 12 Physics, Chemistry, and Mathematics (plus Aptitude & Drawing/Planning for Paper 2A/2B).',
      examPattern: 'Computer-Based Test (CBT). Paper 1 (B.E./B.Tech): 75 compulsory questions (25 per subject: 20 MCQs + 5 Numerical Value Questions), 300 total marks, 3 hours.',
      patternDetails: {
        papers: 'Paper 1 (B.E./B.Tech) | Paper 2A (B.Arch) | Paper 2B (B.Planning). Offered in 13 languages.',
        totalQuestions: '75 Questions (Paper 1: 25 Physics, 25 Chemistry, 25 Mathematics — 20 MCQs + 5 compulsory Numerical questions per subject).',
        totalMarks: '300 Marks (Paper 1); 400 Marks (Paper 2A / 2B).',
        duration: '3 Hours (180 minutes; 4 hours for eligible PwD candidates).',
        questionTypes: ['Single-Correct MCQs (60 questions)', 'Numerical Value Type Questions (15 questions)'],
        markingScheme: '+4 marks for each correct answer; -1 mark for each incorrect answer (applies to both MCQs and Numerical Value questions per updated NTA rules); 0 for unattempted.',
        negativeMarking: 'Yes: -1 mark for every incorrect answer across both Section A and Section B.'
      },
      applicationProcess: ['Register on jeemain.nta.nic.in with email/mobile and Aadhaar/DigiLocker verification.', 'Fill academic, personal, and exam-city preferences (4 cities).', 'Upload recent photograph, signature, and PwD/category proof if applicable.', 'Pay session fee online and save confirmation page.'],
      requiredDocuments: ['Class 10 & 12 details/marksheets', 'Valid Govt Photo ID (Aadhaar/Passport/PAN)', 'Passport photograph & signature scan', 'Category / EWS / PwD certificate (if applicable)'],
      applicationFees: 'Previous-Year Reference (Paper 1, Single Session in India): General Male Rs. 1,000; General Female / EWS / OBC-NCL Male Rs. 800–900; SC/ST/PwD/Third Gender Rs. 500 (verify exact 2027 fee table on jeemain.nta.nic.in).',
      datesNote: 'Tentative 2027 Cycle: Session 1 registration typically Oct–Nov 2026 -> Exam Jan 2027; Session 2 registration Feb–Mar 2027 -> Exam April 2027. Verify official NTA calendar.',
      admitCardInfo: 'City intimation slip released ~10 days prior; Admit card downloadable 3 days before scheduled shift at jeemain.nta.nic.in.',
      resultProcess: 'NTA normalizes raw scores across shifts into Percentile Scores (up to 7 decimal places). Final All-India Rank (CRL) is declared after Session 2 using the best of the two sessions.',
      counsellingProcedure: 'JoSAA Counselling (josaa.nic.in) for NITs/IIITs/GFTIs followed by CSAB Special Rounds (csab.nic.in) for vacant seats. Separate state/institute portals for JAC Delhi, IIIT Hyderabad, DTU, and MHT-CET All-India seats.',
      seatAllocationProcess: 'Rank-based centralized choice filling across 6 JoSAA rounds + 2 CSAB special rounds, with 50% Home State & 50% Other State quotas in NITs.',
      preparationStrategy: ['Master NCERT line-by-line for Chemistry (especially Inorganic & Organic) and Physics Modern Physics/Semiconductors.', 'Practice 2022–2026 JEE Main shift papers to calibrate speed (~2.2 minutes per question).', 'Prioritize high-yield chapters first: Electrostatics, Current Electricity, Modern Physics, Coordination Compounds, Matrices, Vectors & 3D.'],
      recommendedResources: ['NCERT Class 11 & 12 Textbooks & Exemplar', 'NTA Abhyas App & Official Past Shift Papers', 'H.C. Verma (Physics), PYQ Chapter-wise Compilations'],
      officialUrl: 'https://jeemain.nta.nic.in/',
      secondaryLinks: [{ label: 'JoSAA Portal', url: 'https://josaa.nic.in/' }, { label: 'CSAB Special Rounds', url: 'https://csab.nic.in/' }]
    },

    // =========================================================================
    // 3. BITSAT
    // =========================================================================
    {
      id: 'bitsat',
      name: 'BITSAT (BITS Admission Test)',
      shortName: 'BITSAT',
      category: 'Engineering & Technology',
      level: 'National / University (Undergraduate)',
      lastVerified: LAST_VERIFIED,
      verificationStatus: {
        confirmed: 'Conducted by BITS Pilani in two sessions for Pilani, Goa, and Hyderabad campuses; 130 questions in 3 hours with English & Logical Reasoning + 12 bonus questions option; purely merit-based with zero reservation.',
        previousYear: '2026 minimum board criteria: 75% aggregate in PCM/PCB and 60% individually in each of Physics, Chemistry, and Math/Biology.',
        tentative: 'Exact 2027 Session 1 (May) & Session 2 (June) windows — verify at bitsadmission.com.'
      },
      overview: 'BITSAT is a speed-intensive online entrance exam conducted by Birla Institute of Technology and Science (BITS) Pilani for integrated first-degree programs at its Pilani, K.K. Birla Goa, and Hyderabad campuses.',
      governingBody: 'Birla Institute of Technology and Science (BITS), Pilani',
      purpose: 'Merit-only admission to B.E., B.Pharm, and Integrated M.Sc. (Dual Degree) programs across BITS Pilani, Goa, and Hyderabad campuses.',
      targetPrograms: 'B.E. (CSE, ECE, EEE, Mechanical, Chemical, Civil, Mathematics & Computing), B.Pharm, 5-Year Integrated M.Sc. (Economics, Physics, Math, Chemistry, Biological Sciences)',
      coursesOffered: ['B.E. (4-Year) across 3 Indian campuses', 'B.Pharm (4-Year, PCB/PCM eligible)', 'Integrated M.Sc. (5-Year Dual Degree — option to add a B.E. degree after Year 1 based on CGPA)'],
      participatingColleges: ['BITS Pilani (Pilani Campus)', 'BITS Pilani, K.K. Birla Goa Campus', 'BITS Pilani, Hyderabad Campus'],
      eligibility: 'Passed Class 12 in the current or immediately preceding year with Physics, Chemistry, and Mathematics (or Biology for B.Pharm), minimum 75% aggregate in PCM/PCB and at least 60% in each individual subject.',
      eligibilityDetailed: {
        jeeMainQualification: 'Not required (independent test). Note: Direct admission is offered to First Rank holders of all Central/State Boards.',
        ageRestrictions: 'No upper age limit; restricted by Class 12 passing year (current year or previous year only).',
        class12Subjects: 'Physics, Chemistry, Mathematics, and adequate proficiency in English (Biology accepted for B.Pharm).',
        minPercentage: 'Minimum 75% aggregate in Physics, Chemistry, and Mathematics (or PCB for B.Pharm) AND minimum 60% individually in each of Physics, Chemistry, and Mathematics/Biology.',
        categoryEligibility: 'No caste or state-based reservation — 100% merit-based admission with institutional Merit & Merit-cum-Need scholarships.',
        attemptsLimit: 'Eligible in 2 consecutive years (current year of Class 12 + next year); up to 2 sessions per year.',
        previousAdmissionRestriction: 'Students already enrolled in any BITS campus are not eligible.'
      },
      subjectWiseSyllabus: [
        { subject: 'Physics (30 Qs)', summary: 'NCERT Class 11 & 12 comprehensive coverage emphasizing quick formula recall and numerical accuracy.', chapters: [{ unit: 'Core Physics', topics: 'Kinematics, Newton Laws, Work/Energy, Rotational Motion, Gravitation, Mechanics of Solids/Fluids, Heat & Thermodynamics, Waves & Optics, Electrostatics, Current Electricity, Magnetism, EMI, Modern Physics & Electronic Devices.' }] },
        { subject: 'Chemistry (30 Qs)', summary: 'Balanced Physical, Inorganic, and Organic Chemistry directly rooted in NCERT.', chapters: [{ unit: 'Core Chemistry', topics: 'States of Matter, Atomic Structure, Bonding, Thermodynamics, Equilibrium, Electrochemistry, Kinetics, Surface Chemistry, s/p/d/f-Block, Coordination Compounds, Organic Mechanisms, Stereochemistry, Biomolecules & Polymers.' }] },
        { subject: 'Mathematics / Biology (40 Qs)', summary: 'High-speed Algebra, Calculus, Coordinate Geometry, Vectors/3D, Linear Programming & Probability.', chapters: [{ unit: 'Mathematics', topics: 'Algebra, Trigonometry, 2D & 3D Coordinate Geometry, Differential & Integral Calculus, Differential Equations, Vectors, Statistics, Probability, Linear Programming.' }] },
        { subject: 'English Proficiency & Logical Reasoning (30 Qs)', summary: 'Unique BITSAT differentiator testing verbal accuracy and analytical speed.', chapters: [{ unit: 'English (10 Qs) & Logical Reasoning (20 Qs)', topics: 'Grammar, Vocabulary, Reading Comprehension, Sentence Rearrangement; Verbal/Non-Verbal Analogy, Series, Pattern Perception, Figure Matrix, Paper Folding, Syllogisms.' }] }
      ],
      syllabus: 'NCERT Class 11 & 12 Physics, Chemistry, Mathematics (or Biology) plus English Proficiency & Logical Reasoning.',
      examPattern: '3-hour CBT with 130 MCQs (30 Physics + 30 Chemistry + 10 English + 20 Logical Reasoning + 40 Math/Biology) = 390 marks. Bonus: If all 130 are answered within time, 12 extra questions unlock (+36 potential marks, no going back).',
      patternDetails: {
        papers: 'Single 3-hour CBT per session (Slot booking available).',
        totalQuestions: '130 Mandatory MCQs (+ 12 Optional Extra Questions if all 130 attempted).',
        totalMarks: '390 Marks (up to 426 with bonus questions).',
        duration: '3 Hours (180 minutes).',
        questionTypes: ['4-Option Single-Correct MCQs'],
        markingScheme: '+3 marks for every correct answer; -1 mark for every wrong answer; 0 for unattempted.',
        negativeMarking: 'Yes: -1 mark per incorrect response.'
      },
      applicationProcess: ['Apply online at bitsadmission.com for Session 1 or both Sessions.', 'Complete test-city preference & online slot booking.', 'Appear for CBT and view score immediately on screen.', 'Submit separate BITS Preference Form with Class 12 marks for Iteration rounds.'],
      requiredDocuments: ['Class 10 & 12 Marksheets', 'Passport photo & signature', 'Valid Photo ID', 'Parents’ income documents (only if applying for Merit-cum-Need scholarship after admission)'],
      applicationFees: 'Previous-Year Reference: Rs. 3,400 (Male) / Rs. 2,900 (Female) for 1 session; Rs. 5,400 (Male) / Rs. 4,400 (Female) for both sessions (verify 2027 notice at bitsadmission.com).',
      datesNote: 'Tentative 2027 Cycle: Registration Jan–April 2027; Session 1 May 2027; Session 2 June 2027; Admission Iterations July–August 2027.',
      admitCardInfo: 'Downloadable immediately after slot booking window closes on bitsadmission.com.',
      resultProcess: 'Instant provisional score displayed on screen right after submitting the test; official moderated scorecards and campus-wise Iteration cutoffs follow in July.',
      counsellingProcedure: 'Online BITS Admission Iterations (6–7 rounds) based on student’s single combined branch-campus preference order.',
      seatAllocationProcess: 'Pure BITSAT score merit (higher of Session 1 or Session 2) mapped against your Pilani/Goa/Hyderabad preference list.',
      preparationStrategy: ['Train for speed: 130 questions in 180 minutes means ~80 seconds per question.', 'Do not neglect English & Logical Reasoning (90 marks — high accuracy booster).', 'Practice BITSAT-specific full-length mocks to decide calmly whether unlocking the 12 bonus questions improves your net score.'],
      recommendedResources: ['NCERT Class 11 & 12 Textbooks', 'Arihant BITSAT Prep Guide / Mock Series', 'Official BITSAT Sample Test on bitsadmission.com'],
      officialUrl: 'https://www.bitsadmission.com/',
      secondaryLinks: [{ label: 'BITS Pilani Official Website', url: 'https://www.bits-pilani.ac.in/' }]
    },

    // =========================================================================
    // 4. VITEEE
    // =========================================================================
    {
      id: 'viteee',
      name: 'VITEEE (VIT Engineering Entrance Exam)',
      shortName: 'VITEEE',
      category: 'Engineering & Technology',
      level: 'University (Undergraduate)',
      lastVerified: LAST_VERIFIED,
      verificationStatus: {
        confirmed: 'Conducted by VIT for B.Tech admission across Vellore, Chennai, AP, and Bhopal campuses; 125 MCQs in 2.5 hours with zero negative marking.',
        previousYear: '2026 eligibility: Minimum 60% aggregate in PCM/PCB (50% for SC/ST and Jammu & Kashmir / Ladakh / North-East states).',
        tentative: 'Exact 2027 exam window (typically April 2027) — verify at viteee.vit.ac.in.'
      },
      overview: 'VIT Engineering Entrance Examination (VITEEE) is the computer-based national entrance test for B.Tech admissions across all four campuses of Vellore Institute of Technology (Vellore, Chennai, VIT-AP, and VIT Bhopal).',
      governingBody: 'Vellore Institute of Technology (VIT)',
      purpose: 'Rank-based admission and fee-category (Category 1 to Category 5) allotment for B.Tech programs across VIT campuses.',
      targetPrograms: 'B.Tech in CSE, AI & ML, Data Science, Cyber Security, ECE, VLSI, Mechanical, Biotechnology, and Bioengineering',
      coursesOffered: ['B.Tech CSE & Specializations (AI, Data Science, Information Security, IoT)', 'B.Tech ECE, EEE, Mechanical, Civil, Chemical', 'B.Tech Biotechnology & Bioinformatics (BPCEA group eligible)'],
      participatingColleges: ['VIT Vellore', 'VIT Chennai', 'VIT-AP University (Amaravati)', 'VIT Bhopal University'],
      eligibility: 'Passed/appearing Class 12 with minimum 60% aggregate in Physics, Chemistry, and Mathematics/Biology (50% for SC/ST and J&K/Ladakh/North-East candidates).',
      eligibilityDetailed: {
        jeeMainQualification: 'Not required.',
        ageRestrictions: 'Candidates born on or after July 1 of the reference eligibility year (typically ~22 years max; confirm in 2027 brochure).',
        class12Subjects: 'MPCEA group (Math, Physics, Chemistry) eligible for all B.Tech programs; BPCEA group (Biology, Physics, Chemistry) eligible for Bio-stream B.Tech programs.',
        minPercentage: '60% aggregate in PCM/PCB (50% for SC/ST and J&K/Ladakh/8 North-Eastern states).',
        categoryEligibility: 'Academic percentage relaxation for SC/ST & North-East/J&K; seat allotment is rank-based across tuition fee Categories 1–5.',
        attemptsLimit: 'Once per year while within age/Class 12 eligibility.',
        previousAdmissionRestriction: 'Check VIT brochure for transfer/re-admission rules.'
      },
      subjectWiseSyllabus: [
        { subject: 'Mathematics / Biology (40 Qs)', summary: 'Matrices, Differential & Integral Calculus, Vector Algebra, 3D Geometry, Probability, Complex Numbers (or Class 11–12 Biology for BPCEA).', chapters: [{ unit: 'Mathematics', topics: 'Matrices & Applications, Trigonometry & Complex Numbers, Analytical Geometry 2D & 3D, Vector Algebra, Differential & Integral Calculus, Differential Equations, Probability, Discrete Mathematics.' }] },
        { subject: 'Physics (35 Qs)', summary: 'Laws of Motion, Work/Energy, Electrostatics, Current Electricity, Magnetism, EMI, Optics, Modern Physics & Semiconductors.', chapters: [{ unit: 'Physics', topics: 'Mechanics, Properties of Matter, Electrostatics, Current Electricity, Magnetic Effects, Electromagnetic Induction, Optics, Dual Nature, Nuclear & Semiconductor Physics.' }] },
        { subject: 'Chemistry (35 Qs)', summary: 'Atomic Structure, Electrochemistry, Thermodynamics, Coordination Chemistry, Organic Carbonyl/Nitrogen compounds & Biomolecules.', chapters: [{ unit: 'Chemistry', topics: 'Atomic Structure, p/d/f Block, Coordination Chemistry, Thermodynamics, Chemical Equilibrium & Kinetics, Electrochemistry, Isomerism, Alcohols/Ethers, Carbonyls, Carboxylic Acids, Amines, Biomolecules.' }] },
        { subject: 'Aptitude (10 Qs) & English (5 Qs)', summary: 'Data interpretation, syllogisms, number series, and basic English grammar/comprehension.', chapters: [{ unit: 'Aptitude & English', topics: 'Data Sufficiency, Clocks & Calendars, Directions, Syllogisms, Grammar & Reading Comprehension.' }] }
      ],
      syllabus: 'Class 11 & 12 PCM/PCB + Quantitative Aptitude + English.',
      examPattern: '2 hours 30 minutes CBT, 125 MCQs, 125 total marks, NO negative marking.',
      patternDetails: {
        papers: 'Single 2.5-hour CBT (MPCEA or BPCEA stream).',
        totalQuestions: '125 MCQs (40 Math/Bio + 35 Physics + 35 Chemistry + 10 Aptitude + 5 English).',
        totalMarks: '125 Marks.',
        duration: '2 Hours 30 Minutes (150 minutes).',
        questionTypes: ['Single-Correct MCQs'],
        markingScheme: '+1 mark for each correct answer; 0 negative marking.',
        negativeMarking: 'None (0 penalty for wrong answers — attempt all 125 questions).'
      },
      applicationProcess: ['Register online at viteee.vit.ac.in.', 'Fill academic details, upload photo & signature, pay fee.', 'Book preferred exam slot & test center via OTBS portal.', 'Participate in online phase-wise counselling based on VITEEE rank.'],
      requiredDocuments: ['Class 10 & 12 Marksheets', 'VITEEE Admit Card & Rank Card', 'Valid Photo ID', 'Transfer & Migration Certificate at admission'],
      applicationFees: 'Previous-Year Reference: Rs. 1,350 (confirm 2027 fee on viteee.vit.ac.in).',
      datesNote: 'Tentative 2027 Cycle: Applications Nov 2026 – March 2027; Exam April 2027; Results & Phase-wise Counselling May–June 2027.',
      admitCardInfo: 'Generated after Online Test Booking System (OTBS) slot booking.',
      resultProcess: 'Equipercentile normalization across exam days; VIT declares ranks (not raw marks) and calls rank brackets in Counselling Phases 1–5.',
      counsellingProcedure: 'Online phase-wise counselling with non-refundable counselling registration fee; higher ranks access lower tuition Category 1/2 seats.',
      seatAllocationProcess: 'Rank-order allocation across Vellore, Chennai, AP, and Bhopal campuses and tuition Categories 1–5.',
      preparationStrategy: ['Target accuracy at high speed — 125 questions in 150 minutes.', 'Because there is zero negative marking, never leave questions unanswered.', 'Focus on NCERT-level JEE Main fundamentals plus quick Aptitude drills.'],
      recommendedResources: ['NCERT Class 11 & 12 Textbooks', 'VITEEE Official Mock Test at viteee.vit.ac.in', 'JEE Main previous 5 years easy-to-moderate PYQs'],
      officialUrl: 'https://viteee.vit.ac.in/',
      secondaryLinks: [{ label: 'VIT Vellore Admissions', url: 'https://vit.ac.in/' }]
    },

    // =========================================================================
    // 5. MET (MANIPAL ENTRANCE TEST)
    // =========================================================================
    {
      id: 'met',
      name: 'MET (Manipal Entrance Test)',
      shortName: 'MET',
      category: 'Engineering & Technology',
      level: 'University (Undergraduate)',
      lastVerified: LAST_VERIFIED,
      verificationStatus: {
        confirmed: 'Conducted by MAHE in 2 phases for B.Tech at MIT Manipal, MIT Bengaluru, MUJ Jaipur, and SMIT Sikkim; merit rank uses 50% MET score + 50% Class 12 board PCM/optional weightage (introduced in recent cycles — verify 2027 weighting).',
        previousYear: '2026 pattern: 60 questions (MCQs + Numerical), 240 total marks, 2 hours duration.',
        tentative: 'Exact 2027 Phase 1 (April) & Phase 2 (May) dates — check manipal.edu.'
      },
      overview: 'Manipal Entrance Test (MET) is the university-level CBT conducted by Manipal Academy of Higher Education (MAHE) for admission to B.Tech and allied programs across Manipal Institute of Technology (MIT) Manipal, MIT Bengaluru, and sister campuses.',
      governingBody: 'Manipal Academy of Higher Education (MAHE)',
      purpose: 'Admission to B.Tech programs across MIT Manipal, MIT Bengaluru, Manipal University Jaipur, and Sikkim Manipal Institute of Technology.',
      targetPrograms: 'B.Tech (CSE, AI & ML, FinTech, ECE, VLSI, Mechatronics, Aerospace, Mechanical, Biotech) & B.Pharm',
      coursesOffered: ['B.Tech (20+ branches at MIT Manipal & MIT Bengaluru)', 'B.Pharm / Pharm.D'],
      participatingColleges: ['MIT Manipal (Main Campus)', 'MIT Bengaluru', 'Manipal University Jaipur (MUJ)', 'Sikkim Manipal Institute of Technology (SMIT)'],
      eligibility: 'Passed Class 12 with Physics, Mathematics, and English compulsory + one optional subject (Chemistry/Biotech/Biology/CS/Technical Vocational) with minimum 50% aggregate.',
      eligibilityDetailed: {
        jeeMainQualification: 'Not required.',
        ageRestrictions: 'No specific upper age limit for B.Tech.',
        class12Subjects: 'Physics, Mathematics, English compulsory + Chemistry / Biotechnology / Biology / Technical Vocational subject.',
        minPercentage: 'Minimum 50% aggregate in Physics, Mathematics, and the optional subject combined.',
        categoryEligibility: 'General merit list; AICTE Tuition Fee Waiver (TFW) & Freeship/Scholar scholarships available for top rankers.',
        attemptsLimit: 'Up to 2 phases (attempts) per admission year; best MET score considered.',
        previousAdmissionRestriction: 'Verify transfer eligibility with MAHE admissions.'
      },
      subjectWiseSyllabus: [
        { subject: 'Mathematics (20 Qs)', summary: 'NCERT Class 11 & 12 Algebra, Calculus, Coordinate Geometry, Vectors & Probability.', chapters: [{ unit: 'Core Math', topics: 'Sets, Matrices, Determinants, Trigonometry, Coordinate Geometry, Limits & Continuity, Differentiation, Integration, Differential Equations, Vectors, 3D Geometry, Probability.' }] },
        { subject: 'Physics (15 Qs)', summary: 'Mechanics, Thermodynamics, Electromagnetism, Optics & Modern Physics.', chapters: [{ unit: 'Core Physics', topics: 'Kinematics, Laws of Motion, Work/Energy, Gravitation, Rotational Motion, Heat, Electrostatics, Current Electricity, Magnetism, Optics, Atoms & Nuclei.' }] },
        { subject: 'Chemistry (15 Qs)', summary: 'Physical, Inorganic & Organic Chemistry NCERT concepts.', chapters: [{ unit: 'Core Chemistry', topics: 'Stoichiometry, Atomic Structure, Bonding, Thermodynamics, Equilibrium, Electrochemistry, Periodic Properties, Coordination Chemistry, Hydrocarbons, Organic Functional Groups.' }] },
        { subject: 'English (10 Qs)', summary: 'Applied grammar, vocabulary, tenses, and sentence structure.', chapters: [{ unit: 'English', topics: 'Tense usage, Subject-verb agreement, Modifiers, Pronouns, Prepositions, Vocabulary & Idioms.' }] }
      ],
      syllabus: 'Class 11 & 12 Physics, Chemistry, Mathematics + English Grammar & Comprehension.',
      examPattern: '2-hour CBT with 60 questions (MCQs + Numerical Answer Type) for 240 total marks.',
      patternDetails: {
        papers: 'Single 2-hour CBT (Phase 1 & optional Phase 2).',
        totalQuestions: '60 Questions (20 Math, 15 Physics, 15 Chemistry, 10 English — mix of MCQs & NAT).',
        totalMarks: '240 Marks.',
        duration: '2 Hours (120 minutes).',
        questionTypes: ['Multiple Choice Questions (+4 / -1)', 'Numerical Answer Type (+4 / 0)'],
        markingScheme: '+4 for correct MCQ and NAT; -1 for incorrect MCQ; 0 negative marking for NAT.',
        negativeMarking: 'Yes: -1 on MCQs only; 0 negative marking on Numerical questions.'
      },
      applicationProcess: ['Apply at apply.manipal.edu.', 'Upload Class 12 marks when declared (used in band-normalized 50% board + 50% MET rank computation — confirm 2027 rule).', 'Book exam slot via OTBS.', 'Participate in online MET centralized counselling rounds.'],
      requiredDocuments: ['Class 10 & 12 Marksheets', 'MET Admit Card & Rank Card', 'Valid Photo ID', 'Income proof (if applying for AICTE TFW)'],
      applicationFees: 'Previous-Year Reference: Rs. 600 application fee + Rs. 1,400 entrance test fee = Rs. 2,000 total (verify 2027 fee at manipal.edu).',
      datesNote: 'Tentative 2027 Cycle: Registration Oct 2026 – March 2027; Phase 1 April 2027; Phase 2 May 2027; Counselling June–July 2027.',
      admitCardInfo: 'Issued 24 hours after OTBS slot booking on manipal.edu.',
      resultProcess: 'Scorecard displayed post-exam; final MET Rank combines MET score and Class 12 band score as per MAHE policy.',
      counsellingProcedure: 'Online centralized choice filling & seat allotment across 3–5 rounds plus Intra-Institute sliding.',
      seatAllocationProcess: 'Merit-based allotment into MIT Manipal / Bengaluru / Jaipur / SMIT based on locked branch choices.',
      preparationStrategy: ['Keep Class 12 board percentage strong (85–90%+) alongside MET prep since MAHE uses board weightage in rank calculation.', 'Score near-perfect marks in the 10 English questions and focus on NCERT JEE Main-level drills.'],
      recommendedResources: ['NCERT Class 11 & 12 PCM', 'MAHE Official MET Syllabus & Sample Paper (manipal.edu)', 'JEE Main Past Papers (Easy–Medium)'],
      officialUrl: 'https://www.manipal.edu/met.html',
      secondaryLinks: [{ label: 'MAHE Application Portal', url: 'https://apply.manipal.edu/' }]
    },

    // =========================================================================
    // 6. MHT CET
    // =========================================================================
    {
      id: 'mht-cet',
      name: 'MHT CET (Maharashtra Common Entrance Test)',
      shortName: 'MHT CET',
      category: 'Engineering & Technology',
      level: 'State (Undergraduate)',
      lastVerified: LAST_VERIFIED,
      verificationStatus: {
        confirmed: 'Conducted by State CET Cell Maharashtra for B.E./B.Tech & B.Pharm; 20% weightage from Class 11 & 80% from Class 12 Maharashtra State Board syllabus; zero negative marking.',
        previousYear: '2026 pattern: 150 questions (50 Physics + 50 Chemistry = 100 marks in 90 min; 50 Math = 100 marks in 90 min) = 200 total marks.',
        tentative: 'Exact 2027 exam dates (typically April–May 2027) and CAP counselling schedule — verify at cetcell.mahacet.org.'
      },
      overview: 'Maharashtra Health and Technical Common Entrance Test (MHT CET) is the state-level CBT conducted by the State Common Entrance Test Cell, Maharashtra for admission to B.E./B.Tech, B.Pharmacy, and Agriculture degree programs across Maharashtra’s premier government and autonomous colleges.',
      governingBody: 'State Common Entrance Test Cell, Government of Maharashtra',
      purpose: 'Admission to B.E./B.Tech (PCM group) and B.Pharm / Agriculture (PCB group) across COEP Technological University, VJTI Mumbai, ICT Mumbai, SPIT, PICT, VIT Pune, PCCOE, and 300+ Maharashtra colleges.',
      targetPrograms: 'B.E. / B.Tech (PCM Group) & B.Pharmacy / Pharm.D / B.Sc Agriculture (PCB Group)',
      coursesOffered: ['B.E. / B.Tech across Maharashtra Government, Autonomous & Private Colleges', 'B.Pharmacy & Pharm.D', 'B.Sc. (Hons) Agriculture & Allied Sciences'],
      participatingColleges: ['COEP Technological University Pune', 'VJTI Mumbai', 'ICT Mumbai (Institute of Chemical Technology)', 'SPIT Mumbai, PICT Pune, Walchand Sangli, VIT Pune, PCCOE Pune, Cummins College Pune'],
      eligibility: 'Indian nationals who passed/appearing Class 12 with minimum 45% aggregate in PCM/PCB (40% for Maharashtra reserved/EWS/PwD candidates). Maharashtra Domicile/Type A–E candidates get Maharashtra State quota; Outside Maharashtra (OMS) candidates are allotted All-India seats (primarily via JEE Main score).',
      eligibilityDetailed: {
        jeeMainQualification: 'Not required for Maharashtra State quota seats (though OMS candidates should also write JEE Main as All-India quota prioritizes JEE Main score).',
        ageRestrictions: 'No age limit.',
        class12Subjects: 'PCM group: Physics & Mathematics compulsory + Chemistry/Biotech/Biology/Technical Vocational. PCB group: Physics, Chemistry & Biology.',
        minPercentage: '45% aggregate in PCM/PCB (40% for reserved categories, EWS & PwD belonging to Maharashtra State).',
        categoryEligibility: 'Maharashtra State reservations (SC, ST, VJ/DT-NT, OBC, SEBC, EWS, Orphan, Defence, TFWS 5% supernumerary Tuition Fee Waiver Scheme for family income <= Rs. 8 Lakh).',
        attemptsLimit: 'No cap on number of attempts.',
        previousAdmissionRestriction: 'No restriction on reappearing.'
      },
      subjectWiseSyllabus: [
        { subject: 'Physics (50 Qs · 50 Marks)', summary: '20% selected Class 11 chapters + 80% complete Class 12 Maharashtra HSC syllabus.', chapters: [{ unit: 'Class 11 (20%) & Class 12 (80%)', topics: 'Class 11: Motion in a Plane, Laws of Motion, Gravitation, Thermal Properties, Sound, Optics, Electrostatics, Semiconductors. Class 12: Rotational Dynamics, Fluids, KTG & Radiation, Thermodynamics, Oscillations, Superposition of Waves, Wave Optics, Electrostatics, Current Electricity, Magnetic Fields & Materials, EMI, AC Circuits, Dual Nature, Structure of Atoms & Nuclei.' }] },
        { subject: 'Chemistry (50 Qs · 50 Marks)', summary: '20% Class 11 + 80% Class 12 Maharashtra State Board textbooks.', chapters: [{ unit: 'Class 11 & Class 12 Chemistry', topics: 'Class 11: Basic Concepts, Atomic Structure, Chemical Bonding, Redox, Elements of Groups 1 & 2, States of Matter, Adsorption, Hydrocarbons. Class 12: Solid State, Solutions, Ionic Equilibria, Thermodynamics, Electrochemistry, Kinetics, Group 16/17/18, Transition & Inner Transition, Coordination Compounds, Halogen Derivatives, Alcohols/Phenols/Ethers, Aldehydes/Ketones/Carboxylic Acids, Amines, Biomolecules, Polymers, Green Chemistry.' }] },
        { subject: 'Mathematics (50 Qs · 100 Marks — 2 Marks Each)', summary: 'Highest-weightage section (50% of total marks): 20% Class 11 + 80% Class 12 HSC syllabus.', chapters: [{ unit: 'Class 11 & Class 12 Math', topics: 'Class 11: Trigonometry II, Straight Line, Circle, Measures of Dispersion, Probability, Complex Numbers, Permutations & Combinations, Functions, Limits, Continuity. Class 12: Mathematical Logic, Matrices, Trigonometric Functions, Pair of Straight Lines, Vectors, Line & Plane, Linear Programming, Differentiation & Applications, Indefinite & Definite Integration, Differential Equations, Probability & Binomial Distribution.' }] }
      ],
      syllabus: 'Maharashtra State Board (HSC) Curriculum — 20% Class 11 selected chapters + 80% full Class 12 syllabus.',
      examPattern: '3-hour CBT split into two locked 90-minute sections: Section 1 Physics + Chemistry (100 Qs, 100 marks) -> auto-submits -> Section 2 Mathematics (50 Qs, 100 marks). Zero negative marking.',
      patternDetails: {
        papers: 'PCM Group (180 min) and/or PCB Group (180 min).',
        totalQuestions: '150 MCQs (PCM: 50 Physics + 50 Chemistry + 50 Math; PCB: 50 Physics + 50 Chemistry + 100 Biology).',
        totalMarks: '200 Marks (Math carries 2 marks per question; Physics, Chemistry & Biology carry 1 mark each).',
        duration: '3 Hours (90 min Physics+Chemistry locked, then 90 min Math/Biology).',
        questionTypes: ['4-Option Single-Correct MCQs'],
        markingScheme: '+1 mark per correct Physics/Chemistry/Biology question; +2 marks per correct Mathematics question; 0 negative marking.',
        negativeMarking: 'None (0 penalty for wrong answers).'
      },
      applicationProcess: ['Register at cetcell.mahacet.org.', 'Select PCM, PCB, or both groups and upload photo/ID.', 'Appear for CBT shift.', 'Register separately for CAP (Centralized Admission Process) counselling and verify documents at e-Scrutiny / Physical FC centers.'],
      requiredDocuments: ['Class 10 & 12 Marksheets', 'Maharashtra Domicile / Birth / Leaving Certificate (for MS Quota)', 'Caste Validity & Non-Creamy Layer / EWS / Income Certificate (for TFWS & MahaDBT scholarships)'],
      applicationFees: 'Previous-Year Reference: Rs. 1,000 (General/OMS) / Rs. 800 (Maharashtra Reserved/EWS/PwD) per group (verify 2027 fee on cetcell.mahacet.org).',
      datesNote: 'Tentative 2027 Cycle: Registration Jan–March 2027; Exam April–May 2027; Results June 2027; CAP Rounds July–August 2027.',
      admitCardInfo: 'Issued online on candidate login at cetcell.mahacet.org ~7–10 days before exam.',
      resultProcess: 'Multi-shift normalization converts raw scores into Percentile scores (0–100). State Merit Lists are published during CAP.',
      counsellingProcedure: '3 Centralized Admission Process (CAP) Rounds + Institute-Level Spot Rounds conducted by State CET Cell.',
      seatAllocationProcess: 'Merit-based allotment honoring Home University / Other-than-Home University, Category, Ladies (30%), TFWS, and EWS quotas.',
      preparationStrategy: ['Read Maharashtra State Board Class 12 HSC textbooks line-by-line (especially Chemistry & Physics theory).', 'Prioritize Mathematics (100 out of 200 marks — every correct Math question equals 2 Physics/Chem questions!).', 'Never leave a question blank since there is zero negative marking; manage the strict 90+90 minute split.'],
      recommendedResources: ['Maharashtra State Board HSC Class 11 & 12 Textbooks (eBalbharati)', 'MHT CET Official Past Shift Papers (2021–2026)', 'Target / Marvel / Triumph MHT CET MCQ books'],
      officialUrl: 'https://cetcell.mahacet.org/',
      secondaryLinks: [{ label: 'MahaDBT Scholarship Portal', url: 'https://mahadbt.maharashtra.gov.in/' }]
    },

    // =========================================================================
    // 7. CUET UG
    // =========================================================================
    {
      id: 'cuet-ug',
      name: 'CUET UG (Common University Entrance Test)',
      shortName: 'CUET UG',
      category: 'Multidisciplinary & Central Universities',
      level: 'National (Undergraduate)',
      lastVerified: LAST_VERIFIED,
      verificationStatus: {
        confirmed: 'Conducted by NTA as the unified entrance test for Central Universities (DU, BHU, JNU, Allahabad University, Jamia, etc.) and 250+ participating state/private universities; Class 12 NCERT syllabus only.',
        previousYear: '2026 NTA reforms: Up to 5 subjects selectable, standardized 60-minute duration per test paper, 50 compulsory questions per test (+5/-1 marking), CBT mode.',
        tentative: 'Exact 2027 exam dates (typically May 2027) and university-specific subject mappings — verify at cuet.nta.nic.in.'
      },
      overview: 'Common University Entrance Test (CUET UG) provides a single-window national entrance assessment for undergraduate B.A., B.Sc., B.Com., BBA, BMS, Integrated M.Sc., and B.Tech programs across Central Universities and 250+ institutions across India.',
      governingBody: 'National Testing Agency (NTA)',
      purpose: 'Standardize merit-based undergraduate admissions across Central, State, Deemed, and Private universities without relying purely on disparate Class 12 board percentage inflation.',
      targetPrograms: 'B.A. (Hons), B.Sc. (Hons) CS/Physics/Math/Economics, B.Com. (Hons), BMS/BBA-FIA, Integrated M.Sc. at DU, BHU, JNU, TISS, AUD, and 250+ universities',
      coursesOffered: ['B.Sc. (Hons) Computer Science, Mathematics, Physics, Statistics, Biotechnology', 'B.A. (Hons) Economics, Psychology, Political Science, English, History', 'B.Com. (Hons), BMS, BBA (FIA), B.Voc., Integrated 5-Year Degrees'],
      participatingColleges: ['University of Delhi (SRCC, St. Stephen’s, Hindu, Hansraj, Miranda House, LSR, SSCBS)', 'Banaras Hindu University (BHU)', 'Jawaharlal Nehru University (JNU)', 'University of Hyderabad, Allahabad University, Jamia Millia Islamia, TISS, Ambedkar University Delhi'],
      eligibility: 'Passed/appearing Class 12 (or equivalent) from a recognized board. Specific subject combinations are set by each target university (e.g., Delhi University requires choosing subjects studied in Class 12).',
      eligibilityDetailed: {
        jeeMainQualification: 'Not required.',
        ageRestrictions: 'No age limit for CUET UG (check target university’s specific age rules, if any).',
        class12Subjects: 'Varies by target degree. Crucial DU Rule: Candidates must appear in CUET only in those domain subjects that they have passed in Class 12.',
        minPercentage: 'Passing Class 12 (some universities specify 45%–50% minimum for specific honors programs).',
        categoryEligibility: 'Central reservation norms apply in Central Universities (EWS 10%, OBC-NCL 27%, SC 15%, ST 7.5%, PwBD 5%, plus CW/ECA/Sports quotas in DU).',
        attemptsLimit: 'No cap on number of attempts.',
        previousAdmissionRestriction: 'None (check individual university gap-year affidavit rules).'
      },
      subjectWiseSyllabus: [
        { subject: 'Section I — Languages (13 Languages)', summary: 'Reading comprehension (factual, literary, narrative), verbal ability, synonyms/antonyms, and vocabulary.', chapters: [{ unit: 'Language Skills', topics: '3 Reading Passages, Rearranging parts, Choosing correct word, Idioms & Phrases, Vocabulary.' }] },
        { subject: 'Section II — Domain Subjects (23 Subjects)', summary: 'Strictly Class 12 NCERT curriculum ONLY (unlike JEE/NEET, Class 11 chapters are excluded).', chapters: [{ unit: 'Popular Domains', topics: 'Mathematics/Applied Math, Computer Science/IP, Physics, Chemistry, Biology, Economics, Accountancy, Business Studies, Political Science, History, Psychology, Sociology, Legal Studies.' }] },
        { subject: 'Section III — General Aptitude Test (GAT)', summary: 'Required for BMS, BBA, Integrated programs, and select universities (e.g., BHU, SSCBS).', chapters: [{ unit: 'General Aptitude', topics: 'General Knowledge & Current Affairs, Numerical Ability (Class 8–10 arithmetic/mensuration), Quantitative Reasoning, Logical & Analytical Reasoning.' }] }
      ],
      syllabus: 'Strictly NCERT Class 12 textbook syllabus for all 23 Domain subjects + Language Comprehension + General Aptitude Test.',
      examPattern: 'Computer-Based Test (CBT). Up to 5 subjects maximum (Language + Domain Subjects + General Aptitude Test). 60 minutes per subject, 50 compulsory questions, 250 marks per paper.',
      patternDetails: {
        papers: 'Modular subject tests (choose up to 5 test papers matching target university rules).',
        totalQuestions: '50 compulsory questions per test paper (updated NTA pattern — confirm 2027 bulletin).',
        totalMarks: '250 Marks per paper (e.g., 1,000 marks for 4-subject DU combination).',
        duration: '60 Minutes per test paper.',
        questionTypes: ['Single-Correct MCQs'],
        markingScheme: '+5 marks for every correct answer; -1 mark for every incorrect answer; 0 for unattempted.',
        negativeMarking: 'Yes: -1 mark per incorrect answer.'
      },
      applicationProcess: ['Check exact subject combinations required by your target universities (e.g., DU Bulletin of Information) BEFORE filling the form.', 'Register on cuet.nta.nic.in and select up to 5 subjects.', 'Appear for CBT shifts in May.', 'IMPORTANT: After CUET results, apply separately to each university’s counselling portal (e.g., DU CSAS, BHU CAP).'],
      requiredDocuments: ['Class 10 & 12 Marksheets', 'Valid Photo ID', 'Category / EWS / OBC-NCL (Central list, issued post-April 1) / PwBD certificate'],
      applicationFees: 'Previous-Year Reference (up to 3 subjects): General Rs. 1,000; OBC-NCL/EWS Rs. 900; SC/ST/PwBD Rs. 800 (+ Rs. 350–400 per additional subject — verify 2027 fee table).',
      datesNote: 'Tentative 2027 Cycle: Registration Feb–March 2027; Exam May 2027; Results June–July 2027; University Counselling (DU CSAS / BHU) July–August 2027.',
      admitCardInfo: 'City intimation & admit cards published subject-wise at cuet.nta.nic.in.',
      resultProcess: 'NTA declares normalized scores & percentiles per subject. NTA does NOT conduct counselling.',
      counsellingProcedure: 'Decentralized — students must register separately on each participating university’s admission portal (e.g., admission.uod.ac.in for Delhi University CSAS).',
      seatAllocationProcess: 'Each university computes program-specific merit scores using its required subject combination and runs multi-round seat allocations.',
      preparationStrategy: ['Master Class 12 NCERT line-by-line (including boxes, graphs, and footnotes — CUET asks direct conceptual NCERT lines).', 'Practice high-accuracy timed 60-minute mocks — with +5/-1, accuracy matters enormously for top DU North Campus colleges.', 'Double-check every university’s subject-mapping rules before submitting your form.'],
      recommendedResources: ['Class 12 NCERT Textbooks (Primary & Most Important)', 'CUET UG Official Past Papers & NTA Mock Portal', 'Delhi University Bulletin of Information'],
      officialUrl: 'https://cuet.nta.nic.in/',
      secondaryLinks: [{ label: 'Delhi University Admissions (CSAS)', url: 'https://admission.uod.ac.in/' }, { label: 'BHU Admission Portal', url: 'https://www.bhu.ac.in/' }]
    },

    // =========================================================================
    // 8. NEET UG
    // =========================================================================
    {
      id: 'neet-ug',
      name: 'NEET UG (National Eligibility cum Entrance Test)',
      shortName: 'NEET UG',
      category: 'Medicine & Healthcare',
      level: 'National (Undergraduate)',
      lastVerified: LAST_VERIFIED,
      verificationStatus: {
        confirmed: 'Single mandatory national medical entrance test conducted by NTA in pen-and-paper (OMR) mode for MBBS, BDS, AYUSH (BAMS/BHMS/BUMS/BSMS), BVSc & AH, and B.Sc. Nursing across AIIMS, JIPMER, AFMC, and all Indian medical colleges.',
        previousYear: '2026 pattern: 180 compulsory questions (45 Physics + 45 Chemistry + 90 Biology), 720 total marks, 180 minutes (3 hours), +4/-1 marking (Section B optional questions removed in pre-COVID restoration).',
        tentative: 'Exact 2027 exam date (traditionally First Sunday of May) — confirm at neet.nta.nic.in.'
      },
      overview: 'National Eligibility cum Entrance Test (Undergraduate) is India’s sole entrance exam for all undergraduate medical and dental seats — including AIIMS, JIPMER, Armed Forces Medical College (AFMC), central/state government medical colleges, and private/deemed medical universities.',
      governingBody: 'National Testing Agency (NTA) under National Medical Commission (NMC) guidelines',
      purpose: 'Uniform merit-based selection for MBBS, BDS, AYUSH, BVSc & AH, and B.Sc. Nursing admissions nationwide (and mandatory qualification for Indian students pursuing MBBS abroad).',
      targetPrograms: 'MBBS (AIIMS, JIPMER, Government & Private Medical Colleges), BDS, BAMS, BHMS, BUMS, BSMS, BVSc & AH, B.Sc. Nursing',
      coursesOffered: ['MBBS (5.5 Years incl. 1-year internship)', 'BDS (5 Years)', 'AYUSH Degrees (BAMS, BHMS, BUMS, BSMS)', 'BVSc & AH (Veterinary Science)', 'B.Sc. (Hons) Nursing (AIIMS/MNS/Participating Institutes)'],
      participatingColleges: ['All 20 AIIMS Campuses (AIIMS New Delhi, Jodhpur, Bhubaneswar, Bhopal, Rishikesh, etc.)', 'JIPMER Puducherry & Karaikal', 'Maulana Azad Medical College (MAMC), VMMC, UCMS, Lady Hardinge, AFMC Pune, KGMU, KEM Mumbai, CMC Vellore, and all State Government & Deemed Medical Colleges'],
      eligibility: 'Minimum age 17 years on or before December 31 of the admission year; no upper age limit. Passed Class 12 with Physics, Chemistry, Biology/Biotechnology, and English individually with minimum 50% PCB aggregate (40% SC/ST/OBC-NCL; 45% General-PwD).',
      eligibilityDetailed: {
        jeeMainQualification: 'Not applicable.',
        ageRestrictions: 'Minimum 17 years by December 31 of the admission year. No upper age limit (per NMC rules).',
        class12Subjects: 'Physics, Chemistry, Biology/Biotechnology, and English as core/additional subjects (NMC allows eligible PCM students who pass Biology/Biotech as an additional subject from recognized boards — verify current NMC circular).',
        minPercentage: '50% aggregate in Physics, Chemistry, and Biology combined (General); 45% (General-PwBD); 40% (SC/ST/OBC-NCL).',
        categoryEligibility: '15% All-India Quota (AIQ) + 100% AIIMS/JIPMER/Deemed/Central Universities via MCC; 85% State Quota seats via respective State Counselling Authorities with state domicile & reservation rules.',
        attemptsLimit: 'No limit on the number of attempts.',
        previousAdmissionRestriction: 'None (check state bond/resignation penalties if vacating an already joined medical seat).'
      },
      subjectWiseSyllabus: [
        { subject: 'Biology — Botany & Zoology (90 Qs · 360 Marks)', summary: '50% of the entire NEET score — strictly NMC rationalized NCERT Class 11 & 12 Biology.', chapters: [{ unit: 'Class 11 Biology', topics: 'Diversity in Living World, Structural Organization in Plants & Animals, Cell Structure & Function, Plant Physiology (Photosynthesis, Respiration, Plant Growth), Human Physiology (Breathing, Body Fluids, Excretion, Locomotion, Neural Control, Chemical Coordination).' }, { unit: 'Class 12 Biology', topics: 'Sexual Reproduction in Flowering Plants, Human Reproduction, Reproductive Health, Principles of Inheritance & Molecular Basis of Inheritance, Evolution, Human Health & Disease, Microbes in Human Welfare, Biotechnology Principles & Applications, Organisms & Populations, Ecosystem, Biodiversity & Conservation.' }] },
        { subject: 'Chemistry (45 Qs · 180 Marks)', summary: 'NMC rationalized NCERT Class 11 & 12 Physical, Inorganic & Organic Chemistry.', chapters: [{ unit: 'Chemistry Core', topics: 'Basic Concepts, Atomic Structure, Bonding, Thermodynamics, Solutions, Equilibrium, Redox & Electrochemistry, Kinetics; Periodic Table, p-Block, d/f-Block, Coordination Compounds; GOC, Hydrocarbons, Haloalkanes, Alcohols/Phenols/Ethers, Aldehydes/Ketones/Acids, Amines, Biomolecules, Practical Chemistry.' }] },
        { subject: 'Physics (45 Qs · 180 Marks)', summary: 'Conceptual & numerical Class 11 & 12 Physics with experimental skills.', chapters: [{ unit: 'Physics Core', topics: 'Kinematics, Laws of Motion, Work/Energy/Power, Rotational Motion, Gravitation, Properties of Solids & Liquids, Thermodynamics, KTG, Oscillations & Waves, Electrostatics, Current Electricity, Magnetism, EMI & AC, EM Waves, Optics, Dual Nature, Atoms & Nuclei, Electronic Devices & Experimental Skills.' }] }
      ],
      syllabus: 'NMC-notified rationalized NCERT Class 11 & 12 Biology (50% weightage), Chemistry (25%), and Physics (25%).',
      examPattern: 'Offline Pen-and-Paper (OMR sheet) test in 13 languages. 180 compulsory MCQs (90 Biology + 45 Chemistry + 45 Physics), 720 marks, 3 hours (180 minutes).',
      patternDetails: {
        papers: 'Single offline OMR test (180 minutes).',
        totalQuestions: '180 Compulsory MCQs (45 Physics + 45 Chemistry + 90 Biology).',
        totalMarks: '720 Marks.',
        duration: '3 Hours (180 minutes; extra compensatory time for PwBD).',
        questionTypes: ['4-Option Single-Correct MCQs (including Assertion-Reason & Statement I/II questions)'],
        markingScheme: '+4 marks for correct answer; -1 mark for incorrect answer; 0 for unattempted.',
        negativeMarking: 'Yes: -1 mark per wrong answer.'
      },
      applicationProcess: ['Register on neet.nta.nic.in with APAAR/Aadhaar verification.', 'Fill academic details, select exam medium & 4 exam cities, upload live photo, postcard photo, left & right thumb/finger impressions, and signature.', 'Pay fee online and save confirmation page.', 'Post-result, register for MCC (15% AIQ + AIIMS/JIPMER/Deemed) and State Medical Counselling (85% State Quota).'],
      requiredDocuments: ['Class 10 & 12 Marksheets & Pass Certificate', 'NEET Admit Card & Scorecard', 'Passport & Postcard-size Photographs', 'Valid Photo ID, Domicile Certificate (for 85% State Quota), Category/EWS/PwBD Certificates'],
      applicationFees: 'Previous-Year Reference (India): General Rs. 1,700; General-EWS / OBC-NCL Rs. 1,600; SC/ST/PwBD/Third Gender Rs. 1,000 (confirm 2027 fee table on neet.nta.nic.in).',
      datesNote: 'Tentative 2027 Cycle: Registration typically Feb–March 2027; Exam traditionally first Sunday of May 2027; Results June 2027; MCC & State Counselling July–October 2027.',
      admitCardInfo: 'Released at neet.nta.nic.in ~3–5 days before exam; paste passport & postcard photos as instructed.',
      resultProcess: 'NTA publishes OMR scan, provisional key, final answer key, raw score out of 720, percentile, All-India Rank (AIR), and qualifying cutoffs (50th percentile General / 40th percentile SC/ST/OBC).',
      counsellingProcedure: 'MCC (mcc.nic.in) handles 15% AIQ, 100% AIIMS/JIPMER/BHU/AMU/ESIC/Deemed Universities across 3 rounds + Stray Vacancy; respective State DME/CET Cells handle 85% State Government & Private seats; AACCC handles AYUSH.',
      seatAllocationProcess: 'Rank-based online choice filling & locking across MCC and State counselling portals.',
      preparationStrategy: ['Read NCERT Biology Class 11 & 12 cover-to-cover at least 6–8 times — including every diagram label, table, and scientist summary.', 'Practice OMR bubbling under 3-hour timed tests to avoid bubbling shifts and improve speed (~1 minute per question).', 'Treat Physics as the rank-decider: build clean formula sheets and solve 15+ years of NEET & JEE Main Physics PYQs.'],
      recommendedResources: ['NCERT Class 11 & 12 Biology, Chemistry & Physics (Non-Negotiable Core)', 'NCERT Exemplar Problems', 'Official NEET Previous Year Question Papers (2016–2026)'],
      officialUrl: 'https://neet.nta.nic.in/',
      secondaryLinks: [{ label: 'MCC Medical Counselling Portal', url: 'https://mcc.nic.in/' }, { label: 'National Medical Commission (NMC)', url: 'https://www.nmc.org.in/' }]
    },

    // =========================================================================
    // 9. IISER APTITUDE TEST (IAT)
    // =========================================================================
    {
      id: 'iiser-iat',
      name: 'IISER Aptitude Test (IAT)',
      shortName: 'IISER IAT',
      category: 'Pure Sciences & Research',
      level: 'National (Undergraduate)',
      lastVerified: LAST_VERIFIED,
      verificationStatus: {
        confirmed: 'Sole national gateway for BS-MS Dual Degree and BS programs across all 7 IISERs, and also accepted by IISc Bengaluru (B.S. Research) & IIT Madras (BS Medical Sciences & Engineering).',
        previousYear: '2026 pattern: 60 MCQs (15 Physics, 15 Chemistry, 15 Math, 15 Biology), 240 total marks, 3 hours, +4/-1 marking. All 4 sections can be attempted regardless of PCM/PCB stream.',
        tentative: 'Exact 2027 registration (typically March–May) and test date (May/June 2027) — confirm at iiseradmission.in.'
      },
      overview: 'IISER Aptitude Test (IAT) is India’s premier national science research entrance examination for admission to the 5-year BS-MS Dual Degree and 4-year BS programs at the 7 Indian Institutes of Science Education and Research (IISERs), IISc Bengaluru (B.S. Research), and IIT Madras (BS Medical Sciences & Engineering).',
      governingBody: 'Joint Admissions Committee (JAC) of the 7 IISERs',
      purpose: 'Identify students with strong scientific reasoning and research curiosity across Physics, Chemistry, Mathematics, and Biology.',
      targetPrograms: '5-Year BS-MS Dual Degree (IISER Pune, Kolkata, Mohali, Bhopal, Thiruvananthapuram, Tirupati, Berhampur), 4-Year B.S. Engineering Sciences & Economics (IISER Bhopal), IISc B.S. Research',
      coursesOffered: ['5-Year BS-MS Dual Degree in Physics, Chemistry, Mathematics, Biology, Earth & Climate Sciences', '4-Year BS in Engineering Sciences & Economic Sciences (IISER Bhopal)', 'IISc Bengaluru 4-Year B.S. (Research) & IIT Madras BS Medical Sciences (separate applications using IAT score)'],
      participatingColleges: ['IISER Pune', 'IISER Kolkata', 'IISER Mohali', 'IISER Bhopal', 'IISER Thiruvananthapuram', 'IISER Tirupati', 'IISER Berhampur', 'IISc Bengaluru (via iisc.ac.in)', 'IIT Madras (BS Medical Sciences)'],
      eligibility: 'Passed Class 12 (or equivalent) in the Science stream with at least 3 of Physics, Chemistry, Mathematics, and Biology, achieving minimum 60% aggregate marks (55% for SC/ST/PwD).',
      eligibilityDetailed: {
        jeeMainQualification: 'Not required (IAT is now the primary/sole IISER admission channel).',
        ageRestrictions: 'Check 2027 brochure — eligibility is typically governed by Class 12 passing year (current year and 2 preceding years).',
        class12Subjects: 'Science stream with at least 3 subjects among Physics, Chemistry, Mathematics, and Biology.',
        minPercentage: '60% aggregate marks in Class 12 (55% for SC, ST, and PwD candidates).',
        categoryEligibility: 'Central reservation norms (GEN-EWS 10%, OBC-NCL 27%, SC 15%, ST 7.5%, PwD 5%, Kashmiri Migrant).',
        attemptsLimit: 'Typically eligible for 3 years from Class 12 passing year (verify 2027 brochure).',
        previousAdmissionRestriction: 'Candidates already admitted to an IISER earlier should verify withdrawal/re-admission rules in the brochure.'
      },
      subjectWiseSyllabus: [
        { subject: 'Physics (15 Qs)', summary: 'Conceptual Class 11 & 12 NCERT Physics testing scientific reasoning over brute-force calculations.', chapters: [{ unit: 'Physics', topics: 'Mechanics, Gravitation, Fluids, Thermodynamics, Waves, Electrostatics, Magnetism, EMI, Optics, Modern Physics & Semiconductors.' }] },
        { subject: 'Chemistry (15 Qs)', summary: 'Class 11 & 12 NCERT Physical, Inorganic & Organic Chemistry.', chapters: [{ unit: 'Chemistry', topics: 'Atomic Structure, Bonding, Thermodynamics, Equilibrium, Electrochemistry, Kinetics, Periodic Table, Coordination Compounds, Organic Mechanisms & Biomolecules.' }] },
        { subject: 'Mathematics (15 Qs)', summary: 'Class 11 & 12 NCERT Algebra, Calculus, Coordinate Geometry, Vectors & Probability.', chapters: [{ unit: 'Mathematics', topics: 'Sets & Functions, Complex Numbers, Sequences, Matrices, Determinants, Limits & Continuity, Differentiation, Integration, Differential Equations, Vectors, 3D Geometry, Probability.' }] },
        { subject: 'Biology (15 Qs)', summary: 'Class 11 & 12 NCERT Biology — PCM students can learn high-yield NCERT Biology chapters for a huge rank boost!', chapters: [{ unit: 'Biology', topics: 'Cell Biology, Genetics & Evolution, Biotechnology, Human & Plant Physiology, Ecology & Environment.' }] }
      ],
      syllabus: 'Class 11 & 12 NCERT Physics, Chemistry, Mathematics, and Biology (all 4 sections included).',
      examPattern: '3-hour CBT with 60 MCQs (15 Physics + 15 Chemistry + 15 Mathematics + 15 Biology) = 240 marks. No compulsion to attempt all 4 sections, but all 4 count toward total score.',
      patternDetails: {
        papers: 'Single 3-hour CBT.',
        totalQuestions: '60 MCQs (15 per subject across PCMB).',
        totalMarks: '240 Marks.',
        duration: '3 Hours (180 minutes).',
        questionTypes: ['Single-Correct MCQs'],
        markingScheme: '+4 marks for correct answer; -1 mark for incorrect answer; 0 for unattempted.',
        negativeMarking: 'Yes: -1 mark per incorrect response.'
      },
      applicationProcess: ['Apply online at iiseradmission.in.', 'Note: To be considered for IISc Bengaluru or IIT Madras via IAT, you MUST also fill their separate institutional portals before their respective deadlines.', 'Appear for CBT and fill IISER preference order after results.'],
      requiredDocuments: ['Class 10 & 12 Marksheets', 'Valid Photo ID', 'Central-format Category / EWS / OBC-NCL / PwD certificates'],
      applicationFees: 'Previous-Year Reference: Rs. 2,000 (General/EWS/OBC-NCL) / Rs. 1,000 (SC/ST/PwD/KM) — verify 2027 fee at iiseradmission.in.',
      datesNote: 'Tentative 2027 Cycle: Registration March–May 2027; Exam May/June 2027; Counselling Rounds July–September 2027.',
      admitCardInfo: 'Downloadable from iiseradmission.in candidate dashboard ~10 days prior.',
      resultProcess: 'CRL & Category ranks published in June; multiple online allocation rounds with Freeze/Float choices.',
      counsellingProcedure: 'Centralized online IISER JAC Counselling across 6–10 rounds depending on vacancies.',
      seatAllocationProcess: 'Rank-based allotment across all 7 IISERs + IISER Bhopal BS Engineering/Economics programs.',
      preparationStrategy: ['Master NCERT across your 3 strong subjects first (aim for 40+/45 questions).', 'If you are PCM, study high-yield NCERT Class 12 Biology (Genetics, Biotech, Ecology) — gaining even 20–30 extra marks dramatically boosts your IISER Pune/Kolkata/IISc chances!', 'Practice official past IAT papers (2017–2026) from iiseradmission.in.'],
      recommendedResources: ['Official IAT Past Question Papers & Mock Test (iiseradmission.in)', 'NCERT Class 11 & 12 PCMB Textbooks', 'SciAstra / KVPY Previous Papers for conceptual science reasoning'],
      officialUrl: 'https://iiseradmission.in/',
      secondaryLinks: [{ label: 'IISc Bengaluru UG Admissions', url: 'https://bs-ug.iisc.ac.in/' }]
    },

    // =========================================================================
    // 10. NEST
    // =========================================================================
    {
      id: 'nest',
      name: 'NEST (National Entrance Screening Test)',
      shortName: 'NEST',
      category: 'Pure Sciences & Research',
      level: 'National (Undergraduate)',
      lastVerified: LAST_VERIFIED,
      verificationStatus: {
        confirmed: 'Conducted jointly by NISER Bhubaneswar and UM-DAE CEBS Mumbai for 5-Year Integrated M.Sc. programs in Basic Sciences; best 3 of 4 subject scores counted.',
        previousYear: '2026 pattern: 4 sections (Physics, Chemistry, Mathematics, Biology) with 20 questions each (60 marks/section); best 3 sections = 180 total marks; SMAS (Section-wise Minimum Admissible Score) applies.',
        tentative: 'Exact 2027 registration (Feb–May) and exam date (June 2027) — confirm at nestexam.in.'
      },
      overview: 'National Entrance Screening Test (NEST) is a highly respected national research entrance exam for admission to the 5-year Integrated M.Sc. programs in Biology, Chemistry, Mathematics, and Physics at NISER Bhubaneswar and UM-DAE CEBS Mumbai (supported by the Department of Atomic Energy, Government of India).',
      governingBody: 'NISER Bhubaneswar & UM-DAE CEBS Mumbai (Department of Atomic Energy)',
      purpose: 'Select future pure-science researchers with generous DISHA fellowships (Rs. 60,000/year + Rs. 20,000 summer internship grant, subject to CGPA rules) and direct BARC interview pathways.',
      targetPrograms: '5-Year Integrated M.Sc. in Physics, Chemistry, Mathematics, and Biology at NISER & UM-DAE CEBS',
      coursesOffered: ['5-Year Integrated M.Sc. in Biological Sciences, Chemical Sciences, Mathematical Sciences, and Physical Sciences (with minors in Computer Science/Earth Sciences)'],
      participatingColleges: ['National Institute of Science Education and Research (NISER), Bhubaneswar', 'University of Mumbai – Department of Atomic Energy Centre for Excellence in Basic Sciences (UM-DAE CEBS), Mumbai'],
      eligibility: 'Passed Class 12 in Science stream in the current or 2 preceding years with at least 60% aggregate marks (55% for SC/ST/Divyangjan). No upper age limit.',
      eligibilityDetailed: {
        jeeMainQualification: 'Not required.',
        ageRestrictions: 'No upper age limit (per updated NEST rules; confirm 2027 brochure).',
        class12Subjects: 'Science stream (PCM / PCB / PCMB).',
        minPercentage: '60% aggregate in Class 12 (55% for SC, ST, and Divyangjan).',
        categoryEligibility: 'Central reservation norms (OBC-NCL, SC, ST, Divyangjan, Supernumerary J&K).',
        attemptsLimit: 'Based on Class 12 passing year window (typically 3 consecutive years).',
        previousAdmissionRestriction: 'Check NISER/CEBS brochure for prior enrollment rules.'
      },
      subjectWiseSyllabus: [
        { subject: 'Physics, Chemistry, Mathematics & Biology (4 Sections)', summary: 'Rationalized NCERT Class 11 & 12 syllabus tested at deep conceptual and research-reasoning depth (similar to JEE Advanced/KVPY).', chapters: [{ unit: 'Evaluation Rule', topics: 'Students can attempt all 4 sections, and the BEST 3 section scores are summed for merit ranking (out of 180/200 marks depending on year). You MUST clear Section-wise Minimum Admissible Score (SMAS) in at least 3 sections.' }] }
      ],
      syllabus: 'Class 11 & 12 NCERT Physics, Chemistry, Mathematics, and Biology tested at conceptual/analytical depth.',
      examPattern: '3 hours 30 minutes CBT with 4 subject sections (Physics, Chemistry, Math, Biology). Merit calculated from best 3 sections + mandatory SMAS (Section-wise Minimum Admissible Score) & MAP (Minimum Admissible Percentile).',
      patternDetails: {
        papers: 'Single 3.5-hour CBT.',
        totalQuestions: '80 MCQs total (20 per subject); best 3 sections (60 Qs) counted for final merit score.',
        totalMarks: '180 Marks (best 3 sections × 60 marks each; verify exact per-question marks in 2027 brochure).',
        duration: '3 Hours 30 Minutes (210 minutes).',
        questionTypes: ['Single-Correct MCQs (+3 / -1 in recent pattern)'],
        markingScheme: '+3 for correct answer, -1 for wrong answer, 0 for unattempted (verify 2027 brochure for any multiple-correct changes).',
        negativeMarking: 'Yes: -1 mark per wrong MCQ.'
      },
      applicationProcess: ['Register online at nestexam.in.', 'Choose test cities, upload documents, pay fee.', 'Appear for CBT and participate in separate NISER & UM-DAE CEBS counselling invitations based on merit rank.'],
      requiredDocuments: ['Class 10 & 12 Marksheets', 'NEST Scorecard & Admit Card', 'Valid Photo ID & Category Certificate'],
      applicationFees: 'Previous-Year Reference: Rs. 1,400 (General/OBC Male) / Rs. 700 (Female, SC, ST, Divyangjan) — verify 2027 fee at nestexam.in.',
      datesNote: 'Tentative 2027 Cycle: Registration Feb–May 2027; Exam June 2027; Results July 2027; Admission Counselling July–August 2027.',
      admitCardInfo: 'Downloadable from nestexam.in ~2 weeks before exam.',
      resultProcess: 'Separate merit lists generated for NISER and CEBS after applying SMAS and MAP cutoffs.',
      counsellingProcedure: 'Online Expression of Interest (EoI) followed by in-person/online admission rounds at NISER Bhubaneswar and UM-DAE CEBS Mumbai.',
      seatAllocationProcess: 'Merit-rank order subject to clearing SMAS & MAP cutoffs.',
      preparationStrategy: ['Focus intensely on your strongest 3 subjects (PCM or PCB) since only the best 3 count.', 'Practice conceptual multi-step reasoning from official past NEST papers (freely available on nestexam.in).', 'Avoid reckless guessing to safeguard your SMAS cutoff in each section.'],
      recommendedResources: ['Official NEST Past Year Papers (2007–2026 on nestexam.in)', 'NCERT Class 11 & 12 Textbooks', 'H.C. Verma & JEE Advanced conceptual drills'],
      officialUrl: 'https://www.nestexam.in/',
      secondaryLinks: [{ label: 'NISER Bhubaneswar', url: 'https://www.niser.ac.in/' }, { label: 'UM-DAE CEBS Mumbai', url: 'https://www.cbs.ac.in/' }]
    },

    // =========================================================================
    // 11. UCEED
    // =========================================================================
    {
      id: 'uceed',
      name: 'UCEED (Undergraduate Common Entrance Exam for Design)',
      shortName: 'UCEED',
      category: 'Design & Architecture',
      level: 'National (Undergraduate)',
      lastVerified: LAST_VERIFIED,
      verificationStatus: {
        confirmed: 'Conducted by IIT Bombay for B.Des admissions at IIT Bombay, IIT Delhi, IIT Guwahati, IIT Hyderabad, IIT Roorkee, IIT Indore, and IIITDM Jabalpur; Part A (CBT, 2 hours, 200 marks) + Part B (Sketching & Design Aptitude, 1 hour, 100 marks).',
        previousYear: '2026 structure: Part A (NAT + MSQ + MCQ, 57 questions, 200 marks) + Part B (2 questions: Drawing 50 marks + Design Aptitude 50 marks, 100 marks) = 300 total marks.',
        tentative: 'Exact 2027 exam Sunday (traditionally mid-January 2027) — confirm at uceed.iitb.ac.in.'
      },
      overview: 'Undergraduate Common Entrance Examination for Design (UCEED) is conducted by IIT Bombay under the UCEED-CEED Implementation Committee for admission to Bachelor of Design (B.Des) programs at participating IITs, IIITDM Jabalpur, and 30+ result-sharing design universities.',
      governingBody: 'IIT Bombay (on behalf of UCEED-CEED Implementation Committee)',
      purpose: 'Evaluate visualization, spatial reasoning, observation, environmental/social awareness, analytical logic, and freehand sketching/design problem-solving for undergraduate design programs.',
      targetPrograms: '4-Year Bachelor of Design (B.Des) at IIT Bombay (IDC), IIT Delhi, IIT Guwahati, IIT Hyderabad, IIT Roorkee, IIT Indore, IIITDM Jabalpur & Result-Sharing Institutes',
      coursesOffered: ['B.Des (Industrial Design, Communication Design, Interaction/UX Design, Animation, Mobility & Product Design)'],
      participatingColleges: ['IIT Bombay (IDC School of Design)', 'IIT Delhi (Dept. of Design)', 'IIT Guwahati (Dept. of Design)', 'IIT Hyderabad', 'IIT Roorkee', 'IIT Indore', 'IIITDM Jabalpur', '30+ Result-Sharing Private/State Universities (CEPT, Shiv Nadar, FLAME, Symbiosis, BITS Design School, etc.)'],
      eligibility: 'Passed/appearing Class 12 in ANY stream (Science, Commerce, Arts/Humanities). Note: IIT Guwahati & IIITDM Jabalpur may have specific stream/math clauses — verify institute-wise rules in brochure. Maximum 2 attempts in consecutive years.',
      eligibilityDetailed: {
        jeeMainQualification: 'Not required.',
        ageRestrictions: 'Age limit applies (generally born on or after October 1 of the reference year; 5-year relaxation for SC/ST/PwD — confirm exact date in 2027 brochure).',
        class12Subjects: 'Open to ALL streams (Science, Commerce, Arts & Humanities) for IIT Bombay, Delhi, Hyderabad, Roorkee, Indore; verify IIT Guwahati/IIITDM Jabalpur stream specifics.',
        minPercentage: 'Pass in Class 12 board exam.',
        categoryEligibility: 'Central reservation (GEN-EWS 10%, OBC-NCL 27%, SC 15%, ST 7.5%, PwD 5% horizontal).',
        attemptsLimit: 'Maximum 2 attempts in consecutive years.',
        previousAdmissionRestriction: 'Check B.Des joint admission brochure.'
      },
      subjectWiseSyllabus: [
        { subject: 'Part A — Computer-Based Aptitude (200 Marks · 2 Hours)', summary: 'Tests visual-spatial reasoning, observation, design sensitivity, and quantitative logic.', chapters: [{ unit: 'Part A Topics', topics: 'Visualization & Spatial Ability (2D/3D rotations, unfolding, isometric views); Practical & Scientific Knowledge; Observation & Design Sensitivity (spotting hidden patterns, visual anomalies, typography, Indian art/craft/architecture); Environment & Society; Analytical & Logical Reasoning; Language Comprehension.' }] },
        { subject: 'Part B — Pen-and-Paper Drawing & Design Aptitude (100 Marks · 1 Hour)', summary: 'Evaluated ONLY if the candidate clears the Part A cutoff.', chapters: [{ unit: 'Part B Question 1 — Drawing (50 Marks)', topics: 'Perspective sketching (1-point/2-point/3-point), human figure proportions, product rendering, light/shadow, composition & storytelling.' }, { unit: 'Part B Question 2 — Design Aptitude (50 Marks)', topics: 'User-centered problem identification, conceptual ideation, ergonomics, functionality & visual communication of a practical design solution.' }] }
      ],
      syllabus: 'Visualization & Spatial Ability, Observation & Design Sensitivity, Analytical Logic, Indian Heritage/Art, Freehand Perspective Sketching & Design Problem Solving.',
      examPattern: '3-hour hybrid exam: Part A (2 hours CBT, 57 questions, 200 marks) + Part B (1 hour pen-and-paper drawing & design aptitude on physical booklet, 2 questions, 100 marks) = 300 total marks.',
      patternDetails: {
        papers: 'Single 3-hour session split into Part A (CBT) and Part B (Offline Sketching).',
        totalQuestions: '59 Questions (Part A: 14 NAT + 15 MSQ + 28 MCQ; Part B: 2 Subjective Sketching/Design questions).',
        totalMarks: '300 Marks (Part A: 200 + Part B: 100).',
        duration: '3 Hours (2 Hours Part A + 1 Hour Part B).',
        questionTypes: ['NAT (+4 / 0)', 'MSQ with partial marking (+4/+3/+2/+1 / -1)', 'MCQ (+3 / -0.71)', 'Hand-Drawn Sketching & Design Aptitude (50 + 50 marks)'],
        markingScheme: 'Part A NAT: +4/0; MSQ: +4 full, partial marking if no wrong choice, -1 for wrong option; MCQ: +3/-0.71. Part B evaluated manually by IIT faculty only for Part A shortlisted candidates.',
        negativeMarking: 'Yes in Part A MSQ (-1) and MCQ (-0.71); none in NAT or Part B.'
      },
      applicationProcess: ['Register at uceed.iitb.ac.in (usually October–November).', 'Appear for UCEED in January.', 'After March results, submit separate Common B.Des Application Form on uceed.iitb.ac.in for IIT seat allocation rounds.'],
      requiredDocuments: ['Class 10 & 12 Certificates', 'Valid Photo ID', 'Category / PwD Certificates in IIT format'],
      applicationFees: 'Previous-Year Reference: Rs. 4,000 (General/OBC/EWS Male) / Rs. 2,000 (Female, SC, ST, PwD) — verify 2027 fee on uceed.iitb.ac.in.',
      datesNote: 'Tentative 2027 Cycle: Registration Oct–Nov 2026; Exam mid-January 2027; Results March 2027; B.Des Seat Allotment Rounds April–July 2027.',
      admitCardInfo: 'Downloadable in early January at uceed.iitb.ac.in.',
      resultProcess: 'Part A cutoff determines who gets Part B evaluated; Final Rank = Part A + Part B combined score.',
      counsellingProcedure: 'Joint B.Des Seat Allocation conducted by IIT Bombay across 5 online rounds.',
      seatAllocationProcess: 'Merit-rank order across participating IITs & IIITDM Jabalpur; result-sharing colleges run independent admissions using UCEED scores.',
      preparationStrategy: ['Solve every official UCEED paper from 2015–2026 (freely available on uceed.iitb.ac.in) — pattern familiarity is critical.', 'Practice daily 30-minute perspective sketching (human figures in real Indian scenes, product cutaways, shadows) for Part B.', 'Develop design observation: study typography, classic Indian handicrafts, architecture, and everyday ergonomics.'],
      recommendedResources: ['Official UCEED Past Papers & Answer Keys (uceed.iitb.ac.in)', 'Perspective Made Easy (Ernest Norling) & Sketching basics', 'Design of Everyday Things (Don Norman) for design aptitude thinking'],
      officialUrl: 'https://www.uceed.iitb.ac.in/',
      secondaryLinks: [{ label: 'IDC School of Design, IIT Bombay', url: 'https://www.idc.iitb.ac.in/' }]
    },

    // =========================================================================
    // 12. NID DAT
    // =========================================================================
    {
      id: 'nid-dat',
      name: 'NID DAT (Design Aptitude Test)',
      shortName: 'NID DAT',
      category: 'Design & Architecture',
      level: 'National (Undergraduate & Postgraduate)',
      lastVerified: LAST_VERIFIED,
      verificationStatus: {
        confirmed: 'Two-stage selection (DAT Prelims written exam + DAT Mains Studio Test) conducted by National Institute of Design for B.Des across 5 NID campuses.',
        previousYear: '2026 structure: DAT Prelims (3 hours, 100 marks: Objective + Subjective drawing/creativity) shortlists candidates for DAT Mains Studio Test (100% or weighted Mains merit per brochure).',
        tentative: 'Exact 2027 Prelims date (typically late December / early January) and Mains window (April/May 2027) — verify at admissions.nid.edu.'
      },
      overview: 'National Institute of Design — Design Aptitude Test (NID DAT) is India’s premier design entrance examination for Bachelor of Design (B.Des) and Master of Design (M.Des) programs across NID Ahmedabad, Andhra Pradesh, Haryana, Madhya Pradesh, and Assam.',
      governingBody: 'National Institute of Design (NID), Ahmedabad',
      purpose: 'Evaluate creative originality, visual storytelling, material handling, empathy, and conceptual design thinking across two stages (Prelims + Studio Mains).',
      targetPrograms: '4-Year B.Des across 5 NID Campuses (Ahmedabad, Andhra Pradesh, Haryana, Madhya Pradesh, Assam)',
      coursesOffered: ['B.Des in Industrial Design (Product, Furniture, Ceramic)', 'Communication Design (Graphic, Animation, Film & Video, Exhibition)', 'Textile & Apparel Design'],
      participatingColleges: ['NID Ahmedabad (Main Campus)', 'NID Andhra Pradesh', 'NID Haryana (Kurukshetra)', 'NID Madhya Pradesh (Bhopal)', 'NID Assam (Jorhat)'],
      eligibility: 'Passed/appearing Class 12 in ANY stream (Science, Commerce, Arts/Humanities). Upper age limit applies (~20 years for General; 3-year relaxation for reserved categories — confirm exact birth date cutoff in 2027 Handbook).',
      eligibilityDetailed: {
        jeeMainQualification: 'Not required.',
        ageRestrictions: 'Upper age limit ~20 years for General/EWS (23 for OBC-NCL/SC/ST, 25 for PwD — check exact 2027 birth date cutoff in NID Admissions Handbook).',
        class12Subjects: 'Any recognized Class 12 stream (Arts, Commerce, Science, Humanities).',
        minPercentage: 'Pass in Class 12 from any recognized board.',
        categoryEligibility: 'Central reservation norms (GEN-EWS, OBC-NCL, SC, ST, PwD, Overseas Supernumerary).',
        attemptsLimit: 'No explicit attempt cap within the age limit.',
        previousAdmissionRestriction: 'Check NID Handbook.'
      },
      subjectWiseSyllabus: [
        { subject: 'DAT Prelims (Written — 100 Marks · 3 Hours)', summary: 'Objective design GK/aptitude plus open-ended creative sketching & storytelling prompts.', chapters: [{ unit: 'Prelims Focus', topics: 'Visual Perception, Color Theory, Composition, Indian Art/Culture/Crafts, Environmental Awareness, Creative Storyboarding, Comic Strips, Product Redesign, Poster Design, Metaphorical Illustration.' }] },
        { subject: 'DAT Mains (Studio Test — In-Person)', summary: 'Hands-on 3D model making, material manipulation, audio-visual observation, and creative problem solving.', chapters: [{ unit: 'Mains Studio Test', topics: 'Doodling, Wire/Clay/Paper 3D Model Making, Sensory/Audio-Visual Tests, Material Exploration, Creative Observation Tasks.' }] }
      ],
      syllabus: 'Creative Sketching, Storyboarding, Visual Sensitivity, Indian Crafts & Culture, Design Thinking, and Hands-on 3D Material Studio Tasks (Mains).',
      examPattern: 'Stage 1: DAT Prelims (3 hours, pen-and-paper, 100 marks — Objective + Subjective; NO negative marking). Stage 2: DAT Mains Studio Test for shortlisted candidates.',
      patternDetails: {
        papers: 'Two sequential stages: DAT Prelims (Dec/Jan) -> DAT Mains Studio Test (April/May).',
        totalQuestions: 'Varies annually (~25–30 questions mixing short objective items and 4–6 open-ended creative sketching tasks).',
        totalMarks: '100 Marks (Prelims) + 100 Marks (Mains).',
        duration: '3 Hours (Prelims); ~3 Hours (Mains Studio Test).',
        questionTypes: ['MCQs', 'Creative Drawing, Storyboarding & Conceptual Design Prompts', '3D Material Model Making (Mains)'],
        markingScheme: 'No negative marking; subjective answers evaluated on originality, clarity, proportions, and concept depth.',
        negativeMarking: 'None.'
      },
      applicationProcess: ['Apply online at admissions.nid.edu (typically Sept–Dec).', 'Appear for DAT Prelims.', 'If shortlisted, book Mains campus slot and appear for the in-person Studio Test.', 'Participate in online NID campus preference & seat allotment rounds.'],
      requiredDocuments: ['Class 10 & 12 Certificates', 'Valid Photo ID', 'Category / EWS / PwD Certificates'],
      applicationFees: 'Previous-Year Reference: Rs. 3,000 (General/EWS/OBC-NCL) / Rs. 1,500 (SC/ST/PwD) — confirm 2027 Handbook.',
      datesNote: 'Tentative 2027 Cycle: Applications Sept–Dec 2026; Prelims late Dec 2026 / Jan 2027; Mains April 2027; Final Results May 2027.',
      admitCardInfo: 'Issued separately for Prelims and Mains on admissions.nid.edu.',
      resultProcess: 'Prelims shortlists ~3x seats for Mains; Final B.Des merit uses the exact Prelims/Mains weightage published in the 2027 Admissions Handbook.',
      counsellingProcedure: 'Online seat allotment across the 5 NID campuses based on rank and submitted campus preference.',
      seatAllocationProcess: 'Merit-based allotment with Freeze/Float rounds.',
      preparationStrategy: ['Prioritize original storytelling and functional ideas over overly polished fine-art shading.', 'Practice sketching real-world scenes, storyboards (4–6 panels), and everyday object redesigns within 15–20 minutes each.', 'For Mains, practice hands-on 3D prototyping using paper, wire, clay, and cardboard.'],
      recommendedResources: ['Official NID Admissions Handbook & Sample Papers (admissions.nid.edu)', 'Daily Sketchbook Practice + Visual Observation Journal', 'Indian Folk Art, Crafts & Design History references'],
      officialUrl: 'https://admissions.nid.edu/',
      secondaryLinks: [{ label: 'NID Main Website', url: 'https://www.nid.edu/' }]
    },

    // =========================================================================
    // 13. CLAT
    // =========================================================================
    {
      id: 'clat',
      name: 'CLAT (Common Law Admission Test)',
      shortName: 'CLAT UG',
      category: 'Law & Policy',
      level: 'National (Undergraduate & Postgraduate)',
      lastVerified: LAST_VERIFIED,
      verificationStatus: {
        confirmed: 'Conducted by Consortium of National Law Universities in offline pen-and-paper mode every December for 24+ National Law Universities (NLUs); comprehension-based 120-question format.',
        previousYear: '2026/2027 cycle pattern: 120 passage-based MCQs, 120 marks, 2 hours, +1/-0.25 marking across 5 sections.',
        tentative: 'Exact exam Sunday (traditionally early December) and NLU seat matrices — verify at consortiumofnlus.ac.in.'
      },
      overview: 'Common Law Admission Test (CLAT) is India’s centralized national entrance examination for 5-year Integrated LL.B. (B.A. LL.B., B.B.A. LL.B., B.Sc. LL.B.) and LL.M. admissions across 24+ participating National Law Universities (NLUs) and over 60 affiliated private law schools.',
      governingBody: 'Consortium of National Law Universities',
      purpose: 'Assess reading comprehension, legal principle application, critical reasoning, current affairs awareness, and quantitative data interpretation — no prior legal memorization required.',
      targetPrograms: '5-Year Integrated B.A. LL.B. (Hons), B.B.A. LL.B. (Hons), B.Sc. LL.B. (Hons) at NLSIU Bengaluru, NALSAR Hyderabad, WBNUJS Kolkata, NLU Jodhpur, GNLU, and 19+ NLUs',
      coursesOffered: ['5-Year Integrated B.A. LL.B. (Hons)', 'B.B.A. LL.B. (Hons)', 'B.Com. LL.B. / B.Sc. LL.B. (Hons)', '1-Year LL.M. (via CLAT PG)'],
      participatingColleges: ['NLSIU Bengaluru', 'NALSAR University of Law Hyderabad', 'WBNUJS Kolkata', 'NLU Jodhpur', 'GNLU Gandhinagar', 'NLIU Bhopal', 'MNLU Mumbai', 'HNLU Raipur', 'RMLNLU Lucknow', 'and 15+ other NLUs (Note: NLU Delhi uses AILET)'],
      eligibility: 'Passed/appearing Class 12 in ANY stream with minimum 45% aggregate marks (40% for SC/ST/PwD). No upper age limit.',
      eligibilityDetailed: {
        jeeMainQualification: 'Not applicable.',
        ageRestrictions: 'No upper age limit.',
        class12Subjects: 'Any stream (Arts, Commerce, Science).',
        minPercentage: '45% aggregate in Class 12 (40% for SC, ST, and PwD).',
        categoryEligibility: 'All-India Vertical & Horizontal reservations + State Domicile reservations vary by individual NLU.',
        attemptsLimit: 'No cap on number of attempts.',
        previousAdmissionRestriction: 'None.'
      },
      subjectWiseSyllabus: [
        { subject: 'English Language (22–26 Qs · ~20%)', summary: '450-word contemporary/historical passages testing inference, main idea, tone, and contextual vocabulary.', chapters: [{ unit: 'Reading Comprehension', topics: 'Main theme, author’s tone, logical inference, compare & contrast viewpoints, contextual meanings.' }] },
        { subject: 'Current Affairs & General Knowledge (28–32 Qs · ~25%)', summary: 'Passages drawn from major national/international news of the preceding 12 months.', chapters: [{ unit: 'Current Affairs', topics: 'National & International Events, Constitutional Developments, Supreme Court Landmark Judgments, Economics, Science & Tech, Awards, Treaties & International Bodies.' }] },
        { subject: 'Legal Reasoning (28–32 Qs · ~25%)', summary: 'Passages stating legal principles/fact situations — apply rules strictly from the passage without outside bias.', chapters: [{ unit: 'Legal Aptitude', topics: 'Constitutional Law basics, Law of Torts, Contracts, Criminal Law (BNS/BNSS awareness), Intellectual Property, Public Policy & Legal Maxims.' }] },
        { subject: 'Logical Reasoning (22–26 Qs · ~20%)', summary: 'Short 300–450 word arguments testing critical reasoning.', chapters: [{ unit: 'Critical Reasoning', topics: 'Premises & Conclusions, Assumptions, Strengthening/Weakening Arguments, Paradoxes, Flaws, Parallel Reasoning.' }] },
        { subject: 'Quantitative Techniques (10–14 Qs · ~10%)', summary: 'Class 10-level numerical data sets, graphs, and caselets.', chapters: [{ unit: 'Data Interpretation', topics: 'Percentages, Ratios, Averages, Profit & Loss, Mensuration, Tables, Bar/Pie Charts.' }] }
      ],
      syllabus: 'Passage-based English, Current Affairs & GK, Legal Reasoning, Logical Reasoning, and Class 10 Quantitative Data Interpretation.',
      examPattern: '2-hour offline Pen-and-Paper (OMR) exam with 120 comprehension-based MCQs for 120 total marks.',
      patternDetails: {
        papers: 'Single 2-hour offline OMR exam.',
        totalQuestions: '120 Passage-Based MCQs.',
        totalMarks: '120 Marks.',
        duration: '2 Hours (120 minutes).',
        questionTypes: ['4-Option Passage-Based MCQs'],
        markingScheme: '+1 mark for correct answer; -0.25 mark for incorrect answer; 0 for unattempted.',
        negativeMarking: 'Yes: -0.25 mark per wrong answer.'
      },
      applicationProcess: ['Register at consortiumofnlus.ac.in (usually July–October).', 'Appear for offline exam in December.', 'Submit NLU preference list and pay refundable counselling registration fee when invited after results.'],
      requiredDocuments: ['Class 10 & 12 Marksheets', 'CLAT Admit Card & Scorecard', 'State Domicile & Category Certificates (for NLU-specific quotas)'],
      applicationFees: 'Previous-Year Reference: Rs. 4,000 (General/OBC/PwD/NRI) / Rs. 3,500 (SC/ST/BPL) — verify latest fee at consortiumofnlus.ac.in.',
      datesNote: 'Tentative Cycle: Registration July–Oct; Exam typically first Sunday of December; Counselling 5 rounds Dec–May. Verify exact dates on consortiumofnlus.ac.in.',
      admitCardInfo: 'Issued ~2 weeks prior on Consortium candidate portal.',
      resultProcess: 'Provisional key -> objection window -> final key & All-India + State Rank list released within ~10–14 days of exam.',
      counsellingProcedure: '5 centralized online rounds via Consortium of NLUs with Freeze, Float, and Exit options.',
      seatAllocationProcess: 'Rank-based allocation matching your ordered list of 24+ NLUs and applicable state domicile quotas.',
      preparationStrategy: ['Build high reading speed (300+ words/min with retention) by reading The Hindu / Indian Express editorials daily.', 'Make monthly Current Affairs compendiums covering legal, constitutional, and global issues.', 'Do not skip the 10–14 Quantitative Techniques questions — scoring 10/12 there creates a massive rank jump!'],
      recommendedResources: ['The Hindu / Indian Express Editorials', 'Official CLAT Sample Papers & Past Papers (2020–2026)', 'Word Power Made Easy & GMAT/LSAT-style Critical Reasoning passages'],
      officialUrl: 'https://consortiumofnlus.ac.in/',
      secondaryLinks: [{ label: 'NLSIU Bengaluru', url: 'https://www.nls.ac.in/' }]
    },

    // =========================================================================
    // 14. IPMAT (INDORE & ROHTAK)
    // =========================================================================
    {
      id: 'ipmat',
      name: 'IPMAT (Integrated Programme in Management Aptitude Test)',
      shortName: 'IPMAT',
      category: 'Business & Management',
      level: 'National (Undergraduate Integrated MBA)',
      lastVerified: LAST_VERIFIED,
      verificationStatus: {
        confirmed: 'Conducted separately by IIM Indore (also accepted by IIM Ranchi, IIFT Kakinada, Nirma, TAPMI) and IIM Rohtak (plus JIPMAT by NTA for IIM Bodh Gaya & IIM Jammu) for 5-Year Integrated BBA+MBA.',
        previousYear: '2026 IIM Indore pattern: 90 questions across 3 timed 40-min sections (QA Short Answer 15 Qs + QA MCQ 30 Qs + Verbal Ability 45 Qs), 360 marks, 2 hours.',
        tentative: 'Exact 2027 test dates (typically May 2027) and personal interview dates — confirm at iimidr.ac.in & iimrohtak.ac.in.'
      },
      overview: 'Integrated Programme in Management Aptitude Test (IPMAT) unlocks direct admission right after Class 12 into the prestigious 5-Year Integrated Programme in Management (BBA + MBA) at IIM Indore, IIM Rohtak, IIM Ranchi, IIFT, and partner institutions — allowing students from any stream to enter an IIM without waiting for graduation and CAT.',
      governingBody: 'IIM Indore (IPMAT Indore) & IIM Rohtak (IPMAT Rohtak) — separate applications',
      purpose: 'Test quantitative aptitude, logical/analytical problem solving, and English verbal precision for 5-year management & liberal-business programs.',
      targetPrograms: '5-Year Integrated Programme in Management (IPM: BA/BBA + MBA) at IIM Indore, IIM Rohtak, IIM Ranchi, IIFT Kakinada, NALSAR, TAPMI',
      coursesOffered: ['5-Year Integrated Programme in Management (IPM — Exit option with Bachelor’s degree after 3 years in select IIMs)'],
      participatingColleges: ['IIM Indore', 'IIM Rohtak (via IPMAT Rohtak)', 'IIM Ranchi (accepts IPMAT Indore)', 'IIFT Kakinada (accepts IPMAT Indore)', 'IIM Bodh Gaya & IIM Jammu (via NTA JIPMAT)', 'Nirma University, TAPMI, NALSAR DoMS'],
      eligibility: 'Passed/appearing Class 12 in ANY stream (Arts, Commerce, Science). Age limit ~20 years (relaxation for SC/ST/PwD; verify exact birth date cutoff). IIM Rohtak requires minimum 60% in Class 10 & 12 (55% SC/ST/PwD); IIM Indore requires passing Class 12.',
      eligibilityDetailed: {
        jeeMainQualification: 'Not applicable.',
        ageRestrictions: 'Born on or after August 1 of the reference eligibility year (~20 years General; 5-year relaxation SC/ST/PwD at IIM Indore).',
        class12Subjects: 'Any stream (Maths in Class 12 is NOT compulsory, though helpful for Quantitative Ability).',
        minPercentage: 'IIM Indore: Pass in Class 12. IIM Rohtak: 60% in Class 10 & Class 12 (55% SC/ST/PwD).',
        categoryEligibility: 'Central Government reservations (EWS 10%, NC-OBC 27%, SC 15%, ST 7.5%, PwD 5%).',
        attemptsLimit: 'No fixed attempt limit within the age & Class 12 passing-year window.',
        previousAdmissionRestriction: 'Check respective IIM IPM prospectus.'
      },
      subjectWiseSyllabus: [
        { subject: 'Quantitative Ability (SA + MCQ)', summary: 'Class 9–12 Arithmetic, Algebra, Higher Math, Number Systems & Modern Math.', chapters: [{ unit: 'QA Topics', topics: 'Number Systems, Percentages, Profit/Loss, Time-Speed-Distance, Time & Work, Averages & Mixtures, Linear/Quadratic Equations, Inequalities, Logarithms, Sequences & Series, Permutations & Combinations, Probability, Matrices & Determinants, Geometry & Mensuration, Data Interpretation.' }] },
        { subject: 'Verbal Ability & Reading Comprehension', summary: 'High-weightage English comprehension, grammar, para-jumbles, and vocabulary.', chapters: [{ unit: 'VA Topics', topics: 'Reading Comprehension passages, Para-Jumbles, Para-Completion, Sentence Correction, Vocabulary (Idioms, Phrases, Synonyms/Antonyms), Usage & Grammar.' }] },
        { subject: 'Logical Reasoning (IPMAT Rohtak & JIPMAT)', summary: 'Included in IIM Rohtak & JIPMAT (not a separate section in IIM Indore).', chapters: [{ unit: 'LR Topics', topics: 'Seating Arrangements, Blood Relations, Syllogisms, Coding-Decoding, Series, Statement-Assumption & Clocks/Calendars.' }] }
      ],
      syllabus: 'Quantitative Ability (Arithmetic + Algebra + Higher Math), Verbal Ability & Reading Comprehension, plus Logical Reasoning (Rohtak/JIPMAT).',
      examPattern: 'IIM Indore: 2-hour CBT, 3 strictly timed 40-min sections (15 QA Short Answer + 30 QA MCQ + 45 VA MCQ = 90 Qs, 360 marks). Sectional cutoffs apply. Followed by Personal Interview (PI).',
      patternDetails: {
        papers: 'Single 2-hour CBT per institute (separate exams for Indore, Rohtak & JIPMAT).',
        totalQuestions: '90 Questions (IIM Indore) | 120 Questions (IIM Rohtak).',
        totalMarks: '360 Marks (IIM Indore) | 480 Marks (IIM Rohtak).',
        duration: '2 Hours (120 minutes).',
        questionTypes: ['Short Answer Numerical Type (Indore QA-SA: +4 / 0)', '4-Option MCQs (+4 / -1)'],
        markingScheme: '+4 for every correct answer; -1 for incorrect MCQs; ZERO negative marking in QA Short Answer (Indore).',
        negativeMarking: 'Yes (-1 on MCQs); None on Indore QA Short Answer.'
      },
      applicationProcess: ['Apply separately on iimidr.ac.in (Indore), iimrohtak.ac.in (Rohtak), and exams.nta.ac.in/JIPMAT.', 'Appear for CBT in May.', 'Clear sectional cutoffs -> attend Personal Interview (PI) -> receive final composite offer.'],
      requiredDocuments: ['Class 10 & 12 Marksheets', 'Valid Photo ID', 'Category/EWS/PwD Certificates', 'Extracurricular & Academic Certificates (for Personal Interview)'],
      applicationFees: 'Previous-Year Reference: IIM Indore ~Rs. 4,130 (Gen/OBC/EWS) / Rs. 2,065 (SC/ST/PwD); IIM Rohtak ~Rs. 4,500–4,937 (verify 2027 fee notices).',
      datesNote: 'Tentative 2027 Cycle: Registration Feb–March 2027; Exam May 2027; Personal Interviews June 2027; Final Offers July 2027.',
      admitCardInfo: 'Issued on respective IIM portals ~10–14 days before exam.',
      resultProcess: 'IIM Indore final composite score typically weighs 65% Aptitude Test Score (ATS) + 35% Personal Interview (PI) (confirm 2027 weighting).',
      counsellingProcedure: 'Institute-wise shortlisting, Personal Interview (online/offline), and multi-list admission offers.',
      seatAllocationProcess: 'Composite merit score (Aptitude + Interview) by category.',
      preparationStrategy: ['Clear ALL three sectional cutoffs in IPMAT Indore — a zero or low score in QA-SA disqualifies even a high total score.', 'Build strong daily reading habits (Aeon essays, The Economist, Hindu editorials) for the 45-question Verbal section.', 'Prepare Personal Interview thoroughly: current affairs, Class 11–12 academic concepts, and personal clarity on why management.'],
      recommendedResources: ['Official Past IPMAT Indore Papers (2019–2026)', 'Arun Sharma Quantitative Aptitude (LOD 1–2)', 'Word Power Made Easy + Daily Editorial Reading'],
      officialUrl: 'https://www.iimidr.ac.in/academic-programmes/five-year-integrated-programme-in-management-ipm/',
      secondaryLinks: [{ label: 'IIM Rohtak IPM Portal', url: 'https://www.iimrohtak.ac.in/' }, { label: 'NTA JIPMAT Portal', url: 'https://exams.nta.ac.in/JIPMAT/' }]
    },

    // =========================================================================
    // 15. NDA & NA
    // =========================================================================
    {
      id: 'nda-na',
      name: 'NDA & NA Examination (UPSC)',
      shortName: 'NDA & NA',
      category: 'Defence & Government Services',
      level: 'National (Undergraduate Officer Entry)',
      lastVerified: LAST_VERIFIED,
      verificationStatus: {
        confirmed: 'Conducted twice every year (April & September) by UPSC in offline OMR mode, followed by a 5-day SSB Interview & Medical Examination for Army, Navy, and Air Force Wings.',
        previousYear: '2026 pattern: Written exam 900 marks (Mathematics 300 + General Ability Test 600) + SSB Interview 900 marks = 1,800 total marks. Open to both male and female unmarried candidates.',
        tentative: 'Exact 2027 NDA I (April) & NDA II (September) notification dates — verify on upsc.gov.in annual calendar.'
      },
      overview: 'National Defence Academy & Naval Academy (NDA & NA) Examination is conducted twice a year by the Union Public Service Commission (UPSC) to recruit unmarried male and female candidates directly after Class 12 as future commissioned officers in the Indian Army, Indian Navy, and Indian Air Force.',
      governingBody: 'Union Public Service Commission (UPSC) & Services Selection Board (SSB)',
      purpose: 'Train selected cadets for 3 years at NDA Khadakwasla (Pune) — graduating with a JNU B.A./B.Sc./B.Tech degree — followed by 1 year at IMA/INA/AFA before commissioning as Officers.',
      targetPrograms: 'Indian Army Wing, Indian Navy Wing, Indian Air Force Wing (NDA Khadakwasla) & 10+2 Cadet Entry Scheme (INA Ezhimala)',
      coursesOffered: ['B.A., B.Sc., B.Sc. Computer Science (Army Wing — JNU degree)', 'B.Tech (Navy & Air Force Wings — JNU/AICTE degree) with full government-funded training'],
      participatingColleges: ['National Defence Academy (NDA), Khadakwasla, Pune', 'Indian Naval Academy (INA), Ezhimala, Kerala'],
      eligibility: 'Unmarried Indian male or female candidates aged 16.5 to 19.5 years. Army Wing: Class 12 pass in ANY stream. Air Force, Navy & INA: Class 12 pass with Physics, Chemistry, and Mathematics (PCM). Must meet strict Defence medical & physical standards.',
      eligibilityDetailed: {
        jeeMainQualification: 'Not required.',
        ageRestrictions: 'Strict age window: 16.5 to 19.5 years at commencement of the course (exact birth date range published in each UPSC NDA I / NDA II notification).',
        class12Subjects: 'Army Wing: Any stream (Arts/Commerce/Science). Air Force & Naval Wings / 10+2 Cadet Entry: Physics, Chemistry, and Mathematics mandatory.',
        minPercentage: 'Pass in Class 12 (no rigid board percentage cutoff in UPSC notification).',
        categoryEligibility: 'No caste-based reservation in Armed Forces officer selection; strictly merit + SSB + medical fitness.',
        attemptsLimit: 'As many attempts as fall within the 16.5–19.5 year age window (2 exams per year).',
        previousAdmissionRestriction: 'Candidates permanently withdrawn from Defence academies on disciplinary grounds are ineligible.'
      },
      subjectWiseSyllabus: [
        { subject: 'Paper I — Mathematics (120 Qs · 300 Marks · 2.5 Hours)', summary: 'Class 11 & 12 NCERT Mathematics.', chapters: [{ unit: 'Mathematics', topics: 'Algebra, Matrices & Determinants, Trigonometry, Analytical Geometry 2D & 3D, Differential & Integral Calculus, Differential Equations, Vector Algebra, Statistics & Probability.' }] },
        { subject: 'Paper II — General Ability Test (GAT · 150 Qs · 600 Marks · 2.5 Hours)', summary: 'Part A English (200 marks) + Part B General Knowledge (400 marks).', chapters: [{ unit: 'Part A — English (50 Qs · 200 Marks)', topics: 'Grammar & Usage, Vocabulary, Comprehension, Cohesion in extended text, Spotting Errors, Idioms.' }, { unit: 'Part B — General Knowledge (100 Qs · 400 Marks)', topics: 'Physics (~25 Qs), Chemistry (~15 Qs), General Science/Bio (~10 Qs), Indian History & Freedom Movement (~20 Qs), Geography (~20 Qs), Current Events (~10 Qs).' }] }
      ],
      syllabus: 'Paper I: Class 11 & 12 Mathematics; Paper II (GAT): English + Physics, Chemistry, General Science, History, Geography & Current Affairs.',
      examPattern: 'Offline OMR exam in two same-day 2.5-hour sessions: Mathematics (120 Qs, 300 marks) + GAT (150 Qs, 600 marks) = 900 written marks. Sectional minimum (~25% each paper) applies. Shortlisted candidates attend 5-day SSB Interview (900 marks).',
      patternDetails: {
        papers: 'Written: Paper I Math (2.5 hrs) + Paper II GAT (2.5 hrs) -> Stage 2: 5-Day SSB Interview + Medical.',
        totalQuestions: '270 MCQs (120 Math + 150 GAT).',
        totalMarks: '1,800 Marks total (900 Written + 900 SSB Interview).',
        duration: '5 Hours written (2.5 hrs + 2.5 hrs).',
        questionTypes: ['4-Option Single-Correct MCQs (Written)', 'Psychological Tests, GTO Outdoor Tasks & Personal Interview (SSB)'],
        markingScheme: 'Math: +2.5 / -0.833; GAT: +4 / -1.333 (1/3rd negative marking).',
        negativeMarking: 'Yes: 1/3rd of the question’s marks deducted per wrong answer.'
      },
      applicationProcess: ['Complete UPSC One Time Registration (OTR) at upsconline.nic.in.', 'Fill NDA I (Dec) or NDA II (May) form and select wing preferences.', 'Clear written exam -> register on Join Indian Army/Navy/AF portals -> attend 5-day SSB Interview & Medical Board.'],
      requiredDocuments: ['Class 10 & 12 Certificates', 'Valid Photo ID', 'UPSC Admit Card & SSB Call Letter'],
      applicationFees: 'Previous-Year Reference: Rs. 100 (General/OBC Male); Exempted (Rs. 0) for Female, SC, ST, and wards of JCOs/NCOs/ORs.',
      datesNote: 'Confirmed Annual UPSC Pattern: NDA I (Notification Dec -> Exam April) & NDA II (Notification May -> Exam September). Check UPSC 2027 Annual Calendar at upsc.gov.in.',
      admitCardInfo: 'e-Admit Card released at upsconline.nic.in ~2–3 weeks before exam.',
      resultProcess: 'Written result in ~3–4 weeks -> 5-day SSB Interview -> Medical Board -> Final Merit List (out of 1,800 marks).',
      counsellingProcedure: 'No traditional counselling — merit list + medical fitness + wing preference determines Academy Joining Letters.',
      seatAllocationProcess: 'Strict UPSC All-India Merit List + Medical Fitness (CPSS test additionally mandatory for Air Force Flying Branch).',
      preparationStrategy: ['Clear the Mathematics sectional cutoff safely first — even 500/600 in GAT will not qualify if Math fails the ~25% cutoff.', 'Use NCERT Class 9–12 Science, History & Geography for GAT alongside daily English reading.', 'Build physical fitness, current affairs awareness, and Officer-Like Qualities (OLQs) early for the 5-day SSB.'],
      recommendedResources: ['UPSC Official Past NDA Papers (upsc.gov.in)', 'NCERT Class 11 & 12 Math + Class 9–12 Science/Social Studies', 'Pathfinder NDA/NA Practice Book'],
      officialUrl: 'https://upsc.gov.in/',
      secondaryLinks: [{ label: 'UPSC Online Application Portal', url: 'https://upsconline.nic.in/' }, { label: 'Join Indian Army', url: 'https://joinindianarmy.nic.in/' }]
    },

    // =========================================================================
    // 16. GATE
    // =========================================================================
    {
      id: 'gate',
      name: 'GATE (Graduate Aptitude Test in Engineering)',
      shortName: 'GATE',
      category: 'Postgraduate & PSU Recruitment',
      level: 'National (Postgraduate / Career)',
      lastVerified: LAST_VERIFIED,
      verificationStatus: {
        confirmed: 'Jointly conducted by IISc Bengaluru and 7 IITs in February every year; score valid for 3 years; 65 questions, 100 marks, 3 hours CBT across 30 subject papers (including CS, DA, EC, EE, ME, CE, XE).',
        previousYear: '2026 pattern: 15 marks General Aptitude + 85 marks Core Engineering/Science; MCQ, MSQ & NAT question types; 3rd-year UG students eligible.',
        tentative: 'Exact February 2027 exam weekends & organizing IIT portal — confirm on official GATE 2027 site.'
      },
      overview: 'Graduate Aptitude Test in Engineering (GATE) is India’s premier national postgraduate exam testing deep undergraduate mastery across 30 Engineering, Technology, Science, Architecture, and Humanities disciplines. It unlocks funded M.Tech/M.S./Ph.D. degrees at IITs, IISc, and NITs, direct PSU officer recruitment (ONGC, IOCL, NTPC, BHEL, DRDO, BARC), and select international universities (NUS, NTU, German TU9).',
      governingBody: 'IISc Bengaluru & 7 Zonal IITs (on behalf of NCB-GATE, Ministry of Education)',
      purpose: 'Admission to Master’s/Doctoral programs with MoE GATE stipend (historically Rs. 12,400/month for M.Tech; Rs. 37,000+ for PhD/JRF) and direct recruitment into Maharatna/Navratna Public Sector Undertakings (PSUs).',
      targetPrograms: 'M.Tech / M.S. (Research) / Direct Ph.D. at IISc, IITs, NITs, IIITs; PSU Officer Recruitment; Select Overseas PG Admissions',
      coursesOffered: ['M.Tech / M.E. (2-Year)', 'M.S. by Research (2–3 Years)', 'Direct Ph.D. after B.Tech', 'PSU Management Trainee / Scientist B roles (separate PSU notifications)'],
      participatingColleges: ['IISc Bengaluru', 'All 23 IITs', 'All 31 NITs & IIITs (via CCMT)', 'PSUs: IOCL, ONGC, NTPC, PGCIL, GAIL, BHEL, DRDO, BARC, ISRO (select cycles)', 'International: NUS Singapore, NTU Singapore, RWTH Aachen & TU Munich (Germany)'],
      eligibility: 'Currently studying in 3rd year or higher of any undergraduate degree, OR already completed a government-approved degree in Engineering, Technology, Architecture, Science, Commerce, or Arts. No age limit and no attempt limit.',
      eligibilityDetailed: {
        jeeMainQualification: 'Not applicable.',
        ageRestrictions: 'No age limit for GATE (individual PSUs specify upper age limits ~26–28 years for General).',
        class12Subjects: 'Undergraduate degree / 3rd-year UG enrollment required (students can appear in up to 2 allowed paper combinations, e.g., CS + DA).',
        minPercentage: 'No minimum CGPA to write GATE; IITs/NITs typically require 60% / 6.5 CGPA (55% / 6.0 SC/ST/PwD) for M.Tech admission.',
        categoryEligibility: 'Qualifying cutoff marks & M.Tech seat reservations follow Central Government norms (GEN-EWS, OBC-NCL, SC, ST, PwD).',
        attemptsLimit: 'Unlimited attempts; GATE scorecard remains valid for 3 years.',
        previousAdmissionRestriction: 'None.'
      },
      subjectWiseSyllabus: [
        { subject: 'General Aptitude (10 Qs · 15 Marks — Common to All 30 Papers)', summary: 'Verbal, Quantitative, Analytical & Spatial Aptitude.', chapters: [{ unit: 'General Aptitude', topics: 'Grammar & Comprehension, Data Interpretation, Arithmetic/Algebra, Syllogisms, 2D/3D Spatial Transformations.' }] },
        { subject: 'Engineering Mathematics (~13 Marks) & Core Discipline (~72 Marks)', summary: 'Example: CS (Computer Science) & DA (Data Science & AI) / EC / EE / ME.', chapters: [{ unit: 'CS Core Highlights', topics: 'Discrete Math, Linear Algebra, Probability, Digital Logic, Computer Organization, Programming & Data Structures, Algorithms, Theory of Computation, Compiler Design, Operating Systems, Databases, Computer Networks.' }, { unit: 'DA (Data Science & AI) Highlights', topics: 'Probability & Statistics, Linear Algebra, Calculus & Optimization, Python/DSA, Database Warehousing, Machine Learning, AI Search & Logic.' }] }
      ],
      syllabus: 'General Aptitude (15%) + Engineering Mathematics (~13%) + Core Undergraduate Discipline Syllabus (~72%) across 30 papers.',
      examPattern: '3-hour CBT, 65 questions, 100 marks (10 General Aptitude = 15 marks + 55 Core = 85 marks). Mix of 1-mark and 2-mark MCQs, MSQs, and NATs.',
      patternDetails: {
        papers: '30 subject papers (candidate may appear in 1 or 2 permitted combinations).',
        totalQuestions: '65 Questions (10 General Aptitude + 55 Subject Questions).',
        totalMarks: '100 Marks.',
        duration: '3 Hours (180 minutes).',
        questionTypes: ['MCQ (1-mark: -1/3; 2-mark: -2/3)', 'MSQ — Multiple Select (0 negative marking, no partial marking)', 'NAT — Numerical Answer Type (0 negative marking)'],
        markingScheme: '1-mark & 2-mark questions; negative marking ONLY on MCQs (-1/3 for 1-mark, -2/3 for 2-mark). Zero negative marking on MSQ & NAT.',
        negativeMarking: 'MCQs only (-1/3 or -2/3); ZERO negative marking on MSQs and NATs.'
      },
      applicationProcess: ['Register on GOAPS portal (Aug–Sept) for the upcoming February GATE.', 'Select 1 or 2 permitted papers, upload photo/signature/ID/eligibility certificate.', 'Appear for CBT in February -> Download GATE Scorecard in March.', 'Apply to IITs via COAP (coap.iitk.ac.in), NITs/IIITs via CCMT (ccmt.admissions.nic.in), and PSUs individually.'],
      requiredDocuments: ['Valid Govt Photo ID', '3rd-Year Enrollment Certificate or Degree/Provisional Certificate', 'Category/PwD Certificate'],
      applicationFees: 'Previous-Year Reference (per paper, regular period): Rs. 1,800 (General/OBC/EWS Male) / Rs. 900 (Female, SC, ST, PwD) — confirm 2027 GOAPS fee table.',
      datesNote: 'Tentative 2027 Cycle: Registration Aug–Sept 2026; Exam February 2027 (weekends); Results mid-March 2027; COAP/CCMT Counselling April–July 2027.',
      admitCardInfo: 'Downloadable from GOAPS portal in January.',
      resultProcess: 'Normalized marks (for multi-session papers), GATE Score (out of 1,000), and All-India Rank declared in March. Valid for 3 years.',
      counsellingProcedure: 'COAP (Common Offer Acceptance Portal) for IITs/IISc + separate IIT applications; CCMT centralized counselling for NITs/IIITs; individual PSU portals.',
      seatAllocationProcess: 'GATE Score merit (plus written test/interview for M.S. Research, Ph.D., and PSUs).',
      preparationStrategy: ['Start in 3rd year of college — taking GATE in 3rd year gives a risk-free real attempt and valid 3-year score.', 'Master standard undergraduate textbooks & NPTEL lectures alongside the last 20 years of GATE PYQs.', 'Secure 12–15/15 in General Aptitude and Engineering Math — they are the highest ROI marks in GATE.'],
      recommendedResources: ['NPTEL IIT Video Courses (nptel.ac.in)', 'Standard Textbooks (CLRS, Galvin, Korth, Sedra/Smith, Oppenheim)', 'GATE Overflow & Official Past Papers (2005–2026)'],
      officialUrl: 'https://gate2026.iitg.ac.in/',
      secondaryLinks: [{ label: 'CCMT Counselling (NITs/IIITs)', url: 'https://ccmt.admissions.nic.in/' }, { label: 'NPTEL Free IIT Courses', url: 'https://nptel.ac.in/' }]
    },

    // =========================================================================
    // 17. CAT
    // =========================================================================
    {
      id: 'cat',
      name: 'CAT (Common Admission Test)',
      shortName: 'CAT',
      category: 'Business & Management',
      level: 'National (Postgraduate MBA)',
      lastVerified: LAST_VERIFIED,
      verificationStatus: {
        confirmed: 'Conducted annually on the last Sunday of November by IIMs on rotation for 21 IIMs, FMS Delhi, MDI, SPJIMR, IIT Management Schools, and 1,200+ B-Schools.',
        previousYear: '2025/2026 pattern: 2-hour CBT, 3 strictly timed 40-minute sections (VARC, DILR, QA), ~66–68 questions (+3/-1 for MCQ, +3/0 for TITA).',
        tentative: 'Exact November 2027 test date & convening IIM — confirm at iimcat.ac.in.'
      },
      overview: 'Common Admission Test (CAT) is India’s flagship management entrance examination conducted by the Indian Institutes of Management (IIMs) for admission to MBA, PGDM, and Fellow (PhD) programs at all 21 IIMs and top non-IIM management institutes.',
      governingBody: 'Indian Institutes of Management (IIMs — rotational convener)',
      purpose: 'Evaluate reading comprehension, complex data interpretation & logical puzzle solving, and quantitative aptitude for postgraduate business leadership.',
      targetPrograms: 'MBA / PGDM / PGP at all 21 IIMs (IIM A, B, C, L, K, I, Shillong, Mumbai, etc.), FMS Delhi, SPJIMR, MDI Gurgaon, IIFT, IIT Delhi/Bombay/Madras MBA',
      coursesOffered: ['2-Year MBA / PGP', 'MBA in Business Analytics / Finance / Sustainability', 'Ph.D. / FPM in Management'],
      participatingColleges: ['All 21 IIMs (IIM Ahmedabad, Bangalore, Calcutta, Lucknow, Kozhikode, Indore, Mumbai, Shillong, etc.)', 'FMS Delhi (low-fee flagship MBA)', 'SPJIMR Mumbai, MDI Gurgaon, IIFT, IIT Bombay SJMSOM, IIT Delhi DMS, TISS (select programs)'],
      eligibility: 'Bachelor’s degree (or final year of graduation) in ANY discipline with minimum 50% aggregate marks or equivalent CGPA (45% for SC, ST, and PwD). No age limit.',
      eligibilityDetailed: {
        jeeMainQualification: 'Not applicable.',
        ageRestrictions: 'No upper age limit.',
        class12Subjects: 'Open to graduates of ALL disciplines (Engineering, Commerce, Arts, Medicine, Science, Law).',
        minPercentage: '50% aggregate in Bachelor’s degree (45% for SC, ST, and PwD).',
        categoryEligibility: 'Central reservation norms across all 21 IIMs (EWS 10%, NC-OBC 27%, SC 15%, ST 7.5%, PwD 5%) plus academic/gender diversity points at many IIMs.',
        attemptsLimit: 'Unlimited attempts (held once every November).',
        previousAdmissionRestriction: 'None.'
      },
      subjectWiseSyllabus: [
        { subject: 'VARC — Verbal Ability & Reading Comprehension (~24 Qs · 40 Min)', summary: '4 dense Reading Comprehension passages + Para-Jumbles, Odd-One-Out & Para-Summaries.', chapters: [{ unit: 'VARC', topics: 'Inference-heavy RC passages (philosophy, economics, science, sociology), Para-Summary, Para-Jumbles (TITA), Sentence Insertion.' }] },
        { subject: 'DILR — Data Interpretation & Logical Reasoning (~20–22 Qs · 40 Min)', summary: '4–5 multi-variable logic puzzles & data sets.', chapters: [{ unit: 'DILR', topics: 'Caselets, Games & Tournaments, Scheduling, Arrangements, Venn Diagrams, Networks/Routes, Data Tables & Graphs.' }] },
        { subject: 'QA — Quantitative Ability (~22 Qs · 40 Min)', summary: 'Class 8–10 Arithmetic, Algebra, Geometry, Number Systems & Modern Math.', chapters: [{ unit: 'QA', topics: 'Arithmetic (highest weightage: Percentages, Ratios, TSD, T&W, Averages), Algebra (Quadratics, Functions, Logs, Inequalities), Geometry & Mensuration, Number Systems, P&C & Probability.' }] }
      ],
      syllabus: 'VARC (Reading Comprehension & Verbal Logic), DILR (Puzzles & Data Sets), and QA (Arithmetic, Algebra, Geometry, Modern Math).',
      examPattern: '2-hour CBT with 3 locked 40-minute sections (VARC -> DILR -> QA). ~66–68 questions total (~198–204 marks). Mix of MCQs and Type-In-The-Answer (TITA) questions.',
      patternDetails: {
        papers: 'Single 2-hour CBT across 3 slots.',
        totalQuestions: '66–68 Questions (24 VARC + 20–22 DILR + 22 QA).',
        totalMarks: '198–204 Marks.',
        duration: '2 Hours (40 minutes locked per section).',
        questionTypes: ['4-Option MCQs (+3 / -1)', 'TITA — Type In The Answer (+3 / 0)'],
        markingScheme: '+3 for correct MCQ/TITA; -1 for incorrect MCQ; ZERO negative marking for TITA.',
        negativeMarking: 'MCQs only (-1); none on TITA.'
      },
      applicationProcess: ['Register at iimcat.ac.in (Aug–Sept).', 'Select IIM programs inside CAT form (no extra fee per IIM); apply separately to non-IIMs like FMS, MDI, SPJIMR, IIFT.', 'Appear in November -> Receive percentile in December/January -> Attend WAT + Personal Interview (Feb–April).'],
      requiredDocuments: ['Class 10, 12 & Graduation Marksheets', 'Work Experience Certificates (if applicable)', 'Category / EWS / PwD Certificates'],
      applicationFees: 'Previous-Year Reference: Rs. 2,500 (General/OBC/EWS) / Rs. 1,250 (SC/ST/PwD) — confirm latest fee at iimcat.ac.in.',
      datesNote: 'Tentative Cycle: Registration Aug–Sept; Exam last Sunday of November; Results late Dec/early Jan; WAT-PI Feb–April.',
      admitCardInfo: 'Downloadable at iimcat.ac.in ~2–3 weeks before exam.',
      resultProcess: 'Scaled scores and overall + sectional percentiles declared. Individual IIMs release shortlists using Composite Scores (CAT + Class 10/12/Grad + Work Ex + Diversity).',
      counsellingProcedure: 'No centralized counselling — each IIM (or CAP consortium for newer IIMs) conducts Written Ability Test (WAT) & Personal Interview (PI).',
      seatAllocationProcess: 'Individual institute final merit offers.',
      preparationStrategy: ['Question selection beats brute attempts — solving ~50% of the paper accurately often yields 98–99+ percentile.', 'Build daily editorial/essay reading stamina for VARC and solve 2–3 timed DILR puzzle sets daily.', 'Take 25+ proctored full-length CAT mocks and spend 3 hours analyzing every mock.'],
      recommendedResources: ['Official Past CAT Papers (2017–2025)', 'Aeon Essays & Economist/Hindu Editorials', 'Arun Sharma / Sarvesh Verma QA + Past DILR Compilations'],
      officialUrl: 'https://iimcat.ac.in/',
      secondaryLinks: [{ label: 'FMS Delhi Admissions', url: 'https://fms.edu/' }]
    },

    // =========================================================================
    // 18. UPSC CSE
    // =========================================================================
    {
      id: 'upsc-cse',
      name: 'UPSC Civil Services Examination (CSE)',
      shortName: 'UPSC CSE',
      category: 'Defence & Government Services',
      level: 'National (Graduate Civil Services)',
      lastVerified: LAST_VERIFIED,
      verificationStatus: {
        confirmed: 'Three-stage national examination (Prelims -> Mains Written -> Personality Test) conducted annually by UPSC for IAS, IPS, IFS, IRS, and 20+ Central Services.',
        previousYear: '2026 structure: Prelims (GS Paper I 200 marks + CSAT 200 marks qualifying 33%), Mains (9 descriptive papers: 1,750 merit marks), Interview (275 marks) = 2,025 final marks.',
        tentative: 'Exact 2027 notification (Feb 2027) and Prelims Sunday (May 2027) — verify on upsc.gov.in annual calendar.'
      },
      overview: 'Civil Services Examination (CSE) conducted by the Union Public Service Commission is India’s highest-level administrative recruitment examination for the Indian Administrative Service (IAS), Indian Police Service (IPS), Indian Foreign Service (IFS), Indian Revenue Service (IRS), and Group A/B Central Civil Services.',
      governingBody: 'Union Public Service Commission (UPSC)',
      purpose: 'Recruit ethical, analytical, and public-spirited graduates for district administration, diplomacy, policing, finance, and national policy governance.',
      targetPrograms: 'IAS, IPS, IFS, IRS (IT & C&IT), IAAS, IRMS, and 18+ Allied Central Civil Services',
      coursesOffered: ['Direct Gazetted Group A/B Government Service + Foundation & Cadre Training at LBSNAA Mussoorie / SVPNPA Hyderabad / SSIFS New Delhi'],
      participatingColleges: ['LBSNAA Mussoorie (IAS Foundation & Induction)', 'SVPNPA Hyderabad (IPS Training)', 'Sushma Swaraj Institute of Foreign Service (IFS Training)'],
      eligibility: 'Bachelor’s degree in ANY discipline from a recognized university. Minimum age 21 years; upper age limit 32 (General/EWS), 35 (OBC), 37 (SC/ST), +10 years PwBD as of August 1 of exam year.',
      eligibilityDetailed: {
        jeeMainQualification: 'Not applicable.',
        ageRestrictions: '21–32 years (General/EWS); 21–35 (OBC); 21–37 (SC/ST); relaxation for PwBD & Ex-Servicemen.',
        class12Subjects: 'Any graduation stream (Arts, Science, Engineering, Medicine, Commerce, Law).',
        minPercentage: 'Pass in any recognized Bachelor’s degree (final-year students may appear for Prelims).',
        categoryEligibility: 'Central Government reservation (EWS, OBC-NCL, SC, ST, PwBD) + relaxed attempt limits by category.',
        attemptsLimit: 'General/EWS: 6 attempts; OBC & General-PwBD: 9 attempts; SC/ST: Unlimited attempts up to age 37.',
        previousAdmissionRestriction: 'Serving IAS/IFS officers cannot reappear unless resigning; IPS/other services may reappear subject to UPSC rules.'
      },
      subjectWiseSyllabus: [
        { subject: 'Stage 1: Prelims (GS Paper I + CSAT Qualifying)', summary: 'Objective screening test (marks do not count in final merit).', chapters: [{ unit: 'GS Paper I (200 Marks)', topics: 'Current Events, History of India & National Movement, Indian & World Geography, Indian Polity & Governance, Economic & Social Development, Environment/Ecology/Climate Change, General Science.' }, { unit: 'CSAT Paper II (200 Marks · 33% Qualifying)', topics: 'Comprehension, Interpersonal/Logical Reasoning, Analytical Ability, Decision Making, Basic Numeracy & Data Interpretation (Class 10 level).' }] },
        { subject: 'Stage 2: Mains (9 Descriptive Papers · 1,750 Merit Marks)', summary: 'Essay (250) + GS I–IV (1,000) + Optional Paper I & II (500) + 2 Qualifying Language Papers.', chapters: [{ unit: 'Merit Papers', topics: 'Essay (250); GS-I Heritage/History/Society/Geography (250); GS-II Polity/Governance/International Relations (250); GS-III Economy/Science-Tech/Environment/Security (250); GS-IV Ethics, Integrity & Aptitude (250); Optional Subject Paper I & II (500).' }] }
      ],
      syllabus: 'Prelims (GS + Qualifying CSAT), Mains (Essay, 4 GS Papers incl. Ethics, 1 Optional Subject, 2 Qualifying Languages), and Personality Test (Interview).',
      examPattern: '3-stage year-long cycle: Prelims (May, 2 OMR papers) -> Mains (Sept, 9 descriptive 3-hour papers) -> Personality Test / Interview (Jan–April, 275 marks). Final Merit = 2,025 marks.',
      patternDetails: {
        papers: 'Prelims (2 papers) -> Mains (9 papers) -> Interview.',
        totalQuestions: 'Prelims: 100 Qs (GS) + 80 Qs (CSAT); Mains: Descriptive Essay/Answer writing.',
        totalMarks: '2,025 Merit Marks (1,750 Mains + 275 Interview).',
        duration: 'Prelims: 2 hrs + 2 hrs; Mains: 9 papers × 3 hrs each.',
        questionTypes: ['Objective MCQs (Prelims)', 'Structured Analytical Essays & 150/250-word Answers (Mains)', 'Board Interview (Stage 3)'],
        markingScheme: 'Prelims: +2 / -0.66 (GS), +2.5 / -0.83 (CSAT, 33% qualifying). Mains & Interview evaluated qualitatively.',
        negativeMarking: 'Yes in Prelims (1/3rd penalty).'
      },
      applicationProcess: ['Complete UPSC OTR at upsconline.nic.in and submit Prelims form in February.', 'Clear Prelims -> fill Detailed Application Form (DAF-I) for Mains -> Clear Mains -> DAF-II for Personality Test.'],
      requiredDocuments: ['Graduation Degree / Provisional Certificate', 'Class 10 DOB Proof', 'Valid Photo ID', 'Central Category / EWS / PwBD Certificates'],
      applicationFees: 'Previous-Year Reference: Rs. 100 (General/OBC/EWS Male); Exempted (Rs. 0) for Female, SC, ST, and PwBD candidates.',
      datesNote: 'Confirmed Annual UPSC Pattern: Notification Feb -> Prelims May -> Mains Sept -> Interviews Jan–April -> Final Result April/May.',
      admitCardInfo: 'Released separately for Prelims and Mains on upsconline.nic.in.',
      resultProcess: 'Stage-wise shortlisting: ~10–12x vacancies qualify for Mains; ~2.5–3x vacancies qualify for Interview; Final Merit List out of 2,025 marks.',
      counsellingProcedure: 'Service & Cadre Allocation by DoPT based on Final Rank, Category, Medical Fitness, and DAF preferences.',
      seatAllocationProcess: 'Rank + Service/Cadre preferences.',
      preparationStrategy: ['ALWAYS build a strong Plan B / employable skill or degree first — UPSC CSE has a <0.2% final selection rate.', 'Master Class 6–12 NCERTs, M. Laxmikanth (Polity), Spectrum (History), Economic Survey, and one daily newspaper.', 'Practice Mains answer writing early (20 questions in 180 minutes) and never underestimate CSAT qualifying paper.'],
      recommendedResources: ['NCERT Class 6–12 Social Science & Geography Textbooks', 'Official UPSC CSE Syllabus & Past 10-Year Papers (upsc.gov.in)', 'The Hindu / Indian Express + PIB + Economic Survey'],
      officialUrl: 'https://upsc.gov.in/',
      secondaryLinks: [{ label: 'UPSC Online OTR & Application', url: 'https://upsconline.nic.in/' }]
    },
    {
      id: 'sat',
      name: 'SAT (College Board)',
      shortName: 'SAT',
      category: 'International Undergraduate Admissions',
      level: 'International (Undergraduate)',
      lastVerified: LAST_VERIFIED,
      verificationStatus: {
        confirmed: 'Digital SAT: two sections (Reading and Writing; Math), adaptive modules, scored 400-1600 total. Administered by the College Board at test centres worldwide, including India.',
        previousYear: 'Recent international test dates ran across the year (typically March, May, June, August, October, November, December); registration fee and centre availability vary by country and year.',
        tentative: 'Exact upcoming test dates, fees in INR/USD and centre list for the next cycle — verify on the official College Board SAT portal before registering. Do not rely on third-party date lists.'
      },
      overview: 'The SAT is a standardised digital test by the College Board used by many universities abroad (and some Indian universities with international/liberal-arts admissions) as one part of undergraduate admission. It tests reading, writing and maths skills learned in school — it is not an Indian government entrance exam and does not replace JEE/NEET/CUET for Indian public institutions.',
      governingBody: 'College Board (USA)',
      purpose: 'Provide universities a common measure of college readiness in reading, writing and mathematics for undergraduate admission and some merit scholarships.',
      targetPrograms: 'Undergraduate programmes at SAT-accepting universities abroad and select Indian private/liberal-arts universities (confirm per university — policies change and many are test-optional).',
      coursesOffered: ['Undergraduate degrees at accepting institutions (admission also needs school transcripts, essays and other requirements)'],
      participatingColleges: ['Universities that accept SAT scores — check each university official admissions page; test-optional policies differ by institution and year.'],
      eligibility: 'No strict age limit set by the College Board; typically taken by Class 11-12 students planning undergraduate admission. You need a College Board account and valid photo ID accepted at your test centre.',
      eligibilityDetailed: {
        jeeMainQualification: 'Not applicable.',
        ageRestrictions: 'No fixed age limit; most test-takers are in Class 11 or 12.',
        class12Subjects: 'No prescribed subject combination; Reading/Writing and Maths up to early high-school level.',
        minPercentage: 'No minimum board percentage to take the SAT; universities set their own academic requirements.',
        categoryEligibility: 'Open to all; fee waivers are limited and eligibility-based — check official portal (Indian students should confirm current waiver rules).',
        attemptsLimit: 'You may retake the SAT on later test dates; universities differ on superscoring vs single-sitting — check each university policy.',
        previousAdmissionRestriction: 'None.'
      },
      subjectWiseSyllabus: [
        { subject: 'Reading and Writing', summary: 'Two adaptive modules; passages with one question each.', chapters: [{ unit: 'Craft, Information & Ideas', topics: 'Vocabulary in context, main idea, evidence, inferences, data from tables/graphs.' }, { unit: 'Standard English Conventions & Expression', topics: 'Grammar, punctuation, sentence structure, transitions, rhetorical synthesis.' }] },
        { subject: 'Math', summary: 'Two adaptive modules; calculator allowed throughout (built-in Desmos).', chapters: [{ unit: 'Algebra & Advanced Math', topics: 'Linear equations, systems, quadratics, functions, polynomials, exponentials.' }, { unit: 'Problem Solving, Data & Geometry', topics: 'Ratios, percentages, probability, statistics, geometry and trigonometry basics.' }] }
      ],
      syllabus: 'Reading and Writing (grammar, comprehension, evidence-based reasoning) and Math (algebra, advanced math, data analysis, geometry/trigonometry basics). Official practice is free on Khan Academy / College Board Bluebook app.',
      examPattern: 'Digital, adaptive: Reading and Writing 64 minutes (54 questions) + Math 70 minutes (44 questions), total about 2 hours 14 minutes plus break. Taken on the Bluebook app at a test centre.',
      patternDetails: {
        papers: '2 sections, each with 2 adaptive modules.',
        totalQuestions: '98 questions (54 Reading/Writing + 44 Math).',
        totalMarks: '400-1600 (200-800 per section).',
        duration: 'About 2 hours 14 minutes + 10-minute break.',
        questionTypes: ['Multiple choice', 'Student-produced responses (Math grid-ins)'],
        markingScheme: 'No negative marking for wrong answers; scores are scaled (equated) per test form.',
        negativeMarking: 'No.'
      },
      applicationProcess: ['Create a College Board account and register for an international test date/centre on the official SAT portal.', 'Download the Bluebook app, complete exam setup, and carry your admission ticket + accepted photo ID on test day.', 'Send scores to universities from your College Board account (some universities allow self-reporting — check each policy).'],
      requiredDocuments: ['Admission ticket', 'Valid photo ID accepted by College Board for India (check official ID list)', 'Device meeting Bluebook requirements if not provided by centre (confirm with centre)'],
      applicationFees: 'Fee varies by year/country and optional services (score sends, late registration). Verify the current international registration fee on the official College Board portal — do not pay third-party agents.',
      datesNote: 'Tentative pattern only: international SAT dates are spread through the year. Confirm exact dates, deadlines and centre availability on satsuite.collegeboard.org before planning.',
      admitCardInfo: 'Admission ticket is generated in your College Board account / Bluebook after registration and exam setup.',
      resultProcess: 'Scores are released online in your College Board account, typically a few weeks after the test (exact release date shown at registration).',
      counsellingProcedure: 'No central counselling. Apply separately to each university; SAT is only one part of the application.',
      seatAllocationProcess: 'Each university decides admission holistically (grades, essays, activities, SAT if required/considered).',
      preparationStrategy: ['Use free official practice (Bluebook full-length tests + Khan Academy) before buying any course.', 'Check whether your target universities are test-required, test-optional or test-blind this year.', 'Plan budget honestly: test fee + score sends + application fees add up; look for fee waivers you genuinely qualify for.'],
      recommendedResources: ['College Board SAT Suite official site and Bluebook app', 'Khan Academy free Official SAT Practice'],
      officialUrl: 'https://satsuite.collegeboard.org/sat',
      secondaryLinks: [{ label: 'SAT Registration (College Board)', url: 'https://satsuite.collegeboard.org/sat/registration' }]
    }
  ];

  // Attach cleanly onto window.UNLOST_DATA so ALL existing pages (dashboard, survey, colleges, careers, exams) share these 19 rich records!
  window.UNLOST_EXAMS_31 = EXAMS_31;
  if (window.UNLOST_DATA && typeof window.UNLOST_DATA === 'object') {
    window.UNLOST_DATA.entranceExams = EXAMS_31;
  }
})();
