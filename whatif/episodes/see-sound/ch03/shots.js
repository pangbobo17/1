// EP4 ch03 — WEDNESDAY: the city is too loud to look at. Street → subway (train wall, hands on hat, pole) → map: Krakatoa (FACT TAG)
// → office (sandbag words, glass door) → bench (sharp vs round) → home, windows shut.
// RULE: anything spanning shots is timed off a line (t - at(key)), never the shot-local `lt`.
CH.drift = 12;
const camZ = (t, sh) => { const k = seg(t, sh.a, sh.b), c = sh.cam || [C(1, 0, 0), C(1, 0, 0)]; return lerp(c[0].z, c[1].z, ioc(k)) * (1 + .1 * k); };
const AT = (k, f) => at(k) + DUR[k] * f;

// ================= street (a–d) =================
const DOOR = 300;
function streetWorld(t) {
  let w = street(t, -400, 1800);
  w += `<rect x="${DOOR - 50}" y="440" width="100" height="160" rx="8" fill="#6b4a36"/><rect x="${DOOR - 42}" y="450" width="84" height="150" rx="6" fill="#8a5a3c"/><circle cx="${DOOR + 28}" cy="530" r="5" fill="#ffd23f"/>`;
  // you step out
  const k = ioc(seg(t, .3, 1.6));
  w += dog4(80, 600, t, { flip: false }) + PP('pSip', t, 20, 64, { look: 1, hands: [[-19, -35], [22, -46]] });
  w += person(Object.assign({}, STY.worker, { x: 1120, y: GROUND, h: 68 * PX_PER_IN, hands: [[-14, -52], [14, -52]], dy: Math.sin(t * 60) * 1.5, look: -.5, lookY: .6 }), t) + jackhammer(1120, t);
  const hands = t > AT('d', .2) ? [[-21, -100], [21, -100]] : undefined;
  w += person(hero(t, lerp(DOOR, 520, k), { look: Math.sin(t * 3) * .9, mood: t > AT('a', .5) ? 'shock' : 'normal', hands, walk: t < 1.6 ? t * 9 : null }), t);
  // cars and the bus on the road
  const cx = ((t * 260) % 2600) - 600;
  w += car4(cx, 745, '#ff6b6b') + car4(cx + 900, 745, '#4ecdc4');
  if (t > at('c') - .5) w += bus4(lerp(1700, 760, ioc(seg(t, at('c') - .5, AT('c', .45)))), 760);
  // shapes
  const A = Math.max(0, t - .6);
  for (let i = 0; i < 6; i++) { const t0 = AT('b', .05) + i * .55; if (t < t0) continue; const q = t - t0; w += sndTri(cx + (i % 2 ? 900 : 0) - 60 - q * 220, 640 - q * 60, 34, -90 + Math.sin(i) * 20, { fill: '#ff8c5a', a: 1 - seg(q, 1, 1.6) }); }            // horns: big sharp arrows
  w += sndEmit(t, AT('b', .32), 1e9, { x: 1120, y: 560, rate: 10, life: 1.2, vx: -140, vy: -60, spread: 30, kind: 'tri', size: 16, fill: '#ffd23f', seed: 7 });   // jackhammer: jagged teeth
  w += sndEmit(t, AT('b', .62), 1e9, { x: 40, y: 545, rate: 2.2, life: 1.6, vx: 80, vy: -40, spread: 20, kind: 'tri', size: 14, fill: '#ffb347', seed: 9 });       // dog: one triangle per bark
  if (t > AT('c', .4)) w += sndZig(lerp(1100, 300, ioc(seg(t, AT('c', .4), AT('c', .9)))), 650, 700, t, { fill: '#ff4d4d', a: 1 - seg(t, at('d') + DUR.d, at('d') + DUR.d + .4) });
  if (t > at('d')) w += sndEmit(t, at('d'), 1e9, { x: 640, y: 380, rate: 10, life: 1.6, vx: 0, vy: -30, spread: 900, kind: 'star', n: 6, size: 16, fill: ['#ffd23f', '#ff8c5a', '#e9eef6'], seed: 13 });
  return w;
}
function streetTags(t, z) {
  let s = ''; const t0 = AT('b', .4);
  if (t > t0 && t < at('c')) s += soundTag(1120, 400, ['95 dB', '3,000 Hz'], pop(t, t0, .3), z, { ax: 1100, ay: 530 });
  const w = (txt, x, y, tt) => t > tt && t < tt + 1.6 ? `<g opacity="${1 - seg(t, tt + 1.2, tt + 1.6)}">${sndWord(x, y, txt, t, { k: pop(t, tt, .2), fill: '#fff6a8' })}</g>` : '';
  s += w('HONK', 760, 600, AT('b', .08)) + w('RAT-A-TAT', 1000, 470, AT('b', .36)) + w('WOOF', 160, 500, AT('b', .66)) + w('SCREECH', 640, 600, AT('c', .45));
  return s;
}
function sh_street(t, lt, sh) { return { world: streetWorld(t) + streetTags(t, camZ(t, sh)), screen: t < 4 ? pacer(t, .2, 'WEDNESDAY', 8, 40, 8, 41, 3.2) : '' }; }

