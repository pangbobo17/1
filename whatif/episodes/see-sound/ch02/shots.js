// EP4 ch02 — TUESDAY: the kitchen lab. Loud = big, high = sharp, low = round, long = lingers. Salt on a pot lid → Chladni (FACT TAG).
// RULE: anything spanning shots is timed off a line (t - at(key)), never the shot-local `lt`.
CH.drift = 24;
const camZ = (t, sh) => { const k = seg(t, sh.a, sh.b), c = sh.cam || [C(1, 0, 0), C(1, 0, 0)]; return lerp(c[0].z, c[1].z, ioc(k)) * (1 + .1 * k); };
const AT = (k, f) => at(k) + DUR[k] * f;

// ---------- key moments ----------
const T_SOFT = () => AT('d', .3), T_HARD = () => AT('e', .25);
const TAPS = () => LAB.glasses.map((_, i) => AT('h', .08 + i * .075));          // six taps, empty → full
const T_POT = () => AT('l', .22), T_CLAP2 = () => AT('l', .78);
const NOTES = () => [AT('n', .45), AT('n', .55), AT('n', .68)];                  // eye, eye, smile
const THUMPS = () => [AT('o', .38), AT('o', .46), AT('o', .54)];
const T_SALT = () => AT('q', .2);

// where you stand at each station
function heroX(t) {
  const st = [[0, 560], [at('g') - .2, 370], [at('i') - .2, 840], [at('k') - .2, 670], [at('n') - .2, 840], [at('q') - .2, 700], [at('t') - .2, 560]];
  let x = st[0][1];
  for (let i = 1; i < st.length; i++) if (t > st[i][0]) x = lerp(st[i - 1][1], st[i][1], ioc(seg(t, st[i][0], st[i][0] + .7)));
  return x;
}
const clapHands = (t, tc) => { const q = t - tc; if (q < -.35 || q > .4) return null; const k = q < 0 ? 1 - seg(q, -.35, 0) : seg(q, 0, .4); return [[-4 - 14 * k, -60], [4 + 14 * k, -60]]; };
function you(t) {
  const x = heroX(t);
  let o = { look: 0, lookY: -.3, mood: 'normal' };
  for (const tc of [T_SOFT(), T_HARD(), T_CLAP2()]) { const h = clapHands(t, tc); if (h) { o.hands = h; o.mood = tc === T_HARD() ? 'squint' : 'happy'; } }
  if (t > at('e') - .2 && t < T_HARD() - .35) o.hands = [[-30, -66], [30, -66]];                       // wind up
  if (t > at('h') - .2 && t < at('i') - .3) { const k = TAPS().findIndex(tp => t < tp + .2); o.hands = [[-19, -35], [k >= 0 && t > TAPS()[k] - .15 ? 16 : 22, -44]]; o.hold = `<path d="M0,0 L-10,10" stroke="#c9ced6" stroke-width="3" stroke-linecap="round"/>`; o.look = -.6; o.lookY = .7; }
  if (t > at('i') - .2 && t < at('k') - .2) { o.hands = [[-19, -35], [10, -64]]; o.hold = PHONE_H; o.look = -.4; o.lookY = -.6; }
  if (t > at('k') - .2 && t < at('n') - .2) { const hit = Math.abs(t - T_POT()) < .15; o.hands = [[-19, -35], [24, hit ? -36 : -52]]; o.hold = `<path d="M0,0 L14,8" stroke="#c9ced6" stroke-width="3" stroke-linecap="round"/>`; o.look = .4; o.lookY = -.8; for (const tc of [T_CLAP2()]) { const h = clapHands(t, tc); if (h) o.hands = h; } }
  if (t > at('n') - .2 && t < at('q') - .2) { o.hands = [[-19, -35], [12, -70]]; o.hold = PHONE_H; o.lookY = -.8; o.mood = t > at('o') ? 'shock' : 'happy'; }
  if (t > at('q') - .2 && t < at('t') - .2) { o.hands = [[-19, -35], [24, -54 + Math.sin(t * 9) * 2]]; o.look = .3; o.lookY = .8; }
  if (t > at('t') - .2) { o.hands = [[-19, -35], [30, -74]]; o.look = -1; o.lookY = -.3; o.mood = t > at('u') ? 'happy' : 'normal'; }
  if (t > at('v')) { o.look = 1; o.lookY = -.2; o.mood = 'normal'; o.hands = null; delete o.hands; }
  return person(hero(t, x, o), t);
}
const chest = t => [heroX(t) + 40, 400];

