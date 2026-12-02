/* VBR — Hero 3D: "Tri drita, një orbitë"
   Pikat e shpërndara (të rinjtë) bashkohen në një orbitë të përbashkët,
   si harku portokalli i logos. Tri drita orbitojnë rreth saj, si tri
   figurat e logos. Linjat lidhin pikat që janë afër njëra-tjetrës. */
(() => {
'use strict';
const T = window.THREE;

function spriteTex(inner, outer) {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'); const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, inner); r.addColorStop(.25, inner); r.addColorStop(1, outer);
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const t = new T.CanvasTexture(c); t.needsUpdate = true; return t;
}
function glowTex(color) {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'); const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  r.addColorStop(0, color); r.addColorStop(.18, color.replace(/[\d.]+\)$/, '.5)')); r.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  return new T.CanvasTexture(c);
}
const easeOut = t => 1 - Math.pow(1 - t, 4);

function mount(host, opts) {
  const mobile = !!opts.mobile, reduced = !!opts.reduced, mini = !!opts.mini;
  const W = () => host.clientWidth || window.innerWidth, H = () => host.clientHeight || window.innerHeight;
  const renderer = new T.WebGLRenderer({ antialias: !mobile, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
  renderer.setSize(W(), H());
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden', 'true');

  const scene = new T.Scene();
  scene.fog = new T.FogExp2(0x000c20, 0.028);
  const camera = new T.PerspectiveCamera(45, W() / H(), 0.1, 200);
  camera.position.set(0, 0, 17);

  const root = new T.Group(); scene.add(root);

  /* --- Formacioni: orbita + reja qendrore --- */
  const NR = mini ? 130 : (mobile ? 110 : 190), NC = mini ? 45 : (mobile ? 50 : 95), N = NR + NC;
  const R = 7.4;
  const tiltX = 0.36, tiltZ = 0.16;
  const cx = Math.cos(tiltX), sx = Math.sin(tiltX), cz = Math.cos(tiltZ), sz = Math.sin(tiltZ);
  const tilt = (x, y, z, out, o) => { // rrotullim rreth X, pastaj rreth Z
    const y1 = y * cx - z * sx, z1 = y * sx + z * cx;
    out[o] = x * cz - y1 * sz; out[o + 1] = x * sz + y1 * cz; out[o + 2] = z1;
  };
  const ang = new Float32Array(NR), rad = new Float32Array(NR), hgt = new Float32Array(NR);
  for (let i = 0; i < NR; i++) { ang[i] = (i / NR) * Math.PI * 2 + Math.random() * .03; rad[i] = R + (Math.random() - .5) * 1.1; hgt[i] = (Math.random() - .5) * .55; }
  const cloud = new Float32Array(NC * 3);
  for (let i = 0; i < NC; i++) {
    const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, rr = 2.2 + Math.random() * 2.6;
    const s = Math.sqrt(1 - u * u);
    cloud[i * 3] = Math.cos(th) * s * rr * 1.5; cloud[i * 3 + 1] = u * rr * .8; cloud[i * 3 + 2] = Math.sin(th) * s * rr - 2.5;
  }
  const start = new Float32Array(N * 3), delay = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const a = Math.random() * Math.PI * 2, b = Math.acos(Math.random() * 2 - 1), d = 16 + Math.random() * 14;
    start[i * 3] = Math.sin(b) * Math.cos(a) * d; start[i * 3 + 1] = Math.sin(b) * Math.sin(a) * d * .7; start[i * 3 + 2] = Math.cos(b) * d - 6;
    delay[i] = Math.random() * .45;
  }

  const pos = new Float32Array(N * 3), target = new Float32Array(N * 3), col = new Float32Array(N * 3), size = new Float32Array(N);
  const cOrange = new T.Color(0xfe6901), cWhite = new T.Color(0xffffff), cBlue = new T.Color(0x8fb4ff), tmp = new T.Color();
  for (let i = 0; i < N; i++) {
    if (i < NR) { tmp.copy(Math.random() < .62 ? cOrange : cWhite).lerp(cWhite, Math.random() * .25); size[i] = .1 + Math.random() * .12; }
    else { tmp.copy(cBlue).lerp(cWhite, Math.random() * .5); size[i] = .07 + Math.random() * .08; }
    col[i * 3] = tmp.r; col[i * 3 + 1] = tmp.g; col[i * 3 + 2] = tmp.b;
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(pos, 3));
  geo.setAttribute('color', new T.BufferAttribute(col, 3));
  geo.setAttribute('size', new T.BufferAttribute(size, 1));
  const dotTex = spriteTex('rgba(255,255,255,1)', 'rgba(255,255,255,0)');
  const pMat = new T.ShaderMaterial({
    uniforms: { map: { value: dotTex }, scale: { value: H() * .5 }, uAlpha: { value: 1 } },
    vertexShader: 'attribute float size;varying vec3 vC;uniform float scale;void main(){vC=color;vec4 mv=modelViewMatrix*vec4(position,1.0);gl_PointSize=size*scale/-mv.z*4.0;gl_Position=projectionMatrix*mv;}',
    fragmentShader: 'uniform sampler2D map;uniform float uAlpha;varying vec3 vC;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(vC,t.a*uAlpha);}',
    vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending
  });
  const points = new T.Points(geo, pMat); root.add(points);

  /* --- Linjat e lidhjes --- */
  const MAXL = mobile ? 500 : 1100;
  const lPos = new Float32Array(MAXL * 6), lCol = new Float32Array(MAXL * 6);
  const lGeo = new T.BufferGeometry();
  lGeo.setAttribute('position', new T.BufferAttribute(lPos, 3));
  lGeo.setAttribute('color', new T.BufferAttribute(lCol, 3));
  const lMat = new T.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .9, depthWrite: false, blending: T.AdditiveBlending });
  const lines = new T.LineSegments(lGeo, lMat); root.add(lines);

  /* --- Pluhuri i thellësisë --- */
  const ND = mini ? 500 : (mobile ? 450 : 1300); const dPos = new Float32Array(ND * 3);
  for (let i = 0; i < ND; i++) { dPos[i * 3] = (Math.random() - .5) * 70; dPos[i * 3 + 1] = (Math.random() - .5) * 40; dPos[i * 3 + 2] = -Math.random() * 50 + 6; }
  const dGeo = new T.BufferGeometry(); dGeo.setAttribute('position', new T.BufferAttribute(dPos, 3));
  const dust = new T.Points(dGeo, new T.PointsMaterial({ size: .09, map: dotTex, color: 0x9db8ff, transparent: true, opacity: .55, depthWrite: false, blending: T.AdditiveBlending }));
  scene.add(dust);

  /* --- Tri dritat (tri figurat e logos) + bërthama --- */
  const orbs = [
    { c: 'rgba(254,105,1,1)', s: 2.4, sp: .16, ph: 0, r: R + .1 },
    { c: 'rgba(255,255,255,1)', s: 2.0, sp: .16, ph: 2.1, r: R - .1 },
    { c: 'rgba(254,105,1,1)', s: 2.4, sp: .16, ph: 4.2, r: R + .2 }
  ].map(o => { const sp = new T.Sprite(new T.SpriteMaterial({ map: glowTex(o.c), transparent: true, depthWrite: false, blending: T.AdditiveBlending })); sp.scale.setScalar(o.s); root.add(sp); return { ...o, sp }; });
  const core = new T.Sprite(new T.SpriteMaterial({ map: glowTex('rgba(40,95,200,.9)'), transparent: true, opacity: .55, depthWrite: false, blending: T.AdditiveBlending }));
  core.scale.set(16, 10, 1); core.position.z = -4; root.add(core);
  const halo = new T.Sprite(new T.SpriteMaterial({ map: glowTex('rgba(254,105,1,.8)'), transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending }));
  halo.scale.setScalar(3.5); scene.add(halo);

  /* --- Ndërveprimi --- */
  const mouse = { x: 0, y: 0, tx: 0, ty: 0, active: false };
  const onMove = e => { const r = host.getBoundingClientRect(); mouse.tx = ((e.clientX - r.left) / r.width) * 2 - 1; mouse.ty = -(((e.clientY - r.top) / r.height) * 2 - 1); mouse.active = true; };
  const onLeave = () => { mouse.tx = 0; mouse.ty = 0; mouse.active = false; };
  window.addEventListener('pointermove', onMove, { passive: true });
  let pulse = -99;
  const onDown = e => { const r = host.getBoundingClientRect(); if (e.clientY >= r.top && e.clientY <= r.bottom && !mini) pulse = performance.now(); };
  window.addEventListener('pointerdown', onDown, { passive: true });
  document.addEventListener('pointerleave', onLeave);

  let fit = 1;
  function resize() {
    const w = W(), h = H(); renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
    pMat.uniforms.scale.value = h * .5;
    fit = mini ? Math.max(.5, Math.min(.85, (w / h) * .45)) : Math.max(.5, Math.min(1.05, (w / h) * .62));
    root.scale.setScalar(fit);
  }
  resize();
  const ro = new ResizeObserver(resize); ro.observe(host);

  /* --- Cikli --- */
  const t0 = performance.now(); let raf = 0, running = false, visible = true, last = t0, spin = 0;
  const CONV = reduced ? 0 : 2.8;
  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const t = (now - t0) / 1000;
    spin += dt * (reduced ? 0 : .045);
    mouse.x += (mouse.tx - mouse.x) * .05; mouse.y += (mouse.ty - mouse.y) * .05;

    // pozicionet e synuara
    for (let i = 0; i < NR; i++) {
      const a = ang[i] + spin, w = Math.sin(a * 3 + t * .6) * .12;
      tilt(Math.cos(a) * (rad[i] + w), hgt[i] + Math.sin(a * 2 + t * .8) * .08, Math.sin(a) * (rad[i] + w), target, i * 3);
    }
    const cs = Math.cos(spin * .6), sn = Math.sin(spin * .6);
    for (let j = 0; j < NC; j++) {
      const i = NR + j, x = cloud[j * 3], y = cloud[j * 3 + 1], z = cloud[j * 3 + 2] + 2.5;
      target[i * 3] = x * cs - z * sn; target[i * 3 + 1] = y + Math.sin(t * .5 + j) * .08; target[i * 3 + 2] = x * sn + z * cs - 2.5;
    }
    // bashkimi (konvergjenca)
    for (let i = 0; i < N; i++) {
      const p = CONV ? Math.min(1, Math.max(0, (t - delay[i]) / CONV)) : 1, e = easeOut(p), k = i * 3;
      pos[k] = start[k] + (target[k] - start[k]) * e;
      pos[k + 1] = start[k + 1] + (target[k + 1] - start[k + 1]) * e;
      pos[k + 2] = start[k + 2] + (target[k + 2] - start[k + 2]) * e;
    }
    geo.attributes.position.needsUpdate = true;

    // pulsi i klikimit: valë që i shtyn pikat jashtë dhe i kthen
    const pd = (now - pulse) / 1000;
    if (pd >= 0 && pd < 2.4) {
      const k = 1 + Math.sin(pd * 8) * Math.exp(-pd * 2.4) * .32;
      for (let i = 0; i < N * 3; i++) pos[i] *= k;
    }
    // linjat
    const D = 1.55, D2 = D * D; let n = 0;
    const lineFade = CONV ? Math.min(1, Math.max(0, (t - 1.2) / 1.8)) : 1;
    for (let i = 0; i < N && n < MAXL; i++) {
      const ax = pos[i * 3], ay = pos[i * 3 + 1], az = pos[i * 3 + 2];
      for (let j = i + 1; j < N && n < MAXL; j++) {
        const dx = pos[j * 3] - ax, dy = pos[j * 3 + 1] - ay, dz = pos[j * 3 + 2] - az, d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < D2) {
          const f = (1 - Math.sqrt(d2) / D) * lineFade, o = n * 6, ring = i < NR && j < NR;
          lPos[o] = ax; lPos[o + 1] = ay; lPos[o + 2] = az; lPos[o + 3] = pos[j * 3]; lPos[o + 4] = pos[j * 3 + 1]; lPos[o + 5] = pos[j * 3 + 2];
          const r = ring ? 1 : .45, g = ring ? .55 : .62, b = ring ? .2 : 1, a = f * (ring ? .55 : .35);
          lCol[o] = lCol[o + 3] = r * a; lCol[o + 1] = lCol[o + 4] = g * a; lCol[o + 2] = lCol[o + 5] = b * a;
          n++;
        }
      }
    }
    lGeo.setDrawRange(0, n * 2);
    lGeo.attributes.position.needsUpdate = true; lGeo.attributes.color.needsUpdate = true;

    // dritat orbitale
    const oFade = CONV ? Math.min(1, Math.max(0, (t - 1.6) / 1.2)) : 1;
    orbs.forEach((o, k) => {
      const a = o.ph + spin * 2.2 + Math.sin(t * .4 + k) * .05; const v = [0, 0, 0];
      tilt(Math.cos(a) * o.r, Math.sin(t * .9 + k) * .2 + .15, Math.sin(a) * o.r, v, 0);
      o.sp.position.set(v[0], v[1], v[2]);
      o.sp.material.opacity = oFade * (.75 + Math.sin(t * 2 + k * 2) * .25);
      o.sp.scale.setScalar(o.s * (1 + Math.sin(t * 1.6 + k) * .08));
    });
    core.material.opacity = .45 + Math.sin(t * .7) * .08;

    // reagimi ndaj mausit dhe scroll-it
    const scrollP = Math.min(1, window.scrollY / (H() || 1));
    root.rotation.x = mouse.y * .16 + scrollP * .35;
    root.rotation.y = mouse.x * .28;
    root.position.y = scrollP * 2.2 + (mini ? -.6 : (mobile ? -1.2 : -0.3));
    root.position.x = mini ? Math.max(0, (camera.aspect - 1) * 4.6) : 0;
    camera.position.x = mouse.x * .9; camera.position.y = mouse.y * .6;
    const fly = (mini || reduced) ? 0 : 1 - easeOut(Math.min(1, t / 3.4));
    camera.position.z = 17 + scrollP * 6 + fly * 34;
    root.rotation.z = -fly * 1.1; root.rotation.y += fly * 1.8;
    camera.lookAt(0, 0, 0);
    dust.rotation.y = t * .008 + mouse.x * .05; dust.rotation.x = mouse.y * .03;
    halo.position.set(mouse.x * 9 * camera.aspect * .55, mouse.y * 5.5, 2);
    halo.material.opacity += ((mouse.active && !mobile ? .35 : 0) - halo.material.opacity) * .05;
    pMat.uniforms.uAlpha.value = (mini ? .8 : (mobile ? .75 : 1)) - scrollP * .6;

    renderer.render(scene, camera);
    if (running && !reduced) raf = requestAnimationFrame(frame);
  }
  function play() { if (running || reduced) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); }
  function pause() { running = false; cancelAnimationFrame(raf); }
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !document.hidden) play(); else pause(); }, { threshold: 0 });
  io.observe(host);
  const onVis = () => { if (document.hidden) pause(); else if (visible) play(); };
  document.addEventListener('visibilitychange', onVis);
  if (reduced) { frame(performance.now()); ro.disconnect(); new ResizeObserver(() => { resize(); frame(performance.now()); }).observe(host); }
  else play();

  return {
    destroy() {
      pause(); io.disconnect(); ro.disconnect();
      window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerdown', onDown); document.removeEventListener('pointerleave', onLeave); document.removeEventListener('visibilitychange', onVis);
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } });
      dotTex.dispose(); renderer.dispose(); renderer.domElement.remove();
    }
  };
}
window.VBRHero = { mount };
})();
