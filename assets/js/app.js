/* VBR — Vizioni i Bashkuar Rinor · aplikacioni i faqes */
(() => {
'use strict';

const C = window.VBR_CONTENT || {};
const S = C.settings || {};
const ORG = C.org || {};
const G = window.gsap, ST = window.ScrollTrigger;
const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
let reduced = mqReduce.matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (G && ST) G.registerPlugin(ST);
const anim = () => !!G && !reduced;

/* ---------------- Ndihmës ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const has = v => v !== null && v !== undefined && String(v).trim() !== '';
const visible = list => (list || []).filter(x => !x.sample || S.showSamples);
const safeUrl = u => (has(u) && /^(https?:\/\/|assets\/|\.\/|mailto:|tel:)/i.test(String(u).trim())) ? String(u).trim() : '';
const MONTHS = ['janar','shkurt','mars','prill','maj','qershor','korrik','gusht','shtator','tetor','nëntor','dhjetor'];
const fmtDate = d => {
  if (!has(d)) return null;
  const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(d);
  if (!m) return String(d);
  return (m[3] ? (+m[3]) + ' ' : '') + MONTHS[+m[2] - 1] + ' ' + m[1];
};
const temp = on => (on && S.markTemporary) ? '<span class="temp">Tekst i përkohshëm</span>' : '';
const store = {
  get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
};
const live = msg => { const el = $('#live'); if (el) { el.textContent = ''; setTimeout(() => { el.textContent = msg; }, 60); } };

/* ---------------- Ikonat ---------------- */
const I = {
  arr: '<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
  arrUp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>',
  chev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  img: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg>',
  vid: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="13" height="14" rx="3"/><path d="M16 10l5-3v10l-5-3"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  share: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/></svg>',
  up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
  hand: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 26V12a3 3 0 0 1 6 0v10M20 22V9a3 3 0 0 1 6 0v13M26 22V11a3 3 0 0 1 6 0v14M32 20a3 3 0 0 1 6 0v8c0 8-5 14-13 14h-1c-5 0-8-2-11-6l-6-8a3 3 0 0 1 5-4l3 3"/></svg>',
  people: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="13" r="6"/><circle cx="10" cy="18" r="4.5"/><circle cx="38" cy="18" r="4.5"/><path d="M13 40c0-7 5-12 11-12s11 5 11 12M2 38c0-5 3.5-9 8-9 2 0 3.6.6 5 1.6M46 38c0-5-3.5-9-8-9-2 0-3.6.6-5 1.6"/></svg>',
  bulb: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M18 36h12M19 42h10M24 6a12 12 0 0 0-7 21.7c1.3 1 2 2.4 2 4V32h10v-.3c0-1.6.7-3 2-4A12 12 0 0 0 24 6z"/><path d="M24 14v6M20 18h8"/></svg>',
  link: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M20 28l8-8M17 22l-5 5a7 7 0 0 0 10 10l5-5M31 26l5-5a7 7 0 0 0-10-10l-5 5"/></svg>',
  box: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="12" width="34" height="26" rx="5"/><path d="M7 20h34M18 28h12"/></svg>',
  orbit: '<svg viewBox="0 0 48 48" aria-hidden="true"><ellipse cx="24" cy="26" rx="20" ry="8" transform="rotate(-18 24 26)"/><circle cx="24" cy="14" r="4"/><circle cx="12" cy="19" r="3"/><circle cx="36" cy="19" r="3"/></svg>'
};
const SOC = {
  facebook: ['Facebook', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H6.5v3.5H9V21h3.5v-8.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z"/></svg>'],
  instagram: ['Instagram', '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/></svg>'],
  linkedin: ['LinkedIn', '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7.5 10.5v6M7.5 7.5v.01M11 16.5v-6M11 13c0-1.7 1-2.6 2.4-2.6s2.1.9 2.1 2.6v3.5"/></svg>'],
  youtube: ['YouTube', '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="6" width="19" height="12" rx="4"/><path d="M10.5 9.5l4.5 2.5-4.5 2.5z"/></svg>'],
  tiktok: ['TikTok', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.6 2.3 4.3 5 4.5"/></svg>']
};
const socials = () => Object.entries(ORG.social || {}).filter(([k, v]) => SOC[k] && safeUrl(v));
const socialsHTML = () => {
  const list = socials();
  if (!list.length) return '';
  return '<div class="socials">' + list.map(([k, v]) => `<a class="soc" href="${esc(safeUrl(v))}" target="_blank" rel="noopener" aria-label="${SOC[k][0]}">${SOC[k][1]}</a>`).join('') + '</div>';
};

/* ---------------- Vizualet zëvendësuese (jo fotografi të rreme) ---------------- */
function rng(seed) { let s = 0; for (const ch of String(seed)) s = (s * 31 + ch.charCodeAt(0)) >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
let artId = 0;
function art(seed, kind) {
  const r = rng(seed); const id = 'a' + (++artId);
  const gx = 20 + r() * 60, gy = 15 + r() * 60, rot = -35 + r() * 30, rot2 = rot + 40 + r() * 30;
  const tones = [['#000c20', '#012a63'], ['#011634', '#0b3a7a'], ['#000c20', '#06326e'], ['#011634', '#002555']];
  const [c1, c2] = tones[Math.floor(r() * tones.length)];
  let dots = '';
  for (let y = 0; y < 7; y++) for (let x = 0; x < 11; x++) dots += `<circle cx="${70 + x * 66}" cy="${90 + y * 66}" r="1.6"/>`;
  const orbs = [0, 1, 2].map(i => { const a = (r() * 360) * Math.PI / 180; const rx = 300, ry = 92; return `<circle cx="${400 + Math.cos(a) * rx}" cy="${300 + Math.sin(a) * ry}" r="${i === 1 ? 9 : 7}" fill="${i === 1 ? '#fff' : '#fe6901'}" filter="url(#${id}b)" transform="rotate(${rot} 400 300)"/>`; }).join('');
  return `<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
<defs><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
<radialGradient id="${id}r" cx="${gx}%" cy="${gy}%" r="60%"><stop offset="0" stop-color="#fe6901" stop-opacity=".42"/><stop offset="1" stop-color="#fe6901" stop-opacity="0"/></radialGradient>
<filter id="${id}b" x="-2" y="-2" width="5" height="5"><feGaussianBlur stdDeviation="3"/></filter></defs>
<rect width="800" height="600" fill="url(#${id}g)"/><rect width="800" height="600" fill="url(#${id}r)"/>
<g fill="#fff" opacity=".13">${dots}</g>
<g fill="none" stroke-linecap="round"><ellipse cx="400" cy="300" rx="300" ry="92" stroke="#fe6901" stroke-width="2" opacity=".8" transform="rotate(${rot} 400 300)"/>
<ellipse cx="400" cy="300" rx="360" ry="140" stroke="#8fb0ea" stroke-width="1" opacity=".25" transform="rotate(${rot2} 400 300)"/></g>${orbs}</svg>`;
}
function media(src, seed, kind, alt, opts = {}) {
  const u = safeUrl(src);
  if (u && kind === 'video') {
    const poster = safeUrl(opts.poster);
    return `<div class="media">${poster ? `<img src="${esc(poster)}" alt="${esc(alt || '')}" loading="lazy" decoding="async">` : `<video src="${esc(u)}" muted playsinline preload="metadata" aria-hidden="true"></video>`}</div>`;
  }
  if (u) return `<div class="media"><img src="${esc(u)}" alt="${esc(alt || '')}" loading="lazy" decoding="async"></div>`;
  const label = kind === 'video' ? 'Video do të shtohet' : 'Fotografia do të shtohet';
  return `<div class="media" role="img" aria-label="${label}">${art(seed, kind)}${opts.noChip ? '' : `<span class="ph">${kind === 'video' ? I.vid : I.img}${label}</span>`}</div>`;
}

/* ---------------- Navigimi ---------------- */
const NAV = [['ballina', 'Ballina'], ['rreth-nesh', 'Rreth nesh'], ['aktivitetet', 'Aktivitetet'], ['projektet', 'Projektet'], ['galeria', 'Galeria'], ['partneret', 'Partnerët'], ['kontakt', 'Kontakt']];
$('#navList').innerHTML = NAV.map(([h, t]) => `<li><a href="#${h}" data-nav="${h}">${t}</a></li>`).join('');
$('#mnavList').innerHTML = NAV.map(([h, t]) => `<li><a href="#${h}" data-nav="${h}">${t}${I.arr}</a></li>`).join('');

function setCurrent(key) {
  $$('[data-nav]').forEach(a => { if (a.dataset.nav === key) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  moveInd($('.hdr__nav a[aria-current="page"]'));
}
const ind = $('.hdr__ind');
function moveInd(a) {
  if (!a) { ind.style.opacity = 0; return; }
  const nb = $('.hdr__nav').getBoundingClientRect(), b = a.getBoundingClientRect();
  ind.style.width = (b.width - 26) + 'px';
  ind.style.transform = `translateX(${b.left - nb.left + 13}px)`;
  ind.style.opacity = 1;
}
$('.hdr__nav').addEventListener('pointerover', e => { const a = e.target.closest('a'); if (a) moveInd(a); });
$('.hdr__nav').addEventListener('pointerleave', () => moveInd($('.hdr__nav a[aria-current="page"]')));
$('.hdr__nav').addEventListener('focusin', e => { const a = e.target.closest('a'); if (a) moveInd(a); });

/* Header gjatë scroll-it */
const hdr = $('#hdr'); let lastY = 0;
function onScroll() {
  const y = window.scrollY;
  hdr.classList.toggle('is-scrolled', y > 40);
  const menuOpen = document.body.classList.contains('menu-open');
  hdr.classList.toggle('is-hidden', !menuOpen && y > 700 && y > lastY + 4);
  if (y < lastY - 4 || y < 700) hdr.classList.remove('is-hidden');
  lastY = y;
}
window.addEventListener('scroll', onScroll, { passive: true });

/* Menuja në telefon */
const burger = $('#burger'), mnav = $('#mnav');
function setMenu(open) {
  document.body.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Mbyll menunë' : 'Hap menunë');
  mnav.setAttribute('aria-hidden', !open);
  if (window.VBRFX) open ? VBRFX.stop() : VBRFX.start();
  $$('a', mnav).forEach((a, i) => { a.tabIndex = open ? 0 : -1; a.style.transitionDelay = open ? (0.12 + i * 0.05) + 's' : '0s'; });
  if (open) setTimeout(() => $('a', mnav)?.focus(), 350);
}
setMenu(false);
burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
mnav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => {
  if (!document.body.classList.contains('menu-open')) return;
  if (e.key === 'Escape') { setMenu(false); burger.focus(); }
  if (e.key === 'Tab') {
    const f = [burger, ...$$('a', mnav)]; const i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
  }
});
$('.skip').addEventListener('click', e => { e.preventDefault(); $('#main').focus(); });

/* ---------------- Footer ---------------- */
function renderFooter() {
  const year = new Date().getFullYear();
  const contact = [
    has(ORG.email) ? `<li><a href="mailto:${esc(ORG.email)}">${esc(ORG.email)}</a></li>` : '',
    has(ORG.phone) ? `<li><a href="tel:${esc(ORG.phone.replace(/\s/g, ''))}">${esc(ORG.phone)}</a></li>` : '',
    has(ORG.address) ? `<li><address>${esc(ORG.address)}${has(ORG.city) ? ', ' + esc(ORG.city) : ''}</address></li>` : ''
  ].join('') || '<li>Të dhënat e kontaktit do të publikohen së shpejti.</li>';
  $('#ftr').innerHTML = `<div class="wrap">
  <div class="ftr__top">
    <div class="ftr__brand">
      <a class="ftr__logo" href="#ballina" aria-label="Vizioni i Bashkuar Rinor — Ballina"><img src="assets/img/vbr-logo.webp" alt="Vizioni i Bashkuar Rinor — Së bashku për një të ardhme më të mirë" width="1360" height="546" loading="lazy"></a>
      <p>${esc(ORG.footerLine || '')}</p>
      <div><a class="btn btn--orange btn--sm" href="#bahu-pjese" data-magnetic><span>Bahu pjesë</span>${I.arr}</a></div>
    </div>
    <div class="ftr__cols">
      <div><h2>Navigimi</h2><ul>${NAV.map(([h, t]) => `<li><a href="#${h}">${t}</a></li>`).join('')}<li><a href="#bahu-pjese">Bahu pjesë</a></li></ul></div>
      <div><h2>Kontakti</h2><ul>${contact}</ul></div>
      <div><h2>Na ndiqni</h2>${socialsHTML() || '<ul><li>Rrjetet sociale do të shtohen së shpejti.</li></ul>'}</div>
    </div>
  </div>
  <p class="ftr__big" aria-hidden="true"><span>Së bashku</span><span>për të ardhmen.</span></p>
  <div class="ftr__bot">
    <p style="margin:0">© ${year} Vizioni i Bashkuar Rinor (VBR). Të gjitha të drejtat e rezervuara.</p>
    <nav aria-label="Dokumentet ligjore"><a href="#privatesia">Politika e privatësisë</a><a href="#kushtet">Kushtet e përdorimit</a></nav>
    <button class="totop" type="button" id="toTop"><i>${I.up}</i>Kthehu lart</button>
  </div></div>`;
  $('#toTop').addEventListener('click', () => { window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); $('#main').focus({ preventScroll: true }); });
}

/* ---------------- Pjesë të përbashkëta ---------------- */
const phead = (o) => `<section class="phead">
  <div class="phead__gl" aria-hidden="true"></div>
  ${o.bg || o.label ? `<span class="phead__bg" aria-hidden="true">${esc(o.bg || o.label)}</span>` : ''}
  <svg class="phead__orb" viewBox="0 0 600 600" aria-hidden="true"><ellipse class="o1" cx="300" cy="300" rx="280" ry="96" transform="rotate(-22 300 300)"/><ellipse class="o2" cx="300" cy="300" rx="250" ry="170" transform="rotate(30 300 300)"/></svg>
  <div class="wrap">
    <ol class="crumbs" aria-label="Ku ndodheni">${(o.crumbs || []).map(([h, t]) => h ? `<li><a href="#${h}">${esc(t)}</a></li>` : `<li aria-current="page">${esc(t)}</li>`).join('')}</ol>
    ${o.label ? `<p class="label">${esc(o.label)}</p>` : ''}
    <h1 data-split>${esc(o.title)}</h1>
    ${o.lead ? `<p class="lead" data-reveal>${o.lead}</p>` : ''}
    ${o.meta ? `<div class="phead__meta" data-reveal>${o.meta}</div>` : ''}
  </div></section>`;

const empty = (icon, title, text, cta) => `<div class="empty" data-reveal>${icon}<h3>${esc(title)}</h3><p>${esc(text)}</p>${cta || ''}</div>`;

function activityRow(a, i) {
  const d = fmtDate(a.date);
  return `<li class="arow" data-cat="${esc(a.category || '')}"><a href="#aktivitetet-${esc(a.slug)}" data-peek="${esc(a.slug)}" data-cursor="Hap">
    <span class="arow__date">${d ? esc(d) : 'Data do të shtohet'}</span>
    <span class="arow__t">${a.sample && S.showSamples ? '<span class="sample">Shembull</span><br>' : ''}${esc(a.title)}<small>${esc(a.excerpt || '')}</small></span>
    <span class="arow__m">${a.category ? `<b>${esc(a.category)}</b>` : ''}<span>${has(a.location) ? esc(a.location) : 'Lokacioni do të shtohet'}</span></span>
    <span class="arow__go" aria-hidden="true">${I.chev}</span></a></li>`;
}
function projectCard(p) {
  return `<article class="pcard" data-status="${esc(p.status || '')}"><a href="#projektet-${esc(p.slug)}" data-cursor="Lexo">
    <div class="pcard__img">${p.sample && S.showSamples ? '<span class="sample">Shembull</span>' : ''}${p.status ? `<span class="pcard__status" data-s="${esc(p.status)}"><i></i>${esc(p.status)}</span>` : ''}${media(p.cover, 'p' + p.slug, 'image', p.title)}</div>
    <div class="pcard__body"><h3>${esc(p.title)}</h3><p>${esc(p.excerpt || '')}</p><span class="tlink">Lexo më shumë ${I.arr}</span></div></a></article>`;
}
const GROUPS = new Map();
function galleryItems(list, group) {
  GROUPS.set(group, list);
  return list.map((g, i) => `<button class="gitem" type="button" data-cursor="${g.type === 'video' ? 'Luaj' : 'Shiko'}" data-lb="${group}" data-i="${i}" style="--ar:${Number(g.ratio) || 1}"><span class="sr-only">Hap ${g.type === 'video' ? 'videon' : 'fotografinë'}: </span>
    ${g.sample && S.showSamples ? '<span class="sample">Shembull</span>' : ''}${media(g.type === 'video' ? g.src : (g.thumb || g.src), 'g' + group + i, g.type, g.caption, { poster: g.poster })}
    ${g.type === 'video' ? `<span class="play" aria-hidden="true">${I.play}</span>` : ''}
    ${g.caption ? `<span class="gitem__cap">${esc(g.caption)}</span>` : ''}</button>`).join('');
}
function statsHTML() {
  return (C.stats || []).map(s => {
    const ok = typeof s.value === 'number' && isFinite(s.value);
    return `<div class="stat" data-reveal><span class="stat__bar"></span>
      <div class="stat__n${ok ? '' : ' is-empty'}">${ok ? `<span data-count="${s.value}">0</span>${s.suffix ? `<sup>${esc(s.suffix)}</sup>` : ''}` : '<span aria-hidden="true">—</span>'}</div>
      <p class="stat__l">${esc(s.label)}${ok ? '' : '<span class="stat__note">Shifra zyrtare do të publikohet së shpejti.</span>'}</p></div>`;
  }).join('');
}
const WAYS = [
  ['Vullnetarizëm', 'Jep kohën dhe energjinë tënde në aktivitetet dhe nismat e VBR.', I.hand],
  ['Pjesëmarrje në aktivitete', 'Merr pjesë në punëtori, trajnime dhe takime që organizojmë.', I.people],
  ['Bashkëpunim', 'Sill një ide, një nismë ose një projekt që mund ta ndërtojmë së bashku.', I.bulb],
  ['Partneritet', 'Për institucione, organizata dhe kompani që duan të mbështesin të rinjtë.', I.link]
];
let preselect = null;
function joinBand(withForm) {
  return `<section class="band join" id="join"><div class="join__gl" aria-hidden="true"></div>
    <svg class="join__orbit" viewBox="0 0 1600 600" aria-hidden="true"><defs><linearGradient id="jg" x1="0" x2="1"><stop offset="0" stop-color="#fe6901" stop-opacity="0"/><stop offset=".5" stop-color="#fe6901"/><stop offset="1" stop-color="#fe6901" stop-opacity="0"/></linearGradient></defs><ellipse cx="800" cy="300" rx="760" ry="190" transform="rotate(-8 800 300)"/></svg>
    <div class="wrap">
      <p class="label">Bahu pjesë</p>
      <${withForm ? 'h1' : 'h2'} class="join__title" data-split>Ndryshimi fillon kur vendos të bëhesh pjesë e tij.</${withForm ? 'h1' : 'h2'}>
      <p class="lead" data-reveal>Idetë kanë fuqi kur ndahen, ndërsa ndryshimi bëhet i mundur kur njerëzit bashkohen. Bëhu pjesë e rrugëtimit të VBR.</p>
      <div class="ways">${WAYS.map(([t, d, ic]) => `<a class="way" href="#bahu-pjese" data-way="${esc(t)}" data-reveal>${ic}<h3>${t}</h3><p>${d}</p></a>`).join('')}</div>
      ${withForm ? '' : badge('jb', 'Apliko tani', 'BAHU PJESË · APLIKO TANI · BAHU PJESË · APLIKO TANI · ', '#bahu-pjese')}
      ${withForm ? '' : `<div class="join__cta" data-reveal><a class="btn btn--orange" href="#bahu-pjese" data-magnetic><span>Apliko tani</span>${I.arr}</a><a class="btn btn--ghost" href="#kontakt" data-magnetic><span>Na kontaktoni</span></a></div>`}
    </div></section>`;
}

/* ---------------- Formularët ---------------- */
function formHTML(kind) {
  const consent = `<div class="field field--full"><label class="check"><input type="checkbox" name="pelqimi" required data-msg="Duhet të pajtohesh me politikën e privatësisë."><span>Pajtohem që VBR t'i përpunojë këto të dhëna vetëm për t'iu përgjigjur kërkesës sime, sipas <a href="#privatesia">Politikës së privatësisë</a>.<span class="req" aria-hidden="true">*</span></span></label><span class="err" id="${kind}-pelqimi-err"></span></div>`;
  const f = (name, label, type, req, extra = '', full = false, ac = '') => `<div class="field${full ? ' field--full' : ''}"><label for="${kind}-${name}">${label}${req ? '<span class="req" aria-hidden="true">*</span>' : ''}</label>
    ${type === 'textarea' ? `<textarea id="${kind}-${name}" name="${name}" ${req ? 'required' : ''} ${extra} aria-describedby="${kind}-${name}-err"></textarea>` : `<input id="${kind}-${name}" name="${name}" type="${type}" ${req ? 'required' : ''} ${ac ? `autocomplete="${ac}"` : ''} ${extra} aria-describedby="${kind}-${name}-err">`}
    <span class="err" id="${kind}-${name}-err"></span></div>`;
  const hp = `<div class="hp" aria-hidden="true"><label for="${kind}-website">Mos e plotëso këtë fushë</label><input id="${kind}-website" name="website" type="text" tabindex="-1" autocomplete="off"></div>`;
  if (kind === 'join') return `<form class="form" id="form-join" novalidate data-kind="aplikimet">
    <h2>Formulari i aplikimit</h2><p>Plotëso fushat më poshtë. Fushat me <span style="color:var(--orange-600)">*</span> janë të detyrueshme.</p>
    <div class="fgrid">
      ${f('emri', 'Emri dhe mbiemri', 'text', true, 'maxlength="120"', false, 'name')}
      ${f('email', 'Email', 'email', true, 'maxlength="160"', false, 'email')}
      ${f('telefoni', 'Telefoni', 'tel', false, 'maxlength="30" data-type="tel"', false, 'tel')}
      <div class="field"><label for="join-mosha">Mosha<span class="req" aria-hidden="true">*</span></label><select id="join-mosha" name="mosha" required aria-describedby="join-mosha-err"><option value="">Zgjidh</option><option>Nën 18 vjeç</option><option>18–24 vjeç</option><option>25–29 vjeç</option><option>30 vjeç e lart</option></select><span class="err" id="join-mosha-err"></span><span class="hint" id="minorNote" hidden>Nëse je nën 18 vjeç, kërko pëlqimin e prindit ose kujdestarit përpara se ta dërgosh aplikimin.</span></div>
      ${f('qyteti', 'Qyteti ose komuna', 'text', false, 'maxlength="80"', true, 'address-level2')}
      <fieldset class="field field--full" id="join-menyra" aria-describedby="join-menyra-err"><legend>Si dëshiron të përfshihesh?<span class="req" aria-hidden="true">*</span></legend>
        <div class="opts">${WAYS.map(([t], i) => `<div class="opt"><input type="radio" id="join-m${i}" name="menyra" value="${t}" required ${preselect === t ? 'checked' : ''}><label for="join-m${i}">${t}</label></div>`).join('')}</div>
        <span class="err" id="join-menyra-err"></span></fieldset>
      <div class="field field--full" id="orgField" hidden><label for="join-organizata">Organizata ose institucioni</label><input id="join-organizata" name="organizata" type="text" maxlength="160" autocomplete="organization"></div>
      ${f('motivimi', 'Na trego pak për veten dhe pse dëshiron të bëhesh pjesë', 'textarea', true, 'minlength="20" maxlength="2000"', true)}
      ${consent}
    </div>${hp}
    <div class="form__foot"><small>Të dhënat përdoren vetëm për këtë aplikim.</small><button class="btn btn--orange" type="submit" data-magnetic><span>Dërgo aplikimin</span>${I.arr}</button></div>
    <div class="alert alert--err" role="alert"></div></form>`;
  return `<form class="form" id="form-contact" novalidate data-kind="mesazhet">
    <h2>Na shkruani</h2><p>Do t'ju përgjigjemi sa më shpejt që të jetë e mundur.</p>
    <div class="fgrid">
      ${f('emri', 'Emri dhe mbiemri', 'text', true, 'maxlength="120"', false, 'name')}
      ${f('email', 'Email', 'email', true, 'maxlength="160"', false, 'email')}
      ${f('subjekti', 'Subjekti', 'text', false, 'maxlength="160"', true)}
      ${f('mesazhi', 'Mesazhi', 'textarea', true, 'minlength="10" maxlength="3000"', true)}
      ${consent}
    </div>${hp}
    <div class="form__foot"><small>Mos dërgoni fjalëkalime ose të dhëna financiare.</small><button class="btn btn--navy" type="submit" data-magnetic><span>Dërgo mesazhin</span>${I.arr}</button></div>
    <div class="alert alert--err" role="alert"></div></form>`;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function validateField(el) {
  const err = $('#' + el.id + '-err') || $('#' + (el.closest('fieldset')?.id || '') + '-err') || $('#' + el.form.id.replace('form-', '') + '-pelqimi-err');
  let msg = '';
  const v = (el.value || '').trim();
  if (el.type === 'checkbox') { if (el.required && !el.checked) msg = el.dataset.msg; }
  else if (el.type === 'radio') { if (el.required && !$$(`input[name="${el.name}"]`, el.form).some(r => r.checked)) msg = 'Zgjidh një mundësi.'; }
  else if (el.required && !v) msg = 'Kjo fushë është e detyrueshme.';
  else if (v && el.type === 'email' && !EMAIL_RE.test(v)) msg = 'Shkruaj një adresë email të vlefshme.';
  else if (v && el.dataset.type === 'tel' && !/^\+?[\d\s()\-]{6,20}$/.test(v)) msg = 'Shkruaj një numër telefoni të vlefshëm.';
  else if (v && el.minLength > 0 && v.length < el.minLength) msg = `Shkruaj të paktën ${el.minLength} karaktere.`;
  const target = el.type === 'radio' ? el.closest('fieldset') : el;
  target.setAttribute('aria-invalid', msg ? 'true' : 'false');
  if (err) { err.textContent = msg; err.classList.toggle('on', !!msg); }
  return !msg;
}

let dbPromise = null;
function getDb() {
  if (dbPromise) return dbPromise;
  dbPromise = (async () => {
    try {
      const cl = window.claude; if (!cl || typeof cl.use !== 'function') return null;
      const timeout = ms => new Promise(r => setTimeout(() => r(null), ms));
      const db = await Promise.race([cl.use('db'), timeout(9000)]); if (!db) return null;
      const user = await Promise.race([cl.use('user'), timeout(6000)]);
      const uid = user && typeof user.id === 'function' ? await user.id() : null;
      return uid ? { db, uid } : null;
    } catch (e) { return null; }
  })();
  return dbPromise;
}
async function deliver(kind, data) {
  const ep = has(S.formEndpoint) && /^https:\/\//.test(S.formEndpoint) ? S.formEndpoint : '';
  if (ep) {
    const res = await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...data, _subject: kind === 'aplikimet' ? 'Aplikim i ri — VBR' : 'Mesazh i ri — VBR' }) });
    if (!res.ok) throw new Error('http');
    return true;
  }
  const d = await getDb();
  if (d) {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    await d.db.doc(`${kind}/${d.uid}/hyrje/${id}`).set(data);
    return true;
  }
  const e = new Error('not-configured'); e.code = 'nc'; throw e;
}
function bindForm(form) {
  if (!form) return;
  const started = Date.now();
  const alertEl = $('.alert', form);
  const fields = $$('input:not([type=hidden]):not([name=website]), select, textarea', form);
  fields.forEach(el => {
    el.addEventListener('blur', () => { if (el.type !== 'radio' && (el.value || el.getAttribute('aria-invalid') === 'true')) validateField(el); });
    el.addEventListener('input', () => { if ((el.closest('fieldset') || el).getAttribute('aria-invalid') === 'true') validateField(el); });
    el.addEventListener('change', () => { if (el.type === 'radio' || el.type === 'checkbox' || el.tagName === 'SELECT') validateField(el); });
  });
  const age = $('#join-mosha', form);
  if (age) age.addEventListener('change', () => { $('#minorNote').hidden = age.value !== 'Nën 18 vjeç'; });
  const syncOrg = () => { const of = $('#orgField', form); if (!of) return; const v = $('input[name=menyra]:checked', form)?.value; of.hidden = !(v === 'Bashkëpunim' || v === 'Partneritet'); };
  $$('input[name=menyra]', form).forEach(r => r.addEventListener('change', syncOrg)); syncOrg();
  form.addEventListener('submit', async e => {
    e.preventDefault();
    alertEl.classList.remove('on');
    const seen = new Set(); let ok = true, first = null;
    fields.forEach(el => { if (el.type === 'radio') { if (seen.has(el.name)) return; seen.add(el.name); } if (!validateField(el)) { ok = false; first = first || el; } });
    if (!ok) { first.focus(); live('Disa fusha kanë nevojë për korrigjim.'); return; }
    if ($('input[name=website]', form).value || Date.now() - started < 2500) { alertEl.textContent = 'Dërgimi nuk u krye. Ju lutemi provoni përsëri pas pak sekondash.'; alertEl.classList.add('on'); return; }
    const fd = new FormData(form); const data = {};
    for (const [k, v] of fd.entries()) if (k !== 'website' && k !== 'pelqimi') data[k] = String(v).trim().slice(0, 3000);
    data.pelqimi = true; data.derguarMe = new Date().toISOString();
    const btn = $('button[type=submit]', form); const old = btn.innerHTML;
    btn.disabled = true; btn.innerHTML = '<span class="spin" aria-hidden="true"></span><span>Duke dërguar…</span>';
    try {
      await deliver(form.dataset.kind, data);
      const isJoin = form.dataset.kind === 'aplikimet';
      form.innerHTML = `<div class="done" tabindex="-1"><svg viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="38"/><path d="M27 43l10 10 20-22"/></svg>
        <h3>${isJoin ? 'Aplikimi u dërgua.' : 'Mesazhi u dërgua.'}</h3><p>${isJoin ? 'Faleminderit që dëshiron të bëhesh pjesë e VBR. Ekipi ynë do ta shqyrtojë aplikimin dhe do të të kontaktojë.' : 'Faleminderit që na shkruat. Do t\'ju përgjigjemi sa më shpejt.'}</p>
        <a class="btn btn--line" href="#ballina"><span>Kthehu në ballinë</span></a></div>`;
      $('.done', form).focus(); live(isJoin ? 'Aplikimi u dërgua me sukses.' : 'Mesazhi u dërgua me sukses.');
    } catch (err) {
      btn.disabled = false; btn.innerHTML = old;
      alertEl.innerHTML = err.code === 'nc'
        ? 'Formulari ende nuk është lidhur me një shërbim dërgimi, ndaj të dhënat nuk u dërguan.' + (has(ORG.email) ? ` Ju lutemi na shkruani drejtpërdrejt në <b>${esc(ORG.email)}</b>.` : '')
        : 'Dërgimi dështoi. Kontrolloni lidhjen me internetin dhe provoni përsëri.';
      alertEl.classList.add('on');
    }
  });
}

/* ---------------- Faqet ---------------- */
const P = {};

P['ballina'] = () => {
  const acts = visible(C.activities).slice(0, 4), projs = visible(C.projects).slice(0, 3), gal = visible(C.gallery).slice(0, 9);
  const pil = (C.about?.pillars || []);
  const h = C.hero || {};
  return { nav: 'ballina', title: 'Vizioni i Bashkuar Rinor — VBR', home: true, html: `
<section class="hero" aria-labelledby="heroTitle">
  <div class="hero__big" aria-hidden="true"><span>VBR</span></div>
  <div class="hero__gl" id="heroGl"></div>
  <div class="hero__fallback" aria-hidden="true"><svg viewBox="0 0 1300 700"><defs><radialGradient id="hfc" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#1c4fa0" stop-opacity=".55"/><stop offset="1" stop-color="#1c4fa0" stop-opacity="0"/></radialGradient></defs><circle cx="650" cy="350" r="330" fill="url(#hfc)"/><g fill="none" stroke-linecap="round"><ellipse cx="650" cy="360" rx="560" ry="150" transform="rotate(-12 650 360)" stroke="#fe6901" stroke-width="2.4" opacity=".85"/><ellipse cx="650" cy="350" rx="470" ry="230" transform="rotate(18 650 350)" stroke="#7fa3e6" stroke-width="1" opacity=".3"/></g><circle cx="1180" cy="252" r="9" fill="#fe6901"/><circle cx="170" cy="470" r="7" fill="#fe6901"/><circle cx="640" cy="512" r="7" fill="#fff"/></svg></div>
  <div class="hero__grain"></div><div class="hero__vign"></div><div class="hero__flash" aria-hidden="true"></div>
  <div class="hero__in">
    <p class="label" data-hero>${esc(h.label || '')}</p>
    <h1 id="heroTitle">${(h.title || []).map((l, i, a) => `<span class="ln${i === a.length - 1 ? ' ln--g' : ''}">${esc(l)}</span>`).join(' ')}</h1>
    <div class="hero__text" data-hero>${temp(h.textTemporary)}<p style="margin:0">${esc(h.text || '')}</p></div>
    <div class="hero__cta"><a class="btn btn--orange" href="#rreth-nesh" data-magnetic><span>Njihuni me ne</span>${I.arr}</a><a class="btn btn--ghost" href="#projektet" data-magnetic><span>Projektet tona</span></a></div>
  </div>
  <div class="hero__foot" data-hero><span class="lab"><i></i>${esc(ORG.tagline || '')}</span><a class="scrollcue" href="#rreth-nesh" data-scroll-to="#mani"><span></span>Zbulo më shumë</a></div>
  ${badge('hb', 'Zbulo më shumë', 'SË BASHKU · PËR NJË TË ARDHME MË TË MIRË · ', '#mani', true)}
</section>

<section class="mani" id="mani" aria-label="Moto">
  <p class="mani__txt" data-words>${'Së bashku për një të ardhme më të mirë.'.split(' ').map((w, i) => `<span class="mw${i < 2 ? ' o' : ''}">${w}</span>`).join(' ')}</p>
  <div class="mani__sub"><p data-reveal>${temp(true)}<br>Kjo është më shumë se një moto. Është mënyra si punojmë: çdo ide, çdo nismë dhe çdo i ri që bashkohet e bën vizionin më të fortë.</p><a class="tlink" href="#rreth-nesh" data-reveal>Njihuni me ne ${I.arr}</a></div>
  <svg class="mani__swoosh" viewBox="0 0 1000 300" aria-hidden="true"><path d="M10 260 C 260 330, 700 260, 990 20" pathLength="1"/></svg>
</section>
${marqueeHTML()}

<section class="band" aria-labelledby="aboutT">
  <div class="wrap about">
    <div class="about__intro">
      <p class="label">Rreth nesh</p>
      <h2 class="h2" id="aboutT" data-split>${esc(C.about?.title || '')}</h2>
      <p class="lead" data-reveal>${esc(C.about?.intro || '')}</p>
      <div class="tabs" role="tablist" aria-label="Identiteti i VBR" data-reveal>${pil.map((p, i) => `<button class="tab" role="tab" id="tab-${p.id}" aria-selected="${i === 0}" aria-controls="aboutPanel" tabindex="${i === 0 ? 0 : -1}" data-i="${i}">${esc(p.label)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg></button>`).join('')}</div>
      <p style="margin-top:28px" data-reveal><a class="tlink" href="#rreth-nesh">Më shumë për VBR ${I.arr}</a></p>
    </div>
    <div class="about__stage">
      <div class="about__frame about__frame--a" data-speed="-0.6">${aboutPhoto(0)}</div>
      <div class="about__frame about__frame--b" data-speed="0.8">${aboutPhoto(1)}</div>
      <div class="about__panel" id="aboutPanel" role="tabpanel" aria-labelledby="tab-${pil[0]?.id}" data-reveal>${pillarPanel(pil[0])}</div>
    </div>
  </div>
</section>

<section class="band impact" aria-labelledby="impT"><div class="impact__gl" aria-hidden="true"></div><div class="impact__glow"></div>
  <div class="wrap" style="position:relative">
    <div class="impact__head"><div><p class="label">Ndikimi ynë</p><h2 class="h2" id="impT" data-split>Ndikimi ynë, i matur me ndershmëri.</h2></div>
    <p class="lead" data-reveal>Këtu publikojmë vetëm shifra të verifikuara nga puna jonë. Çdo numër përfaqëson të rinj, aktivitete dhe bashkëpunime reale.</p></div>
    <div class="stats">${statsHTML()}</div>
  </div>
</section>

<section class="stm" aria-label="Të rinjtë, idetë, veprimi">
  <p class="stm__count" aria-hidden="true">01 / 03</p>
  <div class="stm__in">
    <p class="stm__l">Të rinjtë.</p>
    <p class="stm__l">Idetë.</p>
    <p class="stm__l"><span>Veprimi.</span></p>
    <p class="stm__zoom" aria-hidden="true">VBR</p>
  </div>
  <div class="stm__fill" aria-hidden="true"></div>
</section>

<section class="band" aria-labelledby="actT"><div class="wrap">
  <div class="shead"><div><p class="label">Aktivitetet tona</p><h2 class="h2" id="actT" data-split>Ide që shndërrohen në veprim.</h2></div><a class="tlink" href="#aktivitetet" data-reveal>Të gjitha aktivitetet ${I.arr}</a></div>
  ${acts.length ? `<ul class="alist">${acts.map(activityRow).join('')}</ul>` : empty(I.box, 'Aktivitetet do të publikohen së shpejti', 'Sapo të dokumentohen, aktivitetet e VBR do të shfaqen këtu me fotografi, përshkrime dhe rezultate.')}
</div></section>

<section class="band band--mist" aria-labelledby="prT"><div class="wrap">
  <div class="shead"><div><p class="label">Projektet</p><h2 class="h2" id="prT" data-split>Projekte me qëllim të qartë.</h2></div><a class="tlink" href="#projektet" data-reveal>Të gjitha projektet ${I.arr}</a></div>
  ${projs.length ? `<div class="pgrid">${projs.map(projectCard).join('')}</div>` : empty(I.box, 'Projektet do të publikohen së shpejti', 'Projektet e VBR do të prezantohen këtu me qëllimet, partnerët dhe rezultatet e dokumentuara.')}
</div></section>

<section class="bigtype" aria-hidden="true">
  <p class="bigtype__l">Së bashku <em>për</em> një të ardhme <em>më të mirë</em> ·&nbsp;</p>
  <p class="bigtype__l bigtype__l--2"><em>Vizion</em> · Bashkim · <em>Veprim</em> · Ndryshim ·&nbsp;</p>
</section>

<section class="band hgal-sec" aria-labelledby="gaT">
  <div class="wrap"><div class="shead"><div><p class="label">Galeria</p><h2 class="h2" id="gaT" data-split>Momente nga rrugëtimi ynë.</h2></div><a class="tlink" href="#galeria" data-reveal>Shiko galerinë ${I.arr}</a></div></div>
  ${gal.length ? `<div class="hgal"><div class="hgal__track">${galleryItems(gal, 'home')}</div></div><div class="hgal__bar" aria-hidden="true"><i></i></div>` : `<div class="wrap">${empty(I.img, 'Galeria do të mbushet së shpejti', 'Fotografitë dhe videot nga aktivitetet e VBR do të shfaqen këtu.')}</div>`}
</section>

${partnersBand(false)}
${joinBand(false)}`, after: initHome };
};

function badge(id, label, text, href, scroll) {
  return `<a class="badge" href="${scroll ? '#rreth-nesh' : href}" ${scroll ? `data-scroll-to="${href}"` : ''} aria-label="${esc(label)}">
    <svg viewBox="0 0 200 200" aria-hidden="true"><defs><path id="${id}" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0"/></defs><text><textPath href="#${id}" textLength="474">${esc(text)}</textPath></text></svg>
    <span class="badge__c">${scroll ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>'}</span></a>`;
}
function marqueeHTML() {
  const words = ['Bashkëpunim', 'Përfshirje', 'Iniciativë', 'Integritet', 'Të rinj', 'Vizion', 'Veprim'];
  const dot = '<svg viewBox="0 0 40 20" aria-hidden="true"><ellipse cx="20" cy="10" rx="18" ry="6" transform="rotate(-14 20 10)"/><circle cx="20" cy="10" r="3.4"/></svg>';
  const row = (cls, dir, list) => `<div class="marq__row ${cls}" data-dir="${dir}"><div class="marq__track">${[...list, ...list].map(w => `<span>${w}</span>${dot}`).join('')}</div></div>`;
  return `<section class="marq" aria-hidden="true">${row('marq__row--a', 1, words)}${row('marq__row--b', -1, [...words].reverse())}</section>`;
}
function aboutPhoto(i) { const ph = C.about?.photos?.[i]; return media(ph?.src, 'about' + i, 'image', ph?.alt); }
function pillarPanel(p) {
  if (!p) return '';
  return `${temp(p.temporary)}<h3>${esc(p.label)}</h3><p>${esc(p.text)}</p>${p.list ? `<ul>${p.list.map(([a, b]) => `<li><b>${esc(a)}</b> — ${esc(b)}</li>`).join('')}</ul>` : ''}`;
}
function partnersBand(full) {
  const list = C.partners || [];
  const logos = list.length ? list.map(p => { const u = safeUrl(p.url); const inner = safeUrl(p.logo) ? `<img src="${esc(safeUrl(p.logo))}" alt="${esc(p.name)}" loading="lazy">` : `<b style="color:var(--navy)">${esc(p.name)}</b>`; return u ? `<a class="plogo" href="${esc(u)}" target="_blank" rel="noopener" data-reveal>${inner}</a>` : `<div class="plogo" data-reveal>${inner}</div>`; }).join('')
    : Array.from({ length: full ? 8 : 4 }, () => `<div class="plogo plogo--empty" data-reveal><span>${I.link.replace('viewBox="0 0 48 48"', 'viewBox="0 0 48 48" width="28" height="28"')}Vend për partnerin</span></div>`).join('');
  return `<section class="band${full ? '' : ' band--mist'}" aria-labelledby="paT"><div class="wrap">
    ${full ? '' : `<div class="shead"><div><p class="label">Partnerët</p><h2 class="h2" id="paT" data-split>Më të fortë së bashku.</h2></div></div>`}
    ${full ? '<h2 class="sr-only" id="paT">Lista e partnerëve</h2>' : ''}
    <div class="plogos">${logos}</div>
    ${list.length ? '' : `<div class="pempty" data-reveal><p>Partnerët dhe bashkëpunëtorët e VBR do të prezantohen këtu sapo të konfirmohen zyrtarisht.</p><a class="btn btn--navy btn--sm" href="#bahu-pjese" data-way="Partneritet" data-magnetic><span>Bëhu partner</span>${I.arr}</a></div>`}
  </div></section>`;
}

P['rreth-nesh'] = () => {
  const a = C.about || {};
  const pil = a.pillars || [];
  const photos = a.photos || [];
  return { nav: 'rreth-nesh', title: 'Rreth nesh — VBR', desc: 'Kush jemi, misioni, vizioni, vlerat dhe qasja e Vizionit të Bashkuar Rinor.', html: `
${phead({ crumbs: [['ballina', 'Ballina'], [null, 'Rreth nesh']], label: 'Rreth nesh', title: a.title, lead: esc(a.intro) })}
<section class="band"><div class="wrap">
  ${pil.map(p => `<div class="pillar" id="${esc(p.id)}"><h2 data-split>${esc(p.label)}</h2><div data-reveal>${temp(p.temporary)}<p class="pillar__txt">${esc(p.text)}</p>${p.list ? `<div class="values">${p.list.map(([t, d]) => `<div class="value" data-reveal><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div>` : ''}</div></div>`).join('')}
</div></section>
<section class="band band--mist"><div class="wrap">
  <div class="shead"><div><p class="label">Nga aktivitetet tona</p><h2 class="h2" data-split>Njerëzit pas vizionit.</h2></div></div>
  <div class="ph-gallery">${[0, 1, 2].map(i => `<div data-reveal>${media(photos[i]?.src, 'rn' + i, 'image', photos[i]?.alt)}</div>`).join('')}</div>
  ${photos.length ? '' : '<p style="margin-top:18px;color:var(--muted);font-size:15px">Këtu do të vendosen fotografi reale nga aktivitetet e VBR.</p>'}
</div></section>
${joinBand(false)}` };
};

P['aktivitetet'] = () => {
  const list = visible(C.activities);
  const cats = [...new Set(list.map(a => a.category).filter(Boolean))];
  return { nav: 'aktivitetet', title: 'Aktivitetet — VBR', desc: 'Aktivitetet e Vizionit të Bashkuar Rinor: punëtori, trajnime dhe nisma për të rinjtë.', html: `
${phead({ crumbs: [['ballina', 'Ballina'], [null, 'Aktivitetet']], label: 'Aktivitetet tona', bg: 'Aktivitetet', title: 'Ide që shndërrohen në veprim.', lead: 'Çdo aktivitet ka një qëllim, një komunitet dhe një histori. Këtu i dokumentojmë me fotografi, përshkrime dhe rezultate.' })}
<section class="band"><div class="wrap">
  ${list.length ? `${cats.length > 1 ? `<div class="chips" role="group" aria-label="Filtro sipas kategorisë"><button class="chip" aria-pressed="true" data-f="">Të gjitha</button>${cats.map(c => `<button class="chip" aria-pressed="false" data-f="${esc(c)}">${esc(c)}</button>`).join('')}</div>` : ''}
  <ul class="alist" id="actList">${list.map(activityRow).join('')}</ul>` : empty(I.box, 'Aktivitetet do të publikohen së shpejti', 'Sapo të dokumentohen, aktivitetet e VBR do të shfaqen këtu.')}
</div></section>`, after: () => bindFilter('#actList', '.arow', 'cat') };
};

P['projektet'] = () => {
  const list = visible(C.projects);
  const st = [...new Set(list.map(p => p.status).filter(Boolean))];
  return { nav: 'projektet', title: 'Projektet — VBR', desc: 'Projektet e Vizionit të Bashkuar Rinor: qëllimet, partnerët dhe rezultatet e dokumentuara.', html: `
${phead({ crumbs: [['ballina', 'Ballina'], [null, 'Projektet']], label: 'Projektet', title: 'Projekte me qëllim të qartë.', lead: 'Çdo projekt i VBR ndërtohet rreth një nevoje reale të të rinjve dhe matet me rezultate të dokumentuara.' })}
<section class="band band--mist"><div class="wrap">
  ${list.length ? `${st.length > 1 ? `<div class="chips" role="group" aria-label="Filtro sipas statusit"><button class="chip" aria-pressed="true" data-f="">Të gjitha</button>${st.map(c => `<button class="chip" aria-pressed="false" data-f="${esc(c)}">${esc(c)}</button>`).join('')}</div>` : ''}
  <div class="pgrid" id="prList">${list.map(projectCard).join('')}</div>` : empty(I.box, 'Projektet do të publikohen së shpejti', 'Projektet e VBR do të prezantohen këtu.')}
</div></section>`, after: () => bindFilter('#prList', '.pcard', 'status') };
};

function bindFilter(listSel, itemSel, key) {
  const chips = $$('.chip'); if (!chips.length) return;
  chips.forEach(ch => ch.addEventListener('click', () => {
    chips.forEach(c => c.setAttribute('aria-pressed', c === ch)); const f = ch.dataset.f;
    const items = $$(itemSel, $(listSel)); let n = 0;
    items.forEach(it => { const show = !f || it.dataset[key] === f; it.hidden = !show; if (show) n++; });
    if (anim()) G.fromTo(items.filter(i => !i.hidden), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .05, ease: 'expo.out' });
    ST && ST.refresh(); live(n + ' rezultate');
  }));
}

function detailPage(type, slug) {
  const isA = type === 'aktivitetet';
  const list = visible(isA ? C.activities : C.projects);
  const i = list.findIndex(x => x.slug === slug);
  if (i < 0) return null;
  const x = list[i], prev = list[(i - 1 + list.length) % list.length], next = list[(i + 1) % list.length];
  const metaItem = (l, v, none) => `<div><span>${l}</span><b>${has(v) ? esc(v) : none}</b></div>`;
  const meta = isA
    ? metaItem('Data', fmtDate(x.date), 'Do të shtohet') + metaItem('Lokacioni', x.location, 'Do të shtohet') + metaItem('Kategoria', x.category, '—')
    : metaItem('Statusi', x.status, '—') + metaItem('Periudha', x.period, 'Do të shtohet') + metaItem('Partnerët', (x.partners || []).join(', '), 'Do të shtohen');
  const photos = (x.photos || []).map(p => ({ type: 'image', src: p.src, caption: p.alt, ratio: 1 }));
  const facts = isA
    ? [['Data', fmtDate(x.date)], ['Lokacioni', x.location], ['Kategoria', x.category]]
    : [['Statusi', x.status], ['Periudha', x.period], ['Partnerët', (x.partners || []).join(', ')]];
  return { nav: type, title: x.title + ' — VBR', desc: x.excerpt, html: `
${phead({ crumbs: [['ballina', 'Ballina'], [type, isA ? 'Aktivitetet' : 'Projektet'], [null, x.title]], label: (x.sample && S.showSamples ? 'Shembull · ' : '') + (isA ? (x.category || 'Aktivitet') : 'Projekt'), bg: isA ? 'Aktiviteti' : 'Projekti', title: x.title, lead: esc(x.excerpt || ''), meta })}
<section class="band" style="padding-top:0"><div class="wrap">
  <div class="detail__cover" data-reveal>${media(x.cover, (isA ? 'a' : 'p') + x.slug, 'image', x.title)}</div>
  <div class="detail">
    <div class="prose">
      <h2>Përshkrimi</h2><p>${esc(x.description || '')}</p>
      <h2>Qëllimi</h2><p>${has(x.goal) ? esc(x.goal) : '<span class="muted">Qëllimi do të shtohet.</span>'}</p>
      <h2>Rezultatet</h2>${(x.results || []).length ? `<ul>${x.results.map(r => `<li>${esc(r)}</li>`).join('')}</ul>` : '<p class="muted">Rezultatet do të publikohen kur të jenë të dokumentuara.</p>'}
      <h2>Fotografitë</h2>${photos.length ? `<div class="photos">${galleryItems(photos, 'd-' + x.slug)}</div>` : '<p class="muted">Fotografitë nga ky ' + (isA ? 'aktivitet' : 'projekt') + ' do të shtohen së shpejti.</p>'}
    </div>
    <aside class="facts" aria-label="Të dhëna kryesore"><dl>${facts.map(([l, v]) => `<div><dt>${l}</dt><dd class="${has(v) ? '' : 'none'}">${has(v) ? esc(v) : 'Do të shtohet'}</dd></div>`).join('')}</dl>
      <a class="btn btn--orange" href="#bahu-pjese" data-magnetic><span>Bahu pjesë</span>${I.arr}</a></aside>
  </div>
</div></section>
${list.length > 1 ? `<nav class="pnav" aria-label="${isA ? 'Aktivitete' : 'Projekte'} të tjera"><a href="#${type}-${esc(prev.slug)}"><span>← I mëparshmi</span><b>${esc(prev.title)}</b></a><a href="#${type}-${esc(next.slug)}"><span>I radhës →</span><b>${esc(next.title)}</b></a></nav>` : ''}` };
}

P['galeria'] = () => {
  const list = visible(C.gallery);
  const hasV = list.some(g => g.type === 'video'), hasI = list.some(g => g.type !== 'video');
  return { nav: 'galeria', title: 'Galeria — VBR', desc: 'Fotografi dhe video nga aktivitetet e Vizionit të Bashkuar Rinor.', html: `
${phead({ crumbs: [['ballina', 'Ballina'], [null, 'Galeria']], label: 'Galeria', title: 'Momente nga rrugëtimi ynë.', lead: 'Fotografi dhe video nga aktivitetet, takimet dhe projektet e VBR.' })}
<section class="band"><div class="wrap">
  ${list.length ? `${hasV && hasI ? '<div class="chips" role="group" aria-label="Filtro galerinë"><button class="chip" aria-pressed="true" data-f="">Të gjitha</button><button class="chip" aria-pressed="false" data-f="image">Fotografi</button><button class="chip" aria-pressed="false" data-f="video">Video</button></div>' : ''}
  <div class="masonry" id="galList">${galleryItems(list, 'gal')}</div>` : empty(I.img, 'Galeria do të mbushet së shpejti', 'Fotografitë dhe videot nga aktivitetet e VBR do të shfaqen këtu.')}
</div></section>`, after: () => { $$('#galList .gitem').forEach((b, i) => { b.dataset.type = list[i].type === 'video' ? 'video' : 'image'; }); bindFilter('#galList', '.gitem', 'type'); } };
};

P['partneret'] = () => ({ nav: 'partneret', title: 'Partnerët — VBR', desc: 'Partnerët dhe bashkëpunëtorët e Vizionit të Bashkuar Rinor.', html: `
${phead({ crumbs: [['ballina', 'Ballina'], [null, 'Partnerët']], label: 'Partnerët', title: 'Më të fortë së bashku.', lead: 'Bashkëpunojmë me institucione, organizata dhe kompani që ndajnë besimin tonë te fuqia e të rinjve.' })}
${partnersBand(true)}
<section class="band band--mist"><div class="wrap about" style="align-items:center">
  <div><p class="label">Partneritet</p><h2 class="h2" data-split>Le të ndërtojmë diçka së bashku.</h2></div>
  <div><p class="lead" data-reveal style="max-width:52ch">Nëse përfaqësoni një institucion, organizatë ose kompani dhe dëshironi të mbështesni nismat rinore, na tregoni si mund të bashkëpunojmë.</p><p data-reveal style="margin-top:26px"><a class="btn btn--navy" href="#bahu-pjese" data-way="Partneritet" data-magnetic><span>Bëhu partner</span>${I.arr}</a></p></div>
</div></section>` });

P['bahu-pjese'] = () => ({ nav: 'bahu-pjese', title: 'Bahu pjesë — VBR', desc: 'Bëhu vullnetar, merr pjesë në aktivitete, bashkëpuno ose bëhu partner i VBR.', html: `
${joinBand(true)}
<section class="band band--mist" id="apliko"><div class="wrap formwrap">
  <div><p class="label">Apliko</p><h2 class="h2" data-split>Hapi i parë është ky.</h2><p class="lead" data-reveal style="margin-top:24px">Na trego kush je dhe si dëshiron të përfshihesh. Pas shqyrtimit të aplikimit, ekipi i VBR do të të kontaktojë.</p></div>
  ${formHTML('join')}
</div></section>`, after: () => bindForm($('#form-join')), hero: 'join' });

P['kontakt'] = () => {
  const row = (ic, l, v, href) => `<div class="cinfo__row"><span class="cinfo__ic">${ic}</span><div><span>${l}</span>${has(v) ? (href ? `<a href="${esc(href)}">${esc(v)}</a>` : `<b>${esc(v)}</b>`) : '<p class="none" style="margin:0">Do të shtohet së shpejti</p>'}</div></div>`;
  const addr = [ORG.address, ORG.city].filter(has).join(', ');
  return { nav: 'kontakt', title: 'Kontakt — VBR', desc: 'Kontaktoni Vizionin e Bashkuar Rinor.', html: `
${phead({ crumbs: [['ballina', 'Ballina'], [null, 'Kontakt']], label: 'Kontakt', title: 'Le të flasim.', lead: 'Për pyetje, ide, bashkëpunime ose media, na shkruani. Jemi këtu për të dëgjuar.' })}
<section class="band"><div class="wrap formwrap">
  <div>
    <div class="cinfo" data-reveal>
      ${row(I.mail, 'Email', ORG.email, has(ORG.email) ? 'mailto:' + ORG.email : '')}
      ${row(I.phone, 'Telefoni', ORG.phone, has(ORG.phone) ? 'tel:' + String(ORG.phone).replace(/\s/g, '') : '')}
      ${row(I.pin, 'Lokacioni', addr, safeUrl(ORG.mapUrl))}
      ${has(ORG.hours) ? row(I.clock, 'Orari', ORG.hours) : ''}
      <div class="cinfo__row"><span class="cinfo__ic">${I.share}</span><div><span>Rrjetet sociale</span>${socialsHTML() || '<p class="none" style="margin:0">Do të shtohen së shpejti</p>'}</div></div>
    </div>
  </div>
  ${formHTML('contact')}
</div></section>`, after: () => bindForm($('#form-contact')) };
};

const legal = (key, title, intro, secs) => () => ({ nav: key, title: title + ' — VBR', html: `
${phead({ crumbs: [['ballina', 'Ballina'], [null, title]], title, lead: intro })}
<section class="band"><div class="wrap" style="max-width:820px">
  <p class="temp" style="white-space:normal">Draft: duhet rishikuar dhe miratuar nga VBR, sipas nevojës edhe nga një jurist, në përputhje me ligjin për mbrojtjen e të dhënave personale ku vepron organizata.</p>
  <div class="prose">${secs.map(([h, t]) => `<h2>${h}</h2><p>${t}</p>`).join('')}</div>
</div></section>` });
P['privatesia'] = legal('privatesia', 'Politika e privatësisë', 'Si i mbledhim, i përdorim dhe i mbrojmë të dhënat që na dërgoni përmes kësaj webfaqeje.', [
  ['Kush jemi', 'Kjo webfaqe menaxhohet nga Vizioni i Bashkuar Rinor (VBR), organizatë joqeveritare rinore.'],
  ['Cilat të dhëna mbledhim', 'Vetëm të dhënat që ju na jepni vullnetarisht përmes formularëve: emrin, emailin, numrin e telefonit (opsional), grupmoshën, qytetin (opsional), mënyrën e përfshirjes dhe mesazhin tuaj. Webfaqja nuk përdor cookies për reklama ose ndjekje.'],
  ['Pse i përdorim', 'Për t\'iu përgjigjur mesazhit tuaj, për të shqyrtuar aplikimin dhe për t\'ju kontaktuar në lidhje me të. Nuk i përdorim për qëllime të tjera pa pëlqimin tuaj.'],
  ['Baza ligjore', 'Pëlqimi juaj, të cilin e jepni duke shënuar kutizën përkatëse në formular. Pëlqimin mund ta tërhiqni në çdo kohë.'],
  ['Sa kohë i ruajmë', 'Aq sa është e nevojshme për qëllimin për të cilin janë mbledhur. Periudha e saktë e ruajtjes do të përcaktohet nga VBR.'],
  ['Me kë i ndajmë', 'Të dhënat nuk shiten dhe nuk u jepen palëve të treta për marketing. Ato mund të përpunohen nga ofruesi teknik i shërbimit të formularit vetëm për dërgimin e tyre te VBR.'],
  ['Të drejtat tuaja', 'Keni të drejtë të kërkoni qasje, korrigjim ose fshirje të të dhënave tuaja, si dhe të tërhiqni pëlqimin. Për këto kërkesa na kontaktoni përmes faqes së kontaktit.'],
  ['Të miturit', 'Personat nën 18 vjeç duhet të kenë pëlqimin e prindit ose kujdestarit përpara se të dërgojnë të dhëna përmes formularëve.'],
  ['Ndryshimet', 'Kjo politikë mund të përditësohet. Versioni më i fundit publikohet gjithmonë në këtë faqe.']
]);
P['kushtet'] = legal('kushtet', 'Kushtet e përdorimit', 'Rregullat për përdorimin e webfaqes së Vizionit të Bashkuar Rinor.', [
  ['Përdorimi i webfaqes', 'Duke përdorur këtë webfaqe, pranoni ta përdorni në mënyrë të ligjshme dhe pa dëmtuar funksionimin e saj ose përvojën e të tjerëve.'],
  ['Pronësia intelektuale', 'Logoja, emri, tekstet dhe materialet vizuale të VBR janë pronë e organizatës. Ato nuk mund të përdoren për qëllime komerciale ose të ndryshohen pa leje me shkrim.'],
  ['Saktësia e informacionit', 'Përpiqemi që informacioni të jetë i saktë dhe i përditësuar, por nuk garantojmë që ai është gjithmonë i plotë. Informacioni mund të ndryshojë pa njoftim paraprak.'],
  ['Lidhjet e jashtme', 'Webfaqja mund të përmbajë lidhje drejt faqeve të tjera. VBR nuk mban përgjegjësi për përmbajtjen ose praktikat e privatësisë së tyre.'],
  ['Ndryshimet', 'VBR mund t\'i ndryshojë këto kushte. Versioni më i fundit publikohet gjithmonë në këtë faqe.']
]);
const notFound = () => ({ nav: '', title: 'Faqja nuk u gjet — VBR', html: `${phead({ crumbs: [['ballina', 'Ballina'], [null, 'Faqja nuk u gjet']], title: 'Kjo faqe nuk u gjet.', lead: 'Lidhja mund të jetë e vjetër ose e pasaktë. Kthehuni në ballinë dhe vazhdoni prej andej.' })}<section class="band"><div class="wrap"><a class="btn btn--navy" href="#ballina"><span>Kthehu në ballinë</span>${I.arr}</a></div></section>` });

function labelFor(name) {
  const n = NAV.find(x => x[0] === name); if (n) return n[1];
  if (name.startsWith('aktivitetet-')) return 'Aktiviteti';
  if (name.startsWith('projektet-')) return 'Projekti';
  return ({ 'bahu-pjese': 'Bahu pjesë', 'apliko': 'Bahu pjesë', 'privatesia': 'Privatësia', 'kushtet': 'Kushtet' })[name] || 'VBR';
}
function resolve(name) {
  if (P[name]) return P[name]();
  const m = /^(aktivitetet|projektet)-(.+)$/.exec(name);
  if (m) return detailPage(m[1], m[2]) || notFound();
  return notFound();
}

/* ---------------- Animacionet ---------------- */
function split(el) {
  if (el.dataset.splitDone) return; el.dataset.splitDone = '1';
  const walk = n => [...n.childNodes].forEach(c => {
    if (c.nodeType === 3) {
      const f = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach(p => {
        if (!p) return;
        if (/^\s+$/.test(p)) { f.append(document.createTextNode(' ')); return; }
        const w = document.createElement('span'); w.className = 'w';
        const i = document.createElement('span'); i.className = 'wi'; i.textContent = p; w.append(i); f.append(w);
      });
      c.replaceWith(f);
    } else if (c.nodeType === 1 && !c.classList.contains('temp')) walk(c);
  });
  walk(el);
}
function gradWords() {
  $$('.ln--g').forEach(ln => {
    ln.classList.add('is-split');
    const lb = ln.getBoundingClientRect();
    const words = $$('.ch', ln).length ? $$('.ch', ln) : $$('.wi', ln);
    const left = Math.min(...words.map(w => w.getBoundingClientRect().left));
    const right = Math.max(...words.map(w => w.getBoundingClientRect().right));
    words.forEach(w => { const b = w.getBoundingClientRect(); w.style.setProperty('--lw', (right - left) + 'px'); w.style.setProperty('--wx', -(b.left - left) + 'px'); });
    void lb;
  });
}

function initMotion(root) {
  if (!anim()) { $$('[data-count]', root).forEach(el => { el.textContent = fmtNum(+el.dataset.count); }); $$('.stat__bar', root).forEach(b => b.style.width = '40%'); $$('.mw', root).forEach(w => w.style.opacity = 1); return; }
  $$('[data-split]', root).forEach(el => {
    split(el);
    G.from($$('.wi', el), { yPercent: 115, rotationX: -85, transformOrigin: '50% 100%', duration: 1.3, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
  $$('[data-reveal]', root).forEach(el => {
    G.from(el, { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });
  $$('[data-speed]', root).forEach(el => {
    if (window.innerWidth < 700) return;
    G.to(el, { yPercent: +el.dataset.speed * 8, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  $$('[data-count]', root).forEach(el => {
    const o = { v: 0 }, to = +el.dataset.count;
    G.to(o, { v: to, duration: 2.2, ease: 'power3.out', onUpdate: () => { el.textContent = fmtNum(Math.round(o.v)); }, scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
  });
  $$('.stat__bar', root).forEach((b, i) => G.to(b, { width: '40%', duration: 1.4, delay: i * .12, ease: 'expo.out', scrollTrigger: { trigger: b.parentElement, start: 'top 85%', once: true } }));
  const imp = $('.impact', root);
  if (imp) G.fromTo(imp, { clipPath: 'inset(7% 3.5% 0% 3.5% round 48px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: imp, start: 'top bottom', end: 'top 25%', scrub: true } });
  const words = $$('.mw', root);
  if (words.length) {
    G.to(words, { opacity: 1, stagger: .5, ease: 'none', scrollTrigger: { trigger: '.mani__txt', start: 'top 80%', end: 'bottom 45%', scrub: true } });
    const sw = $('.mani__swoosh path', root);
    if (sw) G.fromTo(sw, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.mani', start: 'top 70%', end: 'bottom 60%', scrub: true } });
  }
  $$('.pcard__img', root).forEach(el => {
    G.fromTo(el, { clipPath: 'inset(18% 8% 18% 8% round 22px)' }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    const m = $('.media>*:first-child', el); if (m) G.from(m, { scale: 1.25, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
  ST.batch($$('.arow, .gitem', root), { start: 'top 92%', once: true, onEnter: b => G.from(b, { y: 50, opacity: 0, duration: 1, ease: 'expo.out', stagger: .07 }) });
  const big = $('.ftr__big');
  if (big && !big.dataset.anim) { big.dataset.anim = 1; G.from($$('span', big), { yPercent: 60, opacity: 0, duration: 1.4, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: big, start: 'top 95%', once: true } }); }
}
const fmtNum = n => n.toLocaleString('sq-AL').replace(/ /g, ' ');

function initMagnetic(root) {
  if (!finePointer) return;
  $$('[data-magnetic]', root).forEach(b => {
    if (b.dataset.mg) return; b.dataset.mg = 1;
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect(); const x = e.clientX - r.left, y = e.clientY - r.top;
      b.style.setProperty('--mx', x + 'px'); b.style.setProperty('--my', y + 'px');
      if (!reduced) b.style.transform = `translate(${(x - r.width / 2) * .12}px,${(y - r.height / 2) * .2}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
}

/* Pamja e aktivitetit që ndjek mausin */
let peek = null;
function initPeek(root) {
  const rows = $$('[data-peek]', root); if (!rows.length || !finePointer || reduced) return;
  if (!peek) { peek = document.createElement('div'); peek.className = 'peek'; peek.setAttribute('aria-hidden', 'true'); document.body.append(peek); }
  const qx = G ? G.quickTo(peek, 'left', { duration: .5, ease: 'power3' }) : v => peek.style.left = v + 'px';
  const qy = G ? G.quickTo(peek, 'top', { duration: .5, ease: 'power3' }) : v => peek.style.top = v + 'px';
  rows.forEach(a => {
    a.addEventListener('pointerenter', () => { const it = (C.activities || []).find(x => x.slug === a.dataset.peek); peek.innerHTML = media(it?.cover, 'a' + a.dataset.peek, 'image', '', { noChip: true }); peek.classList.add('on'); });
    a.addEventListener('pointerleave', () => peek.classList.remove('on'));
    a.addEventListener('pointermove', e => { qx(e.clientX + 170); qy(e.clientY); });
  });
}

/* Skedat te "Rreth nesh" */
function initTabs(root) {
  const tabs = $$('.tab', root); if (!tabs.length) return;
  const panel = $('#aboutPanel'); const pil = C.about?.pillars || [];
  const sel = (t, focus) => {
    tabs.forEach(x => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; });
    panel.setAttribute('aria-labelledby', t.id);
    panel.innerHTML = pillarPanel(pil[+t.dataset.i]);
    panel.classList.remove('panel-in'); void panel.offsetWidth; panel.classList.add('panel-in');
    if (focus) t.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => sel(t));
    t.addEventListener('keydown', e => {
      const k = e.key; let j = null;
      if (k === 'ArrowDown' || k === 'ArrowRight') j = (i + 1) % tabs.length;
      if (k === 'ArrowUp' || k === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
      if (k === 'Home') j = 0; if (k === 'End') j = tabs.length - 1;
      if (j !== null) { e.preventDefault(); sel(tabs[j], true); }
    });
  });
}

/* ---------------- Lightbox ---------------- */
const lb = $('#lb'); let lbList = [], lbI = 0, lbReturn = null;
function lbRender(fromEl) {
  const g = lbList[lbI]; const box = $('#lbMedia'); const ratio = Number(g.ratio) || 1.5;
  const u = safeUrl(g.src);
  box.style.aspectRatio = u ? '' : ratio;
  box.style.width = u ? '' : `min(88vw, calc(78vh * ${ratio}))`;
  if (u && g.type === 'video') box.innerHTML = `<video src="${esc(u)}" controls playsinline ${safeUrl(g.poster) ? `poster="${esc(safeUrl(g.poster))}"` : ''}></video>`;
  else if (u) box.innerHTML = `<img src="${esc(u)}" alt="${esc(g.caption || '')}">`;
  else box.innerHTML = media(null, 'lb' + lbI + g.caption, g.type, g.caption);
  $('#lbCap').textContent = g.caption || '';
  $('#lbCount').textContent = (lbI + 1) + ' / ' + lbList.length;
  $('#lbPrev').hidden = $('#lbNext').hidden = lbList.length < 2;
  if (anim()) {
    if (fromEl) {
      const a = fromEl.getBoundingClientRect(), b = box.getBoundingClientRect();
      G.fromTo(box, { x: a.left - b.left, y: a.top - b.top, scaleX: a.width / b.width, scaleY: a.height / b.height, transformOrigin: '0 0', borderRadius: 18 }, { x: 0, y: 0, scaleX: 1, scaleY: 1, borderRadius: 16, duration: .8, ease: 'expo.out' });
    } else G.fromTo(box, { opacity: 0, scale: .96 }, { opacity: 1, scale: 1, duration: .5, ease: 'expo.out' });
  }
}
function lbOpen(group, i, el) {
  lbList = GROUPS.get(group) || []; if (!lbList.length) return;
  lbI = i; lbReturn = el; lb.hidden = false; document.body.style.overflow = 'hidden'; window.VBRFX && VBRFX.stop();
  if (anim()) G.fromTo('.lb__bg', { opacity: 0 }, { opacity: 1, duration: .4 });
  lbRender(el); $('.lb__close').focus();
}
function lbClose() {
  const v = $('#lbMedia video'); if (v) v.pause();
  const done = () => { lb.hidden = true; document.body.style.overflow = ''; window.VBRFX && VBRFX.start(); $('#lbMedia').innerHTML = ''; lbReturn?.focus(); };
  if (anim()) G.to(['.lb__bg', '.lb__fig'], { opacity: 0, duration: .3, onComplete: () => { G.set(['.lb__bg', '.lb__fig'], { opacity: 1 }); done(); } }); else done();
}
const lbStep = d => { lbI = (lbI + d + lbList.length) % lbList.length; lbRender(); };
document.addEventListener('click', e => {
  const it = e.target.closest('[data-lb]'); if (it) { lbOpen(it.dataset.lb, +it.dataset.i, it); return; }
  if (e.target.closest('[data-lb-close]')) lbClose();
  const way = e.target.closest('[data-way]'); if (way) preselect = way.dataset.way;
  const sc = e.target.closest('[data-scroll-to]'); if (sc) { e.preventDefault(); const t = $(sc.dataset.scrollTo); if (t) (window.VBRFX ? VBRFX.to(t) : t.scrollIntoView()); }
});
$('#lbPrev').addEventListener('click', () => lbStep(-1));
$('#lbNext').addEventListener('click', () => lbStep(1));
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') lbClose();
  if (e.key === 'ArrowLeft') lbStep(-1);
  if (e.key === 'ArrowRight') lbStep(1);
  if (e.key === 'Tab') { const f = $$('.lb__btn:not([hidden]), #lbMedia video', lb); const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
});
let sx = null;
lb.addEventListener('pointerdown', e => { sx = e.clientX; });
lb.addEventListener('pointerup', e => { if (sx !== null && Math.abs(e.clientX - sx) > 60 && lbList.length > 1) lbStep(e.clientX < sx ? 1 : -1); sx = null; });

/* ---------------- Hero 3D ---------------- */
let hero3d = null;
const webgl = () => { try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (e) { return false; } };
const loadScript = src => new Promise((res, rej) => { if ($(`script[src="${src}"]`)) { res(); return; } const s = document.createElement('script'); s.src = src; s.async = true; s.onload = res; s.onerror = rej; document.head.append(s); });
let scenes = [];
async function start3D() {
  if (!webgl() || (navigator.connection && navigator.connection.saveData)) return;
  const mobile = window.innerWidth < 760;
  const jobs = [];
  const hero = $('#heroGl'); if (hero && !hero3d) jobs.push(['hero', hero]);
  const ph = $('.phead__gl'); if (ph && !mobile) jobs.push(['mini', ph]);
  const wv = $('.impact__gl'); if (wv) jobs.push(['wave', wv]);
  const gx = $('.join__gl'); if (gx) jobs.push(['galaxy', gx]);
  if (!jobs.length) return;
  try {
    if (!window.THREE) await loadScript('assets/vendor/three.min.js');
    if (jobs.some(j => j[0] === 'hero' || j[0] === 'mini') && !window.VBRHero) await loadScript('assets/js/hero3d.js');
    if (jobs.some(j => j[0] === 'wave' || j[0] === 'galaxy') && !window.VBRScenes) await loadScript('assets/js/scenes3d.js');
    for (const [type, host] of jobs) {
      if (!document.body.contains(host) || host.dataset.on) continue;
      host.dataset.on = 1;
      if (type === 'hero') { hero3d = window.VBRHero.mount(host, { reduced, mobile }); requestAnimationFrame(() => host.classList.add('is-live')); }
      else if (type === 'mini') { scenes.push(window.VBRHero.mount(host, { reduced, mobile, mini: true })); requestAnimationFrame(() => host.classList.add('is-live')); }
      else scenes.push(window.VBRScenes.mount(type, host, { reduced, mobile }));
    }
  } catch (e) { /* mbetet versioni statik */ }
}
const startHero = start3D;
function heroReveal() {
  const h1 = $('#heroTitle'); if (!h1) return;
  split(h1);
  $$('.wi', h1).forEach(w => { if (w.dataset.ch) return; w.dataset.ch = 1; w.innerHTML = [...w.textContent].map(c => `<span class="ch">${esc(c)}</span>`).join(''); });
  if (document.fonts) document.fonts.ready.then(gradWords); gradWords();
  if (!anim()) return;
  const tl = G.timeline({ defaults: { ease: 'expo.out' } });
  tl.from($$('.ch', h1), { yPercent: 130, rotationX: -110, opacity: 0, filter: 'blur(10px)', transformOrigin: '50% 100%', duration: 1.5, stagger: .022 })
    .from('[data-hero]', { y: 30, opacity: 0, duration: 1.2, stagger: .1 }, '-=1.1')
    .fromTo('.hero__cta .btn', { scale: .3, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.6, ease: 'elastic.out(1,.55)', stagger: .12, clearProps: 'transform' }, '-=1')
    .fromTo('.hero .badge', { scale: 0, rotation: -180, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: 1.6, ease: 'expo.out' }, '-=1.4')
    .fromTo('.hero__flash', { opacity: .0 }, { opacity: .55, duration: .25, ease: 'power2.out', yoyo: true, repeat: 1 }, .9);
  G.to('.hero__in', { yPercent: 18, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
}
function initHome() { initTabs($('#main')); }

/* ---------------- Ruteri ---------------- */
const main = $('#main'); let current = null, busy = false, first = true;
const metaDesc = $('meta[name="description"]'); const baseDesc = metaDesc.content;
function curtain(dir, label) {
  if (window.VBRWow) return dir === 'in' ? VBRWow.swapIn(label) : VBRWow.swapOut();
  return new Promise(res => {
    if (!anim()) { res(); return; }
    const c = $('#curtain');
    if (dir === 'in') G.timeline({ onComplete: res }).set(c, { transformOrigin: '50% 100%' }).to(c, { scaleY: 1, duration: .6, ease: 'expo.inOut' }).fromTo('.curtain__line', { scaleX: 0 }, { scaleX: 1, duration: .5, ease: 'expo.out' }, '-=.25').to('.curtain__mark', { opacity: .9, duration: .3 }, '<');
    else G.timeline({ onComplete: res }).to(['.curtain__mark'], { opacity: 0, duration: .2 }).set(c, { transformOrigin: '50% 0%' }).to('.curtain__line', { scaleX: 0, transformOrigin: '100% 50%', duration: .4, ease: 'expo.in' }, '<').to(c, { scaleY: 0, duration: .7, ease: 'expo.inOut' }, '-=.1').set('.curtain__line', { transformOrigin: '0 50%' });
  });
}
function teardown() {
  window.VBRFX && VBRFX.teardown();
  window.VBRWow && VBRWow.teardown();
  if (ST) ST.getAll().forEach(t => t.kill());
  scenes.forEach(x => x.destroy()); scenes = [];
  if (hero3d) { hero3d.destroy(); hero3d = null; }
  if (peek) peek.classList.remove('on');
  if (!lb.hidden) { lb.hidden = true; document.body.style.overflow = ''; }
  GROUPS.clear();
}
async function route() {
  let name = decodeURIComponent(location.hash.slice(1));
  if (!name || name === 'main') name = 'ballina';
  if (name === 'apliko') name = 'bahu-pjese';
  if (name === current || busy) return;
  busy = true;
  if (!first) await curtain('in', labelFor(name));
  teardown();
  const page = resolve(name);
  main.innerHTML = page.html;
  current = name;
  document.title = page.title;
  metaDesc.content = page.desc || baseDesc;
  setCurrent(page.nav);
  window.VBRFX ? VBRFX.top() : window.scrollTo(0, 0);
  hdr.classList.remove('is-hidden'); onScroll();
  page.after && page.after();
  const go = () => {
    if (current !== name) return;
    initMotion(main); initMagnetic(document); initPeek(main);
    if (page.home) heroReveal();
    window.VBRFX && VBRFX.page(main);
    window.VBRWow && VBRWow.page(main);
    setTimeout(start3D, 120);
    if (ST) { ST.sort && ST.sort(); ST.refresh(); }
  };
  if (first && introPlaying) introDone.then(go);
  else if (first) go();
  if (!first) { const out = curtain('out'); setTimeout(go, 380); await out; main.focus({ preventScroll: true }); live(page.title); }
  first = false; busy = false;
  const now = decodeURIComponent(location.hash.slice(1)) || 'ballina'; if (now !== current && now !== 'main' && !(now === 'apliko' && current === 'bahu-pjese')) route();
}
window.addEventListener('hashchange', route);

/* ---------------- Hyrja ---------------- */
let introPlaying = false, introDone = Promise.resolve();
(function intro() {
  if (window.VBRWow && anim()) { introPlaying = true; introDone = VBRWow.preload().then(() => { introPlaying = false; }); }
  else { const el = $('#pre'); if (el) el.remove(); }
})();

mqReduce.addEventListener?.('change', e => { reduced = e.matches; });
window.addEventListener('resize', () => { moveInd($('.hdr__nav a[aria-current="page"]')); if ($('.ln--g.is-split')) gradWords(); }, { passive: true });

renderFooter();
window.VBRFX && VBRFX.boot();
window.VBRWow && VBRWow.boot();
route();
setTimeout(getDb, 1500);
})();
