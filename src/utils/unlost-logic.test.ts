import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCareerAptitudeResult,
  calculateRoadmapProgress,
  filterDirectoryItems,
  toggleSavedItem,
  analyzeSurveyAndRecommend,
  generateStudyTimetable,
  calculateNewYear2027Countdown,
  calculateProfileCompletionPercent,
  generateAskUnlostGuidance,
  validateLoginInput,
  validateRegisterInput,
  validateNewPasswordInput,
  sanitizeInternalRedirect,
  mapSupabaseAuthError,
  sanitizePdfAscii,
  filterCollegesDirectory,
  filterScholarshipsDirectory,
  validateCareerDnaStep,
  calculateCareerDnaProgress,
  resolveAuthMascotState,
  getSubjectExplorerSummary,
  evaluateScholarshipReadiness,
  normalizeCareerDomainCategory,
  canGenerateCareerPdfReport,
  resolveDashboardAccessState,
  type AptitudeAnswer,
} from './unlost-logic';

test('calculateCareerAptitudeResult correctly identifies analytical trait and recommendations', () => {
  const answers: AptitudeAnswer[] = [
    { questionId: 1, trait: 'analytical', weight: 2 },
    { questionId: 2, trait: 'analytical', weight: 1 },
    { questionId: 3, trait: 'creative', weight: 1 },
  ];

  const result = calculateCareerAptitudeResult(answers);
  assert.equal(result.dominantTrait, 'analytical');
  assert.equal(result.scores.analytical, 3);
  assert.equal(result.scores.creative, 1);
  assert.ok(result.recommendedCareers.includes('software-engineer'));
  assert.ok(result.disclaimer.includes('exploratory suggestions'));
});

test('calculateCareerAptitudeResult works with creative and scientific profiles', () => {
  const answers: AptitudeAnswer[] = [
    { questionId: 1, trait: 'scientific', weight: 3 },
    { questionId: 2, trait: 'creative', weight: 1 },
  ];

  const result = calculateCareerAptitudeResult(answers);
  assert.equal(result.dominantTrait, 'scientific');
  assert.ok(result.recommendedCareers.includes('neurosurgeon'));
});

test('calculateRoadmapProgress correctly computes counts and percentages', () => {
  const milestones = [
    { id: 'm1', completed: true },
    { id: 'm2', completed: false },
    { id: 'm3', completed: false },
    { id: 'm4', completed: false },
  ];

  const res1 = calculateRoadmapProgress(milestones);
  assert.equal(res1.completedCount, 1);
  assert.equal(res1.totalCount, 4);
  assert.equal(res1.percentage, 25);

  const res2 = calculateRoadmapProgress(milestones, ['m2', 'm3']);
  assert.equal(res2.completedCount, 3);
  assert.equal(res2.percentage, 75);

  const resEmpty = calculateRoadmapProgress([]);
  assert.equal(resEmpty.percentage, 0);
});

test('filterDirectoryItems matches search query and category', () => {
  const items = [
    { id: '1', title: 'Software Engineer', category: 'Technology', overview: 'Build modern systems' },
    { id: '2', title: 'Investment Banker', category: 'Finance', overview: 'Financial modeling' },
    { id: '3', title: 'Product Designer', category: 'Design', overview: 'UI and UX design systems' },
  ];

  const filtered1 = filterDirectoryItems(items, 'software');
  assert.equal(filtered1.length, 1);
  assert.equal(filtered1[0].id, '1');

  const filteredCategory = filterDirectoryItems(items, '', 'Finance');
  assert.equal(filteredCategory.length, 1);
  assert.equal(filteredCategory[0].title, 'Investment Banker');

  const filteredOverview = filterDirectoryItems(items, 'modeling');
  assert.equal(filteredOverview.length, 1);
  assert.equal(filteredOverview[0].id, '2');
});

test('toggleSavedItem adds and removes bookmarks cleanly', () => {
  const initial = ['career-1', 'career-2'];
  const resAdd = toggleSavedItem(initial, 'career-3');
  assert.equal(resAdd.isSaved, true);
  assert.deepEqual(resAdd.updatedList, ['career-1', 'career-2', 'career-3']);

  const resRemove = toggleSavedItem(resAdd.updatedList, 'career-1');
  assert.equal(resRemove.isSaved, false);
  assert.deepEqual(resRemove.updatedList, ['career-2', 'career-3']);
});

