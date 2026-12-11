// Generates the static pages. Run from the project root: node tools/build.mjs
// Output is plain HTML/CSS/JS, so the site can be hosted anywhere. No dependencies.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { AREAS, CATEGORIES, PRODUCTS } from './catalog.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'Cass Medical';
const PHONE = '0800 66 77 80';
const PHONE_TEL = '0800667780';
const EMAIL = 'sales@cass.co.nz';
// Public address, no trailing slash. Drives canonical links, og:url, the sitemap and organisation data.
const SITE_URL = 'https://www.cass.co.nz';
// Preview mode is the default: every page is marked noindex, robots.txt disallows crawling, and there are no
// canonical links or sitemap pointing at www.cass.co.nz. Run `CASS_LIVE=1 node tools/build.mjs` for the launch build.
const PREVIEW = process.env.CASS_LIVE !== '1';
// Where the preview is hosted (GitHub Pages project site). Only the 404 page needs it, because it uses root-absolute links.
const PREVIEW_BASE = process.env.SITE_BASE || '/Cass-Website/';
// Enquiries: leave empty to open the visitor's email app addressed to EMAIL. Set to a form-handling endpoint once one exists.
const FORM_ENDPOINT = '';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const catBy = (slug) => CATEGORIES.find((c) => c.slug === slug);
const areaBy = (id) => AREAS.find((a) => a.id === id);
const prodsIn = (cat) => PRODUCTS.filter((p) => p.cat === cat.slug);
const prodHref = (p) => { const c = catBy(p.cat); return `${areaBy(c.area).slug}/${c.slug}/${p.slug}/`; };
const catHref = (c) => `${areaBy(c.area).slug}/${c.slug}/`;

/* Optional product photography: drop assets/img/products/<slug>.jpg (or .png/.webp) and rebuild. Until then each card carries its name and the pulse. */
const IMG_EXT = ['jpg', 'jpeg', 'png', 'webp'];
const findImg = (dir, name) => IMG_EXT.map((e) => `assets/img/${dir}/${name}.${e}`).find((f) => fs.existsSync(path.join(ROOT, f)));
const catImage = (slug) => findImg('cat', slug);
const pageImage = (name) => findImg('page', name);
// Products with no photo of their own borrow the photo from their category page on cass.co.nz where that photo shows the same system.
const BORROW = { 'agfa-enterprise-imaging': 'agfa-healthcare-enterprise-imaging', 'agfa-ei-vna': 'agfa-healthcare-enterprise-imaging', 'xero-universal-viewer': 'xero-universal-viewer', 'xero-portal': 'xero-universal-viewer', 'agfa-ei-mobile-web-capture': 'mobile-image-capture', 'resona-r9': 'general-ultrasound', 'dr-600': 'ceiling-mounted-dr', 'dr-400': 'floor-mounted-dr' };
const prodImage = (slug) => findImg('products', slug) || (BORROW[slug] && catImage(BORROW[slug]));
const heroImage = IMG_EXT.map((e) => `assets/img/hero.${e}`).find((f) => fs.existsSync(path.join(ROOT, f)));

/* ---------- The pulse: ECG graphic device from the brand guidelines ---------- */
const PULSE_D = 'M-300 40H238L297 0L357 40H507L540 -46L580 91L613 40H1193';
/* The logo is never redrawn: the original artwork stays as it is and a thin animated stroke runs along its ECG line
   (path traced to the 1600 x 525 logo files; re-trace it if the logo files are replaced with a different crop). */
const LOGO_ECG = 'M383 367 L400 358 L462 300 L470 299 L545 367 L628 368 L640 372 L657 431 L700 10 L740 515 L768 380 L780 367 L945 367';
const logoImg = (src, w, h, tone, attrs = '') => `<span class="logo-ani ${tone}"><img class="lg-base" src="${src}" alt="${SITE}" width="${w}" height="${h}"${attrs}><img class="lg-faint" src="${src}" alt="" aria-hidden="true"${attrs}><img class="lg-full" src="${src}" alt="" aria-hidden="true"${attrs}><svg class="logo-ecg" viewBox="0 0 1600 525" aria-hidden="true" focusable="false"><path class="spark" pathLength="1000" d="${LOGO_ECG}"/></svg></span>`;
const pulse = (cls = '', style = '') => `<div class="pulse ${cls}" aria-hidden="true"${style ? ` style="${style}"` : ''}><svg viewBox="-300 -60 1493 170" preserveAspectRatio="xMidYMid slice" focusable="false"><path class="base" d="${PULSE_D}"/><path class="comet" pathLength="1000" d="${PULSE_D}"/><path class="head" pathLength="1000" d="${PULSE_D}"/></svg></div>`;
// A patient-monitor style trace for the home hero: three beats and a grid, drawn in the brand colours.
const MON_D = 'M0 250H60L76 236L92 250H150L164 140L180 290L192 250H300L316 236L332 250H390L404 140L420 290L432 250H540L556 236L572 250H600';
const monitorArt = () => `<svg viewBox="0 0 600 450" role="img" aria-label="An animated heartbeat trace" focusable="false" style="width:100%;height:100%;display:block"><rect width="600" height="450" fill="#1D1D1B"/><g stroke="#fff" stroke-opacity=".07" stroke-width="1">${Array.from({ length: 11 }, (_, i) => `<path d="M${i * 60} 0V450"/>`).join('')}${Array.from({ length: 8 }, (_, i) => `<path d="M0 ${i * 60}H600"/>`).join('')}</g><g class="pulse live" style="position:static"><path class="base" style="stroke:#00AA4E;opacity:.22;stroke-width:3" d="${MON_D}" fill="none"/><path class="comet" style="stroke:#00AA4E;stroke-width:3;opacity:.7" pathLength="1000" d="${MON_D}"/><path class="head" style="stroke:#5be08f;stroke-width:6" pathLength="1000" d="${MON_D}"/></g><text x="36" y="410" font-family="Comfortaa,Arial,sans-serif" font-size="26" font-weight="600" fill="#CCEAD9">Technology for healthcare</text></svg>`;