// ================= subway (e–n) =================
const POLE = 820;
const kr = (mx, my) => [MAP4.x + mx * MAP4.w / 400, MAP4.y + my * MAP4.h / 220];
const KRAK = kr(270, 116), RODR = kr(236, 150);
function heroSub(t) {
  let x = 560, o = { y: 700, look: Math.sin(t * 4) * .8, mood: 'shock' };
  if (t > at('h') - .2) o.hands = [[-21, -100], [21, -100]];
  if (t > at('j')) { const k = seg(t, at('j'), AT('j', .55)); x = lerp(560, POLE - 70, k); o.mood = 'closed'; o.walk = t * 9; o.hands = [[-30, -60], [30, -60]]; if (t > AT('j', .55)) { x = POLE - 70 - Math.min(t - AT('j', .55), .2) * 60; o.walk = null; o.mood = 'shock'; o.dy = 0; } }
  if (t > at('k')) { x = 700; o = { y: 700, rot: -6, look: -1, lookY: -.6, mood: 'worried', hands: [[-19, -35], [19, -35]] }; }
  if (t > at('m')) { o.look = .8; o.lookY = -.9; o.mood = 'normal'; o.rot = -6; }
  return person(hero(t, x, o), t);
}
function subWorld(t, o = {}) {
  let w = subway4(t);
  // map: Krakatoa ripples + dashed line to Rodrigues
  if (t > at('m')) {
    const k = seg(t, AT('m', .15), AT('m', .75));
    for (let i = 0; i < 4; i++) { const r = ((t - at('m')) * 40 + i * 30) % 120; w += `<circle cx="${KRAK[0]}" cy="${KRAK[1]}" r="${r}" fill="none" stroke="#ff7a3d" stroke-width="3" opacity="${1 - r / 120}"/>`; }
    w += `<circle cx="${KRAK[0]}" cy="${KRAK[1]}" r="6" fill="#ff3b5c" stroke="#1b1a2a" stroke-width="2"/>`;
    const ex = lerp(KRAK[0], RODR[0], ioc(k)), ey = lerp(KRAK[1], RODR[1], ioc(k));
    w += `<path d="M${KRAK[0]},${KRAK[1]} L${ex},${ey}" stroke="#1b1a2a" stroke-width="3" stroke-dasharray="7 6"/>`;
    if (k >= 1) w += `<circle cx="${RODR[0]}" cy="${RODR[1]}" r="5" fill="#ffd23f" stroke="#1b1a2a" stroke-width="2"/>`;
    w += label(KRAK[0] + 10, KRAK[1] - 12, 'KRAKATOA', 10, 700, '#1b1a2a', 'start') + (k >= 1 ? label(RODR[0] - 8, RODR[1] + 18, 'RODRIGUES', 10, 700, '#1b1a2a', 'end') : '');
    if (t > at('n')) w += sndBlob(KRAK[0], KRAK[1], 30 + seg(t, at('n'), at('n') + 2.4) * 260, t, { fill: '#ff9e7a', a: .55 });
  }
  w += `<rect x="${POLE - 10}" y="-300" width="20" height="1000" fill="#ffd23f" stroke="#1b1a2a" stroke-width="3"/>`;
  // train (f–h)
  if (t > at('f') - .3) { const tx = lerp(-300, 3700, ioc(seg(t, at('f') - .3, at('h') + 1.5))); w += train4(tx); }
  // announcements fall from the ceiling; crowd chatter; sax ribbon
  w += sndEmit(t, at('e') - 1, at('k'), { x: 640, y: -40, rate: 5, life: 1.8, vx: 0, vy: 170, spread: 1200, kind: 'slab', size: 15, fill: '#b8bfcc', seed: 21 });
  w += sndEmit(t, at('e') - 1, at('k'), { x: 640, y: 470, rate: 12, life: 1.6, vx: 0, vy: -80, spread: 1200, kind: 'bubble', size: 13, fill: ['#ffd9b3', '#e3d4ff', '#c6f1ff', '#ffc9de'], label: ['hi', 'yes', 'ok', 'no', 'wait', 'lol'], seed: 23 });
  if (t > AT('e', .5) && t < at('k')) w += sndRibbon(1100, 470, 360, t, { fill: '#ff7fb0', rise: 140, a: 1 - seg(t, at('j'), at('k')) });
  // the train's wall of round shapes
  if (t > at('g') - .2) { const k = seg(t, at('g') - .2, at('g') + 1.4), a = 1 - seg(t, at('i'), at('j') + .5); for (let i = 0; i < 7; i++) w += sndBlob(lerp(-500, 200 + i * 170, ioc(k)), 300 + (i % 3) * 110, 120 + (i % 2) * 40, t, { fill: ['#8fb3ff', '#a6c4ff', '#7fa2f0'][i % 3], a, seed: i, label: '' }); }
  const crowd = [[120, 'pSip'], [300, 'guy'], [420, 'pLaptop'], [960, 'pScroll'], [1080, 'sax'], [1200, 'pLaugh']];
  for (const [x, st] of crowd) w += PP(st, t, x, 66 + (x % 5), { y: 700, look: x > 640 ? -1 : 1, hold: st === 'sax' ? SAX : undefined, hands: st === 'sax' ? [[-10, -60], [8, -64]] : undefined });
  w += heroSub(t);
  // the pole: thunk
  const T_POLE = AT('j', .55);
  if (t > T_POLE) w += sndBubble(POLE - 40, 450 - (t - T_POLE) * 40, 26 * pop(t, T_POLE, .25), t, { fill: '#c9b38f', label: 'THUNK', a: 1 - seg(t, T_POLE + 1.2, T_POLE + 1.8) });
  return w;
}
function subTags(t, z) {
  let s = '';
  if (t > at('g') + .4 && t < at('i')) s += soundTag(500, 150, ['100 dB', '100 Hz'], pop(t, at('g') + .4, .3), z, { ax: 420, ay: 240 });
  const f0 = AT('m', .3), fa = 1 - seg(t, AT('n', .6), AT('n', .9));
  if (t > f0 && fa > 0) s += `<g opacity="${fa}">${factTag(990, 405, '≈3,000 miles', 'Krakatoa, 1883: heard this far away', 'Royal Society, The Eruption of Krakatoa (1888)', pop(t, f0, .35), z)}</g>`;
  return s;
}
function sh_sub(t, lt, sh) { return { world: subWorld(t) + subTags(t, camZ(t, sh)) }; }

