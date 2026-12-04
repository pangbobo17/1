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
const liesBy = t => LIES.filter(l => l.t <= t).length;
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
function lieWorld(t, z = 1) { return LIES.filter(l => l.kind !== 'big' && !l.scr).map(l => lieMark(l, t, z)).join('') + TRUTHS.map(q => halo(q, t)).join(''); }
function lieScreen(t, o = {}) { return (o.noSpecks ? '' : specks(t, o.specks || 1)) + LIES.filter(l => l.kind === 'big').map(l => bigCracks(l, t)).join('') + LIES.filter(l => l.scr && l.kind !== 'big').map(l => lieMark(l, t)).join('') + (o.noBadge ? '' : liesBadge(t, o)); }

// ---------- LIES HEARD badge (top left; pops in with the first lie) ----------
function liesBadge(t, o = {}) {
  if (!LIES.length || t < LIES[0].t || o.noBadge) return '';
  const n = liesBy(t), l = lastLie(t), k = t - l.t, fl = k < .5;
  const big = l.kind === 'big', col = fl ? (big ? '#ff3b5c' : '#5b6178') : '#1b1a2a';
  const s = pop(t, LIES[0].t, .35) * (1 + (fl ? .22 * (1 - k / .5) : 0));
  const sh = fl && big ? Math.sin(k * 80) * 6 * (1 - k / .5) : 0;
  const lab = o.label || 'LIES HEARD';
  const Wd = 176 + String(n).length * 18;
  return `<g transform="translate(${40 + sh},40) scale(${s})" filter="url(#ds)"><rect width="${Wd}" height="60" rx="30" fill="${col}"/>
  <path d="M28,30 m-11,0 a11,11 0 1,1 22,0 a11,11 0 1,1 -22,0" fill="none" stroke="#ff8fa0" stroke-width="3"/><path d="M28,22 l-4,8 l6,1 l-4,8" stroke="#ff8fa0" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="50" y="38" ${F} font-weight="700" font-size="17" fill="#ff8fa0">${lab}</text>
  <text x="${Wd - 22}" y="42" ${F} font-weight="700" font-size="${30 * (fl ? 1 + .25 * (1 - k / .5) : 1)}" text-anchor="end" fill="#fff">${n}</text></g>`;
}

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
  let s = `<rect x="520" y="462" width="560" height="20" rx="6" fill="#b07d52"/><rect x="540" y="482" width="16" height="118" fill="#8a5a3c"/><rect x="1044" y="482" width="16" height="118" fill="#8a5a3c"/>`;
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