/* ---------- Layout pieces ---------- */
function navHtml(root, here) {
  const link = (href, label, extra = '') => `<a class="navlink${extra}" href="${root}${href}"${here === href ? ' aria-current="page"' : ''}>${label}</a>`;
  const mega = (area, groups, cols) => {
    const a = areaBy(area);
    return `<div class="nav-item"><a class="navlink${here.startsWith(a.slug) || here === a.landing + '/' ? ' is-section' : ''}" href="${root}${a.landing}/">${a.name}</a><button class="sub-toggle" type="button" data-name="${a.name}" aria-expanded="false" aria-controls="menu-${a.id}" aria-label="Show ${a.name} menu"></button><div class="mega" id="menu-${a.id}" style="--cols:${cols}">${groups.map((g) => `<div><p class="mega-h">${esc(g.title)}</p><ul>${g.cats.map((s) => { const c = catBy(s); return `<li><a href="${root}${catHref(c)}">${esc(c.name)}</a></li>`; }).join('')}</ul></div>`).join('')}<p class="mega-all" style="grid-column:1/-1;margin:0"><a href="${root}${a.landing}/">All ${a.name.toLowerCase()} solutions <span class="arr">→</span></a></p></div></div>`;
  };
  return `<nav class="hdr-nav" id="site-nav" aria-label="Main">
      ${mega('medical', areaBy('medical').groups, 3)}
      ${mega('veterinary', areaBy('veterinary').groups, 2)}
      ${link('service/', 'Service')}
      ${link('about-us/', 'About us')}
      <a class="navlink navsearch" href="${root}search/"${here === 'search/' ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span class="srch-t" style="margin-left:6px">Search</span></a>
      <a class="btn nav-contact" href="${root}contact/"${here === 'contact/' ? ' aria-current="page"' : ''}>Contact us</a>
    </nav>`;
}

function footerHtml(root) {
  const cols = AREAS.map((a) => `<div class="ft-col"><p class="overline">${a.name}</p>${a.groups.flatMap((g) => g.cats).map((s) => { const c = catBy(s); return `<a href="${root}${catHref(c)}">${esc(c.name)}</a>`; }).join('')}</div>`).join('');
  return `<footer class="site-footer">
  <div class="ft-in">
    <div>
      <a href="${root}" aria-label="${SITE}, home">${logoImg(`${root}assets/logo/cass-medical-white.png`, 200, 66, 'on-dark', ' loading="lazy"')}</a>
      <address class="ft-addr">Cass Medical Ltd<br>6C Jack Conway Avenue<br>Manukau, Auckland 2104<br><a href="tel:${PHONE_TEL}">${PHONE}</a><br><a href="mailto:${EMAIL}">${EMAIL}</a></address>
    </div>
    ${cols}
    <div class="ft-col"><p class="overline">Company</p><a href="${root}about-us/">About us</a><a href="${root}service/">Service and support</a><a href="${root}contact/">Contact us</a><a href="${root}search/">Search products</a></div>
  </div>
  <div class="ft-base"><div><span>© ${new Date().getFullYear()} Cass Medical Ltd. 100% New Zealand owned and operated.</span><span><a href="${root}privacy/">Privacy</a></span></div></div>
</footer>`;
}

