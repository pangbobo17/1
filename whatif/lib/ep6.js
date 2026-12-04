// ===== ep6.js: EP6 "What If You Could Hear Lies?" — lies you can hear (cracks), the quiet of the truth (halo), LIES HEARD badge,
// Glosscorp glass meeting room, lobby, street, + flash-forward sets. Loaded after ep3.js / ep4.js (uses motes, busBG, flashFX, flashTag).
// RULE (series): anything spanning several shots is timed off a line (at(k) / DUR) or a global, never the shot-local `lt`.
WMAP.INTERVIEWER = 'interviewer'; WMAP.EMPLOYEE = 'employee';
const S6 = 69 * PX_PER_IN / 100;                            // body units -> px for a standing adult (290 px tall)
const SEAT = 34;                                            // seated people sit this much lower (table hides the legs)
const headY = (dy = 0) => GROUND + dy - 83 * S6;            // world y of a head centre
const mouthY = (dy = 0) => GROUND + dy - 73 * S6;

// ---------- characters ----------
const INTV = { shirt: '#dfe3ec', shirt2: '#bcc3d3', suit: true, tie: '#ff4fa0', hair: 'neat', hairC: '#2b2233', shoe: '#2b2b2b' };
const EMPL = { shirt: '#8a93a8', shirt2: '#6f7890', suit: true, tie: '#4ecdc4', hair: 'neat', hairC: '#5a4636', shoe: '#2b2b2b' };
function interviewer(t, x, o = {}) {
  const talk = talking('interviewer', t);
  const p = Object.assign({ x, y: GROUND, h: 290, talk, mood: 'happy', look: -1, _who: 'interviewer', dy: SEAT }, INTV, o);
  if (!talk && p.mouth === undefined) p.mouth = 'teeth';      // the salesman smile, always on
  return p;
}
// tired employee: dark circles under the eyes
function eyeBags(p) {
  const s = p.h / 100, hy = p.y + (p.dy || 0) - 83 * s, lk = (p.look || 0) * 3 * s;
  let g = '';
  for (const sd of [-1, 1]) g += `<path d="M${p.x + (sd * 6.8) * s + lk - 4 * s},${hy + 6 * s} Q${p.x + sd * 6.8 * s + lk},${hy + 9.5 * s} ${p.x + sd * 6.8 * s + lk + 4 * s},${hy + 6 * s}" stroke="#6a5f86" stroke-width="${1.4 * s}" fill="none" stroke-linecap="round"/>`;
  return g;
}

// ---------- lies & truths (registered from the timeline, after L()) ----------
const LIES = [], TRUTHS = [];
function LIE(kind, key, frac, x, y, o = {}) {
  const t = at(key) + DUR[key] * frac;
  LIES.push(Object.assign({ t, kind, x, y, i: LIES.length }, o));
  TL.sfx.push(['lie_' + kind, t, { amp: { small: .34, big: .62, kind: .32, cruel: .34 }[kind] }]);
  return t;
}
function TRUTH(key, frac, x, y, o = {}) {
  const t = at(key) + DUR[key] * frac;
  TRUTHS.push(Object.assign({ t, x, y, i: TRUTHS.length }, o));
  if (!o.silentSfx) TL.sfx.push(['quiet_in', t, { amp: o.amp || .22 }]);
  return t;
}
const BASE = { lies: 0, sil: 0, flip: Infinity, pacerEnd: 0, pacers: [] };     // per chapter: counts carried over from earlier chapters; when the badge flips to SILENCES
const liesBy = t => BASE.lies + LIES.filter(l => l.t <= t).length;
const silBy = t => BASE.sil + TRUTHS.filter(q => q.count && q.t <= t).length;
const lastLie = t => { let r = null; for (const l of LIES) if (l.t <= t) r = l; return r; };
// calm: 0..1, how "quiet" the air is right after a truth (specks settle, hum drops)
function calm(t) { let c = 0; for (const q of TRUTHS) { const k = t - q.t; if (k >= 0) c = Math.max(c, Math.min(1, k / .4) * (1 - seg(k, q.hold || 1.6, (q.hold || 1.6) + 1.2))); } return c; }

