// UNLOST SEO generator: builds public, indexable college/category pages + sitemap + robots
// from assets/js/data.js at build time. Output goes to public/ (Vite copies it to dist/).
// Generated files are gitignored — only this script is committed/pushed.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://unlostapp.vercel.app';

// Load data store in a tiny sandbox
globalThis.window = globalThis;
globalThis.document = { dispatchEvent() {}, addEventListener() {} };
globalThis.CustomEvent = class {};
eval(fs.readFileSync(path.join(root, 'assets/js/data.js'), 'utf8'));
const data = globalThis.UNLOST_DATA;
const colleges = [...data.colleges].sort((a, b) =>
  (a.ownership === 'Government' ? 0 : 1) - (b.ownership === 'Government' ? 0 : 1) ||
  a.name.localeCompare(b.name));

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const list = (arr) => (arr && arr.length ? `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '');

function page({ title, desc, urlPath, body, jsonld }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link rel="icon" type="image/svg+xml" href="/assets/unlost-favicon.svg">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${urlPath}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE}${urlPath}">
<meta property="og:image" content="${SITE}/assets/images/campus-student-quad.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="/assets/css/style.css">
<link rel="stylesheet" href="/assets/css/responsive.css">
<link rel="stylesheet" href="/assets/css/glass.css">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ''}
</head>
<body>
<header class="site-nav"><div class="nav-container"><div class="nav-left">
<a href="/index.html" class="unlost-logo" aria-label="UNLOST Home"><img class="unlost-logo-img" src="/assets/unlost-logo-white.svg" alt="Unlost" width="1100" height="315"></a>
<nav aria-label="Primary Navigation"><ul class="nav-links">
<li><a href="/index.html" class="nav-link">Home</a></li>
<li><a href="/colleges/index.html" class="nav-link">Colleges</a></li>
<li><a href="/about.html" class="nav-link">About</a></li>
</ul></nav></div>
<div class="nav-actions"><a href="/login.html" class="btn btn-outline btn-nav-auth">Login</a></div>
</div></header>
<main><div class="container seo-page" style="padding:2.5rem 1.25rem 4rem;max-width:920px;margin-inline:auto;line-height:1.65;">${body}</div></main>
<footer class="site-footer"><div class="container" style="padding:2rem 0;">
<p>Not lost. Just finding my way. · No sponsored colleges — government listed first. Fees are approximate bands; verify on the official portal.</p>
<p><a href="/index.html">UNLOST Home</a> · <a href="/colleges/index.html">All Colleges</a> · <a href="/privacy-policy.html">Privacy Policy</a> · <a href="/terms.html">Terms</a></p>
</div></footer>
</body>
</html>`;
}