function page({ file, title, desc, body, here = file, ogImage, ld = [], noindex = false }) {
  const depth = file === '' ? 0 : file.split('/').filter(Boolean).length;
  const root = depth ? '../'.repeat(depth) : './';
  const url = `${SITE_URL}/${file}`;
  const t = title === SITE ? SITE : `${title} | ${SITE}`;
  const ldAll = [{ '@context': 'https://schema.org', '@type': 'Organization', name: 'Cass Medical Ltd', url: SITE_URL, logo: `${SITE_URL}/assets/logo/cass-medical-green.png`, telephone: '+64-800-66-77-80', email: EMAIL, address: { '@type': 'PostalAddress', streetAddress: '6C Jack Conway Avenue', addressLocality: 'Manukau, Auckland', postalCode: '2104', addressCountry: 'NZ' } }, ...ld];
  const html = `<!doctype html>
<html lang="en-NZ" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#00AA4E">
${noindex || PREVIEW ? '<meta name="robots" content="noindex, nofollow">\n' : ''}<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE}">
<meta property="og:locale" content="en_NZ">
<meta property="og:title" content="${esc(t)}">
<meta property="og:description" content="${esc(desc)}">
${PREVIEW ? '' : `<link rel="canonical" href="${url}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE_URL}/${ogImage || 'assets/logo/cass-medical-green.png'}">
`}
<meta name="twitter:card" content="summary">
<link rel="icon" type="image/png" href="${root}assets/logo/favicon.png">
<link rel="apple-touch-icon" href="${root}assets/logo/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Comfortaa:wght@400;500;600;700&family=Source+Sans+3:ital,wght@0,300;0,400;0,600;0,700;1,400&display=swap">
<link rel="stylesheet" href="${root}css/styles.css?v=@@CSSV@@">
<script>document.documentElement.classList.remove('no-js');document.documentElement.classList.add('js')</script>
${ldAll.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n')}
<meta name="cass-form" content="${esc(FORM_ENDPOINT)}">
<meta name="cass-email" content="${EMAIL}">
</head>
<body>
<a class="skip" href="#main">Skip to main content</a>
<div class="scroll-progress" aria-hidden="true"><i></i></div>
<header class="site-header">
  <div class="hdr-in">
    <a class="logo-link" href="${root}" aria-label="${SITE}, home">${logoImg(`${root}assets/logo/cass-medical-green.png`, 176, 58, 'on-light')}</a>
    <a class="btn hdr-cta-m" href="${root}contact/">Contact us</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu"><span aria-hidden="true"></span></button>
    ${navHtml(root, here)}
  </div>
</header>
<main id="main">
${body(root)}
</main>
${footerHtml(root)}
<script src="${root}js/site.js?v=@@JSV@@" defer></script>
</body>
</html>`;
  const out = path.join(ROOT, file, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  written.add(path.relative(ROOT, out).replace(/\\/g, '/'));
  pages.push({ file, title, desc });
}
const written = new Set();
const pages = [];

const crumbs = (root, items) => `<nav class="crumbs" aria-label="Breadcrumb">${items.map((it, i) => (i === items.length - 1 ? `<span aria-current="page">${esc(it[0])}</span>` : `<a href="${root}${it[1]}">${esc(it[0])}</a><span class="sep" aria-hidden="true">/</span>`)).join('')}</nav>`;
const crumbLd = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it[0], item: `${SITE_URL}/${it[1]}` })) });
const pageHero = (root, items, h1, lead) => `<section class="page-hero">
  <div class="wrap">${crumbs(root, items)}<h1 class="rise">${esc(h1)}</h1>${lead ? `<p class="lead rise d1">${esc(lead)}</p>` : ''}</div>
</section>`;
const ctaBand = (root, h, p, btn = 'Contact us', href = 'contact/') => `<section class="cta-band">
  <div class="wrap"><div class="reveal"><h2>${esc(h)}</h2><p>${esc(p)}</p></div><a class="btn lg reveal" data-d="1" href="${root}${href}">${esc(btn)} <span class="arr">→</span></a></div>
</section>`;
const ph = (p, root) => {
  const img = prodImage(p.slug);
  return img ? `<img src="${root}${img}" alt="${esc(p.name)}" loading="lazy">` : `<span class="ph-name">${esc(p.name)}</span>${pulse('', '')}`;
};
const productCard = (p, root) => `<article class="card reveal"><div class="ph">${ph(p, root)}</div><div class="card-body"><span class="maker">${esc(p.maker)}</span><h3>${esc(p.name)}</h3><p>${esc(p.tagline)}</p><a class="stretch" href="${root}${prodHref(p)}">View ${esc(p.name)} <span class="arr">→</span></a></div></article>`;