// ================= office (o–r) =================
const DESK = 960;
const BAGS = () => { const p = at('p'), d = DUR.p; return [['GOT A', p + d * .05], ['MINUTE?', p + d * .22], ['GREAT.', p + d * .42], ['SO,', p + d * .6], ['ABOUT THE', p + d * .72], ['BUDGET.', p + d * .88]]; };
function officeWorld(t) {
  let w = office(t) + officeFront(t);
  w += person(hero(t, 1060, { look: -1, mood: t > at('p') ? 'worried' : 'normal', hands: [[-24, -40], [-4, -40]] }), t);
  const bx = lerp(1350, 1210, ioc(seg(t, at('o') - .3, AT('o', .7))));
  w += char('boss', t, bx, 70, { look: -1, flip: true, walk: t < AT('o', .7) ? t * 8 : null });
  // sandbag words drop onto the desk one by one and pile up
  const BW = BAGS().map(([wd]) => Math.max(26, wd.length * 15 * .62 + 16.5) + 6), BX = BW.map((b, i) => { const r0 = i < 3 ? 0 : 3, rowW = BW.slice(r0, r0 + 3).reduce((p, q) => p + q, 0); return 760 - rowW / 2 + BW.slice(r0, i).reduce((p, q) => p + q, 0) + b / 2; });
  BAGS().forEach(([wd, tb], i) => { if (t < tb) return; const q = t - tb, fy = i < 3 ? 470 : 441, x = BX[i], y = Math.min(fy, 300 + q * q * 900), sq = q > .3 && q < .5 ? [1.15, .85] : [1, 1]; w += sndWord(x, y, wd, t, { fill: '#c8a77a', fs: 15, sq, a: 1 - seg(t, at('r') - .2, at('r')) }); });
  return w;
}
function meetingRoom(t) {
  let w = office(t);
  // outside the glass: shapes keep coming, hit the pane, slide down like rain
  for (let i = 0; i < 22; i++) { const t0 = at('r') + i * .32 - 1.6, q = t - t0; if (q < 0) continue; const x = 300 + (i * 173) % 700, hit = .5; const y = q < hit ? 300 - (i % 3) * 60 : 300 - (i % 3) * 60 + (q - hit) * (q - hit) * 160; const sc = (q < hit ? .6 + q / hit * .5 : 1.1) * 1.7; const sh = i % 3 === 0 ? sndStar(x, y, 22 * sc, t, { n: 7, fill: '#ffd23f', a: 1 - seg(q, 2.2, 3) }) : i % 3 === 1 ? sndBubble(x, y, 20 * sc, t, { fill: '#e3d4ff', a: 1 - seg(q, 2.2, 3) }) : sndWord(x, y, ['SO,', 'BUDGET', 'Q3?'][i % 3], t, { fill: '#c8a77a', a: 1 - seg(q, 2.2, 3), k: sc }); w += sh; if (q > hit) w += `<path d="M${x},${300 - (i % 3) * 60} L${x},${y - 20}" stroke="#fff" stroke-width="4" opacity="${.5 * (1 - seg(q, 1, 2.4))}"/>`; }
  w += glassPane(-400, 1700, t) + `<rect x="-400" y="80" width="2100" height="12" fill="#8f99a5"/>` + label(640, 70, 'MEETING ROOM B', 22, 700, '#5c6677');
  w += person(hero(t, 640, { y: 720, look: 0, lookY: -.2, mood: 'happy', hands: [[-19, -35], [19, -35]] }), t);
  return w;
}
function sh_office(t, lt, sh) { return { world: officeWorld(t), screen: t < at('o') + 3.4 ? pacer(t, at('o'), 'WEDNESDAY', 10, 15, 10, 16, 3.0) : '' }; }
function sh_meet(t) { return { world: meetingRoom(t) }; }