test('analyzeSurveyAndRecommend recommends engineering careers for Science PCM student', () => {
  const analysis = analyzeSurveyAndRecommend({
    name: 'Aarav Sharma',
    academicStream: 'Science (PCM)',
    favouriteSubjects: ['Mathematics', 'Physics', 'Computer Science'],
    interests: ['Artificial Intelligence', 'Software Development'],
    workingStyle: 'analytical',
  });

  assert.equal(analysis.recommendedCareers.length, 3);
  assert.equal(analysis.recommendedCareers[0].id, 'software-engineer');
  assert.ok(analysis.recommendedCareers[0].matchPercentage >= 85);
  assert.ok(analysis.recommendedCareers[0].institutes.includes('IIT Bombay'));
  assert.ok(analysis.recommendedCareers[0].whereNotFit.length > 10);
  assert.ok(analysis.disclaimer.includes('no guarantee'));
});

test('analyzeSurveyAndRecommend recommends medicine for Science PCB student and respects dislikes', () => {
  const analysis = analyzeSurveyAndRecommend({
    name: 'Priya Patel',
    academicStream: 'Science (PCB)',
    favouriteSubjects: ['Biology', 'Chemistry'],
    interests: ['Medicine', 'Clinical Research'],
    workingStyle: 'scientific',
    dislikes: ['continuous screen coding'],
  });

  assert.equal(analysis.recommendedCareers.length, 3);
  assert.equal(analysis.recommendedCareers[0].id, 'neurosurgeon');
  assert.ok(analysis.recommendedCareers[0].entranceExams.includes('NEET UG'));
  assert.ok(analysis.recommendedCareers[0].whereNotFit.length > 10);

  const avoidingHospital = analyzeSurveyAndRecommend({
    name: 'Rohan',
    academicStream: 'Science (PCB)',
    favouriteSubjects: ['Biology', 'Chemistry'],
    interests: ['Research'],
    dislikes: ['long study & clinical years', 'high-pressure emergencies'],
    workingStyle: 'research',
  });
  assert.notEqual(avoidingHospital.recommendedCareers[0].id, 'neurosurgeon');
});

test('generateStudyTimetable adapts schedule to student hours and weekly targets', () => {
  const timetable = generateStudyTimetable({
    educationLevel: 'Class 12',
    studyHoursPerDay: 5,
    stream: 'Science (PCM)',
  });

  assert.ok(timetable.dailySchedule.length >= 3);
  assert.ok(timetable.weeklyTargets.length >= 3);
  assert.ok(timetable.revisionStrategy.includes('Spaced Repetition'));
  assert.ok(timetable.mockTestCadence.includes('mock test'));
});