/* ---------- Home ---------- */
const med = areaBy('medical'), vet = areaBy('veterinary');
const linkRows = (a, root) => `<ul class="rows">${a.groups.flatMap((g) => g.cats).map((s) => { const c = catBy(s); return `<li><a href="${root}${catHref(c)}"><span>${esc(c.name)}</span><span class="arr" aria-hidden="true">→</span></a></li>`; }).join('')}</ul>`;
page({
  file: '', here: '', title: SITE,
  desc: 'Cass Medical is the New Zealand-owned provider of medical and veterinary imaging technology: enterprise imaging, ultrasound, digital radiography, monitoring and more, backed by local service and support.',
  body: (root) => `<section class="hero">
  <div class="wrap">
    <div>
      <span class="overline rise"><span class="beat-dot" aria-hidden="true"></span>Proudly New Zealand owned</span>
      <h1 class="display-1 rise d1">Technology for healthcare, with support already here.</h1>
      <p class="lead rise d2">The finest image quality, for humans and our companions alike, backed by an engineering and clinical support team right here in New Zealand.</p>
      <div class="btn-row rise d3"><a class="btn lg" href="${root}medical/">Explore medical <span class="arr">→</span></a><a class="btn lg secondary" href="${root}veterinary/">Explore veterinary <span class="arr">→</span></a></div>
    </div>
    <div class="hero-art rise d4">${heroImage ? `<img src="${root}${heroImage}" alt="">` : monitorArt()}</div>
  </div>
</section>
<section class="sec">
  <div class="wrap">
    <div class="area-grid">
      <a class="tile reveal" href="${root}medical/"><span class="overline">For hospitals and clinics</span><h2>Medical</h2><p>${esc(med.blurb)}</p><span class="more">See medical solutions <span class="arr">→</span></span></a>
      <a class="tile alt reveal" data-d="1" href="${root}veterinary/"><span class="overline">For veterinary practices</span><h2>Veterinary</h2><p>${esc(vet.blurb)}</p><span class="more">See veterinary solutions <span class="arr">→</span></span></a>
    </div>
  </div>
</section>
<section class="sec"><div class="wrap prose" style="max-width:860px"><span class="overline reveal">Welcome</span><h2 class="display-2 reveal" data-d="1">Welcome to Cass Medical</h2><p class="lead reveal" data-d="2">Cass Medical is a leading New Zealand-owned provider of technology and solutions supporting healthcare across the country.</p><p class="reveal" data-d="3">Whether you are looking for the finest X-ray image quality for humans and our companions, high-end medical IT systems, veterinary imaging and monitoring, or quite simply excellent service and support, in New Zealand you have come to the right place. Please have a look around. We would love to hear from you if there is anything we can help with.</p></div></section>
<section class="sec tint">
  <div class="wrap">
    <div class="sec-head reveal"><span class="overline">Why Cass Medical</span><h2 class="display-2">Service first. We are measured by the support we give after the sale.</h2></div>
    <div class="pillars">
      <div class="pillar reveal"><h3>Proudly NZ</h3><p>100% New Zealand owned and operated. Local expertise, here when it matters.</p></div>
      <div class="pillar reveal" data-d="1"><h3>Expert and precise</h3><p>Engineers and clinical specialists with deep technical knowledge, explained plainly and without jargon.</p></div>
      <div class="pillar reveal" data-d="2"><h3>A reliable partner</h3><p>A large stock of replacement parts held in our Auckland office, for maximum uptime of installed systems.</p></div>
    </div>
  </div>
</section>
<section class="sec">
  <div class="wrap link-cols">
    <div class="reveal"><p class="h-label">Medical solutions</p>${linkRows(med, root)}</div>
    <div class="reveal" data-d="1"><p class="h-label">Veterinary solutions</p>${linkRows(vet, root)}</div>
  </div>
</section>
<section class="band-deep on-dark">
  <div class="wrap"><span class="overline light reveal">Service and support</span><h2 class="display-2 reveal" data-d="1" style="color:#fff">The support you need is already here, in country.</h2><p class="reveal" data-d="2">A support team with more than 100 years of combined experience in New Zealand medical imaging, and authorised service agents for Agfa, Mindray Animal, Sedecal, Vatech and SIUI.</p><a class="btn lg light reveal" data-d="3" href="${root}service/">Service and support <span class="arr">→</span></a></div>
</section>
${ctaBand(root, 'Talk to people, not at them.', 'Call or send a message for product enquiries, demonstrations and service requests.')}`,
});

/* ---------- Area landing pages ---------- */
for (const a of AREAS) {
  page({
    file: `${a.landing}/`, title: `${a.name} solutions`,
    desc: a.metaDesc,
    body: (root) => `${pageHero(root, [['Home', ''], [a.name, `${a.landing}/`]], `${a.name} solutions`, a.heroLead)}
<section class="sec">
  <div class="wrap">
    ${a.groups.map((g) => `<div class="group"><h2 class="reveal">${esc(g.title)}</h2>${g.note ? `<p class="reveal">${esc(g.note)}</p>` : ''}<div class="cat-grid">${g.cats.map((s, i) => { const c = catBy(s); const n = prodsIn(c).length; const im = catImage(c.slug); return `<article class="cat-card reveal" data-d="${i % 4}">${im ? `<div class="thumb"><img src="${root}${im}" alt="" loading="lazy"></div>` : ''}<span class="count">${n} product${n === 1 ? '' : 's'}</span><h3>${esc(c.name)}</h3><p>${esc(c.short)}</p><a class="stretch" href="${root}${catHref(c)}">Explore ${esc(c.name)} <span class="arr">→</span></a></article>`; }).join('')}</div></div>`).join('')}
  </div>
</section>
${a.partners ? `<section class="sec tint"><div class="wrap"><div class="sec-head reveal"><span class="overline">Our partners</span><h2 class="display-2">${esc(a.partnersHead)}</h2><p>${esc(a.partnersText)}</p></div><ul class="partner-list">${a.partners.map((p, i) => `<li class="reveal" data-d="${i % 5}">${esc(p)}</li>`).join('')}</ul></div></section>` : ''}
${ctaBand(root, `Not sure which ${a.name.toLowerCase()} solution fits?`, 'Tell us about your practice or department and we will help you find the right one.')}`,
    ld: [crumbLd([['Home', ''], [a.name, `${a.landing}/`]])],
  });
}