// ================= bench (s–u) =================
function benchWorld(t) {
  let w = street(t, -400, 1800) + `<rect x="-400" y="-300" width="2200" height="1300" fill="#ff8a5c" opacity=".18"/><rect x="-400" y="-300" width="2200" height="1300" fill="#3b2a6b" opacity=".18"/>`;
  const cx = ((t * 300) % 2800) - 700; w += car4(cx, 745, '#ffb347') + car4(cx - 1300, 745, '#9b84cc');
  for (let i = 0; i < 3; i++) { const px = ((t * 70 + i * 700) % 2200) - 500; w += PP(['pSip', 'guy', 'pScroll'][i], t, px, 64 + i * 2, { walk: t * 8, look: 1 }); }
  w += sndEmit(t, at('s') - 1, 1e9, { x: 640, y: 200, rate: 5, life: 2.2, vx: 20, vy: -30, spread: 1400, kind: 'bubble', size: 10, fill: ['#ffd23f', '#8fb3ff'], seed: 71 });
  w += `<rect x="470" y="440" width="340" height="16" rx="6" fill="#a0703f"/>`;                    // backrest
  w += person(hero(t, 640, { dy: 46, look: Math.sin(t * 1.3) * .9, mood: 'normal', hands: [[-16, -30], [16, -30]] }), t);
  w += `<rect x="460" y="536" width="360" height="22" rx="8" fill="#a0703f"/><rect x="470" y="556" width="340" height="44" fill="#8a5a3c"/><rect x="480" y="600" width="14" height="40" fill="#6b4a36"/><rect x="786" y="600" width="14" height="40" fill="#6b4a36"/>`;
  // left: sharp things that want attention; right: round heavy things
  const L0 = AT('t', .1), R0 = AT('t', .55);
  if (t > L0) { w += sndStar(250, 300, 46 * pop(t, L0, .3), t, { n: 8, inner: .38, fill: '#ff6b6b', label: 'WEE-OO', spin: 40 }); w += sndStar(150, 420, 30 * pop(t, L0 + .5, .3), t, { n: 10, inner: .4, fill: '#ffd23f', label: 'BEEP' }); w += sndZig(60, 520, 300, t, { fill: '#ff4d4d', a: clamp(seg(t, L0 + 1, L0 + 1.4)) }); }
  if (t > R0) { w += sndBlob(1040, 300, 70 * pop(t, R0, .35), t, { fill: '#8fb3ff', flat: .7 }) + sndBlob(1150, 450, 50 * pop(t, R0 + .5, .35), t, { fill: '#a6c4ff' }) + sndBlob(1000, 160, 90 * pop(t, R0 + 1, .35), t, { fill: '#9aa3ad', a: .8 }); }
  if (t > at('u')) w += sndEmit(t, at('u'), 1e9, { x: 640, y: 300, rate: 14, life: 1.8, vx: 0, vy: -40, spread: 1300, kind: 'star', n: 6, size: 14, fill: ['#ffd23f', '#ff8c5a', '#8fb3ff', '#e3d4ff'], seed: 41 });
  return w;
}
function benchWords(t, z) {
  const L0 = AT('t', .1), R0 = AT('t', .55); let s = '';
  if (t > L0 + .2 && t < at('u') + 1) s += soundTag(250, 200, ['SHARP = "LOOK AT ME!"'], pop(t, L0 + .2, .3), z, { col: '#ffd23f' });
  if (t > R0 + .2 && t < at('u') + 1) s += soundTag(1040, 90, ['ROUND = BIG & HEAVY'], pop(t, R0 + .2, .3), z, { col: '#ffd23f' });
  return s;
}
function sh_bench(t, lt, sh) { return { world: benchWorld(t) + benchWords(t, camZ(t, sh)), screen: t < at('s') + 3.4 ? pacer(t, at('s'), 'WEDNESDAY', 18, 30, 18, 31, 3.0) : '' }; }

