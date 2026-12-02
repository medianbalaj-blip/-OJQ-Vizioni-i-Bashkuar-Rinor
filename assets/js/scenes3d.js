/* VBR — skena 3D shtesë
   wave:   fushë drite që valëzohet (Ndikimi) — çdo pikë një i ri, së bashku një lëvizje
   galaxy: galaktikë me tri krahë (Bahu pjesë) — tri figurat e logos që rrotullohen rreth një qendre
   Të gjitha llogariten në GPU dhe ndalen kur nuk shihen. */
(() => {
'use strict';
const T = window.THREE;

function base(host, opts, camZ, fov) {
  const mobile = !!opts.mobile;
  const renderer = new T.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.75));
  renderer.setClearColor(0, 0);
  host.appendChild(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(fov || 50, 1, .1, 400);
  camera.position.z = camZ;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = e => { const r = host.getBoundingClientRect(); mouse.tx = ((e.clientX - r.left) / r.width) * 2 - 1; mouse.ty = -(((e.clientY - r.top) / r.height) * 2 - 1); };
  window.addEventListener('pointermove', onMove, { passive: true });
  const size = () => { const w = host.clientWidth || 1, h = host.clientHeight || 1; renderer.setSize(w, h, false); renderer.domElement.style.width = '100%'; renderer.domElement.style.height = '100%'; camera.aspect = w / h; camera.updateProjectionMatrix(); };
  size();
  const ro = new ResizeObserver(size); ro.observe(host);
  let raf = 0, running = false, vis = false, tick = null; const t0 = performance.now();
  const loop = now => { mouse.x += (mouse.tx - mouse.x) * .04; mouse.y += (mouse.ty - mouse.y) * .04; tick((now - t0) / 1000); renderer.render(scene, camera); if (running) raf = requestAnimationFrame(loop); };
  const play = () => { if (running || opts.reduced) return; running = true; raf = requestAnimationFrame(loop); };
  const pause = () => { running = false; cancelAnimationFrame(raf); };
  const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; vis && !document.hidden ? play() : pause(); }, { rootMargin: '100px' });
  const onVis = () => { document.hidden ? pause() : (vis && play()); };
  return {
    renderer, scene, camera, mouse,
    start(fn) {
      tick = fn; io.observe(host); document.addEventListener('visibilitychange', onVis);
      if (opts.reduced) { fn(6); renderer.render(scene, camera); new ResizeObserver(() => { size(); renderer.render(scene, camera); }).observe(host); }
      requestAnimationFrame(() => host.classList.add('is-live'));
    },
    destroy() {
      pause(); io.disconnect(); ro.disconnect(); window.removeEventListener('pointermove', onMove); document.removeEventListener('visibilitychange', onVis);
      scene.traverse(o => { o.geometry && o.geometry.dispose(); o.material && o.material.dispose(); });
      renderer.dispose(); renderer.domElement.remove();
    }
  };
}

const progress = host => { const r = host.getBoundingClientRect(), h = window.innerHeight; return Math.min(1, Math.max(0, (h - r.top) / (h + r.height))); };