const outDir = path.join(root, 'public', 'colleges');
fs.rmSync(path.join(root, 'public'), { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const urls = ['/', '/about.html', '/contact.html', '/colleges/index.html',
  '/colleges/government-colleges.html', '/colleges/private-colleges.html', '/colleges/fully-funded-colleges.html'];

function collegeCard(c) {
  return `<li><a href="/colleges/${c.id}.html">${esc(c.name)}</a> — ${esc(c.ownership)} · ${esc(c.location || '')}</li>`;
}

function categoryPage(file, title, desc, items) {
  const body = `<h1 class="section-title">${esc(title)}</h1>
<p class="section-subtitle">${esc(desc)}</p>
<p><strong>${items.length} colleges</strong> · No sponsored rankings. Login free to compare colleges, save shortlists and take the Career DNA survey.</p>
<ul class="seo-college-list">${items.map(collegeCard).join('')}</ul>
<p><a class="btn btn-primary" href="/register.html">Create free account</a> <a class="btn btn-outline" href="/colleges/index.html">Browse all colleges</a></p>`;
  fs.writeFileSync(path.join(outDir, file), page({ title: `${title} — UNLOST`, desc, urlPath: `/colleges/${file}`, body }));
}

const govt = colleges.filter((c) => c.ownership === 'Government');
const priv = colleges.filter((c) => c.ownership !== 'Government');
// Same funded logic as colleges.html so counts match the app exactly.
const fundingLabel = (c) => {
  const text = `${c.scholarshipsInfo || ''} ${c.feeInfo || ''}`;
  if (/100%|full tuition|full fee|fully funded|up to 100|free studentship|fellowship\/stipend|subsidized government/i.test(text)) return 'Full scholarship possible';
  if (/need-based|need based/i.test(`${text} ${c.overview || ''}`)) return 'Need-based aid';
  if (c.ownership === 'Government' && c.tuitionBand === 'under-1l') return 'Low govt fees';
  return '';
};
const funded = colleges.filter((c) => Boolean(fundingLabel(c)));

categoryPage('index.html', 'All 125 Colleges in India — Government & Private',
  'Browse 125 Indian universities on UNLOST: 67 government + 58 private, real campus photos, courses, entrance exams and approximate fee bands. No sponsored rankings.', colleges);
categoryPage('government-colleges.html', 'Government Colleges in India',
  'Government universities and institutes in India — IITs, NITs, AIIMS, central universities and more, with courses, entrance exams and fee bands.', govt);
categoryPage('private-colleges.html', 'Private Colleges in India',
  'Private universities in India listed neutrally with courses, entrance exams, scholarships and approximate fee bands. Verify fees on official portals.', priv);
categoryPage('fully-funded-colleges.html', 'Fully Funded & Scholarship Colleges in India',
  'Colleges with full-scholarship routes, need-based aid or low government fees. Verify current scholarship rules on official portals.', funded);

for (const c of colleges) {
  urls.push(`/colleges/${c.id}.html`);
  const similar = colleges.filter((x) => x.id !== c.id && x.ownership === c.ownership &&
    (x.streams || []).some((s) => (c.streams || []).includes(s))).slice(0, 5);
  const body = `
<p><a href="/colleges/index.html">← All colleges</a></p>
<h1 class="section-title">${esc(c.name)}</h1>
<p><strong>${esc(c.ownership)} institution</strong> · ${esc(c.institutionType || '')} · ${esc(c.location || '')}</p>
${c.photo ? `<figure><img src="${esc(c.photo.src)}" alt="${esc(c.photo.alt || c.name + ' campus')}" width="500" loading="lazy" decoding="async" style="max-width:100%;height:auto;border-radius:20px;"><figcaption>Photo: ${esc(c.photo.credit || '')} (${esc(c.photo.licence || '')}) via Wikimedia Commons</figcaption></figure>` : ''}
<p>${esc(c.overview || '')}</p>
<h2>Courses</h2>${list(c.courses && c.courses.length ? c.courses : c.degrees)}
<h2>Eligibility</h2><p>${esc(c.eligibility || 'Check the official admission portal for current eligibility.')}</p>
<h2>Entrance exams</h2>${list(c.entranceExams)}
<h2>Fees (approximate)</h2><p>${esc(c.feeInfo || 'Verify current fees on the official portal.')}</p>
<h2>Scholarships &amp; financial aid</h2><p>${esc(c.scholarshipsInfo || 'Check the official portal for scholarships and aid.')}</p>
${c.hostelInfo ? `<h2>Hostel</h2><p>${esc(c.hostelInfo)}</p>` : ''}
<p>Last verified: ${esc(c.lastVerified || 'December 2026')}. Fees, deadlines and eligibility change — always verify on the official website before applying.</p>
<p>${c.officialWebsite ? `<a class="btn btn-outline" href="${esc(c.officialWebsite)}" rel="noopener" target="_blank">Official website</a> ` : ''}<a class="btn btn-primary" href="/register.html">Compare free on UNLOST</a></p>
${similar.length ? `<h2>Similar ${esc(c.ownership.toLowerCase())} colleges</h2><ul>${similar.map(collegeCard).join('')}</ul>` : ''}`;
  const jsonld = { '@context': 'https://schema.org', '@type': 'CollegeOrUniversity', name: c.name,
    url: `${SITE}/colleges/${c.id}.html`, address: c.location || undefined,
    ...(c.officialWebsite ? { sameAs: [c.officialWebsite] } : {}) };
  fs.writeFileSync(path.join(outDir, `${c.id}.html`), page({
    title: `${c.name} — Courses, Fees, Exams & Admission | UNLOST`,
    desc: `${c.name} (${c.ownership}, ${c.location || 'India'}): courses, eligibility, entrance exams, approximate fees and scholarships. Verify on the official portal.`,
    urlPath: `/colleges/${c.id}.html`, body, jsonld }));
}

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(root, 'public', 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `<url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n') + '\n</urlset>\n');
fs.writeFileSync(path.join(root, 'public', 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /dashboard.html\nDisallow: /settings.html\nDisallow: /profile.html\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`SEO: ${colleges.length} college pages + 4 category pages, funded=${funded.length}, sitemap urls=${urls.length}`);