// jagged crack: deterministic branches from a point
function crackPath(seed, x, y, len, ang0, spread, segs, grow) {
  let d = '', px = x, py = y, a = ang0;
  const L = len * grow;
  for (let j = 0; j < segs; j++) {
    a += (rnd(seed * 7 + j) - .5) * spread;
    const l = L / segs * (.7 + rnd(seed * 13 + j) * .6);
    px += Math.cos(a) * l; py += Math.sin(a) * l;
    d += (j ? ' L' : `M${x},${y} L`) + `${px.toFixed(1)},${py.toFixed(1)}`;
  }
  return d;
}
// small / kind / cruel: in the world, next to the speaker's mouth. Fades in ~2 s.
function lieMark(l, t, z = 1) {
  const k = t - l.t; if (k < 0 || k > 2.4) return '';
  const grow = ioc(clamp(k / .18)), a = 1 - seg(k, 1.2, 2.4), sc = (l.s || 1) / Math.max(.6, z * .7);
  let g = `<g transform="translate(${l.x},${l.y}) scale(${sc})" opacity="${a}">`;
  if (l.kind === 'small') {
    for (let b = 0; b < 6; b++) {
      const d = crackPath(l.i * 31 + b, 0, 0, 46 + rnd(l.i + b * 3) * 30, b / 6 * Math.PI * 2 + rnd(l.i * 5 + b) * .6, .9, 4, grow);
      g += `<path d="${d}" stroke="#3b3f52" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#c9cfdc" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    g += `<circle r="${5 * grow}" fill="#c9cfdc" stroke="#3b3f52" stroke-width="2"/>`;
  } else if (l.kind === 'kind') {
    for (let r = 0; r < 3; r++) {
      const rr = 20 + (k * 70 + r * 26) % 110; let d = '';
      for (let q = 0; q <= 40; q++) { const an = q / 40 * Math.PI * 2, w = rr + Math.sin(an * 6 + t * 7 + r) * 5; d += (q ? 'L' : 'M') + (Math.cos(an) * w).toFixed(1) + ',' + (Math.sin(an) * w * .8).toFixed(1); }
      g += `<path d="${d}Z" fill="none" stroke="#ffb347" stroke-width="${5 - r}" opacity="${1 - rr / 130}"/>`;
    }
  } else if (l.kind === 'cruel') {
    for (let b = 0; b < 8; b++) {
      const an = b / 8 * Math.PI * 2 + rnd(l.i + b) * .4, r0 = 14 + grow * 40 + k * 20, r1 = r0 + 34;
      g += `<path d="M${Math.cos(an - .12) * r0},${Math.sin(an - .12) * r0} L${Math.cos(an) * r1},${Math.sin(an) * r1} L${Math.cos(an + .12) * r0},${Math.sin(an + .12) * r0}Z" fill="#9b5de5" stroke="#2a1840" stroke-width="2.5" stroke-linejoin="round"/>`;
    }
  }
  return g + '</g>';
}
// big: red cracks creeping in from the frame edges + a red flash (screen space)
function bigCracks(l, t) {
  const k = t - l.t; if (k < 0 || k > 2.2) return '';
  const grow = ioc(clamp(k / .16)), a = 1 - seg(k, 1.0, 2.2);
  let g = `<g opacity="${a}">`;
  if (k < .3) g += `<rect width="${W}" height="${H}" fill="#ff3b5c" opacity="${.22 * (1 - k / .3)}"/>`;
  const starts = [];
  for (let e = 0; e < 4; e++) for (let j = 0; j < (l.full ? 5 : 3); j++) {
    const u = (j + .5 + (rnd(l.i * 9 + e * 3 + j) - .5) * .6) / (l.full ? 5 : 3);
    starts.push(e === 0 ? [u * W, -4, Math.PI / 2] : e === 1 ? [W + 4, u * H, Math.PI] : e === 2 ? [u * W, H + 4, -Math.PI / 2] : [-4, u * H, 0]);
  }
  starts.forEach(([x, y, an], j) => {
    const len = (l.full ? 380 : 170) + rnd(l.i * 3 + j) * (l.full ? 260 : 120);
    const d = crackPath(l.i * 17 + j, x, y, len, an + (rnd(j + l.i) - .5) * .5, .8, 6, grow);
    const d2 = crackPath(l.i * 17 + j + 50, x, y, len * .55, an + .5, 1, 4, grow);
    g += `<path d="${d} M${x},${y}" stroke="#2a0d14" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="${d}" stroke="#ff3b5c" stroke-width="3.2" fill="none" stroke-linejoin="round"/><path d="${d2}" stroke="#ff8fa0" stroke-width="2" fill="none" opacity=".8"/>`;
  });
  return g + '</g>';
}
function lieShake(t) {
  const l = lastLie(t); if (!l || l.kind !== 'big') return [0, 0]; const k = t - l.t;
  if (k < 0 || k > .35) return [0, 0];
  const a = (l.full ? 12 : 8) * (1 - k / .35); return [Math.sin(k * 95) * a, Math.cos(k * 77) * a];
}
// the truth: a clean white ring opening around the speaker (world space)
function halo(q, t) {
  const k = t - q.t; if (k < 0 || k > 2.6) return '';
  const s = q.s || 1, a = 1 - seg(k, 1.2, 2.6), r = (30 + ioc(clamp(k / 1.6)) * 230) * s;
  return `<g opacity="${a * (q.a || 1)}"><circle cx="${q.x}" cy="${q.y}" r="${r}" fill="#fff" opacity=".08"/><circle cx="${q.x}" cy="${q.y}" r="${r}" fill="none" stroke="#fff" stroke-width="${5 * s}" opacity=".85"/><circle cx="${q.x}" cy="${q.y}" r="${r * .7}" fill="none" stroke="#fff" stroke-width="${2.5 * s}" opacity=".5"/></g>`;
}
// faint grey specks in the air everywhere (screen space); they sink and fade when someone tells the truth
function specks(t, a = 1) {
  const c = calm(t); let s = '';
  for (let i = 0; i < 70; i++) {
    const x = ((rnd(i + 300) * 1400 + t * (6 + rnd(i) * 14) * (i % 2 ? 1 : -1)) % 1400 + 1400) % 1400 - 60;
    const y = ((rnd(i + 340) * 760 + Math.sin(t * .7 + i) * 14 + c * 220) % 780 + 780) % 780 - 30;
    s += `<circle cx="${x}" cy="${y}" r="${1.4 + rnd(i + 9) * 2.2}" fill="#5b5f72" opacity="${(.16 + .12 * Math.abs(Math.sin(t * 1.3 + i))) * (1 - c * .9) * a}"/>`;
  }
  return s;
}
// all the lie / truth FX in one call: world part + screen part
function lieWorld(t, z = 1) { return LIES.filter(l => l.kind !== 'big' && !l.scr).map(l => lieMark(l, t, z)).join('') + TRUTHS.filter(q => !q.scr).map(q => halo(q, t)).join(''); }
function lieScreen(t, o = {}) { return (o.noSpecks ? '' : specks(t, o.specks || 1)) + LIES.filter(l => l.kind === 'big').map(l => bigCracks(l, t)).join('') + LIES.filter(l => l.scr && l.kind !== 'big').map(l => lieMark(l, t)).join('') + TRUTHS.filter(q => q.scr).map(q => halo(q, t)).join('') + (o.noBadge || factUp(t) ? '' : liesBadge(t, o)); }

// ---------- the badge (top left): LIES HEARD, flips to SILENCES FOUND in ch4; a lie after the flip flips it back for a moment ----------
function badgeMode(t) {
  if (BASE.lastLies && t >= BASE.lastLies) return 'lies';
  if (t < BASE.flip) return 'lies';
  const l = lastLie(t); if (l && l.t > BASE.flip && t - l.t < 1.5) return 'lies';
  return 'sil';
}
function liesBadge(t, o = {}) {
  if (o.noBadge) return '';
  const first = BASE.lies > 0 || BASE.sil > 0 || BASE.flip < 1e9 ? 0 : (LIES.length ? LIES[0].t : 1e9);
  if (t < first) return '';
  const mode = badgeMode(t);
  let since = 9; for (let d = .02; d <= .32; d += .02) if (badgeMode(t - d) !== mode) { since = d; break; }
  const flipS = since < .32 ? outBack(clamp(since / .3)) : 1;
  const sil = mode === 'sil', n = sil ? silBy(t) : liesBy(t);
  let k = 9, big = false;
  if (sil) { let q = null; for (const x of TRUTHS) if (x.count && x.t <= t) q = x; if (q) k = t - q.t; }
  else { const l = lastLie(t); if (l) { k = t - l.t; big = l.kind === 'big'; } }
  const fl = k < .5 && since > .3, col = fl ? (sil ? '#2a9d8f' : big ? '#ff3b5c' : '#5b6178') : '#1b1a2a';
  const s = (first > 0 ? pop(t, first, .35) : 1) * (1 + (fl ? .22 * (1 - k / .5) : 0));
  const sh = fl && big ? Math.sin(k * 80) * 6 * (1 - k / .5) : 0;
  const lab = sil ? 'SILENCES FOUND' : 'LIES HEARD', acc = sil ? '#8ff0e4' : '#ff8fa0';
  const Wd = (sil ? 222 : 176) + String(n).length * 18, y = o.y != null ? o.y : (t < BASE.pacerEnd || BASE.pacers.some(([a, b]) => t >= a - .1 && t <= b + .4) ? 116 : 40);
  const icon = sil ? `<circle cx="28" cy="30" r="11" fill="none" stroke="${acc}" stroke-width="3"/><circle cx="28" cy="30" r="5" fill="none" stroke="${acc}" stroke-width="2" opacity=".7"/>`
    : `<path d="M28,30 m-11,0 a11,11 0 1,1 22,0 a11,11 0 1,1 -22,0" fill="none" stroke="${acc}" stroke-width="3"/><path d="M28,22 l-4,8 l6,1 l-4,8" stroke="${acc}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<g transform="translate(${40 + sh},${y + 30}) scale(${s},${s * flipS}) translate(0,-30)" filter="url(#ds)"><rect width="${Wd}" height="60" rx="30" fill="${col}"/>${icon}
  <text x="50" y="38" ${F} font-weight="700" font-size="17" fill="${acc}">${lab}</text>
  <text x="${Wd - 22}" y="42" ${F} font-weight="700" font-size="${30 * (fl ? 1 + .25 * (1 - k / .5) : 1)}" text-anchor="end" fill="#fff">${n}</text></g>`;
}

// ---------- FACT TAG (ep4 factTag, pinned in the scene; locked wording from the script) ----------
const FACTS6 = {
  f81: ['81%', 'Lied at least once in a job interview (one small study)', 'Weiss & Feldman, J. of Applied Social Psychology (2006)'],
  f5: ['5%', 'Of people told almost half of all reported lies', 'Serota, Levine & Boster, Human Communication Research (2010)'],
  f60: ['60%', 'Said they told zero lies in the past 24 hours', 'Serota, Levine & Boster, Human Communication Research (2010)'],
};
let FACT_ON = [];                                            // [t0, t1] windows: the badge hides while a FACT TAG is up
function fact6(id, x, y, t, t0, t1, z = 1) {
  if (t < t0 || t > t1 + .25) return '';
  const k = pop(t, t0, .35) * (t > t1 ? 1 - (t - t1) / .25 : 1);
  const [b, d, s] = FACTS6[id]; return factTag(x, y, b, d, s, k, z);
}
const factUp = t => FACT_ON.some(([a, b]) => t >= a - .1 && t <= b + .3);

// ---------- supporting cast (each has its own WMAP name, so mouths lip-sync to their own lines) ----------
const NPC = {
  MOM: MOM, MAYA: FRIEND, INTERVIEWER: INTV, EMPLOYEE: EMPL, GRANDMA: null,
  CASHIER: { shirt: '#e85d75', shirt2: '#c94660', hair: 'bob', hairC: '#3b2a20', apron: true, shoe: '#fff' },
  STRANGER: { shirt: '#8d6e63', shirt2: '#6d4c41', hair: 'cap', hairC: '#5d7f3a', hairC2: '#3f5a24', shoe: '#2b2b2b' },
  CUSTOMER: { shirt: '#3d5a80', shirt2: '#2b4466', hair: 'neat', hairC: '#c9a227', glasses: true, shoe: '#2b2b2b' },
  NEIGHBOR: { shirt: '#a7c4f2', shirt2: '#8aa8d8', hair: 'curly', hairC: '#2b1d14', band: '#ffd23f', shoe: '#ff9fb6' },
  SELLER: { shirt: '#7bd389', shirt2: '#58b468', hair: 'neat', hairC: '#1b1a2a', apron: true, shoe: '#2b2b2b' },
  PASSERBY: { shirt: '#ff9f1c', shirt2: '#e08600', hair: 'cap', hairC: '#3a86ff', hairC2: '#2a64c4', shoe: '#fff' },
  'TV HOST': { shirt: '#ff6b9a', shirt2: '#e04f80', suit: true, tie: '#ffd23f', hair: 'neat', hairC: '#ffd23f', shoe: '#2b2b2b' },
  GUEST: { shirt: '#4ecdc4', shirt2: '#3bb3aa', hair: 'cap', hairC: '#ff7a3d', hairC2: '#d65f26', shoe: '#fff' },
  'GUEST 2': { shirt: '#b9a3e3', shirt2: '#9b84cc', hair: 'bob', hairC: '#ffd23f', shoe: '#fff' },
  DEREK: { shirt: '#ff595e', shirt2: '#d94045', collar: true, hair: 'neat', hairC: '#f2c14e', shoe: '#fff' },
  DRIVER: { shirt: '#2f3e66', shirt2: '#24304f', collar: true, hair: 'cap', hairC: '#2f3e66', hairC2: '#1b2440', shoe: '#2b2b2b' },
  KID: { shirt: '#3fb68b', shirt2: '#2f9572', hair: 'curly', hairC: '#3b2a20', band: '#ff7a3d', shoe: '#ffd23f' },
  FRIEND: { shirt: '#f4a261', shirt2: '#dd8a46', hair: 'neat', hairC: '#3b2a20', shoe: '#2b2b2b' },
  WORKER: { shirt: '#ffffff', shirt2: '#dddddd', apron: true, hair: 'cap', hairC: '#e63946', hairC2: '#b52a35', shoe: '#2b2b2b' },
  MECHANIC: { shirt: '#457b9d', shirt2: '#1d3557', hair: 'cap', hairC: '#f4a261', hairC2: '#d6823f', shoe: '#2b2b2b' },
  ROSA: { shirt: '#2a9d8f', shirt2: '#21867a', hair: 'bun', hairC: '#1b1a2a', glasses: true, shoe: '#e76f51' },
  COWORKER: { shirt: '#e9c46a', shirt2: '#d4ad4f', hair: 'curly', hairC: '#6b3b24', band: '#2a9d8f', shoe: '#fff' },
};
NPC.GRANDMA = Object.assign({}, MOM, { hairC: '#d9d9e3', apron: false, shirt: '#b98bd6', shirt2: '#9a6fbb', shoe: '#7a5236' });
WMAP.FRIEND = 'friend2';
for (const k in NPC) if (!WMAP[k]) WMAP[k] = k.toLowerCase().replace(/ /g, '');
function npcP(name, t, x, o = {}) { const who = WMAP[name]; return Object.assign({ x, y: GROUND, h: 285, talk: talking(who, t), _who: who, look: 0, mood: 'normal' }, NPC[name], o); }
const npc = (name, t, x, o = {}) => person(npcP(name, t, x, o), t);
const mouthOf = p => [p.x + (p.look || 0) * 3 * p.h / 100, p.y + (p.dy || 0) - 73 * p.h / 100];
const headOf = p => p.y + (p.dy || 0) - 83 * p.h / 100;

// ---------- sets ----------
const GL = { x0: -500, x1: 1800, top: 70, bot: 520 };      // glass wall of the meeting room
function officeBeyond(t) {          // the open-plan floor seen through the glass: tiny desks, one asleep, one on a coffee drip
  let s = `<rect x="${GL.x0}" y="${GL.top}" width="${GL.x1 - GL.x0}" height="${GL.bot - GL.top}" fill="#e9eef6"/>`;
  s += `<rect x="${GL.x0}" y="380" width="${GL.x1 - GL.x0}" height="140" fill="#d3dbe7"/>`;
  for (let x = -460; x < 1760; x += 74) s += `<rect x="${x}" y="${GL.top}" width="30" height="40" fill="#f6f8fb"/>`;      // ceiling lights
  // desks with monitors (back row)
  for (let i = 0; i < 9; i++) { const x = -300 + i * 230; s += `<rect x="${x}" y="372" width="150" height="10" rx="3" fill="#b9c3d3"/><rect x="${x + 50}" y="330" width="56" height="38" rx="4" fill="#4a5068"/><rect x="${x + 54}" y="334" width="48" height="30" rx="2" fill="${['#9fd5f7', '#cfe9ff', '#ffe6a8'][i % 3]}"/>`; }
  // asleep on the keyboard (behind the interviewer's left)
  const SX = 200;
  s += `<rect x="${SX - 70}" y="408" width="180" height="12" rx="4" fill="#b9c3d3"/><rect x="${SX - 10}" y="362" width="66" height="44" rx="4" fill="#4a5068"/><rect x="${SX - 6}" y="366" width="58" height="36" rx="2" fill="#7f8aa6"/>`;
  s += person(Object.assign({ x: SX - 48, y: 470, h: 150, mood: 'closed', rot: 12, dy: 56, hands: [[4, -52], [22, -54]] }, EMPL, { mouth: 'O' }), t);
  for (let i = 0; i < 3; i++) { const q = (t * .5 + i / 3) % 1; s += `<text x="${SX - 20 + q * 30}" y="${370 - q * 70}" ${F} font-weight="700" font-size="${14 + q * 10}" fill="#6b7290" opacity="${Math.sin(q * Math.PI)}">z</text>`; }
  // coffee drip: a mug hung on an IV stand, tube into the worker's mouth
  const CX = 1080, bob = Math.sin(t * 1.6) * 2;
  s += `<path d="M${CX + 70},470 V300 M${CX + 50},300 h40" stroke="#8d96ab" stroke-width="5" stroke-linecap="round"/><rect x="${CX + 52}" y="${304 + bob}" width="34" height="34" rx="5" fill="#fff" stroke="#6b7290" stroke-width="3"/><rect x="${CX + 52}" y="${310 + bob}" width="34" height="10" fill="#7a4a2a"/>`;
  s += `<path d="M${CX + 69},${338 + bob} C${CX + 70},380 ${CX + 30},360 ${CX + 6},${470 - 73 * 1.5}" stroke="#7a4a2a" stroke-width="3" fill="none"/>`;
  for (let i = 0; i < 3; i++) { const q = (t * 1.2 + i / 3) % 1; const px = lerp(CX + 69, CX + 8, q), py = lerp(340, 470 - 73 * 1.5, q) + Math.sin(q * Math.PI) * 20; s += `<circle cx="${px}" cy="${py}" r="2.6" fill="#a0683e"/>`; }
  s += person(Object.assign({ x: CX, y: 470, h: 150, mood: 'worried', look: .6, lookY: .4, hands: [[-19, -38], [14, -50]] }, EMPL, { mouth: 'flat' }), t);
  return s;
}
function glassWall(t) {
  let s = officeBeyond(t);
  s += `<rect x="${GL.x0}" y="${GL.top}" width="${GL.x1 - GL.x0}" height="${GL.bot - GL.top}" fill="#bfe6ff" opacity=".42"/>`;
  // drifting reflections
  for (let i = 0; i < 7; i++) { const x = ((i * 380 + t * 26) % 2500) - 600; s += `<path d="M${x},${GL.top} l120,0 l-260,${GL.bot - GL.top} l-120,0Z" fill="#fff" opacity=".2"/><path d="M${x + 150},${GL.top} l30,0 l-260,${GL.bot - GL.top} l-30,0Z" fill="#fff" opacity=".28"/>`; }
  for (let x = -480; x < 1800; x += 300) s += `<rect x="${x}" y="${GL.top}" width="12" height="${GL.bot - GL.top}" fill="#e7edf5" stroke="#aab4c6" stroke-width="2"/>`;
  // frosted logo across the glass
  s += `<text x="640" y="190" ${F} font-weight="700" font-size="92" text-anchor="middle" fill="#fff" opacity=".78" letter-spacing="6">GLOSSCORP</text>`;
  const gl = (t * .35) % 1; s += `<path transform="translate(${lerp(250, 1030, gl)},150) rotate(${t * 60}) scale(${Math.sin(gl * Math.PI) * 1.4})" d="M0,-12 Q2,-2 12,0 Q2,2 0,12 Q-2,2 -12,0 Q-2,-2 0,-12Z" fill="#fff"/>`;
  return s;
}
function meetingRoom(t) {
  let s = `<rect x="-600" y="-400" width="2600" height="1500" fill="#f4f7fb"/><rect x="-600" y="-400" width="2600" height="470" fill="#ffffff"/>`;
  for (let x = -500; x < 1800; x += 160) s += `<rect x="${x}" y="20" width="90" height="16" rx="8" fill="#fff9e0"/><rect x="${x}" y="36" width="90" height="30" fill="#fff9e0" opacity=".25"/>`;
  s += glassWall(t);
  s += `<rect x="-600" y="${GL.bot}" width="2600" height="600" fill="#d8dee8"/>`;
  for (let x = -600; x < 2000; x += 120) s += `<path d="M${x},${GL.bot} L${x - 260},1100" stroke="#cbd2de" stroke-width="2"/>`;
  return s;
}
const TBL = { x0: 300, x1: 1000, y: 540 };
function chairBack(x, col = '#2f3550') { return `<rect x="${x - 46}" y="${headY(SEAT) + 30}" width="92" height="150" rx="22" fill="${col}"/><rect x="${x - 40}" y="${headY(SEAT) + 36}" width="80" height="20" rx="10" fill="#fff" opacity=".12"/>`; }
function tableFront(t, o = {}) {
  let s = `<rect x="${TBL.x0}" y="${TBL.y}" width="${TBL.x1 - TBL.x0}" height="22" rx="8" fill="#ffffff" stroke="#c8d0dc" stroke-width="3"/>`;
  s += `<rect x="${TBL.x0 + 18}" y="${TBL.y + 22}" width="${TBL.x1 - TBL.x0 - 36}" height="${GROUND + SEAT + 14 - TBL.y - 22}" fill="#eef2f7"/><rect x="${TBL.x0 + 18}" y="${TBL.y + 22}" width="${TBL.x1 - TBL.x0 - 36}" height="10" fill="#d9e0ea"/>`;
  s += `<path d="M${TBL.x0 + 40},${TBL.y + 4} h${TBL.x1 - TBL.x0 - 80}" stroke="#fff" stroke-width="3" opacity=".9"/>`;
  // water glasses
  for (const gx of [520, 760]) s += `<path d="M${gx},${TBL.y - 44} l26,0 l-3,44 l-20,0Z" fill="#bfe6ff" opacity=".8" stroke="#8fb8d6" stroke-width="2"/><rect x="${gx + 3}" y="${TBL.y - 26}" width="20" height="24" fill="#9fd5f7" opacity=".7"/>`;
  // laptop on the interviewer's side
  if (!o.noLaptop) s += `<path d="M${880},${TBL.y} l90,0 l-10,-6 l-70,0Z" fill="#9aa3b5"/><path d="M890,${TBL.y - 6} l60,0 l14,-56 l-62,0Z" fill="#b8c0cf" stroke="#8a93a8" stroke-width="2"/>`;
  return s;
}
// the résumé: on the table, or held (upside down during "I love your résumé")
function resume(x, y, s = 1, rot = 0, upside = false) {
  let g = `<g transform="translate(${x},${y}) rotate(${rot + (upside ? 180 : 0)}) scale(${s})"><rect x="-34" y="-44" width="68" height="88" rx="3" fill="#fff" stroke="#9aa3b5" stroke-width="2"/>`;
  g += `<text x="0" y="-26" ${F} font-weight="700" font-size="9" text-anchor="middle" fill="#1b1a2a">RÉSUMÉ</text>`;
  for (let i = 0; i < 6; i++) g += `<rect x="-24" y="${-14 + i * 9}" width="${40 - (i % 3) * 8}" height="3" rx="1.5" fill="#c2c8d4"/>`;
  g += `<text x="-24" y="${44 - 12}" ${F} font-weight="600" font-size="7" fill="#ff4fa0">EXPERT IN EXCEL</text></g>`;
  return g;
}
// lobby: elevator doors, potted plant, polished floor
function lobby(t) {
  let s = `<rect x="-600" y="-400" width="2600" height="1500" fill="#eef1f6"/><rect x="-600" y="-400" width="2600" height="120" fill="#fff"/>`;
  for (let x = -500; x < 1800; x += 220) s += `<rect x="${x}" y="-280" width="120" height="16" rx="8" fill="#fff9e0"/>`;
  s += `<text x="640" y="90" ${F} font-weight="700" font-size="54" text-anchor="middle" fill="#c5ccd8" letter-spacing="5">GLOSSCORP</text>`;
  for (const ex of [420, 860]) {
    const open = 0;
    s += `<rect x="${ex - 110}" y="160" width="220" height="${GROUND - 160}" rx="6" fill="#aeb7c6"/><rect x="${ex - 100}" y="170" width="${100 - open}" height="${GROUND - 170}" fill="#d8dee8"/><rect x="${ex + open}" y="170" width="${100 - open}" height="${GROUND - 170}" fill="#d8dee8"/><path d="M${ex},170 v${GROUND - 170}" stroke="#9aa3b5" stroke-width="3"/>`;
    s += `<rect x="${ex + 120}" y="330" width="22" height="46" rx="6" fill="#fff" stroke="#aeb7c6" stroke-width="2"/><circle cx="${ex + 131}" cy="345" r="5" fill="#ffd23f"/><circle cx="${ex + 131}" cy="362" r="5" fill="#c5ccd8"/>`;
    s += `<rect x="${ex - 36}" y="128" width="72" height="24" rx="6" fill="#1b1a2a"/><text x="${ex}" y="146" ${F} font-weight="700" font-size="16" text-anchor="middle" fill="#ff8f3d">${Math.floor(t * .8) % 9 + 1}</text>`;
  }
  s += `<rect x="1100" y="490" width="70" height="110" rx="10" fill="#e0794f"/><circle cx="1135" cy="456" r="46" fill="#5dbb63"/><circle cx="1108" cy="420" r="28" fill="#4fa956"/><circle cx="1164" cy="424" r="26" fill="#7fd385"/>`;
  s += `<rect x="-600" y="${GROUND}" width="2600" height="500" fill="#c9d1dd"/>`;
  for (let x = -600; x < 2000; x += 140) s += `<path d="M${x},${GROUND} L${x - 200},1100" stroke="#bac3d1" stroke-width="2"/>`;
  s += `<rect x="-600" y="${GROUND}" width="2600" height="40" fill="#fff" opacity=".25"/>`;
  return s;
}
// outside: the street with the glass tower behind you
function glassTower(x, w = 520) {
  let s = `<rect x="${x - w / 2}" y="-300" width="${w}" height="${560 + 300}" fill="#8fc3e6"/>`;
  for (let r = -280; r < 560; r += 46) for (let c = x - w / 2 + 10; c < x + w / 2 - 20; c += 64) s += `<rect x="${c}" y="${r}" width="56" height="40" fill="${(Math.floor((r + 300) / 46) + Math.floor(c / 64)) % 3 ? '#a9d3f0' : '#c9e6fa'}"/>`;
  s += `<path d="M${x - w / 2},-300 l${w * .35},0 l-${w * .5},860 l-${w * .2},0Z" fill="#fff" opacity=".18"/>`;
  s += `<rect x="${x - 170}" y="470" width="340" height="90" fill="#5a6886"/><text x="${x}" y="455" ${F} font-weight="700" font-size="40" text-anchor="middle" fill="#fff" stroke="#5a6886" stroke-width="6" style="paint-order:stroke" letter-spacing="3">GLOSSCORP</text>`;
  for (const dx of [-80, 0, 80]) s += `<rect x="${x + dx - 34}" y="480" width="68" height="80" fill="#cfe9ff" opacity=".7"/>`;
  return s;
}
function streetGloss(t) { return street(t) + glassTower(640); }

// ---------- flash-forward sets ----------
function partyGuests(t, frantic = 1) {
  const G = [[200, FRIEND, .7], [360, KYLE, -.6], [930, MOM, -.8], [1090, EMPL, .5], [1230, FRIEND, -.4]];
  let s = '';
  G.forEach(([x, st, lk], i) => { s += person(Object.assign({ x, y: GROUND, h: 270, look: lk, mood: 'happy', talk: true, _who: 'g' + i, arms: i % 2 ? 'up' : undefined }, st, { mouth: ['vA', 'vE', 'laugh', 'vO', 'grin'][(Math.floor(t * 7) + i) % 5] }), t); });
  return s;
}
// little office studio (Little Oak): warm, small, a window with a tree
function studio(t) {
  let s = `<rect x="-600" y="-400" width="2600" height="1500" fill="#f6e7cf"/>`;
  s += `<rect x="760" y="110" width="400" height="300" rx="8" fill="#bfe8ff"/><circle cx="1060" cy="190" r="34" fill="#fff4c2"/>`;
  s += `<rect x="900" y="250" width="16" height="160" fill="#8a5a3c"/><circle cx="908" cy="240" r="${70 + Math.sin(t * 1.2) * 3}" fill="#6fbf73"/><circle cx="868" cy="270" r="40" fill="#5aa95f"/><circle cx="950" cy="214" r="36" fill="#86d08a"/>`;
  s += `<rect x="760" y="110" width="400" height="300" rx="8" fill="none" stroke="#fff" stroke-width="14"/><path d="M960,110 v300" stroke="#fff" stroke-width="10"/>`;
  for (let i = 0; i < 6; i++) { const x = 790 + ((i * 70 + t * 18) % 360), y = 430 + Math.sin(t + i) * 10; s += `<ellipse cx="${x}" cy="${y}" rx="26" ry="8" fill="#fff6cf" opacity=".35"/>`; }
  s += `<rect x="-600" y="${GROUND}" width="2600" height="500" fill="#c9a27a"/>`;
  return s;
}
function studioDesk(t) {
  let s = `<rect x="520" y="462" width="560" height="20" rx="6" fill="#b07d52"/><rect x="540" y="482" width="520" height="${GROUND + SEAT + 10 - 482}" fill="#9c6b44"/><rect x="540" y="482" width="520" height="8" fill="#8a5a3c"/>`;
  s += `<rect x="930" y="430" width="34" height="32" rx="5" fill="#e0794f"/><path d="M947,430 q-6,-30 -20,-40 M947,430 q4,-26 18,-34" stroke="#7a5236" stroke-width="3" fill="none"/><circle cx="925" cy="390" r="7" fill="#a5c26a"/><circle cx="966" cy="396" r="6" fill="#c9b36a"/>`;
  s += `<rect x="700" y="452" width="80" height="10" rx="3" fill="#2b2f45"/>`;
  return s;
}
// hands in front of the face (person() draws arms BEHIND the head): redraw the arms + hands on top
function handsOver(p) {
  const s = p.h / 100, [sx, sy] = p.sq || [1, 1], hs = p.hands; if (!hs) return '';
  const sh = [[-15, -58], [15, -58]];
  let g = `<g transform="translate(${p.x},${p.y + (p.dy || 0)}) rotate(${p.rot || 0}) scale(${(p.flip ? -1 : 1) * s * sx},${s * sy})">`;
  hs.forEach((h, i) => { const b = i ? 4 : -4; g += `<path d="M${sh[i][0]},${sh[i][1]} Q${(sh[i][0] + h[0]) / 2 + b},${(sh[i][1] + h[1]) / 2 + 4} ${h[0]},${h[1]}" stroke="${INK}" stroke-width="4.2" fill="none" stroke-linecap="round"/><circle cx="${h[0]}" cy="${h[1]}" r="3.8" fill="${INK}"/>`; });
  return g + '</g>';
}

// ================= ch02 sets & props =================
// screen-space rule pill, top centre (never in the subtitle band)
function ruleTag(t, t0, t1, txt, col = '#ffd23f') {
  if (t < t0 || t > t1 + .25) return '';
  const k = pop(t, t0, .3) * (t > t1 ? 1 - (t - t1) / .25 : 1);
  return `<g transform="translate(640,104) scale(${k})">${tag(txt, 0, 0, col, 28)}</g>`;
}
function fridge(x, y = 160) {
  return `<rect x="${x}" y="${y}" width="190" height="${GROUND - y}" rx="14" fill="#eef3f7" stroke="#b9c3cf" stroke-width="4"/><path d="M${x},${y + 150} h190" stroke="#b9c3cf" stroke-width="4"/><rect x="${x + 160}" y="${y + 40}" width="10" height="70" rx="5" fill="#b9c3cf"/><rect x="${x + 160}" y="${y + 180}" width="10" height="90" rx="5" fill="#b9c3cf"/>` +
    `<circle cx="${x + 40}" cy="${y + 30}" r="9" fill="#ff7a3d"/><circle cx="${x + 120}" cy="${y + 26}" r="8" fill="#4ecdc4"/>`;
}
// résumé on the fridge, with its crossed-out line
function fridgeResume(x, y, s, t, strikeK = 1) {
  let g = `<g transform="translate(${x},${y}) scale(${s}) rotate(-3)"><rect x="-34" y="-44" width="68" height="88" rx="3" fill="#fff" stroke="#9aa3b5" stroke-width="2"/><circle cx="0" cy="-44" r="5" fill="#ff4fa0"/>`;
  g += `<text x="0" y="-26" ${F} font-weight="700" font-size="9" text-anchor="middle" fill="#1b1a2a">RÉSUMÉ</text>`;
  for (let i = 0; i < 5; i++) g += `<rect x="-24" y="${-14 + i * 9}" width="${40 - (i % 3) * 8}" height="3" rx="1.5" fill="#c2c8d4"/>`;
  g += `<text x="-24" y="34" ${F} font-weight="600" font-size="7" fill="#1b1a2a">EXPERT IN EXCEL</text><path d="M-26,31.5 h${56 * strikeK}" stroke="#ff3b5c" stroke-width="2.2" stroke-linecap="round"/></g>`;
  return g;
}
// knit sweater (Mom's): zigzags over the torso; draw after person()
function knit(p) {
  const s = p.h / 100; let g = `<g transform="translate(${p.x},${p.y + (p.dy || 0)}) scale(${s})" opacity=".55">`;
  for (const yy of [-58, -50, -42]) { let d = `M-16,${yy}`; for (let x = -16; x < 16; x += 4) d += ` L${x + 2},${yy - 3} L${x + 4},${yy}`; g += `<path d="${d}" stroke="#fff" stroke-width="1.3" fill="none"/>`; }
  return g + '</g>';
}
const SWEATER = { shirt: '#c8553d', shirt2: '#a8432e', hoodie: false };
function headphones(p) {
  const s = p.h / 100, hy = p.y + (p.dy || 0) - 83 * s;
  return `<g transform="translate(${p.x},${hy}) scale(${s})"><path d="M-21,2 Q-23,-30 0,-31 Q23,-30 21,2" stroke="#2b2f45" stroke-width="4.5" fill="none"/><rect x="-27" y="-6" width="11" height="18" rx="5" fill="#ff4fa0" stroke="#2b2f45" stroke-width="2.5"/><rect x="16" y="-6" width="11" height="18" rx="5" fill="#ff4fa0" stroke="#2b2f45" stroke-width="2.5"/></g>`;
}
// round phone-call inset (screen space): who's on the other end
function callInset(t, t0, t1, name, o = {}) {
  if (t < t0 || t > t1 + .25) return '';
  const k = pop(t, t0, .35) * (t > t1 ? 1 - (t - t1) / .25 : 1), cx = o.x || 1100, cy = o.y || 190, r = 92;
  const p = npcP(name, t, 0, Object.assign({ h: 520, look: -.4, mood: 'happy' }, o.p || {}));
  p.y = 0; p.x = 0;
  const id = 'ci' + name.replace(/ /g, '');
  return `<g transform="translate(${cx},${cy}) scale(${k})" filter="url(#ds)"><clipPath id="${id}"><circle r="${r}"/></clipPath><circle r="${r + 8}" fill="#fff"/><g clip-path="url(#${id})"><rect x="-${r}" y="-${r}" width="${2 * r}" height="${2 * r}" fill="${o.bg || '#ffe7cc'}"/><g transform="translate(0,${r + 300})">${person(p, t)}</g></g><circle r="${r}" fill="none" stroke="#1b1a2a" stroke-width="5"/><g transform="translate(${r * .72},${-r * .72})"><circle r="20" fill="#2ecc71" stroke="#fff" stroke-width="4"/><path d="M-7,-5 q2,-4 5,-2 l2,3 q-1,3 2,6 q3,3 6,2 l3,2 q2,3 -2,5 q-9,1 -16,-16z" fill="#fff" transform="scale(.75)"/></g></g>`;
}
// a TV on a stand, with a host inside
function tvSet(x, y, t, o = {}) {
  let s = `<rect x="${x - 150}" y="${y - 190}" width="300" height="190" rx="12" fill="#1b1a2a"/><rect x="${x - 138}" y="${y - 178}" width="276" height="166" rx="6" fill="#ffe2f0"/>`;
  const cid = 'tvc' + Math.round(x);
  s += `<clipPath id="${cid}"><rect x="${x - 138}" y="${y - 178}" width="276" height="166" rx="6"/></clipPath><g clip-path="url(#${cid})">`;
  for (let i = 0; i < 8; i++) s += `<path d="M${x},${y - 60} L${x + Math.cos(i * .8 + t) * 300},${y - 60 + Math.sin(i * .8 + t) * 300} L${x + Math.cos(i * .8 + t + .3) * 300},${y - 60 + Math.sin(i * .8 + t + .3) * 300}Z" fill="#ffd23f" opacity=".35"/>`;
  s += person(npcP('TV HOST', t, x - 40, { y: y + 40, h: 210, look: .3, mood: 'happy', hands: [[-19, -35], [32, -62]], hold: `<rect x="-6" y="-26" width="16" height="30" rx="4" fill="#7bd389" stroke="#1b1a2a" stroke-width="2"/>` }), t);
  s += `<text x="${x + 70}" y="${y - 110}" ${F} font-weight="700" font-size="22" text-anchor="middle" fill="#ff4fa0" transform="rotate(-8 ${x + 70} ${y - 110})">9/10!</text></g>`;
  s += `<rect x="${x - 20}" y="${y}" width="40" height="${GROUND - y}" fill="#5a4636"/><rect x="${x - 90}" y="${GROUND - 12}" width="180" height="12" rx="4" fill="#5a4636"/>`;
  return s;
}
function rainWindow(x, y, w, h, t) {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#6f87a8"/>`;
  for (let i = 0; i < 26; i++) { const rx = x + ((rnd(i) * w + t * 30) % w), ry = y + ((rnd(i + 40) * h + t * 520) % h); s += `<path d="M${rx},${ry} l-6,22" stroke="#d9e8ff" stroke-width="2.4" opacity=".8"/>`; }
  return s + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="none" stroke="#fff" stroke-width="12"/><path d="M${x + w / 2},${y} v${h}" stroke="#fff" stroke-width="8"/>`;
}
function homeRoom(t, o = {}) {      // your living room: rainy window, couch, (TV)
  let s = `<rect x="-600" y="-400" width="2600" height="1500" fill="#f3e3c8"/>`;
  for (let x = -600; x < 2000; x += 70) s += `<rect x="${x}" y="-400" width="30" height="1500" fill="#efdcbc"/>`;
  s += rainWindow(120, 140, 300, 260, t);
  s += `<rect x="-600" y="${GROUND}" width="2600" height="500" fill="#b98a62"/>`;
  s += `<rect x="460" y="430" width="300" height="110" rx="26" fill="#5c6bc0"/><rect x="440" y="470" width="340" height="130" rx="20" fill="#7986cb"/>`;
  if (o.tv) s += tvSet(1000, 420, t);
  return s;
}
function storeFront(t) {           // corner store: shelves + counter with register
  let s = storeInside(t);
  s += `<rect x="760" y="440" width="420" height="160" fill="#4ecdc4"/><rect x="750" y="428" width="440" height="16" rx="5" fill="#f4fff8"/><rect x="980" y="380" width="90" height="50" rx="8" fill="#2b2f45"/><rect x="990" y="388" width="70" height="20" fill="#7fe3a0"/>`;
  return s;
}
function counterFront6() { return `<rect x="760" y="440" width="420" height="160" fill="#4ecdc4"/><rect x="750" y="428" width="440" height="16" rx="5" fill="#f4fff8"/><rect x="980" y="380" width="90" height="50" rx="8" fill="#2b2f45"/><rect x="990" y="388" width="70" height="20" fill="#7fe3a0"/>`; }
function signPost(x, txt, dir = 1) {
  return `<rect x="${x - 5}" y="380" width="10" height="${GROUND - 380}" fill="#6b7290"/><g transform="translate(${x},380)"><path d="M${dir > 0 ? -70 : 70},-22 h${dir * 120} l${dir * 22},22 l${-dir * 22},22 h${-dir * 120}z" fill="#2a9d8f" stroke="#1b1a2a" stroke-width="3"/>${label(dir * 6, 8, txt, 20, 700, '#fff')}</g>`;
}
function brickWall(x0, x1) {
  let s = `<rect x="${x0}" y="200" width="${x1 - x0}" height="${GROUND - 200}" fill="#c96b4f"/>`;
  for (let r = 0; r < 14; r++) for (let c = x0 + (r % 2) * 30; c < x1; c += 60) s += `<rect x="${c + 2}" y="${200 + r * 29 + 2}" width="56" height="25" rx="3" fill="#d9805f"/>`;
  return s + `<text x="${(x0 + x1) / 2 + 260}" y="260" ${F} font-weight="700" font-size="34" text-anchor="middle" fill="#fff" stroke="#8a3f2c" stroke-width="5" style="paint-order:stroke">DEAD END</text>`;
}
function houseDoor(x) {
  return `<rect x="${x - 180}" y="150" width="360" height="${GROUND - 150}" fill="#f6c28b"/><rect x="${x - 200}" y="130" width="400" height="26" rx="6" fill="#e9a86a"/><rect x="${x - 60}" y="330" width="120" height="${GROUND - 330}" rx="8" fill="#7a5236"/><circle cx="${x + 40}" cy="470" r="7" fill="#ffd23f"/><rect x="${x - 150}" y="220" width="70" height="80" rx="6" fill="#cfe9ff" stroke="#fff" stroke-width="6"/>`;
}
function juiceStall(x, t) {
  let s = `<rect x="${x - 120}" y="420" width="240" height="180" fill="#7bd389"/><rect x="${x - 135}" y="408" width="270" height="18" rx="5" fill="#fff"/>`;
  for (let i = 0; i < 4; i++) s += `<path d="M${x - 100 + i * 52},420 l18,0 l-2,-42 l-14,0z" fill="#9be15d" stroke="#1b1a2a" stroke-width="2"/>`;
  s += `<rect x="${x - 140}" y="170" width="280" height="60" rx="10" fill="#fff" stroke="#1b1a2a" stroke-width="3"/>${label(x, 210, 'MIRACLE JUICE', 28, 700, '#2a9d8f')}<path d="M${x - 130},230 v190 M${x + 130},230 v190" stroke="#8d96ab" stroke-width="6"/>`;
  return s;
}
// little globe with speech bubbles (ch2 gaze myth)
function globe(cx, cy, r, t, k = 1) {
  let s = `<g transform="translate(${cx},${cy}) scale(${k})"><circle r="${r}" fill="#8fd3f4" stroke="#1b1a2a" stroke-width="5"/>`;
  const land = ['M-60,-50 q30,-25 60,-5 l5,35 q-30,25 -45,10z', 'M-30,20 q20,-5 25,25 l-15,45 q-10,-20 -10,-50z', 'M20,-60 q50,-15 80,10 q10,30 -20,40 q-30,0 -45,-15z', 'M40,20 q25,0 30,30 q-15,30 -25,20 q-10,-25 -5,-50z'];
  const gid = 'glb' + Math.round(cx);
  s += `<clipPath id="${gid}"><circle r="${r - 3}"/></clipPath><g clip-path="url(#${gid})">`;
  for (const off of [-2 * r, 0, 2 * r]) for (const d of land) s += `<path d="${d}" transform="translate(${((t * 40) % (2 * r)) + off},0) scale(${r / 190})" fill="#8fd18a" stroke="#5e9a5a" stroke-width="2"/>`;
  s += `</g>`;
  return s + `<ellipse cx="${-r * .35}" cy="${-r * .4}" rx="${r * .25}" ry="${r * .12}" fill="#fff" opacity=".35"/></g>`;
}
function overpass(t) {   // on a footbridge, the street below
  let s = street(t);
  s += `<rect x="-700" y="470" width="3300" height="30" fill="#8d96ab"/><rect x="-700" y="500" width="3300" height="100" fill="#c5ccd8"/>`;
  for (let x = -700; x < 2600; x += 40) s += `<rect x="${x}" y="430" width="6" height="45" fill="#6b7290"/>`;
  s += `<rect x="-700" y="424" width="3300" height="10" rx="4" fill="#6b7290"/>`;
  return s;
}
function nightBedroom(t, dim = 0) {
  let s = bedroom();
  if (dim) s += `<rect x="-600" y="-400" width="2600" height="1500" fill="#0d0b1e" opacity="${.55 * dim}"/>`;
  return s;
}

// ================= ch03 sets =================
function bdayParty(t, o = {}) {      // Maya's living room at night: bunting, balloons, a disco light sweeping, snack table
  let s = `<rect x="-600" y="-400" width="2600" height="1500" fill="#4b3f72"/>`;
  for (let x = -600; x < 2000; x += 80) s += `<rect x="${x}" y="-400" width="36" height="1500" fill="#53467d"/>`;
  s += `<rect x="-100" y="130" width="300" height="250" rx="8" fill="#1d2147"/><circle cx="120" cy="190" r="22" fill="#fff6c9"/><rect x="-100" y="130" width="300" height="250" rx="8" fill="none" stroke="#e8e0ff" stroke-width="12"/>`;
  s += `<path d="M180,110 Q640,210 1140,110" stroke="#1b1a2a" stroke-width="3" fill="none"/>`;
  'HAPPY BDAY MAYA'.split('').forEach((ch, i) => { if (ch === ' ') return; const x = 230 + i * 62, y = 110 + Math.sin((i + .5) / 15 * Math.PI) * 88; s += `<path d="M${x - 26},${y} L${x + 26},${y} L${x},${y + 62}Z" fill="${['#ff7a3d', '#4ecdc4', '#ffd23f', '#b9a3e3', '#ff7fb0'][i % 5]}"/>${label(x, y + 28, ch, 22, 700, '#fff')}`; });
  [[1240, 200, '#ff7fb0'], [1160, 250, '#4ecdc4'], [60, 470, '#ffd23f']].forEach(([x, y, c], i) => { const b = Math.sin(t * 1.3 + i) * 6; s += `<path d="M${x},${y + 60 + b} q-8,60 6,140" stroke="#e8e0ff" stroke-width="2" fill="none" opacity=".5"/><ellipse cx="${x}" cy="${y + b}" rx="44" ry="54" fill="${c}"/><ellipse cx="${x - 14}" cy="${y - 20 + b}" rx="10" ry="16" fill="#fff" opacity=".4"/>`; });
  // disco light: two coloured beams sweeping
  for (let i = 0; i < 3; i++) { const a = Math.sin(t * .9 + i * 2.1) * .7; s += `<path d="M640,-60 L${640 + Math.tan(a - .12) * 760},700 L${640 + Math.tan(a + .12) * 760},700Z" fill="${['#ff7fb0', '#4ecdc4', '#ffd23f'][i]}" opacity=".12"/>`; }
  s += `<circle cx="640" cy="-50" r="26" fill="#cfd3dc" stroke="#9aa3b5" stroke-width="3"/>`;
  s += `<rect x="-600" y="${GROUND}" width="2600" height="500" fill="#8a6a9e"/>`;
  return s;
}
function snackTable(x) {
  return `<rect x="${x - 120}" y="470" width="240" height="16" rx="6" fill="#fff"/><rect x="${x - 104}" y="486" width="12" height="114" fill="#c9a"/><rect x="${x + 92}" y="486" width="12" height="114" fill="#c9a"/><path d="M${x - 70},470 q30,-34 60,0z" fill="#ffd23f" stroke="#1b1a2a" stroke-width="2"/><circle cx="${x - 50}" cy="458" r="5" fill="#f4a03c"/><circle cx="${x - 30}" cy="455" r="5" fill="#f4a03c"/><rect x="${x + 30}" y="440" width="20" height="30" rx="4" fill="#ff7fb0"/>`;
}
const CATLAMP = `<g transform="scale(.9)"><rect x="-14" y="-6" width="28" height="10" rx="3" fill="#8d6e63"/><ellipse cx="0" cy="-22" rx="16" ry="16" fill="#ffd23f" stroke="#1b1a2a" stroke-width="2"/><path d="M-13,-32 l-3,-12 l10,7z M13,-32 l3,-12 l-10,7z" fill="#ffd23f" stroke="#1b1a2a" stroke-width="2"/><circle cx="-5" cy="-24" r="2.4" fill="#1b1a2a"/><circle cx="7" cy="-21" r="3.2" fill="#1b1a2a"/><path d="M-4,-15 q4,3 8,-1" stroke="#1b1a2a" stroke-width="1.6" fill="none"/></g>`;
function balcony(t, o = {}) {
  let s = nightCity(t);
  s += motes(t, 30, -200, -100, 1700, 500, '#ffe9a8');
  s += `<rect x="-600" y="${GROUND - 20}" width="2600" height="520" fill="#3a3355"/>`;
  return s;
}
function balconyRail() {
  let s = `<rect x="-600" y="455" width="2600" height="12" rx="5" fill="#cfd3dc"/>`;
  for (let x = -600; x < 2000; x += 34) s += `<rect x="${x}" y="465" width="6" height="${GROUND - 465}" fill="#aab1c2"/>`;
  return s + `<rect x="-600" y="${GROUND - 6}" width="2600" height="12" fill="#aab1c2"/>`;
}
// Derek's tally under the badge (ch03 only)
function derekRow(t, n, others) {
  return `<g transform="translate(40,108)" filter="url(#ds)"><rect width="330" height="40" rx="20" fill="#1b1a2a" opacity=".92"/>${label(20, 27, 'DEREK', 17, 700, '#ffd23f', 'start')}${label(96, 28, String(n), 22, 700, '#fff', 'start')}${label(140, 27, 'EVERYONE ELSE', 14, 700, '#9b95b3', 'start')}${label(312, 28, String(others), 20, 700, '#fff', 'end')}</g>`;
}

// ================= ch04 sets =================
// bus interior; outside the windows the city slides by. pos(t) = distance travelled (stops for the billboard)
function busInside(t, pos, o = {}) {
  let s = `<rect x="-600" y="-400" width="2600" height="1500" fill="#e8e3d3"/><rect x="-600" y="-400" width="2600" height="520" fill="#d9d2bf"/>`;
  s += `<clipPath id="bwin"><rect x="-600" y="140" width="2600" height="240"/></clipPath><g clip-path="url(#bwin)"><rect x="-600" y="140" width="2600" height="240" fill="#bfe6ff"/>`;
  for (let i = -2; i < 14; i++) { const bx = ((i * 260 - pos) % 3380 + 3380) % 3380 - 700, h = 120 + rnd(i + 40 + Math.floor((i * 260 - pos) / 3380) * 13) * 120; s += `<rect x="${bx}" y="${380 - h}" width="220" height="${h}" fill="${['#f6c28b', '#8ec5e8', '#ef8f7a', '#b9a3e3'][((i % 4) + 4) % 4]}"/>`; for (let wy = 380 - h + 16; wy < 360; wy += 30) s += `<rect x="${bx + 20}" y="${wy}" width="40" height="16" fill="#fff7e6"/><rect x="${bx + 120}" y="${wy}" width="40" height="16" fill="#fff7e6"/>`; }
  if (o.billboard) s += o.billboard;
  s += `</g>`;
  for (let x = -560; x < 2000; x += 340) s += `<rect x="${x}" y="132" width="24" height="256" fill="#c9c2b4"/>`;
  s += `<rect x="-600" y="132" width="2600" height="14" fill="#c9c2b4"/><rect x="-600" y="376" width="2600" height="16" fill="#c9c2b4"/>`;
  for (let x = -400; x < 1900; x += 300) s += `<rect x="${x}" y="-400" width="10" height="${GROUND + 400}" fill="#ffd23f"/>`;      // grab poles
  s += `<rect x="-600" y="-10" width="2600" height="14" fill="#9aa3b5"/>`;
  for (let x = -560; x < 1900; x += 90) s += `<path d="M${x},4 v40" stroke="#9aa3b5" stroke-width="3"/><rect x="${x - 10}" y="44" width="20" height="14" rx="7" fill="none" stroke="#9aa3b5" stroke-width="3"/>`;
  s += `<rect x="-600" y="${GROUND}" width="2600" height="500" fill="#7d8597"/>`;
  return s;
}
function billboard6(x, t) {     // the "quiet" poster seen through the bus window
  let s = `<rect x="${x - 150}" y="180" width="300" height="150" rx="8" fill="#1b1a2a"/><rect x="${x - 140}" y="190" width="280" height="130" rx="4" fill="#fffdf6"/>`;
  for (let r = 0; r < 3; r++) s += `<circle cx="${x}" cy="255" r="${18 + r * 18 + Math.sin(t * 2 + r) * 2}" fill="none" stroke="#2a9d8f" stroke-width="${5 - r}" opacity="${1 - r * .25}"/>`;
  s += `<rect x="${x - 6}" y="330" width="12" height="60" fill="#6b7290"/>`;
  return s;
}
function deli(t) {
  let s = `<rect x="-600" y="-400" width="2600" height="1500" fill="#fdf0d5"/>`;
  for (let x = -600; x < 2000; x += 60) s += `<rect x="${x}" y="-400" width="30" height="1500" fill="#fbe8c4"/>`;
  s += `<rect x="760" y="90" width="440" height="190" rx="12" fill="#1f2a26" stroke="#c49a6c" stroke-width="10"/>` + label(980, 140, 'SANDWICHES', 32, 700, '#fff') + label(820, 190, 'Tuna ........ 7', 22, 500, '#e9e3d6', 'start') + label(820, 228, 'Turkey ...... 8', 22, 500, '#ffd23f', 'start');
  s += `<rect x="-600" y="${GROUND}" width="2600" height="500" fill="#c48f62"/>`;
  return s;
}
function deliCase(x) {
  let s = `<rect x="${x - 260}" y="420" width="520" height="180" fill="#e0794f"/><path d="M${x - 260},420 l40,-90 h440 l40,90z" fill="#cfe9ff" opacity=".6" stroke="#9aa3b5" stroke-width="3"/>`;
  s += `<rect x="${x - 200}" y="390" width="150" height="30" rx="6" fill="#cfd6c1"/>${label(x - 125, 412, 'TUNA', 16, 700, '#6b7290')}<rect x="${x + 50}" y="390" width="150" height="30" rx="6" fill="#f4c7a1"/>${label(x + 125, 412, 'TURKEY', 16, 700, '#a0522d')}`;
  return s;
}
function garage(t) {
  let s = `<rect x="-600" y="-400" width="2600" height="1500" fill="#cfd6df"/>`;
  for (let y = 60; y < GROUND; y += 34) s += `<rect x="-600" y="${y}" width="2600" height="4" fill="#bac3cf"/>`;
  s += `<rect x="-600" y="-400" width="2600" height="150" fill="#3d5a80"/>` + `<text x="640" y="-290" ${F} font-weight="700" font-size="40" text-anchor="middle" fill="#fff">AUTO REPAIR</text>`;
  s += `<rect x="-600" y="${GROUND}" width="2600" height="500" fill="#8a93a8"/><path d="M-600,${GROUND + 40} H2000" stroke="#ffd23f" stroke-width="8" stroke-dasharray="40 30"/>`;
  const lift = 120 + Math.sin(t * .6) * 4;
  s += `<rect x="830" y="${GROUND - lift}" width="20" height="${lift}" fill="#6b7290"/><rect x="1090" y="${GROUND - lift}" width="20" height="${lift}" fill="#6b7290"/>`;
  s += car4(970, GROUND - lift, '#ff6b6b', 1.6);
  return s;
}
function littleOakOutside(t, inner = '') {
  let s = street(t);
  s += `<rect x="260" y="120" width="760" height="${GROUND - 120}" fill="#f4e1c1"/><rect x="240" y="100" width="800" height="30" rx="8" fill="#b07d52"/>`;
  s += `<rect x="300" y="150" width="680" height="70" rx="10" fill="#2a9d8f"/>` + label(640, 198, 'LITTLE OAK STUDIO', 40, 700, '#fff');
  s += `<g transform="translate(260,198)"><rect x="-8" y="-34" width="16" height="34" fill="#7a5236"/><circle cx="0" cy="-48" r="24" fill="#6fbf73"/><circle cx="-14" cy="-38" r="14" fill="#5aa95f"/></g>`;
  s += `<clipPath id="oakwin"><rect x="320" y="250" width="420" height="270" rx="6"/></clipPath><g clip-path="url(#oakwin)"><rect x="320" y="250" width="420" height="270" fill="#f6e7cf"/>${inner}</g>`;
  s += `<rect x="320" y="250" width="420" height="270" rx="6" fill="#fff" opacity=".12"/><rect x="320" y="250" width="420" height="270" rx="6" fill="none" stroke="#b07d52" stroke-width="10"/>`;
  s += `<rect x="600" y="270" width="110" height="70" rx="4" fill="#fff" stroke="#1b1a2a" stroke-width="2" transform="rotate(4 655 305)"/>` + `<g transform="rotate(4 655 305)">${label(655, 300, 'NOW', 18, 700, '#ff4fa0')}${label(655, 324, 'HIRING', 18, 700, '#ff4fa0')}</g>`;
  s += `<rect x="790" y="300" width="160" height="${GROUND - 300}" rx="6" fill="#7a5236"/><circle cx="925" cy="460" r="7" fill="#ffd23f"/><rect x="805" y="320" width="130" height="110" rx="4" fill="#cfe9ff" opacity=".7"/>`;
  return s;
}
function draftSheet(x, y, s = 1, rot = 0) {
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><rect x="-30" y="-40" width="60" height="80" rx="3" fill="#fff" stroke="#9aa3b5" stroke-width="2"/><circle cx="0" cy="-14" r="14" fill="#ffd23f"/><path d="M-20,20 h40 M-20,28 h28" stroke="#c2c8d4" stroke-width="3"/><path d="M-22,-30 l44,58" stroke="#ff3b5c" stroke-width="2" opacity=".6"/></g>`;
}