/* ---------------- Valët e ndikimit ---------------- */
function wave(host, opts) {
  const b = base(host, opts, 26, 42);
  const NX = opts.mobile ? 90 : 170, NZ = opts.mobile ? 40 : 70, SX = 70, SZ = 34;
  const pos = new Float32Array(NX * NZ * 3);
  let k = 0;
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) { pos[k++] = (i / (NX - 1) - .5) * SX; pos[k++] = 0; pos[k++] = (j / (NZ - 1) - .5) * SZ; }
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3));
  const mat = new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    uniforms: { uT: { value: 0 }, uM: { value: new T.Vector2() }, uS: { value: host.clientHeight * .5 }, uP: { value: 0 } },
    vertexShader: `uniform float uT;uniform vec2 uM;uniform float uS;uniform float uP;varying float vH;varying float vD;
      void main(){vec3 p=position;
        float w=sin(p.x*.22+uT*.9)*1.1+sin(p.z*.35+uT*.7)*.8+sin((p.x+p.z)*.12-uT*.5)*1.4;
        float d=distance(p.xz,vec2(uM.x*30.,-uM.y*12.));
        w+=sin(d*.9-uT*3.)*exp(-d*.12)*1.6;
        p.y=w+uP*2.;vH=w;
        vec4 mv=modelViewMatrix*vec4(p,1.);vD=-mv.z;
        gl_PointSize=(1.6+w*.35)*uS/-mv.z*.18;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `varying float vH;varying float vD;
      void main(){vec2 c=gl_PointCoord-.5;float a=smoothstep(.5,.1,length(c));
        vec3 blue=vec3(.33,.52,1.);vec3 orange=vec3(1.,.42,.02);
        vec3 col=mix(blue,orange,smoothstep(.2,2.6,vH));
        float fog=smoothstep(70.,18.,vD);
        gl_FragColor=vec4(col,a*fog*(.35+smoothstep(-2.,2.5,vH)*.65));}`
  });
  const pts = new T.Points(geo, mat); b.scene.add(pts);
  b.camera.position.set(0, 7, 26);
  b.start(t => {
    const p = progress(host);
    mat.uniforms.uT.value = t; mat.uniforms.uM.value.set(b.mouse.x, b.mouse.y);
    mat.uniforms.uS.value = host.clientHeight * .5; mat.uniforms.uP.value = 0;
    b.camera.position.x = b.mouse.x * 3; b.camera.position.y = 6 + p * 8 + b.mouse.y * 1.5; b.camera.position.z = 28 - p * 8;
    b.camera.lookAt(0, -2 + p * 2, -4);
    pts.rotation.y = Math.sin(t * .05) * .1;
  });
  return b;
}

/* ---------------- Galaktika me tri krahë ---------------- */
function galaxy(host, opts) {
  const b = base(host, opts, 22, 45);
  const N = opts.mobile ? 6000 : 16000, ARMS = 3;
  const pos = new Float32Array(N * 3), col = new Float32Array(N * 3), rnd = new Float32Array(N);
  const cIn = new T.Color(0xffffff), cMid = new T.Color(0xfe6901), cOut = new T.Color(0x2a5bd7), c = new T.Color();
  for (let i = 0; i < N; i++) {
    const r = Math.pow(Math.random(), 1.6) * 13, arm = (i % ARMS) / ARMS * Math.PI * 2, spin = r * .42;
    const sp = Math.pow(Math.random(), 3) * (Math.random() < .5 ? 1 : -1) * (.3 + r * .14);
    const sy = Math.pow(Math.random(), 3) * (Math.random() < .5 ? 1 : -1) * (.4 + r * .05);
    const sz = Math.pow(Math.random(), 3) * (Math.random() < .5 ? 1 : -1) * (.3 + r * .14);
    pos[i * 3] = Math.cos(arm + spin) * r + sp; pos[i * 3 + 1] = sy; pos[i * 3 + 2] = Math.sin(arm + spin) * r + sz;
    const f = r / 13; if (f < .35) c.copy(cIn).lerp(cMid, f / .35); else c.copy(cMid).lerp(cOut, (f - .35) / .65);
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; rnd[i] = Math.random();
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('color', new T.BufferAttribute(col, 3)); geo.setAttribute('aR', new T.BufferAttribute(rnd, 1));
  const mat = new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexColors: true,
    uniforms: { uT: { value: 0 }, uS: { value: host.clientHeight }, uE: { value: 0 } },
    vertexShader: `uniform float uT;uniform float uS;uniform float uE;attribute float aR;varying vec3 vC;
      void main(){vec3 p=position;float r=length(p.xz);float a=atan(p.z,p.x)+uT*(.9/(r+1.5))*.6;
        float rr=r*(.15+.85*uE);p.x=cos(a)*rr;p.z=sin(a)*rr;p.y*=uE;
        vec4 mv=modelViewMatrix*vec4(p,1.);vC=color;
        gl_PointSize=(1.+aR*2.2)*uS/-mv.z*.06;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `varying vec3 vC;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,d);gl_FragColor=vec4(vC,a*a*.9);}`
  });
  const g = new T.Points(geo, mat); g.rotation.x = .95; g.rotation.z = .25;
  const grp = new T.Group(); grp.add(g); grp.position.x = opts.mobile ? 0 : 7; b.scene.add(grp);
  let e = opts.reduced ? 1 : 0, seen = false;
  b.start(t => {
    const p = progress(host);
    if (p > .05) seen = true;
    if (seen) e += (1 - e) * .02;
    mat.uniforms.uT.value = t; mat.uniforms.uE.value = opts.reduced ? 1 : e; mat.uniforms.uS.value = host.clientHeight;
    grp.rotation.y = b.mouse.x * .35 + (p - .5) * .6; grp.rotation.x = -b.mouse.y * .2;
    b.camera.position.z = 22 - p * 4;
  });
  return b;
}

window.VBRScenes = { mount(type, host, opts) { return type === 'wave' ? wave(host, opts || {}) : galaxy(host, opts || {}); } };
})();
