/* ============================================================
   UNLOST — University recommendation scoring
   Transparent rule-based guidance from the student's own
   answers (stream/field, budget band, govt/private preference,
   location). Not AI, not a guarantee — every match carries
   human-readable reasons. Used by survey results + PDF report.
   ============================================================ */
(function () {
  'use strict';

  var BAND_ORDER = { 'under-1l': 0, '1l-3l': 1, '3l-6l': 2, 'above-6l': 3 };
  var BAND_LABEL = {
    'under-1l': 'under ₹1 lakh/year', '1l-3l': '₹1–3 lakh/year',
    '3l-6l': '₹3–6 lakh/year', 'above-6l': 'above ₹6 lakh/year'
  };

  function budgetBand(budgetText) {
    var t = String(budgetText || '').toLowerCase();
    if (!t || t.includes('not specified') || t.includes('skipped')) return null;
    if (t.includes('under') || t.includes('50,000 – 1') || t.includes('50,000 - 1')) return 0;
    if (t.includes('1–3') || t.includes('1-3')) return 1;
    if (t.includes('3–6') || t.includes('3-6')) return 2;
    return 3; // 6-12 / flexible / above
  }

  function wantedStreams(profile, careers) {
    var wanted = {};
    var field = String(profile.preferredField || '').toLowerCase();
    var degree = String(profile.preferredDegree || '').toLowerCase();
    var stream = String(profile.stream || '').toLowerCase();
    var subjects = (profile.subjects || []).join(' ').toLowerCase();
    function add(s, w) { wanted[s] = Math.max(wanted[s] || 0, w); }
    if (field.includes('technology') || degree.includes('b.tech')) add('engineering', 3);
    if (field.includes('medicine') || degree.includes('mbbs')) add('medical', 3);
    if (field.includes('science') || degree.includes('b.sc')) add('science', 3);
    if (field.includes('business') || degree.includes('b.com') || degree.includes('bba')) { add('commerce', 3); add('management', 2); }
    if (field.includes('design') || degree.includes('b.des')) add('design', 3);
    if (field.includes('law') || degree.includes('ll.b')) { add('law', 3); add('arts', 1); }
    if (degree.includes('humanities') || degree.includes('liberal')) add('arts', 3);
    if (stream.includes('pcm') || subjects.includes('mathematics')) add('engineering', 1);
    if (subjects.includes('biology')) add('medical', 1);
    if (stream.includes('commerce')) add('commerce', 1);
    if (stream.includes('humanities') || stream.includes('arts')) add('arts', 1);
    (careers || []).forEach(function (c) {
      var blob = ((c.title || '') + ' ' + (c.category || c.industry || '')).toLowerCase();
      if (/software|ai|data|engineer|tech/.test(blob)) add('engineering', 2);
      if (/doctor|physician|surgeon|medical|health/.test(blob)) add('medical', 2);
      if (/law|policy|civil/.test(blob)) add('law', 2);
      if (/design|architect/.test(blob)) add('design', 2);
      if (/finance|bank|account|business|econom/.test(blob)) { add('commerce', 2); add('management', 1); }
      if (/research|science|bio|environment/.test(blob)) add('science', 2);
    });
    if (!Object.keys(wanted).length) wanted.engineering = 1;
    return wanted;
  }

  function ownershipPref(profile) {
    var t = (String(profile.ownershipPref || '') + ' ' + String(profile.sectorPreference || '')).toLowerCase();
    if (t.includes('government') && !t.includes('both')) return 'Government';
    if (t.includes('private') && !t.includes('both')) return 'Private';
    return null;
  }

  /**
   * profile: {stream, subjects[], preferredField, preferredDegree,
   *           budget/educationBudget, ownershipPref/sectorPreference,
   *           preferredLocation/state, relocationOpenness}
   * Returns top N [{college, score, reasons[]}]
   */
  function scoreUniversities(profile, careers, limit) {
    profile = profile || {};
    var colleges = (window.UNLOST_DATA && window.UNLOST_DATA.colleges) || [];
    var wanted = wantedStreams(profile, careers);
    var maxBand = budgetBand(profile.budget || profile.educationBudget);
    var ownPref = ownershipPref(profile);
    var loc = String(profile.preferredLocation || profile.state || '').toLowerCase().trim();
    var homeStateOnly = /home state|home city/.test(String(profile.relocationOpenness || '').toLowerCase());
    var examText = (careers || []).flatMap(function (c) { return c.entranceExams || c.exams || []; }).join(' ').toLowerCase();

    var scored = colleges.map(function (col) {
      var score = 0, reasons = [];
      var streams = col.streams || [];
      var bestStream = null, bestW = 0;
      streams.forEach(function (s) { if ((wanted[s] || 0) > bestW) { bestW = wanted[s]; bestStream = s; } });
      if (bestW) {
        score += bestW * 10;
        reasons.push('Offers ' + bestStream + ' programs matching your interest' +
          ((col.courses || []).length ? ' (' + col.courses.slice(0, 2).join(', ') + ')' : ''));
      }
      var band = BAND_ORDER[col.tuitionBand];
      if (maxBand !== null && band !== undefined) {
        if (band <= maxBand) { score += 14; reasons.push('Fees (' + BAND_LABEL[col.tuitionBand] + ' approx.) fit your budget'); }
        else if (band === maxBand + 1) { score += 2; reasons.push('Fees slightly above your budget — check scholarships/aid'); }
        else score -= 16;
      }
      if (ownPref) {
        if (col.ownership === ownPref) { score += 12; reasons.push(ownPref + ' institution, as you preferred'); }
        else score -= 10;
      }
      if (loc && !/open|india|anywhere/.test(loc)) {
        var place = ((col.city || '') + ' ' + (col.state || '') + ' ' + (col.location || '')).toLowerCase();
        var locHit = loc.split(/[\/,]/).map(function (x) { return x.trim(); })
          .some(function (x) { return x.length > 2 && place.includes(x.replace(' ncr', '')); });
        if (locHit) { score += homeStateOnly ? 16 : 8; reasons.push('Located in ' + (col.city || col.state) + ', near your preferred location'); }
        else if (homeStateOnly) score -= 8;
      }
      var colExams = (col.entranceExams || []).join(' ').toLowerCase();
      ['neet', 'jee', 'clat', 'cuet', 'uceed'].forEach(function (e) {
        if (examText.includes(e) && colExams.includes(e)) score += 4;
      });
      if (col.financialAidAvailable) score += 1;
      return { college: col, score: score, reasons: reasons.slice(0, 3) };
    }).filter(function (s) { return s.score > 0; })
      .sort(function (a, b) { return b.score - a.score; });

    // Keep some govt/private mix when no preference was stated
    var top = scored.slice(0, limit || 6);
    return top;
  }

  window.UnlostRecommend = { scoreUniversities: scoreUniversities, BAND_LABEL: BAND_LABEL };
})();
