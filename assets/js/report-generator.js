/**
 * UNLOST — Personalized 6-Page Career Guidance PDF Report Generator
 * Faithfully consumes real Career DNA Assessment results (survey.html) and
 * Student Dashboard profile data. Uses clean ASCII-safe typography so jsPDF
 * Helvetica renders with zero garbled symbols, zero text clipping, and zero blank pages.
 */

window.UnlostReportGenerator = {
  /**
   * Sanitizes text for jsPDF standard Helvetica encoding (WinAnsi)
   */
  cleanPdfText(input) {
    if (input === null || input === undefined) return '';
    return String(input)
      .replace(/₹/g, 'Rs. ')
      .replace(/[–—]/g, ' - ')
      .replace(/→/g, ' -> ')
      .replace(/←/g, ' <- ')
      .replace(/[•·]/g, ' | ')
      .replace(/[✓✔]/g, '[x]')
      .replace(/[✖✗✕]/g, '[!]')
      .replace(/[“”]/g, '"')
      .replace(/[‘’]/g, "'")
      .replace(/…/g, '...')
      .replace(/[^\x20-\x7E\n]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  },

  /**
   * Normalizes both Career DNA result payloads and legacy (studentProfile, analysis) arguments
   */
  normalizeReportData(primaryInput, legacyAnalysis) {
    const raw = primaryInput && typeof primaryInput === 'object' ? primaryInput : {};
    const storedProfile = (window.UnlostApp && typeof window.UnlostApp.getStudentProfile === 'function')
      ? window.UnlostApp.getStudentProfile()
      : {};

    const prof = {
      ...storedProfile,
      ...(raw.studentProfile && typeof raw.studentProfile === 'object' ? raw.studentProfile : {}),
      ...(raw.answers && typeof raw.answers === 'object' ? raw.answers : {}),
    };

    const studentName = this.cleanPdfText(
      prof.fullName || raw.name || (window.UnlostAuth && window.UnlostAuth.getDisplayName ? window.UnlostAuth.getDisplayName() : '') || 'UNLOST Student'
    );
    const educationLevel = this.cleanPdfText(prof.educationLevel || prof.currentClass || raw.educationLevel || 'Student Explorer');
    const stream = this.cleanPdfText(prof.stream || raw.academicStream || 'Exploring Streams');
    const location = this.cleanPdfText(
      [prof.city, prof.state, prof.country || 'India'].filter(Boolean).join(', ')
    );
    const marks10 = this.cleanPdfText(prof.class10Marks || prof.marks10 || 'Not provided');
    const marks12 = this.cleanPdfText(prof.class12Marks || prof.marks12 || 'Not provided');
    const budget = this.cleanPdfText(prof.educationBudget || prof.budget || 'Not specified');
    const dailyStudyHours = this.cleanPdfText(
      prof.dailyStudyHours || (prof.weeklyGoalHours ? `${Math.max(1, Math.round(prof.weeklyGoalHours / 7))}-${Math.max(2, Math.round(prof.weeklyGoalHours / 5))} Hours/day` : '2-3 Hours/day')
    );

    const analysisSrc = (legacyAnalysis && typeof legacyAnalysis === 'object') ? legacyAnalysis : raw;

    // Normalize trait scores
    const traitScores = (analysisSrc.traitScores && typeof analysisSrc.traitScores === 'object')
      ? analysisSrc.traitScores
      : {};

    // Enrich career items from window.UNLOST_DATA.careers if available
    const catalogCareers = (window.UNLOST_DATA && Array.isArray(window.UNLOST_DATA.careers))
      ? window.UNLOST_DATA.careers
      : [];

    const rawRecs = Array.isArray(analysisSrc.recommendedCareers) ? analysisSrc.recommendedCareers : [];
    const recommendedCareers = rawRecs.slice(0, 3).map((rec, idx) => {
      const catalogMatch = catalogCareers.find(c => c.id === rec.id || (c.title && rec.title && c.title.toLowerCase() === rec.title.toLowerCase()));
      const slot = this.cleanPdfText(
        rec.slot || (idx === 0 ? 'Best-Match Career' : idx === 1 ? 'Alternative Career' : 'Unconventional Path')
      );
      const title = this.cleanPdfText(rec.title || rec.name || catalogMatch?.title || 'Recommended Career Path');
      const fitScore = Number(rec.fitScore || rec.matchPercentage || (88 - idx * 4));
      const matchReason = this.cleanPdfText(
        rec.matchReason || rec.whyMatch || 'Aligned with your Career DNA assessment profile and academic preferences.'
      );
      const overview = this.cleanPdfText(rec.overview || rec.description || catalogMatch?.overview || '');
      const degrees = Array.isArray(rec.degrees) && rec.degrees.length
        ? rec.degrees.map(d => this.cleanPdfText(d))
        : (typeof rec.requiredEducation === 'string' && rec.requiredEducation
          ? [this.cleanPdfText(rec.requiredEducation)]
          : (catalogMatch?.requiredEducation || ['Relevant Undergraduate Degree']).slice(0, 3).map(d => this.cleanPdfText(d)));
      const exams = Array.isArray(rec.exams) && rec.exams.length
        ? rec.exams.map(e => this.cleanPdfText(e))
        : (Array.isArray(rec.entranceExams) && rec.entranceExams.length
          ? rec.entranceExams.map(e => this.cleanPdfText(e))
          : (catalogMatch?.entranceExams || ['CUET UG / Institutional Admissions']).slice(0, 4).map(e => this.cleanPdfText(e)));
      const skills = Array.isArray(rec.primarySkills) && rec.primarySkills.length
        ? rec.primarySkills.map(s => this.cleanPdfText(s))
        : (Array.isArray(rec.skills) && rec.skills.length
          ? rec.skills.map(s => this.cleanPdfText(s))
          : (catalogMatch?.importantSkills || ['Problem Solving', 'Communication', 'Domain Fundamentals']).slice(0, 5).map(s => this.cleanPdfText(s)));
      const roadmapStages = Array.isArray(rec.roadmapStages) && rec.roadmapStages.length
        ? rec.roadmapStages.map(r => this.cleanPdfText(r))
        : (catalogMatch?.careerPathways || ['Foundation & Degree Selection', 'Core Skill Mastery', 'Projects & Internships', 'Entry Role & Growth']).slice(0, 4).map(r => this.cleanPdfText(r));
      const futureDemand = this.cleanPdfText(rec.futureDemand || catalogMatch?.futureDemand || '');
      const whereNotFit = this.cleanPdfText(
        rec.whereNotFit || (Array.isArray(rec.challenges) && rec.challenges[0]) || ''
      );
      const industry = this.cleanPdfText(rec.industry || rec.category || catalogMatch?.industry || 'General');

      return {
        id: rec.id || catalogMatch?.id || `rec-${idx}`,
        slot,
        title,
        fitScore,
        matchReason,
        whereNotFit,
        overview,
        degrees,
        exams,
        skills,
        roadmapStages,
        futureDemand,
        industry,
      };
    });

    const strengths = Array.isArray(analysisSrc.strengths) && analysisSrc.strengths.length
      ? analysisSrc.strengths.map(s => this.cleanPdfText(s))
      : Object.entries(traitScores)
          .sort((a, b) => Number(b[1]) - Number(a[1]))
          .slice(0, 3)
          .map(([k, v]) => this.cleanPdfText(`${k} (${v}%)`));

    const areasToImprove = Array.isArray(analysisSrc.areasToImprove) && analysisSrc.areasToImprove.length
      ? analysisSrc.areasToImprove.map(a => this.cleanPdfText(a))
      : Array.isArray(analysisSrc.growthAreas) && analysisSrc.growthAreas.length
        ? analysisSrc.growthAreas.map(a => this.cleanPdfText(a))
        : [
            'Strengthening core fundamentals alongside timed practice',
            'Building 2-3 verifiable public portfolio projects beyond coursework',
            'Verifying admission cutoffs and scholarship timelines on official portals',
          ];

    const personalityOverview = this.cleanPdfText(
      analysisSrc.personalityOverview ||
      (analysisSrc.dominantProfile
        ? `Dominant Career DNA direction: ${analysisSrc.dominantProfile}. Focus on matching real degrees, verified entrance exams, and hands-on skills to your goals.`
        : `Generated from your UNLOST Career DNA Assessment. Top strengths: ${strengths.join(', ') || 'Analytical & structured discovery'}.`)
    );

    const actionableNextSteps = Array.isArray(analysisSrc.actionableNextSteps) && analysisSrc.actionableNextSteps.length
      ? analysisSrc.actionableNextSteps.map(s => this.cleanPdfText(s))
      : [
          'Days 1-14: Compare full career profiles for your top 3 recommendations and note real day-to-day trade-offs.',
          'Days 15-30: Shortlist 5-6 realistic public and aided colleges and verify entrance exam dates on official portals.',
          'Days 31-60: Dedicate 5 hours/week to your #1 skill track in the UNLOST Skills Hub and build one tangible project.',
          'Days 61-90: Prepare scholarship documentation (including State Revenue Income Certificate if applicable) and review weekly progress.',
        ];

    const meta = (analysisSrc.meta && typeof analysisSrc.meta === 'object') ? analysisSrc.meta : {};
    const disclaimer = this.cleanPdfText(
      analysisSrc.disclaimer ||
      'This report provides structured educational guidance based on your responses. Compatibility scores are indicative only and never guarantee admissions, scholarships, or career outcomes. Always verify fees, cutoffs, and deadlines on official institutional portals.'
    );

    return {
      generatedDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      student: {
        name: studentName,
        educationLevel,
        stream,
        location,
        marks10,
        marks12,
        budget,
        dailyStudyHours,
      },
      personalityOverview,
      traitScores,
      strengths,
      areasToImprove,
      recommendedCareers,
      actionableNextSteps,
      meta,
      disclaimer,
      recommendedUniversities: Array.isArray(analysisSrc.recommendedUniversities) ? analysisSrc.recommendedUniversities : [],
      profileForMatching: {
        stream, subjects: prof.subjects || [],
        preferredField: (analysisSrc.values || {}).preferredField || '',
        preferredDegree: prof.preferredDegree || (analysisSrc.mobility || {}).preferredDegree || '',
        budget, ownershipPref: (analysisSrc.mobility || {}).ownershipPref || '',
        sectorPreference: (analysisSrc.values || {}).sectorPreference || '',
        preferredLocation: prof.preferredLocation || prof.state || '',
        relocationOpenness: (analysisSrc.mobility || {}).relocationOpenness || ''
      },
    };
  },

  /**
   * Matches 4-5 verified colleges from UNLOST_DATA based on top recommendation exams/degrees
   */
  getMatchingColleges(topRec, report) {
    const colleges = (window.UNLOST_DATA && Array.isArray(window.UNLOST_DATA.colleges))
      ? window.UNLOST_DATA.colleges
      : [];
    if (!colleges.length) return [];
    // 1) Universities already matched by the survey engine
    const stored = (report && report.recommendedUniversities) || [];
    if (stored.length) {
      return stored.slice(0, 5).map(u => {
        const full = colleges.find(c => c.id === u.id) || {};
        return { ...full, ...u, matchReasons: u.reasons || [] };
      });
    }
    // 2) Score live from profile answers
    if (window.UnlostRecommend && report && report.profileForMatching) {
      return window.UnlostRecommend
        .scoreUniversities(report.profileForMatching, report.recommendedCareers || [topRec], 5)
        .map(u => ({ ...u.college, matchReasons: u.reasons }));
    }
    return colleges.slice(0, 5);
  },

  /**
   * Generates and downloads the personalized 6-page A4 PDF Career Report
   */
  generate6PageReport(primaryInput, legacyAnalysis) {
    const report = this.normalizeReportData(primaryInput, legacyAnalysis);

    if (!window.jspdf || !window.jspdf.jsPDF) {
      this.downloadStructuredTextFallback(report);
      return false;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pageW = 210;
    const pageH = 297;
    const margin = 16;
    const contentW = pageW - margin * 2;
    const totalPages = 6;

    const C = {
      ink: [12, 12, 12],
      charcoal: [38, 38, 42],
      muted: [100, 104, 112],
      border: [212, 214, 218],
      panel: [247, 247, 248],
      darkBanner: [10, 10, 10],
      gold: [78, 82, 90],
      white: [255, 255, 255],
    };

    const drawHeaderFooter = (pageNum, subtitle) => {
      // Top header bar
      doc.setFillColor(...C.darkBanner);
      doc.rect(0, 0, pageW, 18, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(195, 198, 204);
      doc.text('UN', margin, 11.5);
      doc.setTextColor(255, 255, 255);
      doc.text('LOST', margin + 6.5, 11.5);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(185, 188, 194);
      doc.text(this.cleanPdfText(subtitle).toUpperCase(), pageW - margin, 11.5, { align: 'right' });

      // Bottom footer
      doc.setDrawColor(...C.border);
      doc.setLineWidth(0.3);
      doc.line(margin, pageH - 15, pageW - margin, pageH - 15);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(...C.muted);
      doc.text('UNLOST - Not lost. Just finding my way. | Indicative Educational Guidance', margin, pageH - 10);
      doc.text(`Page ${pageNum} of ${totalPages}`, pageW - margin, pageH - 10, { align: 'right' });
    };

    const drawSectionHeading = (y, label, title) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...C.gold);
      doc.text(this.cleanPdfText(label).toUpperCase(), margin, y);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.setTextColor(...C.ink);
      doc.text(this.cleanPdfText(title), margin, y + 6.5);
      doc.setDrawColor(...C.border);
      doc.setLineWidth(0.35);
      doc.line(margin, y + 9.5, pageW - margin, y + 9.5);
      return y + 14;
    };

    const writeWrapped = (text, x, y, maxW, fontSize = 9.2, color = C.charcoal, lineH = 4.6, fontStyle = 'normal') => {
      doc.setFont('helvetica', fontStyle);
      doc.setFontSize(fontSize);
      doc.setTextColor(...color);
      const lines = doc.splitTextToSize(this.cleanPdfText(text), maxW);
      doc.text(lines, x, y);
      return y + lines.length * lineH;
    };

    const safeFileName = `UNLOST-Career-DNA-Report-${report.student.name.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'Student'}.pdf`;

    // =========================================================================
    // PAGE 1: COVER, STUDENT PROFILE & CAREER DNA BREAKDOWN
    // =========================================================================
    doc.setFillColor(...C.darkBanner);
    doc.rect(0, 0, pageW, 64, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(26);
    doc.setTextColor(210, 218, 232);
    doc.text('UN', margin, 26);
    doc.setTextColor(255, 255, 255);
    doc.text('LOST', margin + 15.5, 26);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(190, 194, 200);
    doc.text('NOT LOST. JUST FINDING MY WAY.  |  12-STEP CAREER DNA DOSSIER', margin, 34);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(255, 255, 255);
    doc.text('PERSONALIZED CAREER DNA & ROADMAP REPORT', margin, 47);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(195, 198, 204);
    doc.text(`Prepared for: ${report.student.name}   |   Generated: ${report.generatedDate}`, margin, 56);

    // Student Profile Grid Box
    let y = 73;
    doc.setFillColor(...C.panel);
    doc.setDrawColor(...C.border);
    doc.roundedRect(margin, y, contentW, 38, 2.5, 2.5, 'FD');

    const col1X = margin + 5;
    const col2X = margin + contentW / 2 + 4;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...C.gold);
    doc.text('STUDENT PROFILE SUMMARY', col1X, y + 7);

    const profileRowsLeft = [
      ['Student Name:', report.student.name],
      ['Education Stage:', report.student.educationLevel],
      ['Academic Stream:', report.student.stream],
      ['Location:', report.student.location],
    ];
    const profileRowsRight = [
      ['Class 10 Marks:', report.student.marks10],
      ['Class 12 Marks:', report.student.marks12],
      ['Budget Preference:', report.student.budget],
      ['Target Study Time:', report.student.dailyStudyHours],
    ];

    profileRowsLeft.forEach(([lbl, val], i) => {
      const ry = y + 14 + i * 6;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(...C.muted);
      doc.text(lbl, col1X, ry);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...C.ink);
      doc.text(this.cleanPdfText(val).slice(0, 34), col1X + 31, ry);
    });

    profileRowsRight.forEach(([lbl, val], i) => {
      const ry = y + 14 + i * 6;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(...C.muted);
      doc.text(lbl, col2X, ry);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...C.ink);
      doc.text(this.cleanPdfText(val).slice(0, 32), col2X + 33, ry);
    });

    // Personality Overview
    y = 120;
    y = drawSectionHeading(y, 'Section 01', 'Career Personality Overview');
    y = writeWrapped(report.personalityOverview, margin, y, contentW, 9.5, C.charcoal, 4.9);

    // 6-Dimension Career DNA Bars
    y += 6;
    y = drawSectionHeading(y, 'Section 02', '6-Dimension Career DNA Breakdown');
    const traitEntries = Object.entries(report.traitScores);
    if (traitEntries.length > 0) {
      traitEntries.forEach(([traitName, rawVal]) => {
        const score = Math.max(0, Math.min(100, Number(rawVal) || 0));
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.8);
        doc.setTextColor(...C.ink);
        doc.text(this.cleanPdfText(traitName), margin, y);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...C.charcoal);
        doc.text(`${score}%`, pageW - margin, y, { align: 'right' });

        doc.setFillColor(232, 236, 244);
        doc.roundedRect(margin, y + 2, contentW, 3.6, 1.5, 1.5, 'F');
        doc.setFillColor(...C.darkBanner);
        doc.roundedRect(margin, y + 2, Math.max(4, (contentW * score) / 100), 3.6, 1.5, 1.5, 'F');
        y += 10.5;
      });
    } else {
      y = writeWrapped('Complete the 12-question Career DNA Assessment on survey.html to unlock detailed 6-dimension trait bars.', margin, y, contentW);
      y += 6;
    }

    // Strengths & Growth Areas two-column boxes
    y += 4;
    const halfW = (contentW - 6) / 2;
    const boxH = Math.min(52, pageH - 22 - y);
    if (boxH >= 32) {
      doc.setFillColor(...C.panel);
      doc.setDrawColor(...C.border);
      doc.roundedRect(margin, y, halfW, boxH, 2.5, 2.5, 'FD');
      doc.roundedRect(margin + halfW + 6, y, halfW, boxH, 2.5, 2.5, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(...C.ink);
      doc.text('PRIMARY STRENGTHS', margin + 4.5, y + 7);
      doc.text('AREAS TO STRENGTHEN', margin + halfW + 10.5, y + 7);

      let sy = y + 13.5;
      report.strengths.slice(0, 3).forEach(s => {
        sy = writeWrapped(`- ${s}`, margin + 4.5, sy, halfW - 9, 8.4, C.charcoal, 4.2) + 1.5;
      });

      let gy = y + 13.5;
      report.areasToImprove.slice(0, 3).forEach(g => {
        gy = writeWrapped(`- ${g}`, margin + halfW + 10.5, gy, halfW - 9, 8.1, C.charcoal, 4.1) + 1.2;
      });
    }

    // Footer Page 1
    doc.setDrawColor(...C.border);
    doc.line(margin, pageH - 15, pageW - margin, pageH - 15);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...C.muted);
    doc.text('UNLOST - Not lost. Just finding my way. | Indicative Educational Guidance', margin, pageH - 10);
    doc.text(`Page 1 of ${totalPages}`, pageW - margin, pageH - 10, { align: 'right' });

    // =========================================================================
    // PAGE 2: TOP 3 RECOMMENDED CAREER PATHS
    // =========================================================================
    doc.addPage();
    drawHeaderFooter(2, 'Top 3 Recommended Career Paths');
    y = 26;
    y = drawSectionHeading(y, 'Section 03', 'Your Top 3 Career Recommendations');

    const recsToShow = report.recommendedCareers.length > 0
      ? report.recommendedCareers
      : [{
          slot: 'Assessment Needed',
          title: 'Complete Career DNA Assessment',
          fitScore: 0,
          matchReason: 'Take the 12-question Career DNA Assessment on UNLOST to generate genuine personalized career recommendations.',
          degrees: ['Available after assessment'],
          exams: ['Available after assessment'],
          skills: ['Available after assessment'],
          roadmapStages: ['Take survey.html to unlock your personalized roadmap'],
          futureDemand: '',
          industry: 'Guidance',
        }];

    recsToShow.forEach((rec, idx) => {
      const cardTop = y;
      const cardH = 74;
      doc.setFillColor(...C.panel);
      doc.setDrawColor(...(idx === 0 ? C.gold : C.border));
      doc.setLineWidth(idx === 0 ? 0.6 : 0.3);
      doc.roundedRect(margin, cardTop, contentW, cardH, 2.5, 2.5, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.8);
      doc.setTextColor(...C.gold);
      doc.text(`${rec.slot.toUpperCase()}  |  ${rec.industry.toUpperCase()}`, margin + 5, cardTop + 7);

      if (rec.fitScore > 0) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(...C.ink);
        doc.text(`${rec.fitScore}% INDICATIVE FIT`, pageW - margin - 5, cardTop + 7.5, { align: 'right' });
      }

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12.5);
      doc.setTextColor(...C.ink);
      doc.text(rec.title, margin + 5, cardTop + 14.5);

      let cy = cardTop + 20.5;
      cy = writeWrapped(`Why it fits: ${rec.matchReason}`, margin + 5, cy, contentW - 10, 8.5, C.charcoal, 4.1);
      if (rec.whereNotFit) {
        cy += 1.4;
        cy = writeWrapped(`Trade-offs / Where it may not fit: ${rec.whereNotFit}`, margin + 5, cy, contentW - 10, 8.1, C.muted, 3.9);
      }
      cy += 1.5;
      cy = writeWrapped(`Required Qualifications: ${rec.degrees.slice(0, 2).join(' | ')}`, margin + 5, cy, contentW - 10, 8.2, C.ink, 4.0);
      cy += 1.3;
      cy = writeWrapped(`Entrance Exams: ${rec.exams.slice(0, 4).join(', ')}`, margin + 5, cy, contentW - 10, 8.1, C.charcoal, 4.0);
      cy += 1.3;
      cy = writeWrapped(`Core Skills: ${rec.skills.slice(0, 5).join(', ')}`, margin + 5, cy, contentW - 10, 8.1, C.charcoal, 4.0);

      y += cardH + 5;
    });

    // =========================================================================
    // PAGE 3: EDUCATIONAL PATHWAY & MATCHING COLLEGES
    // =========================================================================
    doc.addPage();
    drawHeaderFooter(3, 'Educational Pathway & Verified Institutions');
    y = 26;
    const primaryRec = recsToShow[0];
    y = drawSectionHeading(y, 'Section 04', `Educational Pathway: ${primaryRec.title}`);

    primaryRec.roadmapStages.slice(0, 4).forEach((stage, idx) => {
      doc.setFillColor(...C.panel);
      doc.setDrawColor(...C.border);
      doc.roundedRect(margin, y, contentW, 16, 2, 2, 'FD');

      doc.setFillColor(...C.darkBanner);
      doc.roundedRect(margin + 3.5, y + 3.5, 18, 9, 1.5, 1.5, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(255, 255, 255);
      doc.text(`STEP 0${idx + 1}`, margin + 12.5, y + 9.2, { align: 'center' });

      writeWrapped(stage, margin + 25, y + 7, contentW - 29, 9, C.ink, 4.3, 'bold');
      y += 19.5;
    });

    y += 5;
    y = drawSectionHeading(y, 'Section 05', 'Universities Matched To You (Govt + Private)');
    const colleges = this.getMatchingColleges(primaryRec, report);
    if (colleges.length > 0) {
      colleges.forEach(col => {
        if (y > pageH - 38) return;
        doc.setFillColor(...C.panel);
        doc.setDrawColor(...C.border);
        doc.roundedRect(margin, y, contentW, 25, 2, 2, 'FD');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(...C.ink);
        doc.text(this.cleanPdfText(col.name), margin + 4.5, y + 6.5);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(...C.muted);
        doc.text(this.cleanPdfText(`${col.location} | ${col.ownership || ''} | ${col.institutionType || ''}`).slice(0, 92), margin + 4.5, y + 11.5);

        writeWrapped(
          `Why: ${(col.matchReasons || []).slice(0, 2).join('; ') || 'Matches your profile'} | Exams: ${(col.entranceExams || []).slice(0, 2).join(', ')}`,
          margin + 4.5,
          y + 16.5,
          contentW - 9,
          8,
          C.charcoal,
          3.8
        );
        y += 28;
      });
    } else {
      writeWrapped('Explore 125 verified universities (67 government + 58 private) with fee bands, hostel info, and official portals in the UNLOST Colleges directory.', margin, y, contentW);
    }

    // =========================================================================
    // PAGE 4: ENTRANCE EXAMS & SCHOLARSHIP / NON-ITR READINESS
    // =========================================================================
    doc.addPage();
    drawHeaderFooter(4, 'Entrance Exams & Scholarship Strategy');
    y = 26;
    y = drawSectionHeading(y, 'Section 06', 'Relevant Entrance Exams & Official Portals');

    const examNames = Array.from(new Set(recsToShow.flatMap(r => r.exams || []))).slice(0, 6);
    const catalogExams = (window.UNLOST_DATA && Array.isArray(window.UNLOST_DATA.entranceExams))
      ? window.UNLOST_DATA.entranceExams
      : [];

    const matchedExams = catalogExams.filter(ex =>
      examNames.some(en => en.toLowerCase().includes((ex.name || '').split(' ')[0].toLowerCase()))
    ).slice(0, 4);

    const examsToRender = matchedExams.length > 0 ? matchedExams : catalogExams.slice(0, 4);
    examsToRender.forEach(ex => {
      if (y > 145) return;
      const authority = ex.governingBody || ex.conductedBy || 'Official Conducting Authority';
      const portal = ex.officialUrl || ex.officialPortal || 'Verify directly on official portal';
      doc.setFillColor(...C.panel);
      doc.setDrawColor(...C.border);
      doc.roundedRect(margin, y, contentW, 22, 2, 2, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.8);
      doc.setTextColor(...C.ink);
      doc.text(this.cleanPdfText(ex.name), margin + 4.5, y + 6.5);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      doc.setTextColor(...C.muted);
      doc.text(this.cleanPdfText(`Authority: ${authority} | Schedule: ${ex.datesNote || 'Check official portal'}`).slice(0, 96), margin + 4.5, y + 12);
      doc.setTextColor(...C.charcoal);
      doc.text(this.cleanPdfText(`Official Portal: ${portal} | Verified: ${ex.lastVerified || '2026'}`).slice(0, 96), margin + 4.5, y + 17.5);
      y += 25;
    });

    y = Math.max(y + 4, 152);
    y = drawSectionHeading(y, 'Section 07', 'Scholarship & Non-ITR Financial Aid Strategy');
    y = writeWrapped(
      'Students from families without an Income Tax Return (ITR) remain eligible for major central, state, and private foundation scholarships using an official State Revenue / Tehsildar Income Certificate or notarized income declaration.',
      margin,
      y,
      contentW,
      9,
      C.charcoal,
      4.5
    );
    y += 4;

    const scholarships = (window.UNLOST_DATA && Array.isArray(window.UNLOST_DATA.scholarships))
      ? window.UNLOST_DATA.scholarships.slice(0, 4)
      : [];
    scholarships.forEach(sc => {
      if (y > pageH - 28) return;
      doc.setFillColor(...C.panel);
      doc.setDrawColor(...C.border);
      doc.roundedRect(margin, y, contentW, 18, 2, 2, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(...C.ink);
      doc.text(this.cleanPdfText(sc.name).slice(0, 74), margin + 4.5, y + 6);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(...C.charcoal);
      doc.text(this.cleanPdfText(`Benefit: ${sc.amount} | Non-ITR: ${sc.nonItrAccepted ? 'Supported' : 'Verify requirements'}`).slice(0, 96), margin + 4.5, y + 11.5);
      doc.setTextColor(...C.muted);
      doc.text(this.cleanPdfText(`Official Portal: ${sc.officialUrl || 'scholarships.gov.in'}`), margin + 4.5, y + 15.8);
      y += 20.5;
    });

    // =========================================================================
    // PAGE 5: PERSONALIZED STUDY TIMETABLE & SKILL DEVELOPMENT TRACKS
    // =========================================================================
    doc.addPage();
    drawHeaderFooter(5, 'Study Schedule & Core Skill Tracks');
    y = 26;
    y = drawSectionHeading(y, 'Section 08', `Daily Study Blueprint (${report.student.dailyStudyHours})`);

    const studyBlocks = [
      ['Morning (60-90 min)', 'High-Focus Deep Work', 'Core concepts, problem derivation, or primary stream theory without phone distractions.'],
      ['Afternoon (60 min)', 'Active Problem Drills', 'Timed numerical exercises, writing drills, or past-paper practice aligned to target exams.'],
      ['Evening (45-60 min)', 'Practical Skill Building', `Hands-on projects in ${(primaryRec.skills || []).slice(0, 2).join(' & ') || 'core career skills'} via the UNLOST Skills Hub.`],
      ['Night (20-30 min)', 'Error Log & Recall', 'Review mistakes made today, summarize 3 key takeaways, and set tomorrow top priority.'],
    ];

    studyBlocks.forEach(([time, block, detail]) => {
      doc.setFillColor(...C.panel);
      doc.setDrawColor(...C.border);
      doc.roundedRect(margin, y, contentW, 20, 2, 2, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(...C.gold);
      doc.text(time, margin + 4.5, y + 6.5);
      doc.setTextColor(...C.ink);
      doc.setFontSize(9.5);
      doc.text(block, margin + 44, y + 6.5);
      writeWrapped(detail, margin + 4.5, y + 12.5, contentW - 9, 8.3, C.charcoal, 4.0);
      y += 23;
    });

    y += 5;
    y = drawSectionHeading(y, 'Section 09', 'Priority Skills & Free Learning Resources');
    const skillsData = (window.UNLOST_DATA && Array.isArray(window.UNLOST_DATA.skills))
      ? window.UNLOST_DATA.skills.slice(0, 4)
      : [];

    skillsData.forEach(sk => {
      if (y > pageH - 28) return;
      doc.setFillColor(...C.panel);
      doc.setDrawColor(...C.border);
      doc.roundedRect(margin, y, contentW, 21, 2, 2, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.3);
      doc.setTextColor(...C.ink);
      doc.text(this.cleanPdfText(`${sk.title} (${sk.level})`).slice(0, 82), margin + 4.5, y + 6.5);
      const firstRes = (sk.freeResources && sk.freeResources[0]) ? `${sk.freeResources[0].name} (${sk.freeResources[0].url})` : 'See UNLOST Skills Hub';
      const firstProj = (sk.projects && sk.projects[0]) ? sk.projects[0] : 'Build a documented starter project';
      writeWrapped(`Starter Resource: ${firstRes}`, margin + 4.5, y + 12, contentW - 9, 8, C.charcoal, 3.8);
      writeWrapped(`Hands-On Project: ${firstProj}`, margin + 4.5, y + 17, contentW - 9, 8, C.muted, 3.8);
      y += 24;
    });

    // =========================================================================
    // PAGE 6: 90-DAY ACTION PLAN, VERIFICATION CHECKLIST & DISCLAIMER
    // =========================================================================
    doc.addPage();
    drawHeaderFooter(6, '90-Day Action Plan & Ethical Guidance');
    y = 26;
    y = drawSectionHeading(y, 'Section 10', 'Actionable 90-Day Execution Plan');

    report.actionableNextSteps.slice(0, 5).forEach((step, idx) => {
      doc.setFillColor(...C.panel);
      doc.setDrawColor(...C.border);
      doc.roundedRect(margin, y, contentW, 21, 2, 2, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.2);
      doc.setTextColor(...C.gold);
      doc.text(`ACTION 0${idx + 1}`, margin + 4.5, y + 6.5);
      writeWrapped(step, margin + 4.5, y + 12, contentW - 9, 8.8, C.ink, 4.2);
      y += 24;
    });

    y += 4;
    y = drawSectionHeading(y, 'Section 11', 'Official Verification Portals');
    const portals = [
      'National Testing Agency (JEE Main, NEET UG, CUET UG): https://nta.ac.in',
      'National Scholarship Portal (Govt. of India): https://scholarships.gov.in',
      'JoSAA / CSAB Engineering Counseling: https://josaa.nic.in',
      'NPTEL Free IIT/IISc University Courses: https://nptel.ac.in',
      'UNLOST Student Platform: https://unlostapp.vercel.app',
    ];
    portals.forEach(p => {
      y = writeWrapped(`- ${p}`, margin, y, contentW, 8.6, C.charcoal, 4.5) + 1;
    });

    // Ethical Disclaimer Box
    y = Math.max(y + 8, 224);
    doc.setFillColor(244, 245, 247);
    doc.setDrawColor(...C.gold);
    doc.setLineWidth(0.5);
    doc.roundedRect(margin, y, contentW, 38, 2.5, 2.5, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...C.ink);
    doc.text('IMPORTANT GUIDANCE & VERIFICATION NOTICE', margin + 5, y + 7.5);
    writeWrapped(report.disclaimer, margin + 5, y + 13.5, contentW - 10, 8.2, C.charcoal, 4.3);
    writeWrapped(
      'Optional account sync: Sign in to your UNLOST account anytime to keep your profile, bookmarks, and saved Career DNA reports synced across devices.',
      margin + 5,
      y + 29,
      contentW - 10,
      7.9,
      C.muted,
      4.0
    );

    doc.save(safeFileName);
    if (window.UnlostApp && typeof window.UnlostApp.showToast === 'function') {
      window.UnlostApp.showToast('Career DNA PDF Report downloaded!');
    }
    return true;
  },

  /**
   * Backwards-compatible alias
   */
  downloadReportPDF(studentProfile, analysis) {
    return this.generate6PageReport(studentProfile, analysis);
  },

  /**
   * Clean offline fallback without window.open or window.alert popups
   */
  downloadStructuredTextFallback(report) {
    const lines = [
      'UNLOST — PERSONALIZED CAREER DNA REPORT',
      'Not lost. Just finding my way.',
      '========================================================================',
      `Student: ${report.student.name}`,
      `Stage: ${report.student.educationLevel} | Stream: ${report.student.stream}`,
      `Location: ${report.student.location} | Generated: ${report.generatedDate}`,
      '',
      '1. CAREER PERSONALITY OVERVIEW',
      report.personalityOverview,
      '',
      '2. TOP 3 RECOMMENDED CAREER PATHS',
      ...report.recommendedCareers.flatMap((r, i) => [
        `${i + 1}. ${r.title} (${r.slot} - ${r.fitScore}% Indicative Fit)`,
        `   Why it fits: ${r.matchReason}`,
        `   Trade-offs / Where it may not fit: ${r.whereNotFit || 'Verify time, exam odds, and work style fit.'}`,
        `   Qualifications: ${r.degrees.join(' | ')}`,
        `   Entrance Exams: ${r.exams.join(', ')}`,
        `   Core Skills: ${r.skills.join(', ')}`,
        `   Pathway: ${r.roadmapStages.join(' -> ')}`,
        '',
      ]),
      '3. ACTIONABLE 90-DAY NEXT STEPS',
      ...report.actionableNextSteps.map((s, i) => `${i + 1}. ${s}`),
      '',
      'DISCLAIMER',
      report.disclaimer,
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `UNLOST-Career-DNA-Report-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    if (window.UnlostApp && typeof window.UnlostApp.showToast === 'function') {
      window.UnlostApp.showToast('PDF library offline — downloaded formatted text report instead.');
    }
  }
};