/* ---------- Category pages ---------- */
for (const c of CATEGORIES) {
  const a = areaBy(c.area);
  page({
    file: catHref(c), title: c.name, here: `${a.landing}/`,
    desc: c.metaDesc || `${c.short} ${c.name} from Cass Medical, with local service and support across New Zealand.`.slice(0, 158),
    body: (root) => `${pageHero(root, [['Home', ''], [a.name, `${a.landing}/`], [c.name, catHref(c)]], c.name, c.short)}
<section class="sec">
  <div class="wrap">
    ${c.intro ? `<div class="cat-intro${catImage(c.slug) ? ' has-img' : ''}"><div class="prose reveal">${c.intro.map((t) => `<p>${esc(t)}</p>`).join('')}</div>${catImage(c.slug) ? `<figure class="cat-fig reveal" data-d="1"><img src="${root}${catImage(c.slug)}" alt="${esc(c.name)}" loading="lazy"></figure>` : ''}</div>` : (catImage(c.slug) ? `<figure class="cat-fig solo reveal"><img src="${root}${catImage(c.slug)}" alt="${esc(c.name)}" loading="lazy"></figure>` : '')}
    ${c.groups.map((g) => `<div class="group">${g.title ? `<h2 class="reveal">${esc(g.title)}</h2>` : ''}${g.note ? `<p class="reveal">${esc(g.note)}</p>` : ''}<div class="card-grid">${g.products.map((s) => productCard(PRODUCTS.find((p) => p.slug === s), root)).join('')}</div></div>`).join('')}
  </div>
</section>
${ctaBand(root, `Interested in ${c.name}?`, 'Contact us for specifications, availability and a demonstration.', 'Make an enquiry', `contact/?topic=${encodeURIComponent('Product enquiry')}&product=${encodeURIComponent(c.name)}`)}`,
    ld: [crumbLd([['Home', ''], [a.name, `${a.landing}/`], [c.name, catHref(c)]])],
  });
}

