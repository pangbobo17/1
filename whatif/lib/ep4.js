// ===== ep4.js: EP4 "What If You Could See Every Sound?" shared art =====
// Shape rules (whole episode): LOUD = BIG, HIGH = SHARP, LOW = ROUND; a shape lasts as long as its sound.
// All shapes have the series' thick ink outline. Everything that spans shots must be timed off lines (t - at(key)).

// ---------- people ----------
STY.guy = { shirt: '#6c8ebf', shirt2: '#55739f', hair: 'neat', hairC: '#4a3020', shoe: '#2b2b2b' };
STY.pLaugh = { shirt: '#e76f9a', shirt2: '#c9547e', hair: 'curly', hairC: '#2b1d14', band: '#ffd23f', shoe: '#fff' };
STY.pLaptop = { shirt: '#4ecdc4', shirt2: '#36a9a1', hair: 'cap', hairC: '#2f3e66', hairC2: '#24304f', shoe: '#2b2b2b' };
STY.pSip = { shirt: '#f3c26b', shirt2: '#d9a54c', hair: 'bob', hairC: '#3b2a20', glasses: true, shoe: '#fff' };
STY.pScroll = { shirt: '#9b84cc', shirt2: '#7d67b0', hair: 'bun', hairC: '#1b1a2a', shoe: '#ff9fb6' };
const PP = (style, t, x, inch, extra = {}) => person(Object.assign({ x, y: GROUND, h: inch * PX_PER_IN }, STY[style], extra), t);

// ---------- café (world coords; usable x -600..1500) ----------
const CAF = { counterX: 700, counterTop: 430, baristaX: 980, machineX: 1190, nozzle: [1108, 404], ledgeY: 494, spoon: [712, 426] };
function cafe4(t) {
  let s = `<rect x="-700" y="-300" width="2400" height="1000" fill="#f3e4cf"/>`;
  for (let x = -700; x < 1700; x += 64) s += `<rect x="${x}" y="-300" width="30" height="1000" fill="#efdcc3" opacity=".6"/>`;
  s += `<rect x="-700" y="372" width="2400" height="230" fill="#b9805a"/><rect x="-700" y="364" width="2400" height="12" rx="4" fill="#d29a6c"/>`;
  for (let x = -700; x < 1700; x += 46) s += `<path d="M${x},376 V600" stroke="#a46d4a" stroke-width="3"/>`;
  // window onto the street
  s += cafeWindow(t, '');
  // shelf + plants on the left wall
  s += `<rect x="-560" y="190" width="420" height="14" rx="5" fill="#a46d4a"/>`;
  [[-520, '#e0794f'], [-430, '#4ecdc4'], [-330, '#ffd23f'], [-230, '#e0794f']].forEach(([x, c], i) => { s += `<rect x="${x - 18}" y="150" width="36" height="40" rx="6" fill="${c}"/><circle cx="${x}" cy="${138 - (i % 2) * 6}" r="${20 + (i % 2) * 6}" fill="#5dbb63"/><circle cx="${x - 12}" cy="${150}" r="12" fill="#4fa956"/>`; });
  s += `<g transform="translate(-380,250)"><rect x="-70" y="0" width="140" height="96" rx="8" fill="#2b2f45"/><rect x="-62" y="8" width="124" height="80" rx="5" fill="#ffd23f"/>${label(0, 42, 'GOOD', 22, 700, '#1b1a2a')}${label(0, 70, 'MORNING', 18, 700, '#1b1a2a')}</g>`;
  // menu board
  s += `<rect x="760" y="70" width="500" height="190" rx="12" fill="#1f2a26" stroke="#c49a6c" stroke-width="10"/>` + label(1010, 118, 'MENU', 32, 700, '#fff');
  s += label(800, 166, 'Espresso ...... 3', 22, 500, '#e9e3d6', 'start') + label(800, 200, 'Latte ........... 5', 22, 500, '#e9e3d6', 'start') + label(800, 234, 'Cold brew ..... 6', 22, 500, '#e9e3d6', 'start');
  s += `<path d="M1090,160 q20,-26 40,0 q20,26 40,0" stroke="#ffd23f" stroke-width="4" fill="none"/>${label(1130, 218, 'TODAY', 20, 700, '#ff7fb0')}`;
  // pendant lamps
  for (const x of [300, 1020, -260]) s += `<path d="M${x},-300 V40" stroke="#3a3550" stroke-width="3"/><circle cx="${x}" cy="90" r="120" fill="url(#lamp)" opacity=".55"/><path d="M${x - 34},70 Q${x},20 ${x + 34},70Z" fill="#2f5d50"/><ellipse cx="${x}" cy="71" rx="12" ry="4" fill="#fff4c4"/>`;
  // back shelf behind the counter (cups)
  s += `<rect x="740" y="300" width="300" height="10" rx="4" fill="#a46d4a"/>`;
  for (let i = 0; i < 7; i++) s += `<path d="M${758 + i * 40},300 l4,-26 h20 l4,26Z" fill="${['#fff', '#ff7a3d', '#4ecdc4'][i % 3]}" stroke="#1b1a2a" stroke-width="1.5"/>`;
  s += `<rect x="-700" y="600" width="2400" height="420" fill="#8a5a3c"/>`;
  for (let x = -700; x < 1700; x += 120) s += `<path d="M${x},600 l-60,420" stroke="#7a4e33" stroke-width="3"/>`;
  return s;
}
// window bar (patrons stand behind it, it hides their legs)
const ledgeFront = () => `<rect x="-520" y="${CAF.ledgeY}" width="880" height="16" rx="6" fill="#d29a6c"/><rect x="-505" y="${CAF.ledgeY + 16}" width="850" height="${600 - CAF.ledgeY - 16}" fill="#a46d4a"/><path d="M-505,${CAF.ledgeY + 50} H345" stroke="#8c5a3a" stroke-width="3"/>`;
const laptop = (x) => `<g transform="translate(${x},${CAF.ledgeY})"><path d="M-30,0 L-24,-40 L24,-40 L30,0Z" fill="#c0c7cf" stroke="#1b1a2a" stroke-width="2"/><circle cx="0" cy="-20" r="5" fill="#fff"/></g>`;
// counter front + espresso machine (drawn over the barista)
function counterFront(t, o = {}) {
  const c = CAF;
  let s = `<rect x="${c.counterX}" y="${c.counterTop + 18}" width="900" height="${600 - c.counterTop - 18}" fill="#2f5d50"/><rect x="${c.counterX - 12}" y="${c.counterTop}" width="920" height="20" rx="6" fill="#d29a6c"/>`;
  for (let x = c.counterX + 30; x < c.counterX + 900; x += 70) s += `<rect x="${x}" y="${c.counterTop + 40}" width="50" height="${110}" rx="6" fill="#36695a"/>`;
  // espresso machine
  const mx = c.machineX;
  s += `<rect x="${mx - 90}" y="${c.counterTop - 128}" width="180" height="128" rx="14" fill="#c0c7cf" stroke="#1b1a2a" stroke-width="3"/><rect x="${mx - 90}" y="${c.counterTop - 128}" width="180" height="30" rx="12" fill="#e0794f"/>`;
  s += `<rect x="${mx - 60}" y="${c.counterTop - 60}" width="40" height="18" rx="5" fill="#2b2f45"/><rect x="${mx + 20}" y="${c.counterTop - 60}" width="40" height="18" rx="5" fill="#2b2f45"/>`;
  s += `<circle cx="${mx - 40}" cy="${c.counterTop - 82}" r="9" fill="#fff" stroke="#1b1a2a" stroke-width="2"/><path d="M${mx - 40},${c.counterTop - 82} l${Math.sin(t * 3) * 6},-5" stroke="#ff3b5c" stroke-width="2"/>`;
  s += `<path d="M${mx - 90},${c.counterTop - 40} L${c.nozzle[0]},${c.nozzle[1] - 6}" stroke="#8f99a5" stroke-width="7" stroke-linecap="round"/>`;
  // cups + napkins
  s += `<rect x="${mx + 110}" y="${c.counterTop - 36}" width="26" height="36" rx="5" fill="#fff" stroke="#1b1a2a" stroke-width="2"/><rect x="${mx + 140}" y="${c.counterTop - 30}" width="26" height="30" rx="5" fill="#ff7a3d" stroke="#1b1a2a" stroke-width="2"/>`;
  s += `<rect x="${c.counterX + 30}" y="${c.counterTop - 22}" width="50" height="22" rx="4" fill="#fff8ec" stroke="#1b1a2a" stroke-width="1.5"/>`;
  return s;
}
// little steam puffs (ordinary steam, not a sound shape)
function steam(x, y, t, n = 3, a = .5) { let s = ''; for (let i = 0; i < n; i++) { const k = ((t * .8 + i / n) % 1); s += `<circle cx="${x + Math.sin(k * 6 + i) * 8}" cy="${y - k * 70}" r="${6 + k * 14}" fill="#fff" opacity="${a * (1 - k)}"/>`; } return s; }
// the spoon: lies on the counter, slides off on the knock, falls, bounces once
const SPOON = `<g><ellipse cx="-14" cy="0" rx="8" ry="5" fill="#dfe5eb" stroke="#1b1a2a" stroke-width="1.6"/><path d="M-6,0 L18,-1" stroke="#dfe5eb" stroke-width="4" stroke-linecap="round"/><path d="M-6,0 L18,-1" stroke="#1b1a2a" stroke-width="1" fill="none" opacity=".4"/></g>`;
function spoonAt(t, tKnock, tHit, tGrab) {
  const [sx, sy] = CAF.spoon, fx = sx + 22, fy = 590;
  if (tGrab != null && t > tGrab) return '';
  let x = sx, y = sy, r = 0;
  if (t > tKnock) {
    if (t < tKnock + .15) { const k = seg(t, tKnock, tKnock + .15); x = sx + k * 14; r = k * 30; }
    else if (t < tHit) { const k = seg(t, tKnock + .15, tHit); x = lerp(sx + 14, fx, k); y = lerp(sy, fy, k * k); r = 30 + k * 400; }
    else { const k = t - tHit; const b = k < .35 ? Math.sin(k / .35 * Math.PI) * 18 : 0; x = fx + Math.min(k, .35) * 30; y = fy - b; r = 430 + Math.min(k, .35) * 300; }
  }
  return `<g transform="translate(${x},${y}) rotate(${r}) scale(1.7)">${SPOON}</g>`;
}

