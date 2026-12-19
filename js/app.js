/* Lillians trening: app logic (simple mode, exercise pages, guided session, progress, settings). */
(() => {
  const P = window.PROGRAM, EX = P.exercises, AREAS = P.areas;
  const AREA = Object.fromEntries(AREAS.map(a => [a.id, a]));
  const ID_ORDER = ['skuldre', 'bryst', 'rygg', 'armer', 'mage', 'sete', 'bein', 'legger', 'underarmer']; // colour index in hit maps
  const app = document.getElementById('app');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- storage ---------- */
  const KEY = 'mimmi-trening-v1';
  const st = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })();
  st.log = st.log || []; st.done = st.done || {}; st.mode = st.mode || 'enkel'; st.size = st.size || 'normal';
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { } };

  /* ---------- dates ---------- */
  const pad = n => String(n).padStart(2, '0');
  const dkey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = () => dkey(new Date());
  const DAYS = ['søndag', 'mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lørdag'];
  const DSHORT = ['Sø', 'Ma', 'Ti', 'On', 'To', 'Fr', 'Lø'];
  const MONTHS = ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember'];
  const greet = () => { const h = new Date().getHours(); return h < 10 ? 'God morgen' : h < 17 ? 'God dag' : 'God kveld'; };
  const monday = (d = new Date()) => { const m = new Date(d.getFullYear(), d.getMonth(), d.getDate()); m.setDate(m.getDate() - ((m.getDay() + 6) % 7)); return m; };

  /* ---------- plan logic ---------- */
  // the plan is a cycle (e.g. overkropp A, underkropp, overkropp B, hvile), not tied to weekdays
  const plan = () => P.plans[st.plan] || P.plans[P.defaultPlan];
  const cyc = () => plan().cycle;
  const isStrength = k => k !== 'balanse' && !!SESS_[k];
  const SESS_ = P.sessions;
  const daysBetween = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
  const lastStrength = () => [...st.log].reverse().find(l => cyc().includes(l.s));
  // position in the cycle for today; idle days only use up rest days, never a session
  function cyclePos() {
    const c = cyc(), l = lastStrength();
    if (!l) return { p: 0, doneToday: false };
    const i = c.indexOf(l.s), gap = daysBetween(l.d, today());
    if (gap <= 0) return { p: i, doneToday: true };
    let p = i + 1;
    for (let d = 1; d < gap; d++) if (c[p % c.length] === 'hvile') p++;
    return { p, doneToday: false };
  }
  // sessions that are in no plan's cycle, offered as extras
  const extras = () => Object.keys(SESS_).filter(k => !Object.values(P.plans).some(p => p.cycle.includes(k)));
  const nextAfter = p => { const c = cyc(); for (let k = 1; k <= c.length; k++) { const x = c[(p + k) % c.length]; if (x !== 'hvile') return x; } return c[0]; };
  const nextStrength = () => { const { p, doneToday } = cyclePos(), c = cyc(); const x = c[p % c.length]; return doneToday ? nextAfter(p) : x === 'hvile' ? nextAfter(p) : x; };
  const trainedOn = k => st.log.some(l => l.d === k);
  const weekCount = () => { const m = monday(); let n = 0; for (let i = 0; i < 7; i++) { const d = new Date(m); d.setDate(m.getDate() + i); n += st.log.filter(l => l.d === dkey(d) && isStrength(l.s)).length ? 1 : 0; } return n; };
  function suggestion() {
    const t = st.log.filter(l => l.d === today());
    if (t.length) return { done: true, did: t.map(l => l.s) };
    const { p } = cyclePos(), c = cyc(), x = c[p % c.length];
    if (x === 'hvile') return { rest: true, id: nextAfter(p) };
    return { id: x };
  }
  // what the next 7 days look like from today
  function upcoming() {
    const { p, doneToday } = cyclePos(), c = cyc(), out = [];
    const todayItem = doneToday ? (st.log.filter(l => l.d === today()).map(l => l.s).find(x => c.includes(x)) || c[p % c.length]) : c[p % c.length];
    out.push(todayItem);
    let q = doneToday ? p + 1 : p + 1;
    for (let i = 1; i < 7; i++) out.push(c[(q++) % c.length]);
    return out;
  }
  const CODE = { overA: 'OA', overB: 'OB', over: 'O', bein: 'U', hvile: '–', balanse: 'B' };

  /* ---------- icons ---------- */
  const I = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    chev: '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.2-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.2" fill="currentColor"/><circle cx="4.5" cy="12" r="1.2" fill="currentColor"/><circle cx="4.5" cy="18" r="1.2" fill="currentColor"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    cube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4z"/><path d="M4 7.4l8 4.6 8-4.6M12 12v9.2"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };
  const backBtn = (to = '#hjem', label = 'Tilbake') => `<button class="back" data-go="${to}">${I.back}${label}</button>`;

  /* ---------- figure handles ---------- */
  let figs = [];
  const stopFigs = () => { figs.forEach(f => f.stop()); figs = []; };
  // 3D clips rendered in Blender (anim/<id>.mp4 + poster); the drawn figure is the fallback
  const ANIM = new Set(window.ANIM || []);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mountFigs = (root = app) => $$('[data-fig]', root).forEach(b => {
    const id = b.dataset.fig, still = b.hasAttribute('data-still');
    const clip = (EX[id] && EX[id].anim) || id;
    if (ANIM.has(clip)) {
      if (still || calm) { b.innerHTML = `<img class="anim" src="anim/${clip}.jpg" alt="${EX[id].name}" loading="lazy" decoding="async">`; return; }
      b.innerHTML = `<video class="anim" src="anim/${clip}.mp4" poster="anim/${clip}.jpg" muted loop playsinline ${b.hidden ? '' : 'autoplay'} preload="${b.hidden ? 'none' : 'auto'}" aria-label="${EX[id].name}, animasjon"></video>`;
      const v = b.firstChild; v.addEventListener('error', () => figs.push(Figure.mount(b, EX[id])), { once: true });
      if (!b.hidden) { const p = v.play && v.play(); if (p && p.catch) p.catch(() => { }); }
      return;
    }
    figs.push(Figure.mount(b, EX[id], { still }));
  });

  /* ---------- views ---------- */
  function exCard(id, area) {
    const e = EX[id], done = (st.done[today()] || []).includes(id), pct = area ? e.load[area] || 0 : 0;
    const bar = area ? `<div class="pct"><i style="width:${pct}%"></i></div><small class="pctl">${pct} % av arbeidet er ${AREA[area].name.toLowerCase()}</small>` : '';
    return `<a class="ex" href="#ovelse-${id}"><div class="fig" data-fig="${id}" data-still></div><div><b>${e.name}</b><span>${e.dose}</span>${bar}${done ? '<em>✓ Gjort i dag</em>' : ''}</div></a>`;
  }
  function loadBars(id) {
    const L = EX[id].load || {};
    return Object.entries(L).sort((a, b) => b[1] - a[1]).map(([a, n]) => `<div class="lrow"><span>${AREA[a].name}</span><div class="pct"><i style="width:${n}%"></i></div><b>${n} %</b></div>`).join('');
  }
  const SESS = P.sessions;

  function vHome() {
    const now = new Date(), s = suggestion();
    let todayCard;
    if (s.done) {
      const onlyBal = s.did.every(x => extras().includes(x)), nx = onlyBal ? nextStrength() : (extras()[0] || nextStrength());
      const tomorrow = upcoming()[1];
      todayCard = `<div class="today"><div><div class="k">I DAG</div><h2>Du har trent i dag!</h2><p>Godt jobbet. ${onlyBal ? 'Vil du ta en styrkeøkt også?' : tomorrow === 'hvile' ? 'I morgen er hviledag.' : `Neste gang: ${SESS[tomorrow] ? SESS[tomorrow].name : ''}.`}</p></div><div class="fig" data-fig="${SESS[nx].list[0]}" data-still></div>
      <a class="btn main go" href="#kjor-${nx}">${I.play}${SESS[nx].name}, ${SESS[nx].minutes} min</a></div>`;
    }
    else {
      const ses = SESS[s.id], first = ses.list[0];
      todayCard = `<div class="today"><div><div class="k">${s.rest ? 'HVILEDAG I DAG. NESTE ØKT ER' : 'DAGENS ØKT'}</div><h2>${ses.name}</h2><p>${ses.sub} · ca. ${ses.minutes} min · ${ses.list.length} øvelser</p></div>
        <div class="fig" data-fig="${first}" data-still></div><a class="btn main go" href="#kjor-${s.id}">${I.play}Start økten</a></div>`;
    }
    const wd = now.getDay(), up = upcoming();
    let week = '';
    for (let i = 0; i < 7; i++) {
      const d = new Date(now); d.setDate(now.getDate() + i);
      const t = up[i], done = i === 0 && trainedOn(today());
      const cls = (t === 'hvile' ? ' rest' : t === 'bein' ? ' bal' : '') + (done ? ' done' : '') + (i === 0 ? ' now' : '');
      week += `<div class="day${cls}" aria-label="${DAYS[d.getDay()]}: ${done ? 'trent' : t === 'hvile' ? 'hvile' : SESS[t].name}"><b>${DSHORT[d.getDay()]}</b><i>${done ? '✓' : (SESS[t] && SESS[t].code) || '–'}</i></div>`;
    }
    const n = weekCount();
    app.innerHTML = `<div class="wrap">
      <button class="advbtn" id="toadv" aria-label="Bytt til avansert stil med 3D-kropp">${I.cube}Avansert stil</button>
      <p class="date">${DAYS[wd][0].toUpperCase() + DAYS[wd].slice(1)} ${now.getDate()}. ${MONTHS[now.getMonth()]}</p>
      <h1 class="hello">${greet()}, ${who()}!</h1>
      ${P.people && !st.who ? `<div class="whobox"><b>Hvem trener på denne telefonen?</b><div class="sizes" role="group">${P.people.map(n => `<button data-who="${n}">${n}</button>`).join('')}</div></div>` : ''}
      <p class="ask">Hva vil du trene i dag?</p>
      ${todayCard}
      <div class="week">${week}</div>
      <p class="weekline">${[...new Set(plan().cycle.filter(x => x !== 'hvile'))].map(k => SESS[k].code + ' = ' + SESS[k].name).join(' · ')} · – = hvile.${n ? ` Du har trent ${n} gang${n > 1 ? 'er' : ''} denne uken.` : ''}</p>
      ${P.note ? `<div class="note level"><b>${P.note.title}</b>${P.note.text}</div>` : ''}
      ${P.greeting ? `<a class="hilsen" href="#hilsen"><img src="${P.greeting.poster}" alt=""><span class="pl">${I.play}</span><div><b>${P.greeting.title}</b><span>Trykk for å se videoen</span></div></a>` : ''}
      <h2 class="sec">Velg en kroppsdel</h2>
      <div class="bodybox">
        <div class="flip" role="group" aria-label="Vis kroppen"><button data-view="front" aria-pressed="true">Forfra</button><button data-view="back" aria-pressed="false">Bakfra</button></div>
        <div class="body2d" id="body2d" role="img" aria-label="Kropp. Trykk på en kroppsdel."></div>
        <p class="hint">Trykk på kroppen, eller velg under.</p>
      </div>
      <div class="areas">${AREAS.map(a => `<a class="area" href="#omrade-${a.id}" data-area="${a.id}"><b>${a.name}</b><span>${areaList(a.id).length} øvelse${areaList(a.id).length === 1 ? '' : 'r'}</span></a>`).join('')}</div>
      <div class="more">
        <a class="row" href="#okter"><span class="ic">${I.list}</span><div><b>Alle øktene</b><span>${[...new Set(plan().cycle.filter(x => x !== 'hvile'))].map(k => SESS[k].name).join(', ')}</span></div>${I.chev}</a>
        <a class="row" href="#fremgang"><span class="ic">${I.chart}</span><div><b>Min fremgang</b><span>Se hvor mye du har trent</span></div>${I.chev}</a>
        <a class="row" href="#om"><span class="ic">${I.info}</span><div><b>Slik trener du</b><span>Planen, hvor tungt, og når du skal øke</span></div>${I.chev}</a>
        <a class="row" href="#innstillinger"><span class="ic">${I.gear}</span><div><b>Innstillinger</b><span>Større tekst og 3D-visning</span></div>${I.chev}</a>
      </div>
      <p class="foot">${P.credit || ''}</p></div>`;
    body2d($('#body2d'), 'front');
    $('#toadv').onclick = () => api.setMode('avansert'); bindWho();
    $$('.flip button').forEach(b => b.onclick = () => { $$('.flip button').forEach(x => x.setAttribute('aria-pressed', x === b)); body2d($('#body2d'), b.dataset.view); });
  }
  const areaList = id => Object.keys(EX).filter(k => EX[k].areas.includes(id)).sort((a, b) => (EX[b].load[id] || 0) - (EX[a].load[id] || 0));

  // 2D body with tap-able areas (front/back renders from Blender + hit maps)
  const hitCache = {};
  function loadHit(view) {
    if (hitCache[view]) return hitCache[view];
    return hitCache[view] = new Promise(res => {
      const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0); try { res({ w: im.width, h: im.height, d: g.getImageData(0, 0, im.width, im.height).data }); } catch (e) { res(null); } };
      im.onerror = () => res(null); im.src = `img/hit-${view}.png`;
    });
  }
  function body2d(box, view) {
    const vis = ID_ORDER.filter(a => view === 'front' ? a !== 'sete' : a !== 'bryst');
    box.innerHTML = `<img src="img/body-${view}.webp" alt="">` + vis.map(a => `<img class="hl" data-hl="${a}" src="img/hl-${view}-${a}.webp" alt="">`).join('') + '<span class="tag"></span>';
    const tag = $('.tag', box);
    const at = async ev => {
      const hit = await loadHit(view); if (!hit) return null;
      const r = box.getBoundingClientRect();
      const x = Math.floor((ev.clientX - r.left) / r.width * hit.w), y = Math.floor((ev.clientY - r.top) / r.height * hit.h);
      // search a small neighbourhood so taps near an edge still count
      for (let rad = 0; rad <= 6; rad += 2) for (let dy = -rad; dy <= rad; dy += 2) for (let dx = -rad; dx <= rad; dx += 2) {
        const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= hit.w || yy >= hit.h) continue;
        const v = hit.d[(yy * hit.w + xx) * 4]; if (v) { const a = ID_ORDER[Math.round(v / 28) - 1]; if (a && vis.includes(a)) return a; }
      }
      return null;
    };
    const show = (a, ev) => {
      $$('.hl', box).forEach(h => h.classList.toggle('on', h.dataset.hl === a));
      if (a && ev) { const r = box.getBoundingClientRect(); tag.textContent = AREA[a].name; tag.style.left = (ev.clientX - r.left) + 'px'; tag.style.top = (ev.clientY - r.top - 36) + 'px'; tag.classList.add('on'); }
      else tag.classList.remove('on');
    };
    box.onpointermove = async ev => { if (ev.pointerType === 'mouse') show(await at(ev), ev); };
    box.onpointerleave = () => show(null);
    box.onclick = async ev => { const a = await at(ev); if (!a) return; show(a, ev); setTimeout(() => location.hash = 'omrade-' + a, 380); };
    $$('.area').forEach(b => { b.onpointerenter = () => $$('.hl', box).forEach(h => h.classList.toggle('on', h.dataset.hl === b.dataset.area)); b.onpointerleave = () => show(null); });
  }

  function vArea(id) {
    const a = AREA[id]; if (!a) return vHome();
    const view = ['rygg', 'sete', 'legger'].includes(id) ? 'back' : 'front';
    app.innerHTML = `<div class="wrap"><div class="bar">${backBtn()}</div>
      <div class="areahead"><div><h1>${a.name}</h1><p>${a.why}</p></div>
        <div class="mini"><img src="img/body-${view}.webp" alt=""><img src="img/hl-${view}-${id}.webp" alt=""></div></div>
      ${(() => {
        const all = areaList(id), best = all.filter(k => EX[k].load[id] >= 50), also = all.filter(k => EX[k].load[id] < 50);
        return (best.length ? `<h2 class="sec">Best for ${a.name.toLowerCase()}</h2><div class="list" style="margin-top:0">${best.map(k => exCard(k, id)).join('')}</div>` : '')
          + (also.length ? `<h2 class="sec">Trener også ${a.name.toLowerCase()}</h2><div class="list" style="margin-top:0">${also.map(k => exCard(k, id)).join('')}</div>` : '');
      })()}
      <p class="foot">Prosentene er omtrentlige: hvor stor del av arbeidet i øvelsen som gjøres av ${a.name.toLowerCase()}.</p></div>`;
  }

  function vExercise(id) {
    const e = EX[id]; if (!e) return vHome();
    const done = (st.done[today()] || []).includes(id);
    const from = sessionStorage.getItem('lt-from') || '#hjem';
    const rounds = e.timed ? `${e.sets}` : `${e.sets}`;
    const vlist = e.vids.length > 1 ? `<div class="vpick" role="group">${e.vids.map((v, i) => `<button data-v="${i}" aria-pressed="${i === 0}">${v.t || 'Video ' + (i + 1)}</button>`).join('')}</div>` : '';
    const media = e.vids.length
      ? `<div class="vtoggle flip" role="group"><button data-m="video" aria-pressed="true">Frikk viser</button><button data-m="tegning" aria-pressed="false">3D-animasjon</button></div>
         <div class="vbox"><video class="frikk" src="${e.vids[0].src}" poster="${e.vids[0].src.replace('.mp4', '.jpg')}" controls playsinline preload="metadata"></video>${vlist}</div><div class="fig" data-fig="${id}" hidden></div>`
      : `<div class="fig" data-fig="${id}"></div>`;
    app.innerHTML = `<div class="wrap"><div class="bar">${backBtn(from)}</div>
      <div class="stage">${media}</div>
      <h1 class="extitle">${e.name}</h1>
      <p class="kit">Du trenger: ${e.kit}</p>
      <div class="chips"><div class="chip"><small>RUNDER</small><b>${rounds}</b></div><div class="chip"><small>${e.timed ? 'HOLD' : 'GANGER'}</small><b>${e.reps.replace(' ganger', '')}</b></div><div class="chip"><small>PAUSE</small><b>${e.rest ? e.rest + ' sek' : '–'}</b></div></div>
      <ol class="steps">${e.steps.map(s => `<li><span>${s}</span></li>`).join('')}</ol>
      <div class="loads"><b>Hva øvelsen trener</b>${loadBars(id)}<small>Omtrentlig fordeling av arbeidet.</small></div>
      ${e.tip ? `<div class="note tip"><b>TIPS</b>${e.tip}</div>` : ''}
      ${e.careful ? `<div class="note"><b>TEKNIKK</b>${e.careful}</div>` : ''}
      <div class="donebar"><button class="btn ${done ? 'done' : 'teal'}" id="mark">${I.check}${done ? 'Gjort i dag' : 'Jeg har gjort denne'}</button></div></div>`;
    $('#mark').onclick = () => {
      const k = today(), arr = st.done[k] = st.done[k] || [];
      if (!arr.includes(id)) { arr.push(id); save(); toast('Supert! Markert som gjort.'); }
      $('#mark').className = 'btn done'; $('#mark').innerHTML = I.check + 'Gjort i dag';
    };
    $$('.vpick button').forEach(b => b.onclick = () => {
      $$('.vpick button').forEach(x => x.setAttribute('aria-pressed', x === b));
      const v = $('.vbox video'), src = e.vids[+b.dataset.v].src; v.src = src; v.poster = src.replace('.mp4', '.jpg'); v.play().catch(() => { });
    });
    $$('.vtoggle button').forEach(b => b.onclick = () => {
      $$('.vtoggle button').forEach(x => x.setAttribute('aria-pressed', x === b));
      const v = $('.stage .vbox'), f = $('.stage .fig'); const vid = b.dataset.m === 'video';
      v.hidden = !vid; f.hidden = vid; if (!vid) v.querySelector('video').pause(); const a = f.querySelector('video'); if (a) { vid ? a.pause() : a.play().catch(() => { }); }
    });
  }

  function vSessions() {
    app.innerHTML = `<div class="wrap"><div class="bar">${backBtn()}</div><h1 class="hello" style="font-size:1.9rem">Øktene</h1>
      <p class="ask">Plan: <b>${plan().name}</b>. ${plan().desc}${extras().length ? ` ${extras().map(k => SESS[k].name).join(' og ')} kan du ta som ekstra når du vil.` : ''}</p>
      <div class="slist">${[...new Set([...plan().cycle.filter(x => x !== 'hvile'), ...extras()])].map(k => [k, SESS[k]]).map(([k, s]) => `<a class="scard" href="#okt-${k}" style="text-decoration:none"><h3>${s.name}</h3><span class="t">${s.minutes} min</span><p>${s.sub} · ${s.list.map(x => EX[x].name).join(', ')}</p></a>`).join('')}</div></div>`;
  }
  function vSession(k) {
    const s = SESS[k]; if (!s) return vSessions();
    app.innerHTML = `<div class="wrap"><div class="bar">${backBtn('#okter')}</div>
      <h1 class="hello" style="font-size:1.9rem">${s.name}</h1><p class="ask">${s.sub} · ca. ${s.minutes} minutter. Start med 2–3 minutter oppvarming.</p>
      <a class="btn teal" href="#kjor-${k}" style="min-height:72px">${I.play}Start økten</a>
      <div class="list">${s.list.map(exCard).join('')}</div></div>`;
    sessionStorage.setItem('lt-from', '#okt-' + k);
  }

  function vAbout() {
    app.innerHTML = `<div class="wrap"><div class="bar">${backBtn()}</div><h1 class="hello" style="font-size:1.9rem">Slik trener du</h1>
      <p class="ask">Styrketrening er det beste du kan gjøre for å holde på musklene, balansen og spensten etter hvert som årene går.</p>
      ${P.tipsVideo ? `<div class="stage"><video class="frikk" src="${P.tipsVideo.video}" poster="${P.tipsVideo.poster}" controls playsinline preload="metadata"></video></div><p class="kit" style="margin-top:8px">Frikk forklarer hvor mange ganger og runder du skal gjøre.</p>` : ''}
      <div class="qa">${P.about.map(([q, a]) => `<div><b>${q}</b><p>${a}</p></div>`).join('')}</div></div>`;
  }

  function vGreeting() {
    app.innerHTML = `<div class="wrap"><div class="bar">${backBtn()}</div><h1 class="hello" style="font-size:1.9rem">${P.greeting.title}</h1>
      <p class="ask">Frikk forteller om det nye programmet. En gave fra Frikk og Karianne.</p>
      <div class="stage"><video class="frikk" src="${P.greeting.video}" poster="${P.greeting.poster}" controls playsinline preload="metadata" autoplay></video></div>
      ${P.greetingOld ? `<h2 class="sec">${P.greetingOld.title}</h2><p class="kit">Hilsenen fra i fjor, da det første programmet kom.</p><div class="stage"><video class="frikk" src="${P.greetingOld.video}" poster="${P.greetingOld.poster}" controls playsinline preload="none"></video></div>` : ''}</div>`;
  }
  // the app can be shared by several people: each phone remembers who trains on it
  const who = () => (P.people && st.who) || P.name;
  function bindWho() { $$('[data-who]').forEach(b => b.onclick = () => { st.who = b.dataset.who; save(); route(); }); }
  function vSettings() {
    app.innerHTML = `<div class="wrap"><div class="bar">${backBtn()}</div><h1 class="hello" style="font-size:1.9rem">Innstillinger</h1>
      <h2 class="sec">Tekststørrelse</h2>
      <div class="sizes" role="group">${[['normal', 'Normal'], ['stor', 'Stor'], ['ekstra', 'Ekstra stor']].map(([v, l]) => `<button data-size="${v}" aria-pressed="${st.size === v}">${l}</button>`).join('')}</div>
      ${P.people ? `<h2 class="sec">Hvem trener på denne telefonen?</h2><div class="sizes" role="group">${P.people.map(n => `<button data-who="${n}" aria-pressed="${st.who === n}">${n}</button>`).join('')}</div>` : ''}
      <h2 class="sec">${P.planLabel || 'Treningsplan'}</h2>
      <div class="more" style="margin-top:0">${Object.entries(P.plans).map(([k, p]) => `<button class="row" data-plan="${k}"><span class="ic">${I.list}</span><div><b>${p.name}${p.tag ? ' (' + p.tag.toLowerCase() + ')' : ''}${plan() === p ? ' ✓' : ''}</b><span>${p.desc}</span></div></button>`).join('')}</div>
      <h2 class="sec">Visning</h2>
      <div class="more" style="margin-top:0">
        <button class="row" data-mode="enkel"><span class="ic">${I.list}</span><div><b>Enkel visning</b><span>Stor tekst og store knapper${st.mode === 'enkel' ? ' (i bruk)' : ''}</span></div></button>
        <button class="row" data-mode="avansert"><span class="ic">${I.cube}</span><div><b>3D-visning</b><span>Hologram-kropp du kan snurre${st.mode === 'avansert' ? ' (i bruk)' : ''}</span></div></button>
      </div>
      <h2 class="sec">Legg appen på hjem-skjermen</h2>
      <div class="qa"><div><b>iPhone</b><p>Trykk på del-knappen nederst i Safari, og velg «Legg til på Hjem-skjerm».</p></div></div></div>`;
    $$('.sizes button').forEach(b => b.onclick = () => { st.size = b.dataset.size; save(); applySize(); vSettings(); });
    bindWho();
    $$('[data-plan]').forEach(b => b.onclick = () => { st.plan = b.dataset.plan; save(); toast('Planen er endret til ' + P.plans[st.plan].name.toLowerCase() + '.'); vSettings(); });
    $$('[data-mode]').forEach(b => b.onclick = () => { setMode(b.dataset.mode); location.hash = 'hjem'; });
  }

  function vProgress() {
    const m = monday(); const weeks = 12; let cells = '';
    const start = new Date(m); start.setDate(m.getDate() - (weeks - 1) * 7);
    for (let w = 0; w < weeks; w++) for (let i = 0; i < 7; i++) {
      const d = new Date(start); d.setDate(start.getDate() + w * 7 + i);
      const l = st.log.filter(x => x.d === dkey(d)), fut = d > new Date();
      const lvl = !l.length ? 0 : l.some(x => x.s !== 'balanse') ? 2 : 1;
      cells += `<i class="c${lvl}${fut ? ' f' : ''}" style="grid-column:${w + 1};grid-row:${i + 1}" title="${d.getDate()}. ${MONTHS[d.getMonth()]}"></i>`;
    }
    const total = st.log.length, strength = st.log.filter(l => l.s !== 'balanse').length;
    const recent = [...st.log].reverse().slice(0, 12);
    app.innerHTML = `<div class="wrap"><div class="bar">${backBtn()}</div><h1 class="hello" style="font-size:1.9rem">Min fremgang</h1>
      <div class="chips" style="margin-top:16px"><div class="chip"><small>DENNE UKEN</small><b>${weekCount()}</b></div><div class="chip"><small>STYRKE</small><b>${strength}</b></div><div class="chip"><small>ALLE</small><b>${total}</b></div></div>
      <h2 class="sec">Siste 12 uker</h2>
      <div class="heat">${cells}</div>
      <p class="weekline" style="margin-top:8px">Mørk grønn = styrke · lys grønn = balanse</p>
      <h2 class="sec">Siste økter</h2>
      <div class="qa">${recent.length ? recent.map(l => { const d = new Date(l.d + 'T12:00'); return `<div><b>${SESS[l.s] ? SESS[l.s].name : 'Økt'}</b><p>${DAYS[d.getDay()]} ${d.getDate()}. ${MONTHS[d.getMonth()]} · ${l.n} øvelser${l.min ? ' · ' + l.min + ' min' : ''}</p></div>`; }).join('') : '<div><p>Ingen økter ennå. Den første er den viktigste!</p></div>'}</div></div>`;
  }

  /* ---------- guided session ---------- */
  let run = null, wake = null, tick = 0;
  const beep = () => {
    try { const a = new (window.AudioContext || window.webkitAudioContext)(); const o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; g.gain.setValueAtTime(.0001, a.currentTime); g.gain.exponentialRampToValueAtTime(.25, a.currentTime + .02); g.gain.exponentialRampToValueAtTime(.0001, a.currentTime + .5); o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + .55); } catch (e) { }
    try { navigator.vibrate && navigator.vibrate([200, 80, 200]); } catch (e) { }
  };
  function startRun(k) {
    const s = SESS[k]; if (!s) return;
    run = { k, s, i: -1, set: 1, t0: Date.now(), doneEx: [] };
    try { navigator.wakeLock && navigator.wakeLock.request('screen').then(w => wake = w).catch(() => { }); } catch (e) { }
    document.body.style.overflow = 'hidden';
    runWarm();
  }
  function closeRun() {
    clearInterval(tick); stopFigs(); run = null; document.body.style.overflow = '';
    try { wake && wake.release(); } catch (e) { } wake = null;
    const r = $('.run'); if (r) r.remove();
  }
  function shell(inner, progK) {
    stopFigs();
    let r = $('.run'); if (!r) { r = document.createElement('div'); r.className = 'run'; document.body.appendChild(r); }
    const n = run.s.list.length, pct = Math.max(0, Math.min(1, progK)) * 100;
    r.innerHTML = `<div class="top"><button class="iconbtn" id="rx" aria-label="Avslutt økten">${I.x}</button>
      <div class="prog"><small>${run.s.name} · ${run.i < 0 ? 'Oppvarming' : run.i >= n ? 'Ferdig' : `Øvelse ${run.i + 1} av ${n}`}</small><div><i style="width:${pct}%"></i></div></div></div>
      <div class="body">${inner}</div>`;
    r.scrollTop = 0;
    $('#rx').onclick = askQuit;
    mountFigs(r);
    return r;
  }
  function askQuit() {
    if (run && run.i >= run.s.list.length) { history.back(); return; }
    const b = $('.run .body'); const keep = b.innerHTML;
    clearInterval(tick);
    b.innerHTML = `<div class="cheer"><h2>Vil du avslutte økten?</h2><p>Det du har gjort så langt, blir lagret.</p></div>
      <div class="act"><button class="btn big teal" id="q-no">Nei, fortsett</button><button class="btn big ghost" id="q-yes">Ja, avslutt</button></div>`;
    $('#q-no').onclick = () => { b.innerHTML = keep; rebind(); };
    $('#q-yes').onclick = () => { if (run && run.doneEx.length) logRun(); history.back(); };
    const rebind = () => { // simplest: re-render current step
      if (run.i < 0) runWarm(); else if (run.resting) runRest(run.resting); else runEx();
    };
  }
  function runWarm() {
    const e = EX[P.warmup];
    shell(`<div class="fig" data-fig="${P.warmup}"></div><h2>Oppvarming</h2>
      <div class="what"><span class="big">2–3 minutter</span></div>
      <p style="margin:0;font-size:1.08rem">${e.steps.join(' ')}</p>
      <div class="act"><button class="btn big teal" id="w-go">${I.play}Start oppvarming</button><button class="btn ghost" id="w-skip">Hopp over oppvarmingen</button></div>`, 0);
    $('#w-go').onclick = () => countdown(150, 'Oppvarming', () => next(), 'Ferdig med oppvarmingen');
    $('#w-skip').onclick = next;
  }
  function next() { run.i++; run.set = 1; run.resting = null; if (run.i >= run.s.list.length) return runEnd(); runEx(); }
  function runEx() {
    const id = run.s.list[run.i], e = EX[id];
    const timed = e.timed;
    shell(`<div class="fig" data-fig="${id}"></div><h2>${e.name}</h2>
      <div class="what"><span class="big">Runde ${run.set} av ${e.sets}</span><span>${e.reps}</span></div>
      <details><summary>Slik gjør du</summary>${e.vids.length ? `<video class="frikk" src="${e.vids[0].src}" poster="${e.vids[0].src.replace('.mp4', '.jpg')}" controls playsinline preload="none" style="margin:2px 0 12px"></video>` : ''}<ol class="steps" style="margin:4px 0 14px">${e.steps.map(s => `<li><span>${s}</span></li>`).join('')}</ol>${e.careful ? `<div class="note"><b>TEKNIKK</b>${e.careful}</div>` : ''}</details>
      <div class="act">${timed ? `<button class="btn big teal" id="r-go">${I.play}Start ${timed} sekunder</button>` : `<button class="btn big teal" id="r-done">${I.check}Ferdig med runden</button>`}
      <button class="btn ghost" id="r-skip">Hopp over øvelsen</button></div>`, (run.i + (run.set - 1) / e.sets) / run.s.list.length);
    if (timed) $('#r-go').onclick = () => countdown(timed, e.name, setDone, 'Ferdig');
    else $('#r-done').onclick = setDone;
    $('#r-skip').onclick = next;
  }
  function setDone() {
    const id = run.s.list[run.i], e = EX[id];
    if (!run.doneEx.includes(id)) run.doneEx.push(id);
    const last = run.set >= e.sets, lastEx = run.i >= run.s.list.length - 1;
    if (last && lastEx) return next();
    run.resting = { sec: e.rest || 45, after: last ? 'next' : 'set' };
    runRest(run.resting);
  }
  function runRest(r) {
    const nid = r.after === 'next' ? run.s.list[run.i + 1] : run.s.list[run.i], ne = EX[nid];
    const n = run.s.list.length;
    const inner = `<h2 style="text-align:center;margin-top:8px">Pause</h2><div class="ring"><svg viewBox="0 0 120 120"><circle class="bgc" cx="60" cy="60" r="52"/><circle class="fgc" id="fg" cx="60" cy="60" r="52" stroke-dasharray="326.7" stroke-dashoffset="0"/></svg><div class="num"><div><b id="cn">${r.sec}</b><small>sekunder</small></div></div></div>
      <div class="next"><div class="fig" data-fig="${nid}" data-still></div><div><small>${r.after === 'next' ? 'NESTE ØVELSE' : 'NESTE RUNDE'}</small><b>${ne.name}</b>${r.after === 'set' ? `<small>Runde ${run.set + 1} av ${ne.sets}</small>` : ''}</div></div>
      <div class="act"><button class="btn big teal" id="p-skip">Jeg er klar</button><button class="btn ghost" id="p-more">+15 sekunder</button></div>`;
    shell(inner, (run.i + (r.after === 'next' ? 1 : run.set / ne.sets)) / n);
    let left = r.sec, total = r.sec;
    const fg = $('#fg'), cn = $('#cn');
    const draw = () => { cn.textContent = Math.max(0, Math.ceil(left)); fg.setAttribute('stroke-dashoffset', 326.7 * (1 - left / total)); };
    const go = () => { clearInterval(tick); if (r.after === 'next') next(); else { run.set++; run.resting = null; runEx(); } };
    clearInterval(tick); draw();
    tick = setInterval(() => { left -= .25; draw(); if (left <= 0) { beep(); go(); } }, 250);
    $('#p-skip').onclick = go;
    $('#p-more').onclick = () => { left += 15; total = Math.max(total, left); draw(); };
  }
  function countdown(sec, title, done, label) {
    const body = $('.run .body');
    const fig = $('.run .fig') ? $('.run .fig').outerHTML : '';
    stopFigs();
    body.innerHTML = `${fig}<h2 style="text-align:center">${title}</h2><div class="ring" style="width:min(200px,50vw)"><svg viewBox="0 0 120 120"><circle class="bgc" cx="60" cy="60" r="52"/><circle class="fgc" id="fg" cx="60" cy="60" r="52" stroke-dasharray="326.7" stroke-dashoffset="0"/></svg><div class="num"><div><b id="cn">${sec}</b><small>sekunder</small></div></div></div>
      <div class="act"><button class="btn big teal" id="c-done">${I.check}${label}</button></div>`;
    mountFigs(body);
    let left = sec; const fg = $('#fg'), cn = $('#cn');
    clearInterval(tick);
    tick = setInterval(() => { left -= .25; cn.textContent = Math.max(0, Math.ceil(left)); fg.setAttribute('stroke-dashoffset', 326.7 * (1 - left / sec)); if (left <= 0) { clearInterval(tick); beep(); done(); } }, 250);
    $('#c-done').onclick = () => { clearInterval(tick); done(); };
  }
  function logRun() {
    const min = Math.max(1, Math.round((Date.now() - run.t0) / 60000));
    st.log.push({ d: today(), s: run.k, n: run.doneEx.length, min });
    const arr = st.done[today()] = st.done[today()] || [];
    run.doneEx.forEach(x => { if (!arr.includes(x)) arr.push(x); });
    save();
  }
  function runEnd() {
    logRun();
    const min = st.log[st.log.length - 1].min, n = weekCount();
    shell(`<div class="cheer"><div class="big">🎉</div><h2>Bra jobbet, ${who()}!</h2>
      <p>Du fullførte ${run.s.name} på ${min} minutt${min > 1 ? 'er' : ''}.${run.k !== 'balanse' ? ` Det er økt nummer ${n} denne uken.` : ''}</p></div>
      <div class="act"><button class="btn big teal" id="e-home">Tilbake til start</button></div>`, 1);
    beep();
    $('#e-home').onclick = () => history.back();
  }

  /* ---------- toast ---------- */
  let tt;
  function toast(msg) { let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); } t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200); }

  /* ---------- mode / size ---------- */
  function applySize() { document.documentElement.dataset.size = st.size === 'normal' ? '' : st.size; }
  function setMode(m) { st.mode = m; save(); document.documentElement.classList.toggle('adv', m === 'avansert'); }

  /* ---------- router ---------- */
  function route() {
    let h = location.hash.slice(1) || 'hjem'; try { h = decodeURIComponent(h); } catch (e) { }
    if (!h.startsWith('kjor-') && run) closeRun();
    if (h.startsWith('kjor-')) { if (!run) { if (!$('#app').innerHTML) vHome(); startRun(h.slice(5)); } return; }
    stopFigs(); window.Adv && window.Adv.unmount && window.Adv.unmount();
    if (h !== 'hjem' && !h.startsWith('ovelse-')) sessionStorage.setItem('lt-from', '#' + h);
    if (h === 'hjem') { sessionStorage.setItem('lt-from', '#hjem'); if (st.mode === 'avansert') return advHome(); vHome(); }
    else if (h.startsWith('omrade-')) vArea(h.slice(7));
    else if (h.startsWith('ovelse-')) vExercise(h.slice(7));
    else if (h === 'okter') vSessions();
    else if (h.startsWith('okt-')) vSession(h.slice(4));
    else if (h === 'om') vAbout();
    else if (h === 'innstillinger') vSettings();
    else if (h === 'fremgang') vProgress();
    else if (h === 'hilsen' && P.greeting) vGreeting();
    else vHome();
    mountFigs(); window.scrollTo(0, 0);
  }
  function advHome() {
    app.innerHTML = '<div id="adv"></div>';
    import('./body3d.js').then(m => m.mount($('#adv'), api)).catch(err => { console.error(err); setMode('enkel'); vHome(); mountFigs(); toast('3D-visningen virker ikke på denne enheten.'); });
  }
  // what the 3D view may use
  const api = { P, EX, AREAS, st, who: () => who(), exCard, mountFigs, stopFigs, weekCount, suggestion, greet, I, setMode: m => { setMode(m); route(); } };
  window.App = api;

  document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) { e.preventDefault(); const to = b.dataset.go; if (history.length > 1 && sessionStorage.getItem('lt-nav')) history.back(); else location.hash = to; } });
  addEventListener('hashchange', () => { sessionStorage.setItem('lt-nav', '1'); route(); });
  applySize(); setMode(st.mode);
  route();

  // offline + home-screen support
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
})();