/* ---------- Product pages ---------- */
for (const p of PRODUCTS) {
  const c = catBy(p.cat), a = areaBy(c.area);
  const rel = prodsIn(c).filter((x) => x.slug !== p.slug).slice(0, 3);
  page({
    file: prodHref(p), title: `${p.name}, ${p.maker}`, here: `${a.landing}/`,
    desc: `${p.tagline} ${p.name} from ${p.maker}, supplied and supported in New Zealand by Cass Medical.`.slice(0, 158),
    ogImage: prodImage(p.slug),
    body: (root) => `<section class="page-hero">
  <div class="wrap">${crumbs(root, [['Home', ''], [a.name, `${a.landing}/`], [c.name, catHref(c)], [p.name, prodHref(p)]])}
    <div class="prod-hero">
      <div><span class="maker rise">${esc(p.maker)}</span><h1 class="rise d1" style="margin-top:8px">${esc(p.name)}</h1><p class="lead rise d2">${esc(p.tagline)}</p><div class="btn-row rise d3"><a class="btn lg" href="${root}contact/?topic=${encodeURIComponent('Product enquiry')}&amp;product=${encodeURIComponent(p.name)}">Enquire about ${esc(p.name)} <span class="arr">→</span></a></div></div>
      <div class="prod-photo rise d2">${ph(p, root)}</div>
    </div>
  </div>
</section>
<section class="sec">
  <div class="wrap prod-cols">
    <div>
      <h2 class="h3-sec reveal">Overview</h2>
      ${p.summary.map((t) => `<p class="reveal">${esc(t)}</p>`).join('')}
      ${p.features.length ? `<h2 class="h3-sec reveal" style="margin-top:40px">Key features</h2><ul class="feat-list reveal">${p.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}
      ${p.uses.length ? `<h2 class="h3-sec reveal" style="margin-top:40px">Where it fits</h2><ul class="chips reveal">${p.uses.map((u) => `<li>${esc(u)}</li>`).join('')}</ul>` : ''}
    </div>
    <aside>
      <div class="aside-card reveal"><h3>Brochure and specifications</h3><p>Contact us for the full brochure, technical specifications and availability. We will also arrange a demonstration.</p><a class="btn sm" href="${root}contact/?topic=${encodeURIComponent('Product enquiry')}&amp;product=${encodeURIComponent(p.name)}">Request details</a></div>
      ${p.glance.length ? `<h2 class="h3-sec reveal" style="font-size:22px">At a glance</h2><dl class="glance reveal">${p.glance.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
      <div class="aside-card reveal" style="margin-top:24px"><h3>Local service and support</h3><p>Supplied, installed and supported in New Zealand by the Cass Medical team.</p><a href="${root}service/">Service and support <span class="arr">→</span></a></div>
    </aside>
  </div>
  ${rel.length ? `<div class="wrap related"><h2 class="h3-sec reveal">More in ${esc(c.name)}</h2><div class="card-grid">${rel.map((x) => productCard(x, root)).join('')}</div></div>` : ''}
</section>`,
    ld: [crumbLd([['Home', ''], [a.name, `${a.landing}/`], [c.name, catHref(c)], [p.name, prodHref(p)]]), { '@context': 'https://schema.org', '@type': 'Product', name: p.name, brand: { '@type': 'Brand', name: p.maker }, description: p.tagline }],
  });
}

/* ---------- About, service, contact, privacy, search, 404 ---------- */
page({
  file: 'about-us/', title: 'About us',
  desc: 'Cass Medical is a New Zealand-owned and operated supplier of medical equipment and imaging IT systems to human and veterinary health professionals.',
  body: (root) => `${pageHero(root, [['Home', ''], ['About us', 'about-us/']], 'About Cass Medical', 'The trusted, locally owned expert that is genuinely easy to deal with.')}
<section class="sec"><div class="wrap two-col">
  <div class="prose"><h2 class="reveal" style="margin-top:0">A New Zealand company, through and through</h2><p class="reveal">Cass Medical is a New Zealand-owned and operated supplier of medical equipment and related IT systems to human and veterinary health professionals. We put customer satisfaction first, and we are measured by the support we give after the sale.</p><p class="reveal">Our team of engineering and clinical specialists is based across New Zealand, so the help you need is already here, in country.</p><p class="reveal">Medical imaging teams know us for Agfa enterprise imaging and digital radiography and for Mindray ultrasound. Veterinary practices know us for X-ray, ultrasound, dental imaging, monitoring and anaesthesia.</p>${pageImage('about') ? `<figure class="cat-fig reveal" style="margin-top:32px"><img src="${root}${pageImage('about')}" alt="Two clinicians reviewing images on a tablet" loading="lazy"></figure>` : ''}</div>
  <div class="pillars" style="grid-template-columns:minmax(0,1fr)"><div class="pillar reveal"><h3>100% New Zealand owned</h3><p>Local ownership and local decisions, with no overseas call centre between you and the people who can help.</p></div><div class="pillar reveal" data-d="1"><h3>Engineers and clinical specialists</h3><p>Almost all of our team have an engineering or clinical background.</p></div><div class="pillar reveal" data-d="2"><h3>Parts in stock, in Auckland</h3><p>A large stock of replacement parts is held in our Auckland office to keep installed systems running.</p></div></div>
</div></section>
<section class="sec tint"><div class="wrap two-col"><div><span class="overline reveal">Our partners</span><h2 class="display-2 reveal">Authorised resellers and service agents</h2><p class="reveal">We represent and support these manufacturers in New Zealand.</p></div><ul class="partner-list">${['Agfa HealthCare', 'Mindray', 'Sedecal', 'Vatech', 'SIUI'].map((n, i) => `<li class="reveal" data-d="${i}">${n}</li>`).join('')}</ul></div></section>
<section class="sec"><div class="wrap prose"><h2 class="reveal" style="margin-top:0">Lending a hand</h2><p class="reveal">Cass Medical supports Orangutan Veterinary Aid in the care and release of conflict orangutans in Indonesia.</p></div></section>
${ctaBand(root, 'Talk to the team', 'We would love to hear about your imaging, monitoring or service needs.')}`,
  ld: [crumbLd([['Home', ''], ['About us', 'about-us/']])],
});

page({
  file: 'service/', title: 'Service and support',
  desc: 'First-class service and support for medical and veterinary imaging equipment across New Zealand, from engineers and clinical specialists, with parts held in Auckland.',
  body: (root) => `${pageHero(root, [['Home', ''], ['Service and support', 'service/']], 'First-class service and support', 'The support you need is already here, in country.')}
<section class="sec"><div class="wrap two-col">
  <div class="prose"><h2 class="reveal" style="margin-top:0">Customer satisfaction comes first</h2><p class="reveal">Our support team has more than 100 years of combined experience in New Zealand medical imaging, and almost all of them have an engineering or clinical background. They understand your equipment and the work it does.</p><p class="reveal">A large stock of replacement parts is held in our Auckland office so installed systems stay up and running. We work with customers across New Zealand and the South Pacific.</p><div class="btn-row reveal"><a class="btn lg" href="${root}contact/?topic=${encodeURIComponent('Service request')}">Request service <span class="arr">→</span></a><a class="btn lg secondary" href="tel:${PHONE_TEL}">Call ${PHONE}</a></div>${pageImage('service') ? `<figure class="cat-fig reveal" style="margin-top:32px"><img src="${root}${pageImage('service')}" alt="An engineer working on an electronics board" loading="lazy"></figure>` : ''}</div>
  <div><span class="overline reveal">Authorised resellers and service agents</span><ul class="partner-list">${['Agfa HealthCare', 'Mindray Animal', 'Sedecal', 'Vatech / Rayence', 'SIUI'].map((n, i) => `<li class="reveal" data-d="${i}">${n}</li>`).join('')}</ul></div>
</div></section>
<section class="sec tint"><div class="wrap"><div class="sec-head reveal"><span class="overline">What to tell us</span><h2 class="display-2">The more we know, the faster we can help</h2></div><div class="pillars"><div class="pillar reveal"><h3>The product and model</h3><p>For example, the name on the front of the unit.</p></div><div class="pillar reveal" data-d="1"><h3>The serial number</h3><p>Usually on the label on the back or underneath.</p></div><div class="pillar reveal" data-d="2"><h3>Your site and what happened</h3><p>Where the equipment is, whether it is in use, and what you are seeing. Please do not include patient information.</p></div></div></div></section>`,
  ld: [crumbLd([['Home', ''], ['Service and support', 'service/']])],
});

page({
  file: 'contact/', title: 'Contact us',
  desc: `Contact Cass Medical on ${PHONE} or ${EMAIL} for product enquiries, demonstrations and service requests. 6C Jack Conway Avenue, Manukau, Auckland.`,
  body: (root) => `<section class="sec" style="padding-top:72px"><div class="wrap contact-grid">
  <div>
    <span class="overline">Contact us</span>
    <h1 class="display-1" style="margin-bottom:24px">Contact us</h1>
    <p class="lead" style="margin-bottom:32px">Call or send a message for product enquiries, demonstrations and service requests.</p>
    <dl class="contact-list">
      <div><dt>Phone</dt><dd><a href="tel:${PHONE_TEL}">${PHONE}</a></dd></div>
      <div><dt>Email</dt><dd><a href="mailto:${EMAIL}">${EMAIL}</a></dd></div>
      <div><dt>Office</dt><dd>6C Jack Conway Avenue<br>Manukau, Auckland 2104<br><a href="https://www.google.com/maps/search/?api=1&amp;query=6C+Jack+Conway+Avenue+Manukau+Auckland+2104" target="_blank" rel="noopener" style="font-size:16px">View on a map<span class="sr"> (opens in a new tab)</span></a></dd></div>
    </dl>
  </div>
  <form class="form-card" id="enquiry" novalidate>
    <h2>Send us a message</h2>
    <div class="field"><label for="f-name">Name <span class="req" aria-hidden="true">*</span></label><input id="f-name" name="name" type="text" autocomplete="name" required></div>
    <div class="field"><label for="f-org">Organisation or practice</label><input id="f-org" name="organisation" type="text" autocomplete="organization"></div>
    <div class="field"><label for="f-email">Email <span class="req" aria-hidden="true">*</span></label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
    <div class="field"><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autocomplete="tel"></div>
    <div class="field"><label for="f-topic">What is your enquiry about? <span class="req" aria-hidden="true">*</span></label><select id="f-topic" name="topic" required aria-describedby="f-topic-hint"><option value="">Choose one</option><option>Product enquiry</option><option>Demonstration</option><option>Service request</option><option>Something else</option></select><span class="hint" id="f-topic-hint">For an urgent fault, please call us on ${PHONE}.</span></div>
    <div class="field" id="product-field" hidden><label for="f-product">Product or model</label><input id="f-product" name="product" type="text" autocomplete="off"></div>
    <div class="field"><label for="f-message" id="f-message-label">How can we help?</label><textarea id="f-message" name="message" rows="5"></textarea><span class="hint">Please do not include patient information.</span></div>
    <div class="form-status" id="form-status" role="status" aria-live="polite" hidden></div>
    <button class="btn lg" type="submit">Send message</button>
  </form>
</div></section>`,
  ld: [crumbLd([['Home', ''], ['Contact us', 'contact/']])],
});

page({
  file: 'privacy/', title: 'Privacy', noindex: false,
  desc: 'How Cass Medical handles personal information received through this website.',
  body: (root) => `${pageHero(root, [['Home', ''], ['Privacy', 'privacy/']], 'Privacy', 'How we handle the personal information you give us.')}
<section class="sec"><div class="wrap prose">
<p><em>This statement is a draft for review by Cass Medical before launch.</em></p>
<h2>What this website collects</h2><p>This website does not use advertising or analytics cookies and does not track you across other sites. If you send us a message through the contact form, your email app opens with your message ready to send to ${EMAIL}. We receive what you choose to put in the message, which may include your name, organisation, email address and phone number.</p>
<h2>How we use it</h2><p>We use the details you give us to reply to your enquiry, arrange a demonstration or service visit, and manage our relationship with you. We do not sell personal information.</p>
<h2>Fonts</h2><p>The site loads its typefaces (Comfortaa and Source Sans 3) from Google Fonts. Google receives your IP address when the fonts load.</p>
<h2>Patient information</h2><p>Please do not send us patient information through this website or by email. If a service request needs a log file or a screenshot, remove names, NHI numbers, dates of birth and addresses first.</p>
<h2>Your rights</h2><p>Under the Privacy Act 2020 you can ask to see, or correct, the personal information we hold about you. Contact us on <a href="mailto:${EMAIL}">${EMAIL}</a> or ${PHONE}.</p>
</div></section>`,
  ld: [crumbLd([['Home', ''], ['Privacy', 'privacy/']])],
});

page({
  file: 'search/', title: 'Search',
  desc: 'Search the Cass Medical website, or browse every medical and veterinary product from A to Z.',
  body: (root) => `${pageHero(root, [['Home', ''], ['Search', 'search/']], 'Search products', 'Find a product, a manufacturer or a solution.')}
<section class="sec"><div class="wrap">
  <form class="search-box" id="search-form" role="search" data-index="${root}search-index.json"><label class="sr" for="q">Search</label><input id="q" type="search" name="q" placeholder="Try ultrasound, Agfa, DR 600 or anaesthesia" autocomplete="off"><button class="btn lg" type="submit">Search</button></form>
  <p id="search-count" class="h-label" aria-live="polite"></p>
  <ul class="results" id="results"></ul>
  <noscript><p>Search needs JavaScript. You can browse by <a href="${root}medical/">medical</a> or <a href="${root}veterinary/">veterinary</a> solutions instead.</p></noscript>
</div></section>`,
});

page({
  file: '404.html__', title: 'Page not found', noindex: true, desc: 'The page you were looking for could not be found.',
  body: (root) => `<section class="sec"><div class="wrap prose"><span class="overline">Page not found</span><h1 class="display-1" style="margin-bottom:20px">We can’t find that page</h1><p class="lead">It may have moved. Try one of these instead.</p><div class="btn-row"><a class="btn lg" href="/">Home</a><a class="btn lg secondary" href="/medical/">Medical</a><a class="btn lg secondary" href="/veterinary/">Veterinary</a><a class="btn lg secondary" href="/search/">Search</a></div></div></section>`,
});
// The 404 page is served from the site root, so write it with root-absolute links and move it into place.
{
  const dir = path.join(ROOT, '404.html__');
  const f = path.join(dir, 'index.html');
  const base = PREVIEW ? PREVIEW_BASE : '/';
  let h = fs.readFileSync(f, 'utf8').replace(/(href|src)="(\.\.\/)+/g, `$1="${base}`).replace(/(href|src)="\.\/"/g, `$1="${base}"`);
  // The 404 body links were written root-absolute above ("/medical/"); put them under the preview base too.
  if (base !== '/') h = h.replace(/(href|src)="\/(?!\/)(?!Cass-Website\/)/g, `$1="${base}`);
  h = h.replace(/<link rel="canonical"[^>]*>\n/, '').replace(/<meta property="og:url"[^>]*>\n/, '');
  fs.writeFileSync(path.join(ROOT, '404.html'), h);
  fs.rmSync(dir, { recursive: true, force: true });
  written.delete('404.html__/index.html');
  written.add('404.html');
  pages.pop();
}

/* ---------- Search index, sitemap, robots ---------- */
const index = [
  ...PRODUCTS.map((p) => { const c = catBy(p.cat); return { t: p.name, u: prodHref(p), k: 'Product', m: `${p.maker} · ${c.name}`, d: p.tagline, x: [p.maker, c.name, ...(p.uses || [])].join(' ') }; }),
  ...CATEGORIES.map((c) => ({ t: c.name, u: catHref(c), k: `${areaBy(c.area).name} solutions`, m: '', d: c.short, x: '' })),
  ...AREAS.map((a) => ({ t: `${a.name} solutions`, u: `${a.landing}/`, k: 'Solutions', m: '', d: a.blurb, x: '' })),
  { t: 'Service and support', u: 'service/', k: 'Page', m: '', d: 'First-class service and support across New Zealand.', x: 'repair fault engineer parts' },
  { t: 'About us', u: 'about-us/', k: 'Page', m: '', d: 'New Zealand-owned and operated.', x: 'company' },
  { t: 'Contact us', u: 'contact/', k: 'Page', m: '', d: `${PHONE} · ${EMAIL}`, x: 'phone email address enquiry' },
];
fs.writeFileSync(path.join(ROOT, 'search-index.json'), JSON.stringify(index));
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${SITE_URL}/${p.file}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), PREVIEW ? `User-agent: *\nDisallow: /\n` : `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`);
if (PREVIEW) fs.rmSync(path.join(ROOT, 'sitemap.xml'), { force: true });

/* ---------- Cache-busting version stamps ---------- */
const hash = (f) => createHash('md5').update(fs.readFileSync(path.join(ROOT, f))).digest('hex').slice(0, 8);
const cssV = hash('css/styles.css'), jsV = hash('js/site.js');
for (const f of written) {
  const p = path.join(ROOT, f);
  fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace('@@CSSV@@', cssV).replace('@@JSV@@', jsV));
}
console.log(`Built ${pages.length} pages: ${PRODUCTS.length} products, ${CATEGORIES.length} categories.`);
