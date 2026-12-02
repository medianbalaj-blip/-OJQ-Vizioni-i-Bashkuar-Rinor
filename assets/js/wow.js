/* VBR — shtresa "wow": loading screen, tranzicionet e faqeve, tekste gjigante,
   seksioni me zoom, scramble, fill i tekstit, wipe i imazheve, skew sipas shpejtësisë. */
(() => {
'use strict';
const G = window.gsap, ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const small = () => window.innerWidth < 760;
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const chars = t => [...String(t)].map(c => c === ' ' ? '<i class="sp"> </i>' : `<i>${esc(c)}</i>`).join('');
let cleanups = [];

/* ================= LOADING SCREEN ================= */
const WORDS = ['Bashkim', 'Vizion', 'Mundësi', 'Të rinj', 'Veprim'];
function canGL() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } }
function preload() {
  const el = $('#pre');
  if (!el) return Promise.resolve();
  if (!G || reduced()) { el.remove(); return Promise.resolve(); }
  // Ekrani i hyrjes shfaqet vetëm në vizitën e parë të sesionit; më pas faqja hapet menjëherë.
  let seen = false; try { seen = sessionStorage.getItem('vbr-intro') === '1'; sessionStorage.setItem('vbr-intro', '1'); } catch (e) {}
  if (seen) { el.remove(); headerIn(); return Promise.resolve(); }
  const num = $('.pre__num', el), bar = $('.pre__bar i', el), word = $('.pre__word', el);
  let done = 0, total = 0, shown = 0;
  const add = (p, w) => { total += w; Promise.resolve(p).then(() => { done += w; }, () => { done += w; }); };
  add(document.fonts ? document.fonts.ready : 1, 2);
  ['assets/img/vbr-logo.webp', 'assets/img/vbr-logo-lockup.webp', 'assets/img/vbr-mark.webp'].forEach(src => add(new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = src; }), 1));
  if (canGL()) [['assets/vendor/three.min.js', 4], ['assets/js/hero3d.js', 1], ['assets/js/scenes3d.js', 1]].forEach(([u, w]) => add(fetch(u).then(r => r.blob()), w));
  const t0 = performance.now(), MIN = 2300;
  G.from('.pre__logo', { scale: .5, opacity: 0, rotation: -6, duration: 1.4, ease: 'expo.out' });
  G.fromTo('.pre__orbit ellipse', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: 'expo.inOut', stagger: .15 });
  G.from('.pre__top > *', { yPercent: 120, duration: 1, ease: 'expo.out', stagger: .1, delay: .2 });
  let wi = 0;
  const wt = setInterval(() => { wi = (wi + 1) % WORDS.length; word.textContent = WORDS[wi]; G.fromTo(word, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .45, ease: 'expo.out' }); }, 460);
  setTimeout(() => { done = total; }, 7000);
  return new Promise(res => {
    const tick = () => {
      const time = Math.min(1, (performance.now() - t0) / MIN), real = total ? done / total : 1;
      const target = Math.min(real, time) * 100;
      shown += (target - shown) * .14; if (target >= 100 && shown > 99.4) shown = 100;
      num.textContent = String(Math.floor(shown)).padStart(2, '0');
      bar.style.transform = `scaleX(${shown / 100})`;
      if (shown >= 100) { G.ticker.remove(tick); clearInterval(wt); exit(); }
    };
    G.ticker.add(tick);
    const exit = () => {
      G.timeline({ onComplete: () => el.remove() })
        .to('.pre__num, .pre__pct', { yPercent: -115, duration: .7, ease: 'expo.in' })
        .to('.pre__top > *, .pre__bar', { yPercent: -120, opacity: 0, duration: .5, ease: 'expo.in', stagger: .05 }, '<')
        .to('.pre__logo', { scale: .7, opacity: 0, duration: .6, ease: 'expo.in' }, '<.1')
        .to('.pre__orbit', { scale: 3, opacity: 0, duration: 1, ease: 'expo.in' }, '<')
        .add(() => { res(); headerIn(); }, '-=.2')
        .to('.pre__cols i', { yPercent: -100, duration: 1.1, ease: 'expo.inOut', stagger: { each: .07, from: 'center' } }, '-=.25');
    };
  });
}
function headerIn() { if (!G) return; G.from('.hdr__logo, .hdr__nav li, .hdr__cta, .burger', { y: -40, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .05, clearProps: 'transform,opacity' }); }