// ---------- shapes ----------
function clapShapes(t) {
  let s = '';
  // soft clap: grape-sized, flies off when the big one hits it
  if (t > T_SOFT()) {
    const x0 = heroX(T_SOFT()) + 46, y0 = 392;
    let x = x0 + (t - T_SOFT()) * 10, y = y0 - (t - T_SOFT()) * 14;
    const hit = T_HARD() + .25; if (t > hit) { const q = t - hit; x += q * 420; y -= q * 160 - q * q * 120; }
    const a = 1 - seg(t, hit + .8, hit + 1.2);
    s += sndStar(x, y, 13 * pop(t, T_SOFT(), .2), t, { n: 8, inner: .62, fill: '#ffe7a8', label: 'clap', a, spin: 20 });
  }
  if (t > T_HARD()) {
    const g = pop(t, T_HARD(), .3), q = t - T_HARD(), x = heroX(T_HARD()) + 60 + Math.min(q, .4) * 120, y = 380 - q * 10;
    const a = 1 - seg(t, at('g') + .2, at('g') + 1.2);
    s += sndStar(x, y, 74 * g, t, { n: 8, inner: .62, fill: '#ffd27a', label: 'CLAP', a, spin: 8 });
  }
  return s;
}
const clapTags = (t, z) => {
  let s = '';
  if (t > T_SOFT() + .2 && t < T_HARD() + .3) { const x0 = heroX(T_SOFT()) + 46; s += soundTag(x0 + 110, 330, ['55 dB', '2,000 Hz'], pop(t, T_SOFT() + .2, .3), z, { ax: x0 + 8, ay: 384 }); }
  if (t > T_HARD() + .3 && t < at('g') + .6) { const x = heroX(T_HARD()) + 108; s += `<g opacity="${1 - seg(t, at('g'), at('g') + .6)}">${soundTag(x + 10, 262, ['85 dB', '2,000 Hz'], pop(t, T_HARD() + .3, .3), z, { ax: x, ay: 306 })}</g>`; }
  return s;
};
function glassPos(i, t) { const q = Math.max(0, t - TAPS()[i]); return [LAB.glasses[i] + 8 + q * 38, 440 - Math.min(q, 1.4) * 100 - (i % 2) * 22]; }
function glassShapes(t) {
  let s = '';
  TAPS().forEach((tp, i) => {
    if (t < tp) return; const q = t - tp, a = 1 - seg(t, at('j') + DUR.j, at('k') + .3);
    const [x, y] = glassPos(i, t), r = 12 + i * 2.5, g = pop(t, tp, .2);
    if (i < 5) s += sndStar(x, y, r * g, t, { n: 8 - Math.min(i, 3), inner: .38 + i * .11, fill: ['#e9eef6', '#e3f0ff', '#d6e8ff', '#c9e0ff', '#bcd7ff'][i], label: i === 0 ? 'tink' : '', a, spin: 30 - i * 5 });
    else s += sndBubble(x, y, r * g * 1.1, t, { fill: '#a9c8ff', label: 'tonk', a });
  });
  return s;
}
function glassTags(t, z) {
  let s = ''; const tp = TAPS(), a = 1 - seg(t, AT('h', .9), at('i'));
  if (t > tp[0] + .3 && a > 0) { const [x, y] = glassPos(0, t); s += `<g opacity="${a}">${soundTag(x + 10, y - 62, ['2,800 Hz'], pop(t, tp[0] + .3, .3), z, { ax: x, ay: y - 14 })}</g>`; }
  if (t > tp[5] + .3 && a > 0) { const [x, y] = glassPos(5, t); s += `<g opacity="${a}">${soundTag(x + 20, y + 70, ['600 Hz'], pop(t, tp[5] + .3, .3), z, { ax: x, ay: y + 22 })}</g>`; }
  return s;
}
function ringShape(t) {              // ringtone sliding low → high: round grows spikes
  if (t < at('i') + .3 || t > at('k')) return '';
  const k = seg(t, at('i') + .4, AT('i', .95)), a = 1 - seg(t, at('j') + DUR.j * .9, at('k'));
  return sndStar(LAB.phone[0] + 110, 330 - k * 30, 34 + k * 10, t, { n: 10, inner: lerp(.97, .4, k), fill: lerp(0, 1, k) > .5 ? '#ffd6f0' : '#e0d4ff', label: 'ring', a, spin: 10 });
}
function hiLo(t, z) {
  if (t < at('j') - .1 || t > at('k') + .2) return '';
  const a = 1 - seg(t, at('k'), at('k') + .2), x0 = 450, x1 = 640;
  return `<g opacity="${a}">${sndStar(x0, 300, 34, t, { n: 8, inner: .38, fill: '#e3f0ff', spin: 20 })}${sndBubble(x1, 300, 34, t, { fill: '#a9c8ff' })}${soundTag(x0, 236, ['HIGH = SHARP'], pop(t, at('j'), .3), z, { col: '#ffd23f' })}${soundTag(x1, 236, ['LOW = ROUND'], pop(t, at('j') + DUR.j * .5, .3), z, { col: '#ffd23f' })}</g>`;
}
function potRing(t) {
  if (t < T_POT()) return '';
  const q = t - T_POT(), a = 1 - seg(t, at('m') + DUR.m * .7, at('n') + .3);
  const r = 60 * pop(t, T_POT(), .4), wob = Math.sin(q * 6) * 6 * Math.exp(-q * .3);
  const x = LAB.pot[0] + 50, y = 380 - Math.min(q, 2) * 50;
  return `<g opacity="${a}" transform="translate(${x},${y})"><ellipse rx="${r + wob}" ry="${r - wob}" fill="none" stroke="#1b1a2a" stroke-width="22"/><ellipse rx="${r + wob}" ry="${r - wob}" fill="none" stroke="#b9c8ff" stroke-width="15"/>${r > 20 ? label(0, 9, 'BONG', 26, 700, '#1b1a2a') : ''}</g>`;
}
const potTag = (t, z) => { if (t < T_POT() + .3) return ''; const a = 1 - seg(t, at('m'), at('m') + .5); if (a <= 0) return ''; const y = 380 - Math.min(t - T_POT(), 2) * 50; return `<g opacity="${a}">${soundTag(LAB.pot[0] + 200, y - 90, ['65 dB', '220 Hz'], pop(t, T_POT() + .3, .3), z, { ax: LAB.pot[0] + 90, ay: y - 40 })}</g>`; };
function quickClap(t) { const q = t - T_CLAP2(); if (q < 0 || q > .45) return ''; return sndStar(heroX(t) + 44, 390, 22 * (q < .1 ? q / .1 : 1 - (q - .1) / .35), t, { n: 8, inner: .62, fill: '#ffe7a8' }); }
function smiley(t) {
  const [e1, e2, sm] = NOTES(); if (t < e1) return ''; const a = 1 - seg(t, at('p') + .2, at('p') + DUR.p + .4), cx = 640, cy = 250, sc = 1 - .4 * seg(t, at('p'), at('p') + DUR.p);
  let s = `<g opacity="${a}" transform="translate(${cx},${cy}) scale(${sc}) translate(${-cx},${-cy})">`;
  s += sndStar(cx - 60, cy - 30, 24 * pop(t, e1, .25), t, { n: 7, inner: .4, fill: '#ffd6f0', spin: 30 });
  if (t > e2) s += sndStar(cx + 60, cy - 30, 24 * pop(t, e2, .25), t, { n: 7, inner: .4, fill: '#ffd6f0', spin: -30 });
  if (t > sm) { const k = ioc(seg(t, sm, sm + .6)); s += `<path d="M${cx - 90 * k},${cy + 40} Q${cx},${cy + 40 + 90 * k} ${cx + 90 * k},${cy + 40}" stroke="#1b1a2a" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M${cx - 90 * k},${cy + 40} Q${cx},${cy + 40 + 90 * k} ${cx + 90 * k},${cy + 40}" stroke="#a9c8ff" stroke-width="22" fill="none" stroke-linecap="round"/>`; }
  return s + '</g>';
}
function thumps(t) {
  let s = ''; THUMPS().forEach((tt, i) => { if (t < tt) return; const q = t - tt, x = 420 + i * 230, y = 640 - Math.min(q, 1.5) * 170; s += sndBubble(x, y, 40 * pop(t, tt, .3), t, { fill: '#c9b38f', label: 'THUMP', a: 1 - seg(q, 2, 3) }); }); return s;
}
// salt falling from your hand onto the lid (side view)
function saltFall(t) { if (t < T_SALT() - .6 || t > T_SALT() + .6) return ''; let s = ''; for (let i = 0; i < 26; i++) { const k = ((t * 2.2 + rnd(i) ) % 1); s += `<rect x="${LAB.pot[0] + (rnd(i + 7) - .5) * 40}" y="${380 + k * 60}" width="3" height="3" fill="#fff" stroke="#1b1a2a" stroke-width=".6"/>`; } return s; }

