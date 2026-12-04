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
function sndStar(x, y, r, t, o = {}) {
  const n = o.n || 6, a = o.a == null ? 1 : o.a; if (a <= 0 || r <= 0) return '';
  const rot = (o.rot || 0) + t * (o.spin || 25);
  let d = '';
  for (let i = 0; i < n * 2; i++) { const ang = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? r * (o.inner || .42) : r; d += (i ? 'L' : 'M') + (Math.cos(ang) * rr).toFixed(1) + ',' + (Math.sin(ang) * rr).toFixed(1); }
  const [sx, sy] = o.sq || [1, 1];
  const lab = o.label ? `<g transform="rotate(${-rot})"><text x="0" y="${r * .14}" ${F} font-weight="700" font-size="${r * .42}" text-anchor="middle" fill="${SK.ink}">${esc(o.label)}</text></g>` : '';
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sx},${sy})" opacity="${a}"><path d="${d}Z" fill="${o.fill || '#e9eef6'}" stroke="${SK.ink}" stroke-width="${Math.max(2, r * .07)}" stroke-linejoin="round"/><path d="${d}Z" fill="#fff" opacity=".35" transform="scale(.55) translate(${-r * .2},${-r * .25})"/>${lab || `<circle cx="${-r * .18}" cy="${-r * .22}" r="${r * .1}" fill="#fff"/>`}</g>`;
}
function sndBubble(x, y, r, t, o = {}) {
  const a = o.a == null ? 1 : o.a; if (a <= 0 || r <= 0) return '';
  const [sx, sy] = o.sq || [1, 1];
  return `<g transform="translate(${x},${y}) scale(${sx},${sy})" opacity="${a}"><circle r="${r}" fill="${o.fill || '#ffc9de'}" stroke="${SK.ink}" stroke-width="${Math.max(2, r * .09)}"/><ellipse cx="${-r * .35}" cy="${-r * .38}" rx="${r * .28}" ry="${r * .17}" fill="#fff" opacity=".8" transform="rotate(-30 ${-r * .35} ${-r * .38})"/>${o.label ? `<text x="0" y="${r * .3}" ${F} font-weight="700" font-size="${r * .82}" text-anchor="middle" fill="${o.ink || SK.ink}">${esc(o.label)}</text>` : ''}</g>`;
}
function sndCloud(x, y, r, t, o = {}) {
  const a = o.a == null ? 1 : o.a; if (a <= 0 || r <= 0) return '';
  let d = ''; const n = 22;
  for (let i = 0; i < n * 2; i++) { const ang = i / (n * 2) * Math.PI * 2 + (o.rot || 0), j = 1 + .12 * Math.sin(t * 9 + i * 1.7), rr = (i % 2 ? r * .82 : r * 1.12) * j * (1 + .08 * Math.sin(i * 2.3)); d += (i ? 'L' : 'M') + (Math.cos(ang) * rr * 1.35).toFixed(1) + ',' + (Math.sin(ang) * rr * .85).toFixed(1); }
  return `<g transform="translate(${x},${y})" opacity="${a}"><path d="${d}Z" fill="${o.fill || '#d6d9ea'}" stroke="${SK.ink}" stroke-width="${Math.max(2, r * .05)}" stroke-linejoin="round"/><ellipse cx="${-r * .2}" cy="${-r * .15}" rx="${r * .6}" ry="${r * .35}" fill="#fff" opacity=".45"/>${o.label ? `<text x="0" y="${r * .16}" ${F} font-weight="700" font-size="${r * .42}" text-anchor="middle" fill="${SK.ink}" letter-spacing="${r * .04}">${esc(o.label)}</text>` : ''}</g>`;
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