// ---------- sound shapes ----------
const SK = { ink: '#1b1a2a' };
// onomatopoeia inside a shape: white with a dark outline (readable on any background), shrunk to fit maxW
function sLab(x, y, txt, maxW, fs0, rot = 0) {
  const s = String(txt), fs = Math.min(fs0, maxW / (Math.max(1, s.length) * .64));
  return `<text x="${x}" y="${(y + fs * .36).toFixed(1)}" ${F} font-weight="700" font-size="${fs.toFixed(1)}" text-anchor="middle" fill="#fff" stroke="${SK.ink}" stroke-width="${(fs * .2).toFixed(1)}" stroke-linejoin="round" paint-order="stroke"${rot ? ` transform="rotate(${rot})"` : ''}>${esc(s)}</text>`;
}
function sndStar(x, y, r, t, o = {}) {
  const n = o.n || 6, a = o.a == null ? 1 : o.a; if (a <= 0 || r <= 0) return '';
  const rot = (o.rot || 0) + t * (o.spin || 25);
  let d = '';
  for (let i = 0; i < n * 2; i++) { const ang = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? r * (o.inner || .42) : r; d += (i ? 'L' : 'M') + (Math.cos(ang) * rr).toFixed(1) + ',' + (Math.sin(ang) * rr).toFixed(1); }
  const [sx, sy] = o.sq || [1, 1];
  const lab = o.label ? `<g transform="rotate(${-rot})">${sLab(0, 0, o.label, r * (o.inner || .42) * 2.4, r * .5)}</g>` : '';
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sx},${sy})" opacity="${a}"><path d="${d}Z" fill="${o.fill || '#e9eef6'}" stroke="${SK.ink}" stroke-width="${Math.max(2, r * .07)}" stroke-linejoin="round"/><path d="${d}Z" fill="#fff" opacity=".35" transform="scale(.55) translate(${-r * .2},${-r * .25})"/>${lab || `<circle cx="${-r * .18}" cy="${-r * .22}" r="${r * .1}" fill="#fff"/>`}</g>`;
}
function sndBubble(x, y, r, t, o = {}) {
  const a = o.a == null ? 1 : o.a; if (a <= 0 || r <= 0) return '';
  const [sx, sy] = o.sq || [1, 1];
  return `<g transform="translate(${x},${y}) scale(${sx},${sy})" opacity="${a}"><circle r="${r}" fill="${o.fill || '#ffc9de'}" stroke="${SK.ink}" stroke-width="${Math.max(2, r * .09)}"/><ellipse cx="${-r * .35}" cy="${-r * .38}" rx="${r * .28}" ry="${r * .17}" fill="#fff" opacity=".8" transform="rotate(-30 ${-r * .35} ${-r * .38})"/>${o.label ? sLab(0, 0, o.label, r * 1.6, r * .8) : ''}</g>`;
}
function sndCloud(x, y, r, t, o = {}) {
  const a = o.a == null ? 1 : o.a; if (a <= 0 || r <= 0) return '';
  let d = ''; const n = 22;
  for (let i = 0; i < n * 2; i++) { const ang = i / (n * 2) * Math.PI * 2 + (o.rot || 0), j = 1 + .12 * Math.sin(t * 9 + i * 1.7), rr = (i % 2 ? r * .82 : r * 1.12) * j * (1 + .08 * Math.sin(i * 2.3)); d += (i ? 'L' : 'M') + (Math.cos(ang) * rr * 1.35).toFixed(1) + ',' + (Math.sin(ang) * rr * .85).toFixed(1); }
  return `<g transform="translate(${x},${y})" opacity="${a}"><path d="${d}Z" fill="${o.fill || '#d6d9ea'}" stroke="${SK.ink}" stroke-width="${Math.max(2, r * .05)}" stroke-linejoin="round"/><ellipse cx="${-r * .2}" cy="${-r * .15}" rx="${r * .6}" ry="${r * .35}" fill="#fff" opacity=".45"/>${o.label ? sLab(0, 0, o.label, r * 2.4, r * .45) : ''}</g>`;
}
function sndNeedle(x, y, len, ang, o = {}) {
  const a = o.a == null ? 1 : o.a; if (a <= 0) return ''; const w = Math.max(2.4, len * .09);
  return `<g transform="translate(${x},${y}) rotate(${ang})" opacity="${a}"><path d="M${-len / 2},0 L0,${-w} L${len / 2},0 L0,${w}Z" fill="${o.fill || '#eaf7ff'}" stroke="${SK.ink}" stroke-width="1.6" stroke-linejoin="round"/></g>`;
}
function sndBlob(x, y, r, t, o = {}) {
  const a = o.a == null ? 1 : o.a; if (a <= 0 || r <= 0) return '';
  let d = ''; const n = 14;
  for (let i = 0; i <= n; i++) { const ang = i / n * Math.PI * 2, rr = r * (1 + .07 * Math.sin(t * 2.2 + i * 1.9 + (o.seed || 0))); d += (i ? 'L' : 'M') + (Math.cos(ang) * rr).toFixed(1) + ',' + (Math.sin(ang) * rr * (o.flat || 1)).toFixed(1); }
  return `<g transform="translate(${x},${y})" opacity="${a}"><path d="${d}Z" fill="${o.fill || '#8fb3ff'}" stroke="${SK.ink}" stroke-width="${Math.max(2, r * .04)}" stroke-linejoin="round"/><ellipse cx="${-r * .3}" cy="${-r * .35 * (o.flat || 1)}" rx="${r * .3}" ry="${r * .16}" fill="#fff" opacity=".5"/></g>`;
}
function sndTri(x, y, r, rot, o = {}) {
  const a = o.a == null ? 1 : o.a; if (a <= 0) return '';
  return `<g transform="translate(${x},${y}) rotate(${rot})" opacity="${a}"><path d="M0,${-r} L${r * .9},${r * .6} L${-r * .9},${r * .6}Z" fill="${o.fill || '#ffd23f'}" stroke="${SK.ink}" stroke-width="2.4" stroke-linejoin="round"/></g>`;
}
function sndSlab(x, y, w, h, o = {}) {
  const a = o.a == null ? 1 : o.a; if (a <= 0) return '';
  return `<g transform="translate(${x},${y}) rotate(${o.rot || 0})" opacity="${a}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h * .3}" fill="${o.fill || '#b8bfcc'}" stroke="${SK.ink}" stroke-width="2.6"/></g>`;
}
function sndRibbon(x0, y0, len, t, o = {}) {
  const a = o.a == null ? 1 : o.a; if (a <= 0) return '';
  let d = `M${x0},${y0}`; for (let i = 1; i <= 24; i++) { const k = i / 24; d += ` L${x0 + k * len},${y0 + Math.sin(k * 9 - t * 6) * 26 * (o.amp || 1) - k * (o.rise || 60)}`; }
  return `<g opacity="${a}"><path d="${d}" stroke="${SK.ink}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${o.fill || '#ff7fb0'}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
}
function sndWord(x, y, word, t, o = {}) {
  const a = o.a == null ? 1 : o.a; if (a <= 0) return '';
  const fs = o.fs || 15, w = Math.max(fs * 1.7, word.length * fs * .62 + fs * 1.1), h = fs * 1.75;
  const [sx, sy] = o.sq || [1, 1];
  return `<g transform="translate(${x},${y}) scale(${sx * (o.k == null ? 1 : o.k)},${sy * (o.k == null ? 1 : o.k)})" opacity="${a}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${o.fill || '#ffc9de'}" stroke="${SK.ink}" stroke-width="2.4"/><ellipse cx="${-w * .28}" cy="${-h * .22}" rx="${w * .14}" ry="${h * .12}" fill="#fff" opacity=".75"/><text x="0" y="${fs * .36}" ${F} font-weight="700" font-size="${fs}" text-anchor="middle" fill="${o.ink || SK.ink}">${esc(word)}</text></g>`;
}
// the Saturday-night shape: never sharp, never round, edges always changing
function sndMorph(x, y, r, t, o = {}) {
  const a = o.a == null ? 1 : o.a; if (a <= 0 || r <= 0) return '';
  let d = ''; const n = 16;
  for (let i = 0; i <= n; i++) { const ang = i / n * Math.PI * 2, sp = .5 + .5 * Math.sin(t * .9 + i * 2.4), rr = r * (1 + .22 * Math.sin(t * 1.7 + i * 1.3) + .14 * Math.sin(t * 2.9 + i * 2.1) + (i % 2 ? -.18 : .18) * sp); d += (i ? 'L' : 'M') + (Math.cos(ang) * rr).toFixed(1) + ',' + (Math.sin(ang) * rr).toFixed(1); }
  return `<g transform="translate(${x},${y}) rotate(${t * 12})" opacity="${a}"><circle r="${r * 1.7}" fill="#c9b8ff" opacity=".25" filter="url(#blur6)"/><path d="${d}Z" fill="#b9a3e3" stroke="${SK.ink}" stroke-width="${Math.max(2, r * .05)}" stroke-linejoin="round"/><path d="${d}Z" fill="#efe8ff" opacity=".45" transform="scale(.55)"/></g>`;
}

// ---------- SOUND TAG (core prop): pill with a speaker icon; values are locked per script table ----------
// parts: list of strings shown so far, e.g. ['70 dB', '6,000 Hz']; z keeps it a constant size on screen
function soundTag(x, y, parts, k, z = 1, o = {}) {
  if (k <= 0) return '';
  const txt = parts.filter(Boolean).join('  ·  ') || ' ';
  const fs = o.fs || 28, w = Math.max(58, txt.length * fs * .56) + 58, hh = fs * 1.7;
  const col = o.col || '#4ecdc4';
  let g = '';
  if (o.ax != null) g += `<path d="M${x},${y} L${o.ax},${o.ay}" stroke="#1b1a2a" stroke-width="${3 / z}" stroke-dasharray="${6 / z} ${4 / z}" opacity="${clamp(k)}"/>`;
  g += `<g transform="translate(${x},${y}) scale(${k / z})" filter="url(#ds)"><rect x="${-w / 2}" y="${-hh / 2}" width="${w}" height="${hh}" rx="${hh / 2}" fill="#1b1a2a"/>`;
  g += `<g transform="translate(${-w / 2 + 24},0)"><path d="M-8,-5 h5 l7,-6 v22 l-7,-6 h-5Z" fill="${col}"/><path d="M7,-6 q5,6 0,12" stroke="${col}" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>`;
  g += `<text x="${14}" y="${fs * .36}" ${F} font-weight="700" font-size="${fs}" text-anchor="middle" fill="#fff">${esc(txt)}</text></g>`;
  return g;
}
// tag values appear word by word, synced to the narration (fractions of a line)
const tagParts = (t, t0, steps) => steps.filter(([dt]) => t >= t0 + dt).map(([, s]) => s);

// ---------- deterministic emitters (ambient sounds as shapes) ----------
// o: {x,y, rate (per s), life, vx, vy, spread, kind, size, seed, fill}
function sndEmit(t, t0, t1, o) {
  if (t < t0) return '';
  let s = ''; const rate = o.rate || 2, life = o.life || 2.2;
  const i0 = Math.max(0, Math.floor((t - life - t0) * rate)), i1 = Math.floor((Math.min(t, t1) - t0) * rate);
  for (let i = i0; i <= i1; i++) {
    const ts = t0 + i / rate, age = t - ts; if (age < 0 || age > life) continue;
    const r1 = rnd(i * 7 + (o.seed || 0)), r2 = rnd(i * 13 + (o.seed || 0) + 5), k = age / life;
    const x = o.x + (o.vx || 0) * age + (r1 - .5) * (o.spread || 30) + Math.sin(age * 3 + i) * 6;
    const y = o.y + (o.vy == null ? -50 : o.vy) * age + (r2 - .5) * (o.spread || 30) * .5;
    const a = Math.min(1, age / .2) * (1 - Math.max(0, (k - .65) / .35)) * (o.a || 1);
    const sz = (o.size || 10) * (.75 + r2 * .5) * (.6 + .4 * Math.min(1, age / .25));
    const f = Array.isArray(o.fill) ? o.fill[i % o.fill.length] : o.fill;
    switch (o.kind) {
      case 'star': s += sndStar(x, y, sz, t, { a, fill: f, n: o.n || 5, rot: r1 * 90, label: o.label }); break;
      case 'key': { const ch = (o.keys || 'ASDFJKLEHT')[Math.floor(r1 * 97) % (o.keys || 'ASDFJKLEHT').length]; s += `<g transform="translate(${x},${y}) rotate(${(r2 - .5) * 30 + age * 20})" opacity="${a}"><rect x="${-sz / 2}" y="${-sz / 2}" width="${sz}" height="${sz}" rx="${sz * .2}" fill="${f || '#e8f6ff'}" stroke="#1b1a2a" stroke-width="1.8"/><rect x="${-sz / 2}" y="${sz * .3}" width="${sz}" height="${sz * .2}" rx="${sz * .1}" fill="#1b1a2a" opacity=".18"/><text x="0" y="${sz * .2}" ${F} font-weight="700" font-size="${sz * .58}" text-anchor="middle" fill="#1b1a2a">${ch}</text></g>`; break; }
      case 'tri': s += sndTri(x, y, sz, r1 * 360 + age * 90, { a, fill: f }); break;
      case 'needle': s += sndNeedle(x, y, sz * 3, (o.ang || -60) + (r1 - .5) * 40, { a, fill: f }); break;
      case 'square': s += `<g transform="translate(${x},${y}) rotate(${45 + age * 60})" opacity="${a}"><rect x="${-sz / 2}" y="${-sz / 2}" width="${sz}" height="${sz}" rx="1.5" fill="${f || '#9fd3ff'}" stroke="#1b1a2a" stroke-width="1.6"/></g>`; break;
      case 'blob': s += sndBlob(x, y, sz, t, { a, fill: f, seed: i }); break;
      case 'slab': s += sndSlab(x, y, sz * 3, sz, { a, fill: f, rot: (r1 - .5) * 30 }); break;
      default: s += sndBubble(x, y, sz, t, { a, fill: f, label: Array.isArray(o.label) ? o.label[i % o.label.length] : o.label });
    }
  }
  return s;
}

// ---------- flashback dressing ----------
function flashFX(t, t0) { const k = t - t0; return k >= 0 && k < .3 ? `<rect width="${W}" height="${H}" fill="#fff" opacity="${.85 * (1 - k / .3)}"/>` : ''; }
function flashTag(t, t0, txt, col = '#ffd23f') { const k = pop(t, t0 + .05, .3); return k ? `<g transform="translate(640,78) scale(${k})">${tag(txt, 0, 0, col, 30)}</g>` : ''; }

// subway platform: tiled wall with a world-map poster (used again in ch3), train slides in, crowd in front
function worldMap(x, y, w, h) {
  let s = `<g transform="translate(${x},${y})"><rect x="-8" y="-8" width="${w + 16}" height="${h + 16}" rx="8" fill="#2b2f45"/><rect width="${w}" height="${h}" rx="4" fill="#8fd3f4"/>`;
  const sx = w / 400, sy = h / 220;
  const land = ['M40,40 Q80,20 120,40 L130,80 Q100,110 80,100 Q60,80 40,70Z', 'M95,115 Q115,110 120,140 L105,190 Q95,170 92,140Z', 'M170,35 Q230,20 300,40 Q330,60 320,90 Q280,100 250,95 Q220,110 200,90 Q180,70 170,35Z', 'M185,95 Q215,95 220,130 Q205,170 195,160 Q180,130 185,95Z', 'M300,140 Q340,135 350,160 Q330,175 305,165Z', 'M262,108 q14,4 18,14 q-10,4 -18,-14Z'];
  for (const d of land) s += `<path d="${d}" transform="scale(${sx},${sy})" fill="#8fd18a" stroke="#5e9a5a" stroke-width="2"/>`;
  return s + `</g>`;
}
const MAP4 = { x: 760, y: 120, w: 420, h: 230 };
function subway4(t, o = {}) {
  let s = `<rect x="-600" y="-300" width="2500" height="1000" fill="#dfe9e6"/>`;
  for (let x = -600; x < 1900; x += 40) for (let y = -300; y < 520; y += 24) s += `<rect x="${x + 2 + ((y / 24) % 2) * 20}" y="${y + 2}" width="36" height="20" rx="3" fill="#eef5f3"/>`;
  s += `<rect x="-600" y="40" width="2500" height="36" fill="#2f7d70"/>` + label(160, 68, 'METRO  ·  LINE 4', 24, 700, '#fff');
  s += worldMap(MAP4.x, MAP4.y, MAP4.w, MAP4.h);
  s += `<rect x="-600" y="520" width="2500" height="20" fill="#ffd23f"/><rect x="-600" y="540" width="2500" height="500" fill="#9aa3ad"/>`;
  for (let x = -600; x < 1900; x += 90) s += `<rect x="${x}" y="540" width="44" height="500" fill="#a7b0ba"/>`;
  return s;
}
function train4(x) {   // nose at x, body trailing to the left
  let s = `<g transform="translate(${x},0)"><rect x="-1700" y="200" width="1700" height="300" rx="20" fill="#e9eef3" stroke="#1b1a2a" stroke-width="4"/><path d="M0,220 Q60,240 70,350 L70,480 L0,500Z" fill="#e9eef3" stroke="#1b1a2a" stroke-width="4"/>`;
  s += `<rect x="-1700" y="400" width="1770" height="26" fill="#ff7a3d"/>`;
  for (let wx = -1650; wx < -40; wx += 150) s += `<rect x="${wx}" y="240" width="110" height="110" rx="12" fill="#6f8fb3" stroke="#1b1a2a" stroke-width="3"/>`;
  s += `<circle cx="52" cy="450" r="12" fill="#fff6a8"/><circle cx="52" cy="450" r="40" fill="#fff6a8" opacity=".35"/></g>`;
  return s;
}
// the back corner of the café (Friday): tiled wall, gas pipe going into the wall
function cafeCorner(t) {
  let s = `<rect x="-400" y="-300" width="2100" height="1000" fill="#e8efe9"/>`;
  for (let x = -400; x < 1700; x += 50) for (let y = -300; y < 600; y += 50) s += `<rect x="${x + 2}" y="${y + 2}" width="46" height="46" rx="4" fill="#f5f9f6"/>`;
  s += `<rect x="-400" y="600" width="2100" height="420" fill="#8a5a3c"/>`;
  s += `<rect x="610" y="420" width="22" height="180" fill="#e0b84a" stroke="#1b1a2a" stroke-width="3"/><rect x="600" y="408" width="42" height="22" rx="5" fill="#c9962e" stroke="#1b1a2a" stroke-width="3"/><path d="M632,419 H760" stroke="#e0b84a" stroke-width="20"/><path d="M632,409 H770 M632,429 H770" stroke="#1b1a2a" stroke-width="3"/><rect x="758" y="400" width="18" height="38" rx="3" fill="#b5b9c0" stroke="#1b1a2a" stroke-width="3"/>`;
  s += `<rect x="900" y="300" width="380" height="300" fill="#2f5d50"/><rect x="890" y="288" width="400" height="18" rx="5" fill="#d29a6c"/>`;
  return s;
}

// ======================= chapters 2-6 =======================
// ---------- FACT TAG: same family as SOUND TAG, orange "FACT" chip, big number, one short line, small source ----------
function factTag(x, y, big, desc, src, k, z = 1) {
  if (k <= 0) return '';
  const w = Math.max(big.length * 20 + 150, desc.length * 9.2 + 40, src.length * 7 + 40), hh = 104;
  return `<g transform="translate(${x},${y}) scale(${k / z})" filter="url(#ds)"><rect x="${-w / 2}" y="${-hh / 2}" width="${w}" height="${hh}" rx="22" fill="#1b1a2a"/>
  <rect x="${-w / 2 + 14}" y="${-hh / 2 + 14}" width="62" height="26" rx="13" fill="#ff7a3d"/>${label(-w / 2 + 45, -hh / 2 + 33, 'FACT', 16, 700, '#fff')}
  <text x="${-w / 2 + 88}" y="${-hh / 2 + 38}" ${F} font-weight="700" font-size="32" fill="#ffd23f">${esc(big)}</text>
  ${label(-w / 2 + 16, 18, esc(desc), 17, 600, '#fff', 'start')}${label(-w / 2 + 16, 40, esc(src), 12.5, 500, '#9b95b3', 'start')}</g>`;
}
// ---------- kitchen lab (ch2) ----------
const LAB = { top: 505, x0: 300, x1: 1000, glasses: [430, 475, 520, 565, 610, 655], levels: [.15, .3, .45, .6, .75, .9], pot: [790, 505], phone: [905, 503] };
function labTable(t, o = {}) {
  let s = `<rect x="${LAB.x0}" y="${LAB.top}" width="${LAB.x1 - LAB.x0}" height="16" rx="6" fill="#f08a5d"/><rect x="${LAB.x0 + 14}" y="${LAB.top + 16}" width="${LAB.x1 - LAB.x0 - 28}" height="${600 - LAB.top - 16}" fill="#d9774f"/><path d="M${LAB.x0 + 14},${LAB.top + 50} H${LAB.x1 - 14}" stroke="#c4653f" stroke-width="3"/>`;
  LAB.glasses.forEach((gx, i) => { const lv = LAB.levels[i], hgt = 46, wob = o.ring === i ? Math.sin(t * 40) * 1.5 : 0; s += `<g transform="translate(${gx + wob},${LAB.top})"><path d="M-14,-${hgt} L14,-${hgt} L11,0 L-11,0Z" fill="#dff3fb" opacity=".8" stroke="#1b1a2a" stroke-width="2"/><path d="M${-13 + (1 - lv) * 2},${-hgt * lv} L${13 - (1 - lv) * 2},${-hgt * lv} L11,0 L-11,0Z" fill="#7fc6f2"/></g>`; });
  const [px, py] = LAB.pot;
  s += `<g transform="translate(${px},${py})"><rect x="-56" y="-62" width="112" height="62" rx="12" fill="#8f99a5" stroke="#1b1a2a" stroke-width="3"/><path d="M-56,-44 h-18 M56,-44 h18" stroke="#1b1a2a" stroke-width="6" stroke-linecap="round"/><ellipse cx="0" cy="-64" rx="62" ry="10" fill="#b8c0c9" stroke="#1b1a2a" stroke-width="3"/><circle cx="0" cy="-76" r="7" fill="#1b1a2a"/></g>`;
  if (o.salt) s += `<ellipse cx="${px}" cy="${py - 66}" rx="44" ry="5" fill="#fff" opacity=".9"/>`;
  const [fx, fy] = LAB.phone;
  s += `<g transform="translate(${fx},${fy}) rotate(-8)"><rect x="-22" y="-8" width="44" height="8" rx="3" fill="#2b2f45"/><rect x="-18" y="-7" width="36" height="5" rx="2" fill="#9fd3ff" opacity="${o.phoneOn ? 1 : .4}"/></g>`;
  return s;
}
// top view of the pot lid; salt grains jump from random spots into a Chladni-like pattern (k: 0..1)
function saltLid(cx, cy, R, k, t) {
  let s = `<circle cx="${cx}" cy="${cy}" r="${R + 14}" fill="#8f99a5" stroke="#1b1a2a" stroke-width="5"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="#b8c0c9" stroke="#1b1a2a" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="${R * .12}" fill="#1b1a2a"/>`;
  const N = 420;
  for (let i = 0; i < N; i++) {
    const r0 = Math.sqrt(rnd(i + 900)) * R * .92, a0 = rnd(i + 1900) * Math.PI * 2;
    // target: on one of 4 nodal diameters or 2 nodal rings
    const kind = i % 6, a1 = kind < 4 ? kind * Math.PI / 4 : a0, r1 = kind < 4 ? (rnd(i + 2900) - .5) * 2 * R * .9 : R * (kind === 4 ? .45 : .78);
    const jit = (1 - k) * Math.sin(t * 30 + i) * 3;
    const x = lerp(cx + Math.cos(a0) * r0, cx + Math.cos(a1) * r1, ioc(k)) + jit, y = lerp(cy + Math.sin(a0) * r0, cy + Math.sin(a1) * r1, ioc(k)) + jit * .7;
    s += `<rect x="${x - 1.6}" y="${y - 1.6}" width="3.2" height="3.2" fill="#fff"/>`;
  }
  return s;
}
// ---------- street props (ch3) ----------
function car4(x, y, col = '#ff6b6b', s = 1) { return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-80" y="-56" width="160" height="40" rx="14" fill="${col}" stroke="#1b1a2a" stroke-width="3"/><path d="M-50,-56 Q-40,-86 0,-86 Q40,-86 52,-56Z" fill="${col}" stroke="#1b1a2a" stroke-width="3"/><path d="M-38,-58 Q-30,-78 -4,-78 V-58Z M6,-58 V-78 Q32,-78 40,-58Z" fill="#bfe3f0"/><circle cx="-46" cy="-14" r="15" fill="#2b2b2b"/><circle cx="46" cy="-14" r="15" fill="#2b2b2b"/><circle cx="-46" cy="-14" r="6" fill="#ccc"/><circle cx="46" cy="-14" r="6" fill="#ccc"/><circle cx="76" cy="-40" r="6" fill="#fff6a8"/></g>`; }
function bus4(x, y) { let s = `<g transform="translate(${x},${y})"><rect x="-200" y="-150" width="400" height="130" rx="16" fill="#ffb347" stroke="#1b1a2a" stroke-width="3"/>`; for (let i = 0; i < 5; i++) s += `<rect x="${-180 + i * 74}" y="-134" width="58" height="50" rx="6" fill="#bfe3f0"/>`; return s + `<rect x="-200" y="-60" width="400" height="12" fill="#e08a2c"/><circle cx="-130" cy="-18" r="20" fill="#2b2b2b"/><circle cx="130" cy="-18" r="20" fill="#2b2b2b"/>${label(0, -95, 'CITY', 22, 700, '#1b1a2a')}</g>`; }
function dog4(x, y, t, o = {}) { const w = Math.sin(t * 12) * 8, ear = o.ears ? -14 : 0, f = o.flip ? -1 : 1; return `<g transform="translate(${x},${y}) scale(${f * (o.s || 1)},${o.s || 1})"><path d="M30,-38 q14,-8 18,-24" stroke="#c8873f" stroke-width="6" fill="none" stroke-linecap="round" transform="rotate(${w} 30 -38)"/><ellipse cx="0" cy="-30" rx="34" ry="18" fill="#e0a45c" stroke="#1b1a2a" stroke-width="2.5"/><rect x="-26" y="-18" width="8" height="18" rx="3" fill="#c8873f"/><rect x="16" y="-18" width="8" height="18" rx="3" fill="#c8873f"/><circle cx="-34" cy="-46" r="16" fill="#e0a45c" stroke="#1b1a2a" stroke-width="2.5"/><path d="M-42,-56 l-6,${-16 + ear} l12,8Z M-28,-58 l2,${-16 + ear} l8,10Z" fill="#a8692f" stroke="#1b1a2a" stroke-width="2"/><circle cx="-40" cy="-48" r="2.6" fill="#1b1a2a"/><ellipse cx="-50" cy="-42" rx="5" ry="4" fill="#1b1a2a"/></g>`; }
function jackhammer(x, t, on = true) { const j = on ? Math.sin(t * 60) * 2 : 0; return `<g transform="translate(${x},${600 + j})"><rect x="-6" y="-120" width="12" height="90" fill="#555c66"/><rect x="-24" y="-130" width="48" height="12" rx="5" fill="#2b2f45"/><rect x="-14" y="-40" width="28" height="30" rx="5" fill="#ffd23f" stroke="#1b1a2a" stroke-width="2"/><path d="M-3,-10 L0,6 L3,-10Z" fill="#555c66"/></g>`; }
const STY_W = (STY.worker = { shirt: '#ff9f1c', shirt2: '#e08a00', hair: 'cap', hairC: '#ffd23f', hairC2: '#e0b400', shoe: '#2b2b2b' });
STY.sax = { shirt: '#3b3a5c', shirt2: '#2b2a48', hair: 'neat', hairC: '#1b1a2a', glasses: true, shoe: '#2b2b2b' };
const SAX = `<g transform="rotate(20) scale(1.2)"><path d="M0,-12 Q4,10 -6,16 Q-14,18 -14,8" stroke="#e0b84a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-18,6 l-6,8 l12,0Z" fill="#e0b84a"/></g>`;
// zigzag band (bus brakes)
function sndZig(x0, y0, len, t, o = {}) { const a = o.a == null ? 1 : o.a; if (a <= 0) return ''; let d = `M${x0},${y0}`; for (let i = 1; i <= 18; i++) d += ` L${x0 + i * len / 18},${y0 + (i % 2 ? -14 : 14) + Math.sin(t * 10 + i) * 3}`; return `<g opacity="${a}"><path d="${d}" stroke="#1b1a2a" stroke-width="13" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" stroke="${o.fill || '#ff5a5a'}" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/></g>`; }
// glass meeting-room pane over the world (shapes slide down its outside)
function glassPane(x0, x1, t) { return `<rect x="${x0}" y="-300" width="${x1 - x0}" height="900" fill="#cfe9f5" opacity=".28"/><path d="M${x0 + 40},-100 l120,-120 M${x0 + 90},-60 l200,-200" stroke="#fff" stroke-width="10" opacity=".35"/><rect x="${x0}" y="-300" width="14" height="900" fill="#8f99a5"/><rect x="${x1 - 14}" y="-300" width="14" height="900" fill="#8f99a5"/>`; }
// ---------- park (ch4 dusk / ch6 day) ----------
function park4(t, o = {}) {
  const dusk = o.dusk;
  let s = `<defs><linearGradient id="pk${dusk ? 'd' : 'n'}" x1="0" y1="0" x2="0" y2="1">${dusk ? '<stop offset="0" stop-color="#5b4b9a"/><stop offset=".55" stop-color="#e88a7a"/><stop offset="1" stop-color="#ffc98a"/>' : '<stop offset="0" stop-color="#5fb8f5"/><stop offset="1" stop-color="#d8f0ff"/>'}</linearGradient></defs><rect x="-700" y="-300" width="2700" height="1000" fill="url(#pk${dusk ? 'd' : 'n'})"/>`;
  s += dusk ? `<circle cx="1050" cy="430" r="70" fill="#ffe08a"/>` : `<circle cx="1050" cy="70" r="60" fill="#fff6c8"/>`;
  for (let x = -700, i = 0; x < 2000; i++) { const w = 90 + rnd(i + 300) * 80, h = 120 + rnd(i + 320) * 140; s += `<rect x="${x}" y="${480 - h}" width="${w}" height="${h}" fill="${dusk ? '#7a5f8f' : '#a9cdea'}"/>`; x += w + 10; }
  // road + truck lane behind a fence
  s += `<rect x="-700" y="470" width="2700" height="40" fill="${dusk ? '#4f4a63' : '#7d8595'}"/><path d="M-700,490 H2000" stroke="#f5e7a1" stroke-width="3" stroke-dasharray="30 30"/>`;
  if (o.road) s += o.road;                       // things on the road (a passing truck) sit behind the fence
  s += `<rect x="-700" y="505" width="2700" height="500" fill="${dusk ? '#6f9b5c' : '#7fcf6b'}"/>`;
  for (let x = -700; x < 2000; x += 30) s += `<rect x="${x}" y="498" width="6" height="30" fill="${dusk ? '#6b5a4a' : '#b98a5c'}"/>`;
  s += `<rect x="-700" y="504" width="2700" height="5" fill="${dusk ? '#6b5a4a' : '#b98a5c'}"/>`;
  // big tree (bats roost here)
  const TX = o.treeX || 260;
  s += `<rect x="${TX - 22}" y="300" width="44" height="300" rx="10" fill="#6b4a36"/><path d="M${TX},360 L${TX - 120},250 M${TX},330 L${TX + 130},230" stroke="#6b4a36" stroke-width="16" stroke-linecap="round"/>`;
  [[0, -60, 130], [-120, 0, 95], [120, -10, 100], [-60, -130, 90], [70, -120, 90]].forEach(([dx, dy, r], i) => s += `<circle cx="${TX + dx}" cy="${250 + dy}" r="${r}" fill="${dusk ? ['#3f6b4a', '#356043', '#4a7a54'][i % 3] : ['#5dbb63', '#4fa956', '#7fd385'][i % 3]}"/>`);
  // swing set + lamp
  s += `<path d="M560,600 L610,380 L700,380 L750,600" stroke="#4a5a7a" stroke-width="8" fill="none"/><path d="M640,380 V520 M672,380 V520" stroke="#1b1a2a" stroke-width="2"/><rect x="630" y="520" width="52" height="8" rx="3" fill="#ff7a3d"/>`;
  s += `<rect x="1180" y="330" width="10" height="270" fill="#2b2f45"/><circle cx="1185" cy="326" r="14" fill="${dusk ? '#fff6a8' : '#dfe5eb'}"/>${dusk ? `<circle cx="1185" cy="326" r="60" fill="#fff6a8" opacity=".25"/>` : ''}`;
  return s;
}
function bat4(x, y, t, s = 1, hang = false) {
  if (hang) return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-12 V-2" stroke="#1b1a2a" stroke-width="2"/><ellipse cx="0" cy="6" rx="7" ry="10" fill="#2b2238"/><path d="M-7,2 q-6,8 0,14 M7,2 q6,8 0,14" stroke="#2b2238" stroke-width="4" fill="none"/><circle cx="-2.5" cy="10" r="1.3" fill="#ffd23f"/><circle cx="2.5" cy="10" r="1.3" fill="#ffd23f"/></g>`;
  const f = Math.sin(t * 22 + x) * 9;
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 Q-14,${-10 - f} -28,${-2 - f} Q-20,4 -14,2 Q-8,6 0,4 Q8,6 14,2 Q20,4 28,${-2 - f} Q14,${-10 - f} 0,0Z" fill="#2b2238" stroke="#1b1a2a" stroke-width="1.5"/><circle cx="-2.5" cy="0" r="1.4" fill="#ffd23f"/><circle cx="2.5" cy="0" r="1.4" fill="#ffd23f"/></g>`;
}
function truck4(x, y) { return `<g transform="translate(${x},${y})"><rect x="-200" y="-110" width="260" height="90" rx="8" fill="#e9eef3" stroke="#1b1a2a" stroke-width="3"/><rect x="60" y="-90" width="90" height="70" rx="10" fill="#4ecdc4" stroke="#1b1a2a" stroke-width="3"/><rect x="100" y="-82" width="40" height="28" rx="5" fill="#bfe3f0"/><circle cx="-140" cy="-16" r="18" fill="#2b2b2b"/><circle cx="-80" cy="-16" r="18" fill="#2b2b2b"/><circle cx="110" cy="-16" r="18" fill="#2b2b2b"/></g>`; }
function elephantInset(x, y, k, t) { if (k <= 0) return ''; return `<g transform="translate(${x},${y}) scale(${k})" filter="url(#ds)"><circle r="92" fill="#ffe7b0" stroke="#1b1a2a" stroke-width="4"/><rect x="-92" y="30" width="184" height="62" fill="#e8c47a" clip-path="circle(92px at 92px -30px)"/><g transform="translate(0,22)"><ellipse cx="0" cy="-20" rx="44" ry="30" fill="#a9b1bf" stroke="#1b1a2a" stroke-width="3"/><circle cx="-40" cy="-36" r="22" fill="#a9b1bf" stroke="#1b1a2a" stroke-width="3"/><path d="M-56,-30 Q-70,0 -58,16" stroke="#a9b1bf" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-56,-30 Q-70,0 -58,16" stroke="#1b1a2a" stroke-width="2" fill="none" opacity=".5"/><ellipse cx="-24" cy="-38" rx="14" ry="18" fill="#c5cbd6" stroke="#1b1a2a" stroke-width="2"/><circle cx="-46" cy="-40" r="3" fill="#1b1a2a"/>${[-26, -6, 14, 32].map(lx => `<rect x="${lx - 6}" y="-2" width="12" height="20" rx="4" fill="#a9b1bf" stroke="#1b1a2a" stroke-width="2"/>`).join('')}</g>${sndBlob(36, 74 - 30, 22 + Math.sin(t * 2) * 2, t, { fill: '#cfe0ff', a: .8 })}</g>`; }
// hearing window band across the sky
function hearingBand(x0, x1, y, k, t) {
  if (k <= 0) return ''; const w = (x1 - x0) * ioc(k);
  return `<g><rect x="${x0}" y="${y - 50}" width="${w}" height="100" rx="18" fill="#ffffff" opacity=".28" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/>${k > .6 ? label(x0 + 60, y + 82, '20 Hz', 22, 700, '#fff') + label(x0 + w - 80, y + 82, '20,000 Hz', 22, 700, '#fff') : ''}</g>`;
}
// fridge + charger (apartment patrol)
function fridge4(x) { return `<g transform="translate(${x},600)"><rect x="-70" y="-300" width="140" height="300" rx="12" fill="#e9eef3" stroke="#1b1a2a" stroke-width="3"/><path d="M-70,-190 H70" stroke="#1b1a2a" stroke-width="3"/><rect x="48" y="-280" width="8" height="60" rx="4" fill="#8f99a5"/><rect x="48" y="-170" width="8" height="70" rx="4" fill="#8f99a5"/><rect x="-40" y="-260" width="40" height="30" fill="#ffd23f" transform="rotate(-6 -20 -245)"/></g>`; }
// ---------- firefighters + fire truck (ch5) ----------
STY.fire = { shirt: '#ffcf33', shirt2: '#e0a800', hair: 'cap', hairC: '#e63946', hairC2: '#b52a35', shoe: '#2b2b2b' };
function fireTruck(x, y) { let s = `<g transform="translate(${x},${y})"><rect x="-260" y="-170" width="380" height="150" rx="12" fill="#e63946" stroke="#1b1a2a" stroke-width="3"/><rect x="120" y="-140" width="110" height="120" rx="12" fill="#e63946" stroke="#1b1a2a" stroke-width="3"/><rect x="150" y="-128" width="66" height="44" rx="6" fill="#bfe3f0"/>`; for (let i = 0; i < 8; i++) s += `<path d="M${-250 + i * 44},-186 v16" stroke="#dfe5eb" stroke-width="5"/>`; return s + `<rect x="-255" y="-192" width="360" height="8" rx="4" fill="#dfe5eb"/><rect x="-260" y="-70" width="490" height="10" fill="#fff"/><circle cx="-180" cy="-18" r="24" fill="#2b2b2b"/><circle cx="160" cy="-18" r="24" fill="#2b2b2b"/><rect x="170" y="-160" width="40" height="14" rx="5" fill="#4ea8ff"/></g>`; }
// phone with a chat (screen space)
function chatPhone(t, t0, msgs, cx = 640, cy = 360, s = 1) {
  const k = pop(t, t0, .35); if (!k) return '';
  let inner = `<rect x="-118" y="-246" width="236" height="60" fill="#2f5d50"/>${label(0, -206, 'THE CREW', 20, 700, '#fff')}`;
  msgs.forEach(([who, txt, dt], i) => { if (t < t0 + dt) return; const y = -150 + i * 62, me = who === 'YOU', col = who === 'MAYA' ? '#ffd23f' : who === 'KYLE' ? '#3fb68b' : '#9fd3ff', kk = pop(t, t0 + dt, .25); inner += `<g transform="translate(${me ? 40 : -40},${y}) scale(${kk})"><rect x="-74" y="-22" width="148" height="44" rx="16" fill="${col}"/>${label(0, 6, esc(txt), 15, 700, '#1b1a2a')}</g>${me ? '' : label(-110, y - 26, who, 10, 700, '#6d6880', 'start')}`; });
  return phone(cx, cy, s * k, inner);
}