test('calculateNewYear2027Countdown returns accurate remaining time and post-2027 celebration state', () => {
  const target = Date.UTC(2027, 0, 1, 0, 0, 0);
  // 2 days, 3 hours, 4 minutes, 5 seconds before Jan 1, 2027
  const before = target - ((2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000);
  const resBefore = calculateNewYear2027Countdown(before, target);
  assert.equal(resBefore.isArrived, false);
  assert.equal(resBefore.days, 2);
  assert.equal(resBefore.hours, 3);
  assert.equal(resBefore.minutes, 4);
  assert.equal(resBefore.seconds, 5);

  const resAfter = calculateNewYear2027Countdown(target + 5000, target);
  assert.equal(resAfter.isArrived, true);
  assert.equal(resAfter.days, 0);
  assert.ok(resAfter.label.includes('2027'));
});

test('calculateProfileCompletionPercent computes accurate completion ratios', () => {
  assert.equal(calculateProfileCompletionPercent(null), 0);
  assert.equal(calculateProfileCompletionPercent({ fullName: 'Aarav', educationLevel: 'Class 12', state: 'Maharashtra' }), 33);
  assert.equal(
    calculateProfileCompletionPercent({
      fullName: 'Aarav',
      educationLevel: 'Class 12',
      state: 'Maharashtra',
      city: 'Pune',
      board: 'CBSE',
      stream: 'PCM',
      familyIncomeRange: '₹2.5 Lakh – ₹5 Lakh',
      educationBudget: '₹1 Lakh – ₹3 Lakh / year',
      needsScholarship: 'Yes',
    }),
    100
  );
});

test('generateAskUnlostGuidance produces tailored non-ITR scholarship and degree comparison guidance', () => {
  const scholarshipRes = generateAskUnlostGuidance('How can I apply for scholarships without ITR?', {
    educationLevel: 'After Class 12',
    stream: 'Science (PCM)',
  });
  assert.equal(scholarshipRes.topic, 'Scholarships & Financial Aid');
  assert.ok(scholarshipRes.summary.includes('Tehsildar'));
  assert.ok(scholarshipRes.summary.includes('After Class 12'));
  assert.ok(scholarshipRes.actionSteps.length >= 3);

  const degreeRes = generateAskUnlostGuidance('Should I choose B.Tech CS or B.Sc CS & AI with 75% marks?');
  assert.equal(degreeRes.topic, 'Degrees, Marks & Computing Pathways');
  assert.ok(degreeRes.recommendedLinks.some((l) => l.href === './career-explorer.html'));
});

test('validateLoginInput enforces valid email and password length', () => {
  assert.equal(validateLoginInput('', 'secret12').valid, false);
  assert.equal(validateLoginInput('not-an-email', 'secret12').valid, false);
  assert.equal(validateLoginInput('student@example.com', '').valid, false);
  assert.equal(validateLoginInput('student@example.com', '123').valid, false);
  assert.equal(validateLoginInput('student@example.com', 'pass1234').valid, true);
});

test('validateRegisterInput validates full name, email, password strength, and confirmation match', () => {
  assert.equal(validateRegisterInput('A', 'student@example.com', 'Pass1234', 'Pass1234').valid, false);
  assert.equal(validateRegisterInput('Aarav Mehta', 'bad-email', 'Pass1234', 'Pass1234').valid, false);
  assert.equal(validateRegisterInput('Aarav Mehta', 'aarav@example.com', 'short1', 'short1').valid, false);
  assert.equal(validateRegisterInput('Aarav Mehta', 'aarav@example.com', 'onlyletters', 'onlyletters').valid, false);
  assert.equal(validateRegisterInput('Aarav Mehta', 'aarav@example.com', 'Pass1234', 'Different1').valid, false);
  assert.equal(validateRegisterInput('Aarav Mehta', 'aarav@example.com', 'Pass1234', 'Pass1234').valid, true);
});

test('validateNewPasswordInput checks password strength and confirmation match', () => {
  assert.equal(validateNewPasswordInput('weak', 'weak').valid, false);
  assert.equal(validateNewPasswordInput('StrongPass1', 'StrongPass2').valid, false);
  assert.equal(validateNewPasswordInput('StrongPass1', 'StrongPass1').valid, true);
});

test('sanitizeInternalRedirect blocks external URLs, javascript schemes, and path traversal', () => {
  assert.equal(sanitizeInternalRedirect('dashboard.html'), './dashboard.html');
  assert.equal(sanitizeInternalRedirect('./career-details.html?id=software-engineer'), './career-details.html?id=software-engineer');
  assert.equal(sanitizeInternalRedirect('https://evil.example/phish'), './dashboard.html');
  assert.equal(sanitizeInternalRedirect('//evil.example'), './dashboard.html');
  assert.equal(sanitizeInternalRedirect('javascript:alert(1)'), './dashboard.html');
  assert.equal(sanitizeInternalRedirect('../etc/passwd'), './dashboard.html');
  assert.equal(sanitizeInternalRedirect('unknown-page.html'), './dashboard.html');
});

test('mapSupabaseAuthError translates raw errors to clear student-friendly guidance', () => {
  assert.ok(mapSupabaseAuthError('Invalid login credentials').includes('Incorrect email address or password'));
  assert.ok(mapSupabaseAuthError('Email not confirmed').includes('not verified'));
  assert.ok(mapSupabaseAuthError('User already registered').includes('already exists'));
  assert.ok(mapSupabaseAuthError('Unsupported provider: provider is not enabled').includes('Google sign-in is not enabled'));
  assert.ok(mapSupabaseAuthError('Token has expired or is invalid').includes('expired'));
});

test('sanitizePdfAscii replaces rupee, arrows, dashes, and checkmarks with WinAnsi-safe ASCII', () => {
  const cleaned = sanitizePdfAscii('Tuition ₹2.5L – ₹5L → Verified ✔ • Next Step — 90 Days');
  assert.equal(cleaned, 'Tuition INR 2.5L - INR 5L -> Verified [OK] - Next Step - 90 Days');
  assert.ok(/^[\x20-\x7E]*$/.test(cleaned));
});

test('filterCollegesDirectory filters by public/private/international type and entrance exams', () => {
  const colleges = [
    { id: 'iitb', name: 'IIT Bombay', institutionType: 'Public Institute of National Importance', entranceExams: ['JEE Advanced'], tuitionBand: '1l-3l', hostelAvailable: true, financialAidAvailable: true },
    { id: 'ashoka', name: 'Ashoka University', institutionType: 'Private Liberal Arts University', entranceExams: ['Ashoka Aptitude Assessment', 'SAT'], tuitionBand: 'above-6l', hostelAvailable: true, financialAidAvailable: true },
    { id: 'uow', name: 'University of Wollongong India', institutionType: 'International Branch Campus', entranceExams: ['Direct Merit'], tuitionBand: 'above-6l', hostelAvailable: false, financialAidAvailable: true },
  ];

  assert.deepEqual(filterCollegesDirectory(colleges, { institutionType: 'public' }).map(c => c.id), ['iitb']);
  assert.deepEqual(filterCollegesDirectory(colleges, { institutionType: 'private' }).map(c => c.id), ['ashoka']);
  assert.deepEqual(filterCollegesDirectory(colleges, { institutionType: 'international' }).map(c => c.id), ['uow']);
  assert.deepEqual(filterCollegesDirectory(colleges, { exam: 'JEE Advanced' }).map(c => c.id), ['iitb']);
});

test('filterScholarshipsDirectory filters by income, state, category, degree, and non-ITR flag', () => {
  const schemes = [
    { id: 'pragati', name: 'AICTE Pragati Scholarship for Girls', state: 'All India', maxIncomeLakhs: 8, eligibility: 'Girl students in B.Tech / Technical degree', courses: 'B.Tech / Engineering', nonItrAccepted: true },
    { id: 'mahadbt', name: 'MahaDBT EBC Rajarshi Shahu', state: 'Maharashtra', maxIncomeLakhs: 8, eligibility: 'EBC students in Maharashtra colleges', courses: 'Engineering / Medical / UG', nonItrAccepted: true },
    { id: 'merit', name: 'National Science Merit Fellowship', state: 'All India', maxIncomeLakhs: 99, eligibility: 'Top 1% Class 12 Science students', courses: 'B.Sc / Research', nonItrAccepted: false },
  ];

  assert.deepEqual(filterScholarshipsDirectory(schemes, { category: 'women', onlyNonItr: true }).map(s => s.id), ['pragati']);
  assert.deepEqual(filterScholarshipsDirectory(schemes, { state: 'Maharashtra', degree: 'engineering' }).map(s => s.id), ['pragati', 'mahadbt']);
  assert.deepEqual(filterScholarshipsDirectory(schemes, { onlyNonItr: true }).map(s => s.id), ['pragati', 'mahadbt']);
});

test('validateCareerDnaStep validates required fields on Steps 1, 2, 5, 6, 9 and allows skipping optional Step 11', () => {
  assert.equal(validateCareerDnaStep(1, { name: '', stage: 'Class 12' }).valid, false);
  assert.equal(validateCareerDnaStep(1, { name: 'Aarav', stage: 'Class 12' }).valid, true);
  assert.equal(validateCareerDnaStep(2, { stream: '' }).valid, false);
  assert.equal(validateCareerDnaStep(2, { stream: 'Science (PCM)' }).valid, true);
  assert.equal(validateCareerDnaStep(5, { scenarios: { s1: 'tech', s2: 'tech' } }).valid, false);
  assert.equal(validateCareerDnaStep(5, { scenarios: { s1: 'tech', s2: 'tech', s3: 'research' } }).valid, true);
  assert.equal(validateCareerDnaStep(6, { scenarios: { s4: 'design', s5: 'law', s6: 'business' } }).valid, true);
  assert.equal(validateCareerDnaStep(9, { fields: [] }).valid, false);
  assert.equal(validateCareerDnaStep(9, { fields: ['Technology & Engineering'] }).valid, true);
  assert.equal(validateCareerDnaStep(11, {}).valid, true);
});

test('calculateCareerDnaProgress computes accurate clamped progress percentages across 12 steps', () => {
  assert.equal(calculateCareerDnaProgress(1, 12), 8);
  assert.equal(calculateCareerDnaProgress(6, 12), 50);
  assert.equal(calculateCareerDnaProgress(12, 12), 100);
  assert.equal(calculateCareerDnaProgress(15, 12), 100);
});

test('resolveAuthMascotState transitions cleanly across idle, tracking, covering, peeking, happy, and concerned moods', () => {
  assert.equal(resolveAuthMascotState({ focusedField: 'none', passwordVisible: false }).mood, 'idle');

  const trackStart = resolveAuthMascotState({ focusedField: 'text', passwordVisible: false, textLength: 0 });
  const trackEnd = resolveAuthMascotState({ focusedField: 'text', passwordVisible: false, textLength: 26 });
  assert.equal(trackStart.mood, 'tracking');
  assert.ok(trackEnd.gazeOffsetX > trackStart.gazeOffsetX);

  assert.equal(resolveAuthMascotState({ focusedField: 'password', passwordVisible: false }).mood, 'covering');
  assert.equal(resolveAuthMascotState({ focusedField: 'password', passwordVisible: true }).mood, 'peeking');
  assert.equal(resolveAuthMascotState({ focusedField: 'none', passwordVisible: false, isSuccessOrReady: true }).mood, 'happy');
  assert.equal(resolveAuthMascotState({ focusedField: 'password', passwordVisible: false, hasError: true }).mood, 'concerned');
});

test('getSubjectExplorerSummary resolves all 8 interactive subjects and handles unknown keys safely', () => {
  const keys = ['physics', 'chemistry', 'mathematics', 'computer-science', 'biology', 'commerce', 'humanities', 'engineering'];
  for (const key of keys) {
    const info = getSubjectExplorerSummary(key);
    assert.ok(info !== null);
    assert.equal(info?.careerCount, 3);
  }
  assert.equal(getSubjectExplorerSummary('unknown-subject'), null);
});

test('evaluateScholarshipReadiness hides non-ITR guidance upfront and on all-Yes, revealing it only when incomeProof is No', () => {
  const initial = evaluateScholarshipReadiness({ marksheets: null, bank: null, incomeProof: null });
  assert.equal(initial.status, 'incomplete');
  assert.equal(initial.showNonItrGuidance, false);
  assert.deepEqual(initial.missingSolutions, []);

  const allReady = evaluateScholarshipReadiness({ marksheets: true, bank: true, incomeProof: true });
  assert.equal(allReady.status, 'all-set');
  assert.equal(allReady.showNonItrGuidance, false);
  assert.equal(allReady.autoFilterNonItr, false);

  const missingItr = evaluateScholarshipReadiness({ marksheets: true, bank: true, incomeProof: false });
  assert.equal(missingItr.status, 'missing-docs');
  assert.equal(missingItr.showNonItrGuidance, true);
  assert.equal(missingItr.autoFilterNonItr, true);
  assert.deepEqual(missingItr.missingSolutions, ['incomeProof']);

  const missingBankOnly = evaluateScholarshipReadiness({ marksheets: true, bank: false, incomeProof: true });
  assert.equal(missingBankOnly.status, 'missing-docs');
  assert.equal(missingBankOnly.showNonItrGuidance, false);
  assert.deepEqual(missingBankOnly.missingSolutions, ['bank']);
});

test('normalizeCareerDomainCategory separates all requested Indian student domains accurately', () => {
  assert.equal(normalizeCareerDomainCategory({ title: 'Software Engineer', category: 'Technology' }), 'Computer Science');
  assert.equal(normalizeCareerDomainCategory({ title: 'Aerospace Engineer', category: 'Engineering' }), 'Engineering');
  assert.equal(normalizeCareerDomainCategory({ title: 'Clinical Psychologist', category: 'Healthcare' }), 'Psychology');
  assert.equal(normalizeCareerDomainCategory({ title: 'Investment Banker', category: 'Finance' }), 'Finance');
  assert.equal(normalizeCareerDomainCategory({ title: 'Corporate Lawyer', category: 'Law' }), 'Law');
  assert.equal(normalizeCareerDomainCategory({ title: 'Product Designer', category: 'Design' }), 'Design');
  assert.equal(normalizeCareerDomainCategory({ title: 'Civil Servant (IAS)', category: 'Government' }), 'Government');
});

test('canGenerateCareerPdfReport locks PDF until survey + detailed roadmap review', () => {
  assert.equal(canGenerateCareerPdfReport({ hasSurveyResult: false }).unlocked, false);
  assert.equal(canGenerateCareerPdfReport({ hasSurveyResult: true, selectedRoadmapId: '' }).unlocked, false);
  assert.equal(
    canGenerateCareerPdfReport({
      hasSurveyResult: true,
      selectedRoadmapId: 'roadmap-software-engineer',
      reviewedRoadmapIds: [],
    }).unlocked,
    false
  );
  assert.equal(
    canGenerateCareerPdfReport({
      hasSurveyResult: true,
      selectedRoadmapId: 'roadmap-software-engineer',
      reviewedRoadmapIds: ['roadmap-software-engineer'],
    }).unlocked,
    true
  );
});

test('resolveDashboardAccessState protects dashboard honestly across configured/auth states', () => {
  assert.deepEqual(
    resolveDashboardAccessState({ supabaseConfigured: true, isAuthenticated: false }),
    { mode: 'auth-gate', showWorkspace: false, showGate: true }
  );
  assert.deepEqual(
    resolveDashboardAccessState({ supabaseConfigured: true, isAuthenticated: true }),
    { mode: 'authenticated', showWorkspace: true, showGate: false }
  );
  assert.deepEqual(
    resolveDashboardAccessState({ supabaseConfigured: false, isAuthenticated: false }),
    { mode: 'setup-required', showWorkspace: false, showGate: true }
  );
});
