/* VBR — efektet e ndërveprimit: smooth scroll, kursor, progres, marquee,
   galeri horizontale, tilt 3D, butona me tekst që rrokulliset, footer me font variabël. */
(() => {
'use strict';
const G = window.gsap, ST = window.ScrollTrigger;
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
let lenis = null, cleanups = [], mm = null;

/* ---- Smooth scroll (vetëm desktop, gjithmonë nën kontrollin e vizitorit) ---- */
function initLenis() {
  if (!G || !ST || reduced() || !fine || !window.Lenis) return;
  lenis = new window.Lenis({ lerp: .11, wheelMultiplier: 1, smoothWheel: true });
  lenis.on('scroll', ST.update);
  G.ticker.add(t => lenis.raf(t * 1000));
  G.ticker.lagSmoothing(0);
  document.documentElement.classList.add('lenis');
}

/* ---- Kursori ---- */
function initCursor() {
  if (!fine || reduced() || !G) return;
  const c = document.createElement('div'); c.className = 'cur'; c.setAttribute('aria-hidden', 'true');
  c.innerHTML = '<div class="cur__ring"><span class="cur__txt"></span></div><div class="cur__dot"></div>';
  document.body.append(c); document.documentElement.classList.add('has-cur');
  const ring = $('.cur__ring', c), dot = $('.cur__dot', c), txt = $('.cur__txt', c);
  const rx = G.quickTo(ring, 'x', { duration: .45, ease: 'power3' }), ry = G.quickTo(ring, 'y', { duration: .45, ease: 'power3' });
  const dx = G.quickTo(dot, 'x', { duration: .08 }), dy = G.quickTo(dot, 'y', { duration: .08 });
  window.addEventListener('pointermove', e => { rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY); c.classList.add('on'); }, { passive: true });
  document.addEventListener('pointerleave', () => c.classList.remove('on'));
  document.addEventListener('pointerover', e => {
    const label = e.target.closest('[data-cursor]');
    const hot = e.target.closest('a, button, [role=tab], label, select');
    const field = e.target.closest('input, textarea');
    c.classList.toggle('is-label', !!label); c.classList.toggle('is-hot', !!hot && !label); c.classList.toggle('is-field', !!field);
    txt.textContent = label ? label.dataset.cursor : '';
  });
  document.addEventListener('pointerdown', () => c.classList.add('is-down'));
  document.addEventListener('pointerup', () => c.classList.remove('is-down'));
}

/* ---- Shiriti i progresit ---- */
function initProgress() {
  const bar = document.createElement('div'); bar.className = 'prog'; bar.setAttribute('aria-hidden', 'true'); document.body.append(bar);
  const upd = () => { const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`; };
  addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
}

/* ---- Teksti që rrokulliset në butona dhe menu ---- */
function rollText(root) {
  $$('.btn > span:first-child, .hdr__nav a, .tlink', root).forEach(el => {
    if (el.dataset.roll || el.querySelector('.spin')) return;
    const node = [...el.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
    if (!node) return;
    el.dataset.roll = 1;
    const t = node.textContent.trim();
    const r = document.createElement('span'); r.className = 'roll';
    r.innerHTML = `<span>${t.replace(/</g, '&lt;')}</span><span aria-hidden="true">${t.replace(/</g, '&lt;')}</span>`;
    node.replaceWith(r);
  });
}

/* ---- Tilt 3D me shkëlqim ---- */
function tilt(root) {
  if (!fine || reduced() || !G) return;
  $$('.pcard__img, .way, .value, .about__panel, .plogo:not(.plogo--empty), .facts', root).forEach(el => {
    if (el.dataset.tilt) return; el.dataset.tilt = 1;
    const glare = document.createElement('span'); glare.className = 'glare'; el.append(glare);
    const max = el.classList.contains('pcard__img') ? 6 : 9;
    G.set(el, { transformPerspective: 900, transformStyle: 'preserve-3d' });
    const rX = G.quickTo(el, 'rotationX', { duration: .6, ease: 'power3' }), rY = G.quickTo(el, 'rotationY', { duration: .6, ease: 'power3' });
    el.addEventListener('pointermove', e => {
      const b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
      rY((x - .5) * max); rX(-(y - .5) * max);
      glare.style.setProperty('--gx', x * 100 + '%'); glare.style.setProperty('--gy', y * 100 + '%'); glare.style.opacity = 1;
    });
    el.addEventListener('pointerleave', () => { rX(0); rY(0); glare.style.opacity = 0; });
  });
}

/* ---- Thellësia e kompozimit "Rreth nesh" sipas mausit ---- */
function depth(root) {
  if (!fine || reduced() || !G) return;
  const stage = $('.about__stage', root); if (!stage) return;
  const layers = $$('.about__frame--a, .about__frame--b, .about__panel', stage).map((el, i) => ({ x: G.quickTo(el, 'x', { duration: 1, ease: 'power3' }), y: G.quickTo(el, 'y', { duration: 1, ease: 'power3' }), d: [-14, 22, 34][i] }));
  const mv = e => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; layers.forEach(l => { l.x(x * l.d); l.y(y * l.d); }); };
  addEventListener('pointermove', mv, { passive: true }); cleanups.push(() => removeEventListener('pointermove', mv));
}

/* ---- Marquee që reagon ndaj shpejtësisë së scroll-it ---- */
function marquee(root) {
  const rows = $$('.marq__row', root); if (!rows.length) return;
  rows.forEach(r => { const t = $('.marq__track', r); t.innerHTML += t.innerHTML; });
  if (reduced() || !G) return;
  let vel = 0, last = scrollY, xs = rows.map(() => 0);
  const tick = () => {
    const y = scrollY; const v = y - last; last = y; vel += (v - vel) * .1;
    rows.forEach((r, i) => {
      const t = r.firstElementChild, w = t.scrollWidth / 2, dir = +r.dataset.dir;
      xs[i] -= (0.6 + Math.abs(vel) * .35) * dir * (vel < 0 ? -1 : 1);
      if (xs[i] <= -w) xs[i] += w; if (xs[i] > 0) xs[i] -= w;
      t.style.transform = `translate3d(${xs[i]}px,0,0) skewX(${Math.max(-12, Math.min(12, -vel * .25))}deg)`;
    });
  };
  G.ticker.add(tick); cleanups.push(() => G.ticker.remove(tick));
}

/* ---- Kokrriza (grain): zhurma vizatohet një herë në canvas, jo me filtër SVG në çdo frame ---- */
function grain() {
  const g = $('.grain'); if (!g || g.dataset.on) return; g.dataset.on = 1;
  try {
    const c = document.createElement('canvas'); c.width = c.height = 200;
    const x = c.getContext('2d'), d = x.createImageData(200, 200), p = d.data;
    for (let i = 0; i < p.length; i += 4) { const v = Math.random() * 255 | 0; p[i] = p[i + 1] = p[i + 2] = v; p[i + 3] = 255; }
    x.putImageData(d, 0, 0);
    g.style.backgroundImage = 'url(' + c.toDataURL('image/png') + ')';
  } catch (e) { g.remove(); }
}

/* ---- Galeria horizontale me pin (desktop) ---- */
function hgal(root) {
  const sec = $('.hgal-sec', root); if (!sec || !G || !ST || reduced()) return;
  mm = G.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    const track = $('.hgal__track', sec); sec.classList.add('is-driven');
    const dist = () => track.scrollWidth - innerWidth + parseFloat(getComputedStyle(sec).paddingLeft) * 2;
    const tw = G.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .8, invalidateOnRefresh: true, anticipatePin: 1, refreshPriority: -1 } });
    $$('.gitem', track).forEach(it => {
      const m = $('.media > *:first-child', it); if (!m) return;
      G.fromTo(m, { xPercent: -8, scale: 1.18 }, { xPercent: 8, scale: 1.18, ease: 'none', scrollTrigger: { trigger: it, containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } });
    });
    const bar = $('.hgal__bar i', sec);
    if (bar) G.to(bar, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), scrub: true } });
    return () => sec.classList.remove('is-driven');
  });
}

/* ---- Footer: shkronjat reagojnë ndaj afërsisë së mausit (font variabël) ---- */
function proximity() {
  const big = $('.ftr__big'); if (!big || big.dataset.prox || !fine || reduced()) return;
  big.dataset.prox = 1;
  $$('span', big).forEach((line, li) => {
    const chars = [...line.textContent]; line.classList.add('is-split');
    line.innerHTML = chars.map((ch, k) => { if (ch === ' ') return ' '; const f = k / Math.max(1, chars.length - 1); const col = li ? `rgb(${254},${Math.round(105 + f * 85)},${Math.round(1 + f * 120)})` : ''; return `<i${col ? ` style="color:${col}"` : ''}>${ch}</i>`; }).join('');
  });
  const chars = $$('i', big); let mx = -9999, my = -9999, raf = 0;
  const run = () => {
    raf = 0;
    chars.forEach(c => { const b = c.getBoundingClientRect(); const d = Math.hypot(b.left + b.width / 2 - mx, b.top + b.height / 2 - my); const f = Math.max(0, 1 - d / 260); c.style.fontVariationSettings = `"wght" ${Math.round(300 + f * 600)}`; c.style.transform = `translateY(${-f * 12}px)`; });
  };
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(run); }, { passive: true });
  run();
}

/* ---- Hyrja e seksionit "Bahu pjesë" si portë rrethore ---- */
function portal(root) {
  const j = $('.join', root); if (!j || !G || !ST || reduced() || j === root.firstElementChild) return;
  G.fromTo(j, { clipPath: 'circle(18% at 50% 55%)' }, { clipPath: 'circle(110% at 50% 55%)', ease: 'none', scrollTrigger: { trigger: j, start: 'top bottom', end: 'top 15%', scrub: true } });
}

window.VBRFX = {
  boot() { grain(); initLenis(); initCursor(); initProgress(); rollText(document); },
  page(root) { rollText(document); tilt(root); depth(root); marquee(root); hgal(root); proximity(); portal(root); },
  teardown() { cleanups.forEach(f => f()); cleanups = []; if (mm) { mm.revert(); mm = null; } },
  top() { if (lenis) lenis.scrollTo(0, { immediate: true }); else scrollTo(0, 0); },
  to(el) { if (lenis) lenis.scrollTo(el, { offset: -80 }); else el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }); },
  stop() { lenis && lenis.stop(); }, start() { lenis && lenis.start(); }
};
})();