// ---------- motion helper: split long shots with extra cuts (same scene, new framing). Call after the last L(), before sort/END ----------
function splitLong(maxLen = 4.5, every = 3.2, ok = () => true, mode = 'copy') {
  const sh = TL.shots.slice().sort((p, q) => p.a - q.a), add = [];
  sh.forEach((s, i) => {
    const b = i + 1 < sh.length ? sh[i + 1].a : TL.cur, len = b - s.a; if (len <= maxLen || !s.cam || !ok(s)) return;
    const n = Math.floor(len / every);
    for (let j = 1; j <= n; j++) {
      const sg = j % 2 ? 1 : -1, v = c => ({ z: Math.max(.9, c.z * .8), x: c.x + 90 * sg, y: c.y });
      // 'copy': same camera move, wider and shifted; 'push': hold the framing at that moment and push in slightly (no repeated pans)
      const ka = j / (n + 1), mid = { z: lerp(s.cam[0].z, s.cam[1].z, ka), x: lerp(s.cam[0].x, s.cam[1].x, ka), y: lerp(s.cam[0].y, s.cam[1].y, ka) };
      const cam = mode === 'push' ? [{ z: Math.max(.9, mid.z * .74), x: mid.x + 60 * sg, y: mid.y }, { z: Math.max(.95, mid.z * .98), x: mid.x + 60 * sg, y: mid.y - 15 }] : [v(s.cam[0]), v(s.cam[1])];
      add.push(Object.assign({}, s, { a: s.a + len * ka, cam }));
    }
  });
  TL.shots.push(...add);
}