/* ================= TRANZICIONI I FAQEVE ================= */
function swapIn(label) {
  const sw = $('#swap');
  return new Promise(res => {
    if (!G || !sw || reduced()) { res(); return; }
    $('.swap__t', sw).innerHTML = chars(label || 'VBR');
    G.set(sw, { visibility: 'visible' });
    G.timeline({ onComplete: res })
      .fromTo('.swap__o i', { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: .55, ease: 'expo.inOut', stagger: .045 })
      .fromTo('.swap__n i', { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: .6, ease: 'expo.inOut', stagger: .045 }, '-=.42')
      .fromTo('.swap__t i', { yPercent: 120, rotationX: -90 }, { yPercent: 0, rotationX: 0, duration: .75, ease: 'expo.out', stagger: .025 }, '-=.2')
      .fromTo('.swap__line', { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: .6, ease: 'expo.out' }, '<')
      .fromTo('.swap__lab', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .4 }, '<.1');
  });
}
function swapOut() {
  const sw = $('#swap');
  return new Promise(res => {
    if (!G || !sw || reduced()) { res(); return; }
    G.timeline({ onComplete: () => { G.set(sw, { visibility: 'hidden' }); res(); } })
      .to('.swap__t i', { yPercent: -120, duration: .45, ease: 'expo.in', stagger: .012 }, '+=.15')
      .to('.swap__line', { scaleX: 0, transformOrigin: '100% 50%', duration: .4, ease: 'expo.in' }, '<')
      .to('.swap__lab', { opacity: 0, duration: .25 }, '<')
      .to('.swap__n i', { scaleY: 0, transformOrigin: '50% 0%', duration: .75, ease: 'expo.inOut', stagger: .045 }, '-=.1')
      .to('.swap__o i', { scaleY: 0, transformOrigin: '50% 0%', duration: .65, ease: 'expo.inOut', stagger: .045 }, '-=.62');
  });
}

/* ================= EFEKTET E FAQES ================= */
const SC = 'ABCDEFGHIJKLMNOPRSTUVZËÇ0123456789';
function scramble(el) {
  const fin = el.dataset.final || el.textContent; el.dataset.final = fin; el.setAttribute('aria-label', fin);
  let f = 0; const N = 22;
  const id = setInterval(() => {
    f++; el.textContent = [...fin].map((c, i) => c === ' ' ? ' ' : (i < (f / N) * fin.length ? c : SC[Math.random() * SC.length | 0])).join('');
    if (f >= N) { clearInterval(id); el.textContent = fin; }
  }, 32);
}
function labels(root) { $$('.label', root).forEach(el => ST.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => scramble(el) })); }

function fillText(root) {
  $$('.about__intro .lead, .impact .lead, .join .lead, .mani__sub p', root).forEach(el => {
    if (el.dataset.fill) return; el.dataset.fill = 1;
    const walk = n => [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) f.append(' '); else { const s = document.createElement('span'); s.className = 'fw'; s.textContent = p; f.append(s); } }); c.replaceWith(f); } else if (c.nodeType === 1 && !c.classList.contains('temp')) walk(c); });
    walk(el);
    G.fromTo($$('.fw', el), { opacity: .14 }, { opacity: 1, stagger: .08, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 50%', scrub: true } });
  });
}