// ================= home (v–x) =================
function homeWorld(t) {
  let w = livingRoom(t, true);
  const shut = ioc(seg(t, AT('v', .3), AT('v', .8)));
  // outside the window: shapes bumping, then sliding down the glass once it is shut
  for (let i = 0; i < 6; i++) { const q = ((t * .7 + i / 6) % 1), x = 60 + (i * 37) % 200, y = 170 + q * 150; w += `<g clip-path="url(#hwin)">${i % 2 ? sndStar(x, y, 12, t, { n: 7, fill: '#ffd23f' }) : sndBubble(x, y, 11, t, { fill: '#e3d4ff' })}</g>`; }
  w = `<clipPath id="hwin"><rect x="40" y="150" width="240" height="190"/></clipPath>` + w;
  w += `<rect x="${40 + 240 * (1 - shut) * 0}" y="${150 - 95 * (1 - shut)}" width="240" height="95" fill="#cfe9f5" opacity=".35" stroke="#fff" stroke-width="6"/>`;    // the sash comes down
  if (shut < 1) w += sndEmit(t, at('v') - 1, AT('v', .8), { x: 160, y: 250, rate: 6, life: 1.4, vx: 150, vy: 10, spread: 60, kind: 'star', n: 6, size: 12, fill: '#ffd23f', seed: 51, a: 1 - shut });
  const sit = t > at('w');
  w += person(hero(t, sit ? 60 : 300, sit ? { dy: 44, look: .2, lookY: -.3, mood: t > at('x') ? 'happy' : 'normal', hands: [[-22, -40], [22, -40]] } : { look: -1, hands: [[-19, -35], [-30, -110 + shut * 30]] }), t);
  if (sit) w += `<rect x="-140" y="540" width="340" height="40" rx="14" fill="#4c6da0"/>`;
  return w;
}
function sh_home(t, lt, sh) { return { world: homeWorld(t), screen: pacer(t, at('v') - .1, 'WEDNESDAY', 19, 0, 19, 1, 3.0) }; }