// ---------- world ----------
function kitchenNight(t) {
  let s = kitchen(t);
  s += `<rect x="760" y="140" width="300" height="230" rx="10" fill="#1d2147"/>`; for (let i = 0; i < 18; i++) s += `<rect x="${775 + (i % 6) * 46}" y="${200 + Math.floor(i / 6) * 50}" width="16" height="20" fill="${rnd(i) > .4 ? '#ffe7a0' : '#2b2f6b'}"/>`;
  s += `<rect x="760" y="140" width="300" height="230" rx="10" fill="none" stroke="#fff" stroke-width="14"/><path d="M910,140 v230 M760,255 h300" stroke="#fff" stroke-width="10"/>`;
  return s + `<rect x="-400" y="-300" width="2100" height="1300" fill="#1a1440" opacity=".16"/>`;
}
function lab(t, o = {}) {
  let w = kitchenNight(t);
  const ri = TAPS().findIndex(tp => t > tp && t < tp + .5);
  w += you(t) + labTable(t, { ring: ri, salt: t > T_SALT(), phoneOn: t > at('i') && t < at('q') });
  w += clapShapes(t) + glassShapes(t) + ringShape(t) + potRing(t) + quickClap(t) + smiley(t) + thumps(t) + saltFall(t);
  if (t > at('t') - .2) w += stickyFit(250, 215, ['LOUD = BIG', 'HIGH = SHARP', 'LOW = ROUND'], pop(t, AT('t', .15), .35), -4);
  return w;
}
const tagsOn = (t, sh) => { const z = camZ(t, sh); return clapTags(t, z) + glassTags(t, z) + hiLo(t, z) + potTag(t, z); };
function sh_lab(t, lt, sh) { return { world: lab(t) + tagsOn(t, sh), screen: t < 4 ? pacer(t, .2, 'TUESDAY', 19, 30, 19, 31, 3.2) : '' }; }
// top view of the lid (Chladni)
function sh_lid(t, lt, sh) {
  const k1 = seg(t, AT('q', .55), AT('q', .95)), k2 = seg(t, AT('r', .72), AT('r', .9));
  const rot = (t - at('q')) * 14, bg = `<rect x="-400" y="-300" width="2100" height="1300" fill="#f08a5d"/>` + [0, 1, 2, 3, 4, 5].map(i => `<circle cx="${(i * 260 + t * 40) % 1600 - 200}" cy="${100 + (i % 3) * 260}" r="60" fill="#f59a70"/>`).join('');
  let w = bg + `<g transform="rotate(${rot} 500 390)">` + (k2 > 0 ? saltLid2(500, 390, 175, k2, t) : saltLid(500, 390, 175, k1, t)) + '</g>';
  w += sndEmit(t, AT('q', .5), 1e9, { x: 500, y: 390, rate: 3, life: 1.6, vx: 0, vy: -90, spread: 260, kind: 'star', n: 8, size: 14, fill: '#e9eef6', label: 'tak', seed: 5 });
  const z = camZ(t, sh), f0 = AT('r', .02), fa = 1 - seg(t, AT('r', .45), AT('r', .52));
  if (t > f0 && fa > 0) w += `<g opacity="${fa}">${factTag(950, 250, '1787', 'Sand on a vibrating plate forms patterns', 'E. Chladni, Entdeckungen über die Theorie des Klanges (1787)', pop(t, f0, .35), z)}</g>`;
  return { world: w };
}
// a second note: same grains, different pattern (rotated diameters, other rings)
function saltLid2(cx, cy, R, k, t) {
  let s = `<circle cx="${cx}" cy="${cy}" r="${R + 14}" fill="#8f99a5" stroke="#1b1a2a" stroke-width="5"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="#b8c0c9" stroke="#1b1a2a" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="${R * .12}" fill="#1b1a2a"/>`;
  for (let i = 0; i < 420; i++) {
    const kind = i % 6, a0 = kind < 4 ? kind * Math.PI / 4 : rnd(i + 1900) * Math.PI * 2, r0 = kind < 4 ? (rnd(i + 2900) - .5) * 2 * R * .9 : R * (kind === 4 ? .45 : .78);
    const a1 = kind < 3 ? kind * Math.PI / 3 + Math.PI / 6 : rnd(i + 1900) * Math.PI * 2, r1 = kind < 3 ? (rnd(i + 2900) - .5) * 2 * R * .9 : R * [0, 0, 0, .3, .6, .86][kind];
    const x = lerp(cx + Math.cos(a0) * r0, cx + Math.cos(a1) * r1, ioc(k)), y = lerp(cy + Math.sin(a0) * r0, cy + Math.sin(a1) * r1, ioc(k));
    s += `<rect x="${x - 1.6}" y="${y - 1.6}" width="3.2" height="3.2" fill="#fff"/>`;
  }
  return s;
}