function heroFx(root) {
  const hero = $('.hero', root); if (!hero) return;
  const big = $('.hero__big span', hero);
  if (big) {
    G.from(big, { scale: 1.25, opacity: 0, duration: 2.4, ease: 'expo.out', delay: .4 });
    G.to(big, { yPercent: 30, scale: .9, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  }
  const lns = $$('h1 .ln', hero);
  if (lns.length === 2 && !small()) {
    G.to(lns[0], { xPercent: -14, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    G.to(lns[1], { xPercent: 14, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  }
  if (!fine) return;
  const ws = $$('h1 .w', hero).map((w, i) => ({ x: G.quickTo(w, 'x', { duration: 1.2, ease: 'power3' }), y: G.quickTo(w, 'y', { duration: 1.2, ease: 'power3' }), d: 6 + (i % 3) * 7 }));
  const bx = big ? G.quickTo(big, 'x', { duration: 1.6, ease: 'power3' }) : null;
  const mv = e => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; ws.forEach(w => { w.x(x * w.d); w.y(y * w.d * .6); }); bx && bx(-x * 60); };
  addEventListener('pointermove', mv, { passive: true }); cleanups.push(() => removeEventListener('pointermove', mv));
}

function statement(root) {
  const s = $('.stm', root); if (!s) return;
  s.classList.add('is-anim');
  const lines = $$('.stm__l', s), zoom = $('.stm__zoom', s), fill = $('.stm__fill', s), cnt = $('.stm__count', s);
  const blur = small() ? 0 : 14;
  const n = lines.length;
  const tl = G.timeline({ scrollTrigger: { trigger: s, start: 'top top', end: () => '+=' + innerHeight * 3.2, pin: true, scrub: .7, anticipatePin: 1, refreshPriority: 1,
    onUpdate: self => { if (cnt) cnt.textContent = `0${Math.min(n, Math.floor(self.progress * (n + 1.6)) + 1)} / 0${n}`; } } });
  lines.forEach((l, i) => {
    tl.fromTo(l, { yPercent: 70, opacity: 0, filter: `blur(${blur}px)`, rotationX: -40 }, { yPercent: 0, opacity: 1, filter: 'blur(0px)', rotationX: 0, duration: 1 });
    tl.to(l, { yPercent: -70, opacity: 0, filter: `blur(${blur}px)`, rotationX: 40, duration: 1 }, '+=.5');
  });
  tl.fromTo(zoom, { scale: .15, opacity: 0 }, { scale: 1, opacity: 1, duration: 1, ease: 'expo.out' }, '-=.4');
  tl.to(cnt, { opacity: 0, duration: .3 }, '<');
  tl.to(zoom, { scale: 55, duration: 2.4, ease: 'power3.in' }, '+=.3');
  tl.to(fill, { opacity: 1, duration: .5 }, '-=.6');
}

function bigType(root) {
  $$('.bigtype', root).forEach(b => {
    const [a, c] = $$('.bigtype__l', b);
    G.fromTo(a, { xPercent: 5 }, { xPercent: -38, ease: 'none', scrollTrigger: { trigger: b, start: 'top bottom', end: 'bottom top', scrub: true } });
    if (c) G.fromTo(c, { xPercent: -38 }, { xPercent: 5, ease: 'none', scrollTrigger: { trigger: b, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  $$('.phead__bg', root).forEach(t => {
    G.from(t, { xPercent: 30, opacity: 0, duration: 2, ease: 'expo.out', delay: .2 });
    G.to(t, { xPercent: -25, ease: 'none', scrollTrigger: { trigger: t.parentElement, start: 'top top', end: 'bottom top', scrub: true } });
  });
}

function wipes(root) {
  $$('.about__frame, .detail__cover, .ph-gallery > div', root).forEach(el => {
    const m = $('.media', el); if (!m) return;
    const w = document.createElement('span'); w.className = 'wipe'; el.append(w);
    G.set(m, { opacity: 0 });
    G.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
      .fromTo(w, { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: .6, ease: 'expo.inOut' })
      .set(m, { opacity: 1 })
      .to(w, { scaleX: 0, transformOrigin: '100% 50%', duration: .8, ease: 'expo.inOut' })
      .from($('.media > *:first-child', el), { scale: 1.35, duration: 1.6, ease: 'expo.out' }, '<');
  });
}

function lines(root) {
  $$('.alist .arow', root).forEach(r => G.fromTo(r, { '--ln': 0 }, { '--ln': 1, duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: r, start: 'top 92%', once: true } }));
  $$('.stats', root).forEach(s => G.fromTo(s, { '--ln': 0 }, { '--ln': 1, duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: s, start: 'top 88%', once: true } }));
}

function skew(root) {
  if (small()) return;
  const els = $$('.hgal .gitem, .pcard__img, .masonry .gitem, .marq__row', root); if (!els.length) return;
  const set = els.map(e => G.quickSetter(e, 'skewY', 'deg'));
  const p = { s: 0 };
  const t = ST.create({ trigger: root, start: 'top top', end: 'max', onUpdate: self => {
    const s = G.utils.clamp(-5, 5, self.getVelocity() / -500);
    if (Math.abs(s) > Math.abs(p.s)) { p.s = s; G.to(p, { s: 0, duration: .9, ease: 'power3', overwrite: true, onUpdate: () => set.forEach(f => f(p.s)) }); }
  } });
  cleanups.push(() => t.kill());
}

function footer() {
  const f = $('.ftr > .wrap'); if (!f) return;
  G.fromTo(f, { yPercent: -18, opacity: .3 }, { yPercent: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.ftr', start: 'top bottom', end: 'bottom bottom', scrub: true } });
}

function headings(root) {
  $$('.h2, .join__title, .phead h1', root).forEach(h => {
    if (!h.closest('.phead')) G.fromTo(h, { rotationX: 28, transformPerspective: 900, transformOrigin: '50% 100%' }, { rotationX: 0, ease: 'none', scrollTrigger: { trigger: h, start: 'top bottom', end: 'top 55%', scrub: true } });
    if (!fine) return;
    let busy = false;
    h.addEventListener('pointerenter', () => {
      if (busy) return; busy = true;
      G.to($$('.wi', h), { y: -12, duration: .28, ease: 'power2.out', stagger: .035, yoyo: true, repeat: 1, onComplete: () => { busy = false; } });
    });
  });
}

/* ================= GLOBALE ================= */
function sparks() {
  if (!fine || reduced() || !G) return;
  const c = document.createElement('canvas'); c.className = 'sparks'; c.setAttribute('aria-hidden', 'true'); document.body.append(c);
  const x = c.getContext('2d'); const dpr = Math.min(2, window.devicePixelRatio || 1); let W = 0, H = 0;
  const size = () => { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); addEventListener('resize', size);
  const P = []; let lx = 0, ly = 0;
  const emit = (px, py, n, sp, life, up) => { for (let i = 0; i < n && P.length < 400; i++) { const a = Math.random() * Math.PI * 2, v = (.3 + Math.random()) * sp; P.push({ x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v - up, l: life * (.5 + Math.random() * .7), m: life, r: .8 + Math.random() * 2.2, o: Math.random() < .78 }); } };
  addEventListener('pointermove', e => {
    const dark = e.target.closest && e.target.closest('.hero, .impact, .join, .stm, .phead, .ftr'); if (!dark) return;
    const d = Math.hypot(e.clientX - lx, e.clientY - ly);
    if (d > 7) { emit(e.clientX, e.clientY, Math.min(4, d / 14 | 0) + 1, .9, 42, .25); lx = e.clientX; ly = e.clientY; }
  }, { passive: true });
  addEventListener('pointerdown', e => { if (e.target.closest('input, textarea, select, .lb')) return; emit(e.clientX, e.clientY, 34, 5.5, 60, 1); });
  G.ticker.add(() => {
    if (!P.length) { if (c.dataset.d) { x.clearRect(0, 0, W, H); c.dataset.d = ''; } return; }
    c.dataset.d = 1; x.clearRect(0, 0, W, H); x.globalCompositeOperation = 'lighter';
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i]; if (--p.l <= 0) { P.splice(i, 1); continue; }
      p.x += p.vx; p.y += p.vy; p.vx *= .95; p.vy = p.vy * .95 + .06;
      const a = p.l / p.m; x.fillStyle = p.o ? `rgba(254,105,1,${a})` : `rgba(255,236,220,${a})`;
      x.beginPath(); x.arc(p.x, p.y, p.r * a + .4, 0, 6.283); x.fill();
    }
  });
}

function ripple() {
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest('.btn'); if (!b || !G || reduced()) return;
    const r = b.getBoundingClientRect(), s = document.createElement('span'); s.className = 'rip';
    s.style.left = (e.clientX - r.left) + 'px'; s.style.top = (e.clientY - r.top) + 'px'; b.append(s);
    G.fromTo(s, { scale: 0, opacity: .5 }, { scale: 1, opacity: 0, duration: .8, ease: 'expo.out', onComplete: () => s.remove() });
  });
}

window.VBRWow = {
  preload, swapIn, swapOut,
  boot() { ripple(); sparks(); },
  page(root) {
    if (!G || !ST || reduced()) { $$('.wipe').forEach(w => w.remove()); return; }
    labels(root); fillText(root); heroFx(root); statement(root); bigType(root); wipes(root); lines(root); skew(root); headings(root); footer();
  },
  teardown() { cleanups.forEach(f => f()); cleanups = []; }
};
})();
