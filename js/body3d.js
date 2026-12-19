/* Advanced mode: a hologram body you can spin and tap. Uses the Blender model in models/body.gltf.json. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

let current = null;
window.Adv = { unmount() { if (current) { current(); current = null; } } };

const VERT = `varying vec3 vN; varying vec3 vV; varying float vY;
void main(){ vec4 wp = modelMatrix*vec4(position,1.0); vY = wp.y; vec4 mv = viewMatrix*wp;
  vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`;
const FRAG = `uniform vec3 uCol; uniform float uBase; uniform float uRim; uniform float uTime; uniform float uScan; uniform float uPulse;
varying vec3 vN; varying vec3 vV; varying float vY;
void main(){ float f = pow(1.0-abs(dot(normalize(vN),normalize(vV))), 2.0);
  float scan = 0.5+0.5*sin(vY*150.0 - uTime*2.4); float band = smoothstep(0.92,1.0,sin(vY*6.0 - uTime*1.3));
  float a = uBase + f*uRim + scan*uScan + band*0.06 + uPulse*(0.5+0.5*sin(uTime*4.0))*0.18;
  gl_FragColor = vec4(uCol*(0.55+f*0.9), clamp(a,0.0,1.0)); }`;

export function mount(root, api) {
  window.Adv.unmount();
  const { P, EX, AREAS, st, I } = api;
  const AREA = Object.fromEntries(AREAS.map(a => [a.id, a]));
  const areaList = id => Object.keys(EX).filter(k => EX[k].areas.includes(id)).sort((x, y) => (EX[y].load[id] || 0) - (EX[x].load[id] || 0));
  const sug = api.suggestion();
  const total = st.log.length;
  const sesName = sug.done ? null : P.sessions[sug.id].name;
  root.innerHTML = `<div class="holo">
    <canvas class="holo-c" aria-label="3D-kropp. Dra for å snurre, trykk på en kroppsdel."></canvas>
    <div class="h-top"><div><small>${api.greet().toUpperCase()}</small><b>${api.who ? api.who() : P.name}</b></div><button class="hbtn" id="h-simple">Enkel visning</button></div>
    <div class="h-stats"><span>Denne uken<b>${api.weekCount()}</b></span><span>Totalt<b>${total}</b></span>
      ${sug.done ? '<span class="ok">Trent i dag ✓</span>' : `<a class="h-go" href="#kjor-${sug.id}">${I.play}${sesName}</a>`}</div>
    <div class="h-load" id="h-load">Laster hologram …</div>
    <div class="h-tag" id="h-tag"></div>
    <div class="h-ctrl"><button data-v="0" class="hbtn">Forfra</button><button data-v="1" class="hbtn">Bakfra</button></div>
    <div class="h-chips" id="h-chips">${AREAS.map(a => `<button data-a="${a.id}">${a.name}</button>`).join('')}</div>
    <div class="h-sheet" id="h-sheet" hidden><div class="h-grab"></div><div class="h-sh-top"><div><h2 id="h-name"></h2><p id="h-why"></p></div><button class="hbtn" id="h-close" aria-label="Lukk">${I.x}</button></div><div class="list" id="h-list"></div></div>
    <nav class="h-tabs"><a href="#hjem" class="on">${I.cube}Kropp</a><a href="#okter">${I.list}Økter</a><a href="#fremgang">${I.chart}Fremgang</a><a href="#innstillinger">${I.gear}Mer</a></nav>
  </div>`;
  const $ = s => root.querySelector(s);
  $('#h-simple').onclick = () => api.setMode('enkel');

  const canvas = $('.holo-c');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  const cyan = new THREE.Color('#5fe6ea'), warm = new THREE.Color('#ff9a52');
  const mk = (col, base, rim, scan) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uCol: { value: col.clone() }, uBase: { value: base }, uRim: { value: rim }, uTime: { value: 0 }, uScan: { value: scan }, uPulse: { value: 0 } } });
  const mats = [];
  const group = new THREE.Group(); scene.add(group);

  // platform rings + particles
  const ringMat = (r0, r1, a) => new THREE.Mesh(new THREE.RingGeometry(r0, r1, 96), new THREE.MeshBasicMaterial({ color: cyan, transparent: true, opacity: a, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  const rings = [ringMat(0.36, 0.375, .7), ringMat(0.44, 0.447, .35), ringMat(0.0, 0.36, .06)];
  rings.forEach(r => { r.rotation.x = -Math.PI / 2; r.position.y = 0.002; scene.add(r); });
  const ticks = new THREE.Group(); scene.add(ticks);
  for (let i = 0; i < 48; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.008, i % 4 ? 0.025 : 0.05), rings[1].material); const a = i / 48 * Math.PI * 2; m.position.set(Math.cos(a) * 0.5, 0.003, Math.sin(a) * 0.5); m.rotation.x = -Math.PI / 2; m.rotation.z = -a + Math.PI / 2; ticks.add(m); }
  const pg = new THREE.BufferGeometry(), N = 260, pos = new Float32Array(N * 3), spd = new Float32Array(N);
  for (let i = 0; i < N; i++) { const a = Math.random() * 6.28, r = 0.15 + Math.random() * 0.55; pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = Math.random() * 1.9; pos[i * 3 + 2] = Math.sin(a) * r; spd[i] = 0.05 + Math.random() * 0.12; }
  pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: cyan, size: 0.008, transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false }));
  scene.add(pts);

  // model
  const areaMesh = {}, centers = {}; let bodyMesh = null;
  const loader = new GLTFLoader();
  // the model is stored as glTF JSON with the buffer inlined; rebuild a GLB in memory so no data: fetch is needed
  const toGlb = async () => {
    const j = await (await fetch('models/body.gltf.json')).json();
    const b64 = j.buffers[0].uri.split(',')[1], raw = atob(b64), bin = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) bin[i] = raw.charCodeAt(i);
    delete j.buffers[0].uri;
    const js = new TextEncoder().encode(JSON.stringify(j)), jl = Math.ceil(js.length / 4) * 4, bl = Math.ceil(bin.length / 4) * 4;
    const out = new ArrayBuffer(12 + 8 + jl + 8 + bl), dv = new DataView(out), u8 = new Uint8Array(out);
    dv.setUint32(0, 0x46546C67, true); dv.setUint32(4, 2, true); dv.setUint32(8, out.byteLength, true);
    dv.setUint32(12, jl, true); dv.setUint32(16, 0x4E4F534A, true); u8.fill(0x20, 20, 20 + jl); u8.set(js, 20);
    dv.setUint32(20 + jl, bl, true); dv.setUint32(24 + jl, 0x004E4942, true); u8.set(bin, 28 + jl);
    return out;
  };
  toGlb().then(buf => loader.parse(buf, '', gltf => {
    gltf.scene.traverse(o => {
      if (!o.isMesh) return;
      const n = o.name.replace(/[._]?\d+$/, '');
      if (AREA[n]) { o.material = mk(cyan, 0.07, 0.5, 0.0); areaMesh[n] = o; o.geometry.computeBoundingBox(); centers[n] = o.geometry.boundingBox.getCenter(new THREE.Vector3()); }
      else { o.material = mk(cyan, 0.03, 0.75, 0.03); bodyMesh = o; o.name = 'body'; }
      mats.push(o.material);
    });
    group.add(gltf.scene);
    $('#h-load').remove();
  }, () => { $('#h-load').textContent = 'Kunne ikke laste 3D-modellen.'; })).catch(() => { const l = $('#h-load'); if (l) l.textContent = 'Kunne ikke laste 3D-modellen.'; });

  // view / interaction state
  let rotY = 0.35, rotX = 0, vY = 0, drag = null, idle = 0, sel = null, hover = null, target = null;
  const look = new THREE.Vector3(0, 0.88, 0), lookGoal = look.clone();
  let dist = 4.6, distGoal = 4.6;
  const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); fit(); };
  const fit = () => { const narrow = cam.aspect < 0.7; distGoal = sel ? (narrow ? 3.6 : 2.8) : (narrow ? 5.6 : 4.4); };
  const ro = new ResizeObserver(size); ro.observe(canvas);

  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const pick = ev => {
    const r = canvas.getBoundingClientRect(); ndc.set((ev.clientX - r.left) / r.width * 2 - 1, -(ev.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(ndc, cam);
    const list = Object.values(areaMesh).concat(bodyMesh ? [bodyMesh] : []);
    const hit = ray.intersectObjects(list, false)[0];
    if (!hit) return null; const n = hit.object.name.replace(/[._]?\d+$/, ''); return AREA[n] ? n : null;
  };
  canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() }; vY = 0; target = null; });
  canvas.addEventListener('pointermove', e => {
    if (drag) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; rotY += dx * 0.008; rotX = Math.max(-0.35, Math.min(0.35, rotX + dy * 0.004)); vY = dx * 0.008; drag.x = e.clientX; drag.y = e.clientY; idle = 0; }
    else if (e.pointerType === 'mouse') { hover = pick(e); canvas.style.cursor = hover ? 'pointer' : 'grab'; }
  });
  canvas.addEventListener('pointerup', e => {
    if (!drag) return; const moved = Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy); drag = null;
    if (moved < 8) { const a = pick(e); if (a) select(a); else if (sel) select(null); }
  });
  canvas.addEventListener('pointercancel', () => drag = null);
  root.querySelectorAll('.h-ctrl button').forEach(b => b.onclick = () => { target = b.dataset.v === '1' ? Math.PI : 0; rotX = 0; idle = 0; });
  root.querySelectorAll('#h-chips button').forEach(b => b.onclick = () => select(b.dataset.a));
  $('#h-close').onclick = () => select(null);

  function select(a) {
    sel = a; idle = 0;
    root.querySelectorAll('#h-chips button').forEach(b => b.classList.toggle('on', b.dataset.a === a));
    const sheet = $('#h-sheet');
    root.querySelector('.holo').classList.toggle('picked', !!a);
    if (!a) { sheet.hidden = true; lookGoal.set(0, 0.88, 0); fit(); api.stopFigs(); return; }
    // turn the body so the chosen area faces the camera
    const back = ['rygg', 'sete'].includes(a);
    target = back ? Math.PI : 0; rotX = 0;
    const c = centers[a] || new THREE.Vector3(0, 1, 0);
    fit(); lookGoal.set(0, c.y - (cam.aspect < 0.7 ? 0.35 : 0.12), 0);
    $('#h-name').textContent = AREA[a].name; $('#h-why').textContent = AREA[a].why;
    api.stopFigs();
    $('#h-list').innerHTML = areaList(a).map(k => api.exCard(k, a)).join('');
    sheet.hidden = false; sheet.scrollTop = 0;
    api.mountFigs(sheet);
  }

  const tag = $('#h-tag'), v3 = new THREE.Vector3();
  let raf = 0, last = performance.now(), alive = true, t = 0;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function frame(now) {
    if (!alive) return;
    const dt = Math.min((now - last) / 1000, 0.05); last = now; t += dt;
    if (target !== null) { let d = ((target - rotY) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI; rotY += d * Math.min(1, dt * 6); if (Math.abs(d) < 0.002) target = null; }
    else if (!drag) { vY *= Math.pow(0.04, dt); rotY += vY; idle += dt; if (!still && !sel && idle > 3) rotY += dt * 0.25; }
    group.rotation.set(rotX, rotY, 0);
    ticks.rotation.y = -t * 0.15; rings[1].rotation.z = t * 0.1;
    if (!still) { for (let i = 0; i < N; i++) { pos[i * 3 + 1] += spd[i] * dt; if (pos[i * 3 + 1] > 1.9) pos[i * 3 + 1] = 0; } pg.attributes.position.needsUpdate = true; }
    look.lerp(lookGoal, Math.min(1, dt * 4)); dist += (distGoal - dist) * Math.min(1, dt * 4);
    cam.position.set(0, look.y + 0.12, dist); cam.lookAt(look);
    for (const m of mats) m.uniforms.uTime.value = t;
    for (const [n, m] of Object.entries(areaMesh)) {
      const on = n === sel, hv = n === hover && !on, u = m.material.uniforms;
      const goal = on ? 1 : hv ? 0.5 : 0;
      u.uPulse.value += ((on ? 1 : 0) - u.uPulse.value) * Math.min(1, dt * 6);
      u.uCol.value.lerp(goal > 0 ? warm : cyan, Math.min(1, dt * 6));
      u.uBase.value += ((on ? 0.24 : hv ? 0.15 : 0.07) - u.uBase.value) * Math.min(1, dt * 6);
      u.uRim.value += ((on ? 0.95 : hv ? 0.7 : 0.5) - u.uRim.value) * Math.min(1, dt * 6);
    }
    // label above the chosen area
    if (sel && centers[sel]) {
      v3.copy(centers[sel]); v3.y += 0.12; areaMesh[sel].localToWorld(v3); v3.project(cam);
      tag.style.transform = `translate(${(v3.x * 0.5 + 0.5) * canvas.clientWidth}px,${(-v3.y * 0.5 + 0.5) * canvas.clientHeight}px) translate(-50%,-100%)`;
      tag.textContent = AREA[sel].name; tag.classList.add('on');
    } else tag.classList.remove('on');
    renderer.render(scene, cam);
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  const vis = () => { if (document.hidden) { cancelAnimationFrame(raf); } else { last = performance.now(); raf = requestAnimationFrame(frame); } };
  document.addEventListener('visibilitychange', vis);
  current = () => { alive = false; cancelAnimationFrame(raf); ro.disconnect(); document.removeEventListener('visibilitychange', vis); renderer.dispose(); api.stopFigs(); };
}
