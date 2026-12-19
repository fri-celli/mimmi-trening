/* Figure: draws and animates a simple exercise figure in SVG.
   A pose is a small spec (hip position, torso angle, limb angles or IK targets).
   Side view faces right. Angles: 0 = pointing down, 90 = forward (right), 180 = up, -90 = back. */
(function () {
  const L = { torso: 52, neck: 15, head: 11, ua: 28, fa: 26, th: 42, sh: 40, foot: 13, shW: 16, hipW: 10 };
  const R = Math.PI / 180;
  const dir = a => [Math.sin(a * R), Math.cos(a * R)];
  const add = (p, a, l) => { const d = dir(a); return [p[0] + d[0] * l, p[1] + d[1] * l]; };
  const ang = (p, q) => Math.atan2(q[0] - p[0], q[1] - p[1]) / R; // angle of p->q in our convention

  // two-bone IK: joint on the "bend" side (+1 = forward/outward for a limb hanging down)
  function ik(root, target, l1, l2, bend) {
    let dx = target[0] - root[0], dy = target[1] - root[1], d = Math.hypot(dx, dy) || 1e-6;
    const ux = dx / d, uy = dy / d;
    if (d >= l1 + l2 - 0.01) { const j = [root[0] + ux * l1, root[1] + uy * l1]; return [j, [j[0] + ux * l2, j[1] + uy * l2]]; }
    const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    const mx = root[0] + ux * a, my = root[1] + uy * a;
    const j = [mx + bend * h * uy, my - bend * h * ux];
    return [j, target.slice()];
  }

  // spec -> chain angles (so two poses can be blended by angle, keeping bones rigid)
  function solve(spec, view) {
    const P = spec.P;
    let t = spec.t || 0;
    if (spec.N) t = Math.atan2(spec.N[0] - P[0], -(spec.N[1] - P[1])) / R;
    const N = [P[0] + Math.sin(t * R) * L.torso, P[1] - Math.cos(t * R) * L.torso];
    const out = { P, t, h: t + (spec.h || 0), hn: spec.hn, limbs: {} };
    const front = view === 'front';
    const sides = front ? { ar: 1, al: -1, lr: 1, ll: -1 } : { an: 1, af: 1, ln: 1, lf: 1 };
    for (const k in sides) {
      const s = sides[k], arm = k[0] === 'a';
      const root = arm ? shoulder(N, t, front, s) : hip(P, t, front, s);
      const l1 = arm ? L.ua : L.th, l2 = arm ? L.fa : L.sh;
      let v = spec[k] || (arm ? [5, 5] : null);
      let a1, a2, toe = null;
      if (v && !Array.isArray(v)) {
        const bend = (v.bend != null ? v.bend : (arm ? -1 : 1)) * (front ? s : 1);
        const [j, w] = ik(root, v.ik, l1, l2, bend);
        a1 = ang(root, j); a2 = ang(j, w); toe = v.toe || null;
      } else if (v) { a1 = v[0] * (front ? s : 1); a2 = v[1] * (front ? s : 1); }
      else { a1 = 0; a2 = 0; }
      out.limbs[k] = { a1, a2, toe };
    }
    return out;
  }
  function shoulder(N, t, front, s) { if (!front) return [N[0] - Math.sin(t * R) * 6, N[1] + Math.cos(t * R) * 6]; const c = Math.cos(t * R), si = Math.sin(t * R); return [N[0] + s * L.shW * c, N[1] + 3 + s * L.shW * si]; }
  function hip(P, t, front, s) { if (!front) return P; const c = Math.cos(t * R), si = Math.sin(t * R); return [P[0] + s * L.hipW * c, P[1] + s * L.hipW * si]; }

  // angles -> points
  function build(st, view) {
    const front = view === 'front';
    const N = [st.P[0] + Math.sin(st.t * R) * L.torso, st.P[1] - Math.cos(st.t * R) * L.torso];
    const H = add(N, 180 - st.h, L.neck + L.head); // head continues the torso line
    const pts = { P: st.P, N, H, limbs: {} };
    for (const k in st.limbs) {
      const s = { ar: 1, al: -1, lr: 1, ll: -1 }[k] || 1, arm = k[0] === 'a', lb = st.limbs[k];
      const root = arm ? shoulder(N, st.t, front, s) : hip(st.P, st.t, front, s);
      const j = add(root, lb.a1, arm ? L.ua : L.th), e = add(j, lb.a2, arm ? L.fa : L.sh);
      let toe = null;
      if (!arm) toe = lb.toe ? lb.toe : (front ? [e[0] + s * 4, e[1] + 4] : add(e, lb.a2 + 90 * (lb.footFlip ? -1 : 1), L.foot));
      const hand = arm && st.hn != null ? add(e, lb.a2 + st.hn, 10) : null;
      pts.limbs[k] = { root, j, e, toe, hand };
    }
    return pts;
  }
  const mixA = (a, b, k) => { let d = ((b - a + 540) % 360) - 180; return a + d * k; };
  function blend(A, B, k) {
    const o = { P: [A.P[0] + (B.P[0] - A.P[0]) * k, A.P[1] + (B.P[1] - A.P[1]) * k], t: mixA(A.t, B.t, k), h: mixA(A.h, B.h, k), hn: A.hn != null ? A.hn + (B.hn - A.hn) * k : null, limbs: {} };
    for (const n in A.limbs) {
      const a = A.limbs[n], b = B.limbs[n];
      let toe = null;
      if (a.toe && b.toe) toe = [a.toe[0] + (b.toe[0] - a.toe[0]) * k, a.toe[1] + (b.toe[1] - a.toe[1]) * k];
      else if (a.toe || b.toe) toe = k < .5 ? a.toe : b.toe;
      o.limbs[n] = { a1: mixA(a.a1, b.a1, k), a2: mixA(a.a2, b.a2, k), toe };
    }
    return o;
  }

  // ---------- drawing ----------
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, at, parent) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (parent) parent.appendChild(e); return e; };
  const line = (g, a, b, w, cls) => el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], 'stroke-width': w, class: cls }, g);

  function props(g, list, view) {
    for (const p of list || []) {
      if (p.t === 'chair') { // side view chair; p.x = front edge of seat, p.face = 1 back on left
        const x = p.x, y = p.y || 158, back = p.back === 'right' ? x + 8 : x - 46;
        el('rect', { x: x - 46, y: y, width: 46, height: 6, rx: 2, class: 'prop' }, g);
        line(g, [x - 43, y + 6], [x - 43, 200], 4, 'prop-l'); line(g, [x - 3, y + 6], [x - 3, 200], 4, 'prop-l');
        if (p.back !== 'none') line(g, [p.back === 'right' ? x - 3 : x - 43, y], [p.back === 'right' ? x - 3 : x - 43, y - 52], 5, 'prop-l');
      } else if (p.t === 'chairfront') { // chair seen from the front, used for support
        const x = p.x; el('rect', { x: x - 20, y: 118, width: 40, height: 7, rx: 3, class: 'prop' }, g);
        line(g, [x - 18, 125], [x - 18, 200], 4, 'prop-l'); line(g, [x + 18, 125], [x + 18, 200], 4, 'prop-l');
        el('rect', { x: x - 20, y: 152, width: 40, height: 6, rx: 2, class: 'prop' }, g);
      } else if (p.t === 'wall') { el('rect', { x: p.x, y: 10, width: 14, height: 190, class: 'prop-w' }, g); }
      else if (p.t === 'step') { el('rect', { x: p.x, y: p.y, width: p.w || 60, height: 200 - p.y, rx: 3, class: 'prop' }, g); }
      else if (p.t === 'bench') { el('rect', { x: p.x, y: p.y, width: p.w || 60, height: 10, rx: 3, class: 'prop' }, g); line(g, [p.x + 6, p.y + 10], [p.x + 6, 200], 4, 'prop-l'); line(g, [p.x + (p.w || 60) - 6, p.y + 10], [p.x + (p.w || 60) - 6, 200], 4, 'prop-l'); }
      else if (p.t === 'mat') { el('rect', { x: p.x || 20, y: 197, width: p.w || 180, height: 4, rx: 2, class: 'prop-m' }, g); }
      else if (p.t === 'table') { el('rect', { x: p.x, y: p.y, width: p.w || 90, height: 7, rx: 2, class: 'prop' }, g); line(g, [p.x + 6, p.y + 7], [p.x + 6, 200], 5, 'prop-l'); line(g, [p.x + (p.w || 90) - 6, p.y + 7], [p.x + (p.w || 90) - 6, 200], 5, 'prop-l'); }
      else if (p.t === 'anchor') { el('rect', { x: p.x, y: p.y - 6, width: 8, height: 12, rx: 2, class: 'prop' }, g); }
    }
  }

  function draw(svg, pts, ex) {
    const g = svg.querySelector('.fig'); g.textContent = '';
    const front = ex.view === 'front';
    const order = front ? ['ll', 'lr', 'al', 'ar'] : ['lf', 'af'];
    const limb = (k, far) => {
      const L_ = pts.limbs[k]; if (!L_) return;
      const arm = k[0] === 'a', w = arm ? 8.5 : 11, cls = far ? 'far' : 'near';
      line(g, L_.root, L_.j, w, cls); line(g, L_.j, L_.e, arm ? 7.5 : 9.5, cls);
      if (!arm) line(g, L_.e, L_.toe, 7, cls);
      else if (L_.hand) { line(g, L_.e, L_.hand, 7, cls); }
      else el('circle', { cx: L_.e[0], cy: L_.e[1], r: 4.6, class: cls + '-f' }, g);
    };
    // band between anchor/wrists drawn first
    for (const p of ex.props || []) {
      if (p.t === 'band') {
        const pick = (k, at) => { const L_ = pts.limbs[k]; return at === 'knee' ? L_.j : at === 'foot' ? (L_.toe || L_.e) : L_.e; };
        const a = p.from === 'anchor' ? [p.x, p.y] : pick(p.from, p.at), b = pick(p.to, p.at);
        line(g, a, b, 3, 'band');
        if (p.to2) line(g, a, pick(p.to2), 3, 'band');
      }
    }
    if (!front) { limb('lf', true); limb('af', true); }
    else { limb('ll', false); limb('lr', false); }
    // torso
    const N = pts.N, P = pts.P;
    if (front) {
      const sl = pts.limbs.al.root, sr = pts.limbs.ar.root, hl = pts.limbs.ll.root, hr = pts.limbs.lr.root;
      el('path', { d: `M${sl[0]} ${sl[1]} L${sr[0]} ${sr[1]} L${hr[0] + 2} ${hr[1]} L${hl[0] - 2} ${hl[1]} Z`, class: 'torso' }, g);
    } else line(g, P, N, 17, 'torso-l');
    el('circle', { cx: pts.H[0], cy: pts.H[1], r: L.head, class: 'head' }, g);
    if (!front) { limb('ln', false); limb('an', false); }
    else { limb('al', false); limb('ar', false); }
    // dumbbells
    for (const p of ex.props || []) if (p.t === 'db') for (const k of p.on) {
      const L_ = pts.limbs[k]; if (!L_) continue;
      const tip = p.hand && L_.hand ? L_.hand : L_.e, a = ang(p.hand && L_.hand ? L_.e : L_.j, tip) + 90, d = dir(a), c = tip;
      line(g, [c[0] - d[0] * 7, c[1] - d[1] * 7], [c[0] + d[0] * 7, c[1] + d[1] * 7], 3.5, 'db-bar');
      for (const s of [-1, 1]) el('circle', { cx: c[0] + s * d[0] * 8, cy: c[1] + s * d[1] * 8, r: 4.2, class: 'db' }, g);
    }
  }

  const ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;

  /* mount(container, exercise) -> {stop()} ; animates A <-> B with holds */
  function mount(box, ex, opts = {}) {
    box.textContent = '';
    const svg = el('svg', { viewBox: '0 0 220 210', class: 'figure-svg', role: 'img', 'aria-label': opts.label || ex.name });
    el('line', { x1: 0, y1: 200.5, x2: 220, y2: 200.5, class: 'floor' }, svg);
    const pg = el('g', { class: 'props' }, svg); props(pg, ex.props, ex.view);
    el('g', { class: 'fig' }, svg);
    box.appendChild(svg);
    const A = solve(ex.poses[0], ex.view), B = solve(ex.poses[1], ex.view);
    const dur = (ex.tempo || [1.6, 0.5, 1.6, 0.6]).map(x => x * 1000); // up, hold, down, hold
    const total = dur.reduce((a, b) => a + b, 0);
    const still = opts.still || matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0, t0 = performance.now(), alive = true;
    const frame = now => {
      if (!alive) return;
      let t = (now - t0) % total, k;
      if (t < dur[0]) k = ease(t / dur[0]); else if (t < dur[0] + dur[1]) k = 1;
      else if (t < dur[0] + dur[1] + dur[2]) k = 1 - ease((t - dur[0] - dur[1]) / dur[2]); else k = 0;
      draw(svg, build(blend(A, B, k), ex.view), ex);
      if (!still) raf = requestAnimationFrame(frame);
    };
    if (still) draw(svg, build(B, ex.view), ex); else raf = requestAnimationFrame(frame);
    return { stop() { alive = false; cancelAnimationFrame(raf); }, svg };
  }
  function pose(box, ex, which) { // static drawing of pose 0 or 1
    box.textContent = '';
    const svg = el('svg', { viewBox: '0 0 220 210', class: 'figure-svg' });
    el('line', { x1: 0, y1: 200.5, x2: 220, y2: 200.5, class: 'floor' }, svg);
    props(el('g', { class: 'props' }, svg), ex.props, ex.view); el('g', { class: 'fig' }, svg);
    box.appendChild(svg); draw(svg, build(solve(ex.poses[which], ex.view), ex.view), ex);
  }
  window.Figure = { mount, pose };
})();