// ---------- timeline ----------
const HY = GROUND - 83 * 2.9;
MUS('soft', 'track:bossa_antigua@60');
S(sh_lab, { cam: [C(1.05, 640, 340), C(1.12, 640, 345)] }); Wt(.4); L('a', .3);
S(sh_lab, { cam: [C(1.7, 700, 430), C(1.85, 720, 440)] }); L('b', .3);
TL.shots.push({ a: AT('b', .55), f: sh_lab, cam: [C(1.5, 620, 400), C(1.6, 610, 400)] });
S(sh_lab, { cam: [CF(580, 1.9, 300), CF(585, 2.0, 300)] }); L('c', .2);
X('pop', DUR.d * .3, { amp: .25, f: 1800 }); L('d', .25);
S(sh_lab, { cam: [C(1.5, 640, 340), C(1.6, 660, 330)] }); X('thud', DUR.e * .25, { amp: .45 }); X('cardpop', DUR.e * .25, { amp: .4 }); X('pop', DUR.e * .25 + .27, { amp: .3, f: 900 }); L('e', .25);
S(sh_lab, { cam: [C(2.0, 660, 330), C(2.1, 680, 330)] }); L('f', .3);
S(sh_lab, { cam: [C(1.9, 520, 410), C(2.0, 525, 400)] }); L('g', .2);
LAB.glasses.forEach((_, i) => X('ding', DUR.h * (.08 + i * .075), { amp: .22, f: Math.round(2800 * Math.pow(600 / 2800, i / 5)) })); L('h', .3);
TL.shots.push({ a: AT('h', .65), f: sh_lab, cam: [C(1.4, 560, 330), C(1.55, 600, 320)] });
TL.shots.push({ a: AT('h', .28), f: sh_lab, cam: [C(1.6, 600, 340), C(1.7, 620, 330)] });
S(sh_lab, { cam: [C(1.8, 920, 360), C(1.9, 930, 350)] }); X('blips', .5, { amp: .2 }); L('i', .3);
S(sh_lab, { cam: [C(1.9, 545, 290), C(2.0, 545, 290)] }); L('j', .3);
S(sh_lab, { cam: [C(2.0, 740, 410), C(2.1, 750, 400)] }); L('k', .2);
X('ding', DUR.l * .22, { amp: .4, f: 220 }); X('drone', DUR.l * .22, { amp: .12, d: 5 }); X('pop', DUR.l * .78, { amp: .25, f: 1500 }); L('l', .3);
TL.shots.push({ a: AT('l', .5), f: sh_lab, cam: [C(1.5, 720, 350), C(1.6, 700, 350)] });
S(sh_lab, { cam: [C(1.8, 820, 320), C(1.9, 830, 310)] }); L('m', .3);
S(sh_lab, { cam: [C(1.3, 700, 320), C(1.4, 660, 300)] }); X('ding', DUR.n * .45, { amp: .2, f: 1900 }); X('ding', DUR.n * .55, { amp: .2, f: 1900 }); X('ding', DUR.n * .68, { amp: .22, f: 420 }); L('n', .3);
TL.shots.push({ a: AT('n', .62), f: sh_lab, cam: [C(1.9, 640, 260), C(2.0, 640, 260)] });
S(sh_lab, { cam: [C(1.2, 640, 380), C(1.3, 640, 390)] }); for (let i = 0; i < 3; i++) X('thud', DUR.o * (.38 + i * .08), { amp: .55 }); L('o', .2);
S(sh_lab, { cam: [CF(860, 2.2, 310), CF(860, 2.3, 310)] }); L('p', .3);
S(sh_lab, { cam: [C(2.0, 760, 420), C(2.2, 780, 430)] }); X('taps', DUR.q * .2, { n: 10, amp: .08 }); L('q', .3);
TL.shots.push({ a: AT('q', .45), f: sh_lid, cam: [C(1.25, 520, 390), C(1.35, 510, 390)] });
for (let i = 0; i < 6; i++) X('tap', -DUR.q * .4 + i * .35, { amp: .12, seed: i });
S(sh_lid, { cam: [C(1.0, 680, 360), C(1.08, 690, 360)] }); L('r', .3);
TL.shots.push({ a: AT('r', .3), f: sh_lid, cam: [C(1.3, 560, 380), C(1.15, 600, 370)] });
TL.shots.push({ a: AT('r', .78), f: sh_lab, cam: [C(1.6, 720, 360), C(1.75, 730, 350)] });
TL.shots.push({ a: AT('r', .55), f: sh_lid, cam: [C(1.6, 500, 390), C(1.8, 500, 390)] });
X('ding', -DUR.r * .3, { amp: .2, f: 880 });
S(sh_lab, { cam: [C(1.4, 700, 330), C(1.55, 690, 330)] }); L('s', .3);
S(sh_lab, { cam: [C(1.9, 380, 280), C(2.0, 390, 280)] }); X('pop', DUR.t * .15, { amp: .2 }); L('t', .3);
S(sh_lab, { cam: [CF(520, 1.8, 310), CF(525, 1.95, 310)] }); L('u', .25);
S(sh_lab, { cam: [C(1.5, 760, 300), C(1.7, 860, 280)] }); L('v', .6);
splitLong(4.5, 3.2, s => s.f !== sh_lid); TL.shots.sort((p, q) => p.a - q.a);
CH.fadeIn = .3; CH.fadeOut = .5;
END(.2);