// ---------- timeline ----------
MUS('busy', 'track:hyperfun');
S(sh_street, { cam: [C(1.0, 520, 400), C(1.08, 540, 405)] }); X('whoosh', .3, { amp: .4 }); Wt(.3); L('a', .3);
S(sh_street, { cam: [C(1.4, 820, 560), C(1.5, 840, 560)] }); for (let i = 0; i < 6; i++) X('buzz', DUR.b * .05 + i * .55, { amp: .12 }); X('taps', DUR.b * .32, { n: 30, amp: .1 }); X('thud', DUR.b * .62, { amp: .2 }); L('b', .3);
TL.shots.push({ a: AT('b', .3), f: sh_street, cam: [C(1.7, 1080, 470), C(1.8, 1060, 470)] });
TL.shots.push({ a: AT('b', .6), f: sh_street, cam: [C(1.8, 140, 470), C(1.9, 160, 470)] });
S(sh_street, { cam: [C(1.2, 700, 560), C(1.3, 640, 560)] }); X('noiseburst', DUR.c * .4, { d: 1.6, a: 2000, b: 7000, amp: .18 }); L('c', .3);
S(sh_street, { cam: [C(1.0, 640, 400), C(1.15, 620, 390)] }); X('chatter', 0, { amp: .2 }); L('d', .3);
MUS('busy', 'track:hyperfun');
S(sh_sub, { cam: [C(1.0, 640, 380), C(1.08, 640, 380)] }); X('chatter', .2, { amp: .2 }); L('e', .3);
TL.shots.push({ a: AT('e', .35), f: sh_sub, cam: [C(1.7, 640, 220), C(1.8, 660, 210)] });
TL.shots.push({ a: AT('e', .65), f: sh_sub, cam: [C(1.7, 1100, 420), C(1.8, 1080, 420)] });
S(sh_sub, { cam: [C(1.2, 400, 360), C(1.3, 420, 360)] }); X('noiseburst', 0, { d: 4, a: 50, b: 400, amp: .5 }); L('f', .2);
L('g', .3);
S(sh_sub, { cam: [CF(560, 2.0, 330, 700 - 83 * 2.9), CF(560, 2.15, 330, 700 - 83 * 2.9)] }); L('h', .3);
S(sh_sub, { cam: [CF(560, 2.6, 330, 700 - 83 * 2.9), CF(560, 2.75, 330, 700 - 83 * 2.9)] }); L('i', .3);
S(sh_sub, { cam: [C(1.5, 680, 470), C(1.6, 700, 470)] }); X('thud', DUR.j * .55, { amp: .6 }); L('j', .3);
MUS('soft', 'track:hyperfun');
S(sh_sub, { cam: [C(1.3, 820, 330), C(1.4, 840, 320)] }); L('k', .3);
S(sh_sub, { cam: [C(1.9, MAP4.x + 210, 260), C(2.0, MAP4.x + 220, 255)] }); L('l', .3);
S(sh_sub, { cam: [C(2.0, KRAK[0] - 110, 300), C(2.3, KRAK[0] + 10, 300)] }); X('drone', DUR.m * .1, { amp: .2, d: 6 }); L('m', .3);
TL.shots.push({ a: at('m') + DUR.m * .5, f: sh_sub, cam: [C(1.5, 760, 300), C(1.65, 820, 290)] });
S(sh_sub, { cam: [C(1.6, 900, 280), C(1.3, 900, 300)] }); L('n', .3);
MUS('groove', 'track:hyperfun');
S(sh_office, { cam: [C(1.4, 1050, 380), C(1.5, 1070, 380)] }); L('o', .3);
S(sh_office, { cam: [C(1.8, 1100, 330), C(1.9, 1110, 330)] }); L('p', .3);
BAGS().forEach(([, tb], i) => X('thud', tb + .35 - TL.cur, { amp: .4 }));
S(sh_office, { cam: [C(1.8, 860, 420), C(1.9, 850, 420)] }); L('q', .3);
S(sh_meet, { cam: [C(1.3, 560, 380), C(1.6, 700, 440)] }); for (let i = 0; i < 8; i++) X('pop', i * .6 + .4, { amp: .1, f: 500 + i * 60 }); L('r', .4);
MUS('soft', 'track:hyperfun');
S(sh_bench, { cam: [C(1.2, 560, 380), C(1.45, 680, 370)] }); L('s', .3);
S(sh_bench, { cam: [C(1.6, 300, 330), C(1.7, 280, 330)] }); L('t', .3);
TL.shots.push({ a: AT('t', .52), f: sh_bench, cam: [C(1.5, 1040, 300), C(1.6, 1050, 290)] });
S(sh_bench, { cam: [C(.95, 640, 340), C(1.05, 640, 340)] }); X('chatter', 0, { amp: .25 }); L('u', .3);
MUS('stop', 'track:hyperfun');
S(sh_home, { cam: [C(1.5, 200, 330), C(1.6, 210, 330)] }); X('whoosh', DUR.v * .5, { amp: .3 }); X('thud', DUR.v * .8, { amp: .3 }); L('v', .3);
S(sh_home, { cam: [C(1.2, 200, 380), C(1.35, 180, 390)] }); L('w', .3);
S(sh_home, { cam: [CF(60, 2.0, 320, GROUND + 44 - 83 * 2.9), CF(60, 2.2, 320, GROUND + 44 - 83 * 2.9)] }); L('x', .6);
CH.fadeIn = .3; CH.fadeOut = .5;
END(.2);
