// EP4 ch05 — FRIDAY: back at the same coffee shop. A tiny gas leak hisses at 40,000 Hz; you stop the barista, everyone gets out,
// firefighters close the valve. No fire, no explosion. Ends on the free coffee and the group chat.
// RULE: anything spanning shots is timed off a line (t - at(key)), never the shot-local `lt`.
CH.drift = 30;
WMAP.FIREFIGHTER = 'ff';
const camZ = (t, sh) => { const k = seg(t, sh.a, sh.b), c = sh.cam || [C(1, 0 - 60, 0), C(1.12, 0 + 60, 0)]; return lerp(c[0].z, c[1].z, ioc(k)) * (1 + .1 * k); };
const AT = (k, f) => at(k) + DUR[k] * f;
const HX = 470;
const PIPE = [770, 410];                         // leak point in the back-corner set
const T_VALVE = () => AT('t', .7);
const needleA = t => 1 - seg(t, T_VALVE(), AT('u', .9));                  // stream dies after the valve
const leakRate = t => lerp(6, 18, seg(t, at('f'), at('k'))) * (t > T_VALVE() ? lerp(1, .15, seg(t, T_VALVE(), AT('u', .7))) : 1);

// ---------- front of the café (same set as ch01) ----------
const B0 = [948, 332];
function cafeFront(t, o = {}) {
  let w = cafe4(t) + steam(CAF.nozzle[0] - 4, CAF.nozzle[1] - 8, t, 3, 0);
  const out = o.evac ? seg(t, AT('r', .1), AT('r', .7)) : 0;
  const pat = [['pScroll', -390, 64, { arms: 'phone' }], ['pSip', -150, 66, { hands: [[-19, -35], [12, -74]], hold: MUG(t) }], ['pLaugh', 112, 65, {}], ['pLaptop', 250, 68, { hands: [[-12, -37], [12, -37]] }]];
  for (const [st, x, inch, ex] of pat) { const xx = o.evac ? x - out * 1400 : x; w += PP(st, t, xx, inch, Object.assign({ look: o.evac ? -1 : .4, walk: o.evac && out > 0 && out < 1 ? t * 9 : null, flip: !!o.evac }, ex)); }
  if (!o.evac || out < .4) w += ledgeFront() + laptop(250);
  w += PP('barista', t, CAF.baristaX, 64, { y: 556, look: -1, talk: talking('barista', t), mood: o.bMood });
  w += counterFront(t);
  w += person(hero(t, o.evac ? HX - out * 1200 : HX, Object.assign({ look: 1, walk: o.evac && out > 0 && out < 1 ? t * 9 : null, flip: !!(o.evac && out > 0) }, o.hero || {})), t);
  // the usual sounds, readable as before
  w += sndEmit(t, 0, 1e9, { x: 268, y: 482, rate: 2.5, life: 1.6, vx: 45, vy: -60, spread: 26, kind: 'key', size: 15, fill: '#e8f6ff', seed: 21, a: o.evac ? 1 - out : 1 });
  w += sndEmit(t, 0, 1e9, { x: 125, y: 318, rate: 1.2, life: 2.1, vx: 20, vy: -70, spread: 16, kind: 'bubble', size: 15, fill: '#ff9fc4', label: 'HA', seed: 31, a: o.evac ? 1 - out : 1 });
  w += sndEmit(t, 0, 1e9, { x: CAF.nozzle[0] - 10, y: CAF.nozzle[1] - 10, rate: 1.4, life: 2.2, vx: -50, vy: -40, spread: 20, kind: 'star', n: 9, size: 14, fill: '#e3e5f1', label: 'hss', seed: 41 });
  return w;
}
// her words (b): same word bubbles as Monday
const BW = ['HEY,', "IT'S", 'YOU!', 'SMALL', 'COFFEE?'];
function words(t, key, list, from, to, fill = '#ffc9de', col = false) {
  if (col) { let s = ''; list.forEach((wd, i) => { const s0 = at(key) + i * DUR[key] / list.length; if (t < s0) return; const k = (t - at(key)) / (DUR[key] + 2.2); s += sndWord(lerp(from[0], to[0], k) + (i % 2 ? 22 : -22), from[1] + (i - (list.length - 1) / 2) * 34 - Math.sin((t - s0) * 3) * 3, wd, t, { k: pop(t, s0, .25), a: 1 - seg(t, at(key) + DUR[key] + .3, at(key) + DUR[key] + .7), fill, fs: 20 }); }); return s; }
  // laid out as one row (no stacking), the whole row drifts from `from` toward `to`
  const ws = list.map(w => w.length * 17 + 40), tot = ws.reduce((a, b) => a + b, 0); let s = '', x = -tot / 2;
  list.forEach((wd, i) => { const cx = x + ws[i] / 2; x += ws[i]; const s0 = at(key) + i * DUR[key] / list.length; if (t < s0) return; const k = (t - at(key)) / (DUR[key] + 2.2);
    s += sndWord(lerp(from[0], to[0], k) + cx, from[1] - 30 - (i % 2) * 10 + lerp(0, to[1] - from[1], k) - Math.sin((t - s0) * 3) * 3, wd, t, { k: pop(t, s0, .25), a: 1 - seg(t, at(key) + DUR[key] + 1.2, at(key) + DUR[key] + 1.8), fill, fs: 22 }); });
  return s;
}
function sh_front(t, lt, sh) {
  const smile = t > AT('c', .5) && t < at('d');
  let w = cafeFront(t, { hero: { mood: smile ? 'happy' : 'normal', look: t > at('d') && t < at('e') ? Math.sin((t - at('d')) * 2.4) * 1.3 : 1 } });
  w += words(t, 'b', BW, B0, [560, 330]);
  return { world: w, screen: t < 4 ? pacer(t, .2, 'FRIDAY', 8, 5, 8, 6, 3.2) : '' };
}

// ---------- the back corner (pipe, stove) ----------
function corner(t, o = {}) {
  let w = cafeCorner(t);
  // stove on the back counter
  w += `<rect x="960" y="270" width="260" height="22" rx="6" fill="#2b2f45"/>`;
  for (const bx of [1010, 1130]) w += `<ellipse cx="${bx}" cy="268" rx="36" ry="8" fill="#1b1a2a"/><circle cx="${bx}" cy="330" r="10" fill="#dfe5eb" stroke="#1b1a2a" stroke-width="2"/>`;
  // the barista walks over to the stove, reaches for the knob, then leans to the pipe
  let bx = 1240, bo = { look: -1, flip: false, mood: 'normal' };
  if (t > at('k')) { bx = lerp(1240, 1060, ioc(seg(t, at('k'), AT('k', .7)))); bo.look = 1; bo.walk = t < AT('k', .7) ? t * 8 : null; }
  if (t > AT('k', .7) && t < at('m')) bo.hands = [[-19, -35], [22, -46 + Math.sin(t * 8) * 2]];
  if (t > at('l')) { bo.look = -1; bo.mood = 'shock'; }
  if (t > at('p')) { const k = ioc(seg(t, at('p') + .3, AT('p', .6))); bx = lerp(1060, 880, k); bo.rot = -18 * k; bo.dy = 30 * k; bo.look = -1; bo.lookY = .6; bo.mood = t > AT('p', .75) ? 'shock' : 'frown'; }
  if (t > at('q')) { bo.rot = 0; bo.dy = 0; bo.mood = 'shock'; bo.look = -1; }
  if (!o.empty) w += PP('barista', t, bx, 64, Object.assign({ talk: talking('barista', t) }, bo));
  if (o.you) w += person(hero(t, 330, { look: 1, lookY: .4, mood: t > at('l') - .1 ? 'shock' : 'normal', hands: t > at('o') ? [[-19, -35], [40, -54]] : t > at('l') ? [[-36, -70], [36, -70]] : undefined }), t);
  // firefighter at the valve (t, u)
  if (o.ff) { const k = ioc(seg(t, at('t'), AT('t', .6))); const fx = lerp(-100, 700, k); w += PP('fire', t, fx, 71, { look: 1, walk: k < 1 ? t * 8 : null, hands: t > AT('t', .6) ? [[-19, -35], [24, -64 + Math.sin(t * 5) * 3]] : undefined }); }
  // the leak: needles, thicker and bigger over time (j), dying after the valve
  const a = needleA(t);
  if (t > at('f') - .5 && a > 0) w += sndEmit(t, at('f') - .5, 1e9, { x: PIPE[0], y: PIPE[1], rate: leakRate(t), life: 1.7, vx: -60, vy: -110, spread: 50, kind: 'needle', ang: -60, size: lerp(8, 13, seg(t, at('i'), at('k'))), fill: '#eaf7ff', seed: 101, a });
  return w;
}
function leakTag(t, z) {
  if (t < at('f') + .6) return ''; const a = needleA(t); if (a <= 0) return '';
  const db = t > at('j') ? '45 dB' : '30 dB';
  return `<g opacity="${a}">${soundTag(PIPE[0] - 160, PIPE[1] - 210, [db, '40,000 Hz'], pop(t, at('f') + .6, .3), z, { ax: PIPE[0] - 40, ay: PIPE[1] - 80, col: '#7dffe0' })}</g>`;
}
function sh_corner(t, lt, sh) { return { world: corner(t) + leakTag(t, camZ(t, sh)) }; }
function sh_cornerYou(t, lt, sh) {
  let w = corner(t, { you: true }) + leakTag(t, camZ(t, sh));
  w += words(t, 'l', ['WAIT!', "DON'T", 'TURN', 'THAT', 'ON!'], [560, 330], [620, 330], '#7986cb');
  w += words(t, 'm', ['UH...', 'WHY', 'NOT?'], [900, 420], [860, 420]);
  w += words(t, 'o', ['PLEASE.', 'SMELL', 'THE', 'WALL.'], [540, 380], [540, 380], '#7986cb', true);
  w += words(t, 'q', ['OKAY.', 'EVERY-', 'BODY', 'OUT.'], [800, 330], [700, 330]);
  return { world: w };
}
// you, from behind the counter's end, spotting it (e–i)
function sh_spot(t, lt, sh) { let w = corner(t, { you: true }) + leakTag(t, camZ(t, sh)); return { world: w }; }

// ---------- evacuation (r) ----------
function sh_evac(t, lt, sh) {
  let w = cafeFront(t, { evac: true, bMood: 'shock', hero: { mood: 'worried' } });
  // the door bell: one bright little star per jingle, on the left wall
  for (let i = 0; i < 9; i++) { const tj = AT('r', .12 + i * .08), q = t - tj; if (q < 0) continue; w += sndStar(-560 + (i % 3) * 24, 160 - q * 60, 14 * pop(t, tj, .2), t, { n: 8, inner: .45, fill: '#fff6a8', label: i === 0 ? 'ding' : '', a: 1 - seg(q, 1.2, 1.8) }); }
  w += `<rect x="-640" y="250" width="120" height="350" rx="8" fill="#6b4a36"/><rect x="-628" y="262" width="96" height="338" rx="6" fill="#9fc9d9" opacity=".6"/><path d="M-570,180 v40" stroke="#1b1a2a" stroke-width="2"/><path d="M-584,220 q14,-24 28,0Z" fill="#e0b84a" stroke="#1b1a2a" stroke-width="2"/>`;
  return { world: w };
}
// ---------- the sidewalk (s, v–z) ----------
function facade(t) {
  let s = `<rect x="150" y="250" width="700" height="350" fill="#2f5d50"/><rect x="140" y="230" width="720" height="40" rx="8" fill="#1f2a26"/>` + label(500, 260, 'MORNING CUP', 28, 700, '#ffd23f');
  s += `<rect x="190" y="300" width="300" height="220" rx="8" fill="#9fc9d9"/><rect x="560" y="300" width="130" height="300" rx="8" fill="#6b4a36"/><rect x="570" y="312" width="110" height="288" rx="6" fill="#9fc9d9" opacity=".6"/>`;
  // through the window: the back-corner pipe, needles thinning out (u)
  return s;
}
function sidewalk(t, o = {}) {
  let w = street(t, -400, 1800).replace(/<g transform="translate\(\d/, m => m) + facade(t);
  if (t > AT('s', .4)) w += `<g transform="translate(${lerp(1900, 1130, ioc(seg(t, AT('s', .4), AT('s', .92))))},${GROUND - 8}) scale(.8)">${fireTruck(0, 0)}</g>`;   // parked behind the crowd, on the same ground line
  const crowd = [[-60, 'pScroll'], [40, 'pSip'], [930, 'pLaugh'], [1030, 'pLaptop']];
  for (const [x, st] of crowd) w += PP(st, t, x, 64 + (x % 4), { look: x > 600 ? -1 : 1, arms: st === 'pScroll' && t > at('s') ? 'phone' : undefined });
  if (o.ff !== false && t > at('v') - 1) w += PP('fire', t, 700, 71, { look: -1, talk: talking('ff', t) });
  w += PP('barista', t, 820, 64, { look: -1, talk: talking('barista', t), hands: t > at('y') && t < AT('y', .7) ? [[-19, -35], [-30, -50]] : undefined });
  const cup = t > AT('y', .35);
  w += person(hero(t, 380, { look: 1, mood: o.mood || 'normal', hands: cup ? [[-19, -35], [20, -52]] : t > at('x') && t < at('y') ? [[-30, -62], [30, -62]] : undefined, hold: cup ? `<g transform="scale(1.3)"><path d="M-7,-14 L7,-14 L5,4 L-5,4Z" fill="#fff" stroke="#1b1a2a" stroke-width="1.2"/><rect x="-7.5" y="-17" width="15" height="4" rx="1.5" fill="#ff7a3d"/></g>` : '' }), t);
  return w;
}
function sh_side(t, lt, sh) {
  let w = sidewalk(t, { mood: t > at('w') ? 'worried' : 'normal' });
  w += words(t, 'v', ['GOOD', 'CATCH.'], [545, 380], [545, 380], '#ffcf33', true) + words(t, 'w', ['HOW', 'DID', 'YOU', 'KNOW?'], [545, 380], [545, 380], '#ffc9de', true) + words(t, 'z', ['FOR', 'AS', 'LONG', 'AS', "WE'RE", 'OPEN.'], [545, 370], [545, 370], '#ffc9de', true);
  // somebody calling for help (s): tiny phone shapes from the scroller
  if (t > at('s') && t < at('t')) w += sndEmit(t, at('s'), at('t'), { x: -30, y: 380, rate: 3, life: 1.4, vx: 20, vy: -50, spread: 10, kind: 'bubble', size: 11, fill: '#ffd9b3', label: '911', seed: 7 });
  return { world: w, screen: t > at('s') - .1 && t < at('s') + 3.2 ? pacer(t, at('s') - .1, 'FRIDAY', 8, 21, 8, 22, 3.0) : '' };
}
// through the window (u): the firefighter at the valve, needles thinning out
function sh_window(t, lt, sh) {
  let w = corner(t, { ff: true, empty: true }) + leakTag(t, camZ(t, sh));
  const scr = `<rect x="0" y="0" width="1280" height="720" fill="#9fc9d9" opacity=".14"/><path d="M0,0 H1280 V720 H0Z M70,50 H1210 V680 H70Z" fill="#2f5d50" fill-rule="evenodd"/><rect x="70" y="50" width="1140" height="630" fill="none" stroke="#c49a6c" stroke-width="16"/><path d="M640,50 V680" stroke="#c49a6c" stroke-width="10"/><path d="M180,90 l120,-30 M960,640 l140,-40" stroke="#fff" stroke-width="8" opacity=".25" stroke-linecap="round"/>`;
  return { world: w, screen: scr };
}
// the cup close-up (y)
function sh_cup(t) {
  let w = `<rect x="-400" y="-300" width="2100" height="1300" fill="#2f5d50"/>` + street(t, -400, 1800).slice(0, 0);
  const k = pop(t, at('y') + .2, .35);
  w += `<g transform="translate(640,400) scale(${4 * k})"><path d="M-30,-60 L30,-60 L22,30 L-22,30Z" fill="#fff" stroke="#1b1a2a" stroke-width="2.5"/><rect x="-32" y="-72" width="64" height="14" rx="5" fill="#ff7a3d" stroke="#1b1a2a" stroke-width="2"/>${label(0, -20, 'ON THE', 11, 700, '#1b1a2a')}${label(0, -4, 'HOUSE', 13, 700, '#ff3b5c')}<path d="M-14,8 q14,10 28,0" stroke="#1b1a2a" stroke-width="2" fill="none"/></g>`;
  w += sndEmit(t, at('y'), 1e9, { x: 640, y: 120, rate: 3, life: 1.6, vx: 0, vy: -40, spread: 300, kind: 'bubble', size: 10, fill: '#fff', label: '', seed: 9, a: .5 });
  return { world: w };
}
// the group chat (aa)
const CHAT = [['MAYA', 'WAIT WHAT', .2], ['KYLE', 'U SAVED A CAFE??', .7], ['MAYA', 'HOW DID U KNOW', 1.3], ['KYLE', 'FREE COFFEE??', 1.9], ['YOU', '...yes', 2.6], ['MAYA', 'LEGEND', 3.2], ['KYLE', 'LEGEND x2', 3.8]];
function sh_chat(t, lt, sh) {
  let w = `<rect x="-400" y="-300" width="2100" height="1300" fill="#ffe7cc"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${(i * 190 + t * 170) % 1500 - 100}" cy="${80 + (i % 4) * 180}" r="${40 + (i % 3) * 20}" fill="#ffd9b3"/>`).join('');
  w += sndEmit(t, at('aa'), 1e9, { x: 640, y: 420, rate: 8, life: 1.5, vx: 0, vy: -120, spread: 700, kind: 'star', n: 6, size: 14, fill: ['#ffd23f', '#3fb68b', '#9fd3ff'], label: 'buzz', seed: 11 });
  return { world: w + chatPhone(t, at('aa') - .2, CHAT.map(([w0, tx, dt]) => [w0, tx, dt]), 640, 370 + Math.sin(t * 2.2) * 10, 1.15 + .04 * Math.sin(t * 1.3)) };
}
// last beat (ab, ac): you outside with the cup; the last needle fades
function sh_last(t, lt, sh) {
  let w = sidewalk(t, { mood: 'happy', ff: false });
  if (t < AT('ac', .8)) w += sndNeedle(560, 300 - (t - at('ab')) * 10, 26, -60, { fill: '#eaf7ff', a: 1 - seg(t, at('ab'), AT('ac', .8)) });
  return { world: w };
}

// ---------- timeline ----------
MUS('soft', 'track:bossa_antigua');
S(sh_front, { cam: [C(1.0, 560 - -60, 330), C(1.18, 545 + -60, 338)] }); Wt(.3); L('a', .3);
S(sh_front, { cam: [CF(965 - 25, 2.3, 300, 556 - 83 * 64 * PX_PER_IN / 100), CF(955 + 25, 2.5, 300, 556 - 83 * 64 * PX_PER_IN / 100)] }); for (let i = 0; i < 5; i++) X('bubblepop', i * DUR.b / 5, { amp: .1 }); L('b', .3);
S(sh_front, { cam: [C(1.55, 700 - 60, 360), C(1.72, 640 + 60, 360)] }); L('c', .3);
TL.shots.push({ a: AT('c', .5), f: sh_front, cam: [CF(HX - -25, 2.4, 330), CF(HX + -25, 2.65, 330)] });
S(sh_front, { cam: [C(1.2, 300 - -60, 360), C(1.42, 700 + -60, 360)] }); X('clink', .5, { amp: .2 }); X('chatter', 1.5, { amp: .15 }); L('d', .3);
MUS('break', 'track:bossa_antigua');
S(sh_spot, { cam: [C(1.3, 640 - 60, 380), C(1.72, 720 + 60, 400)] }); L('e', .3);
S(sh_corner, { cam: [C(2.2, 720 - -30, 360), C(2.48, 730 + -30, 350)] }); L('f', .3);
TL.shots.push({ a: AT('f', .5), f: sh_spot, cam: [C(1.5, 560 - 60, 360), C(1.72, 600 + 60, 360)] });
S(sh_spot, { cam: [CF(330 - 25, 2.0, 320), CF(330 + 25, 2.25, 320)] }); L('g', .3);
MUS('busy', 'track:hidden_agenda');
S(sh_corner, { cam: [C(2.6, 760 - -30, 390), C(2.88, 765 + -30, 390)] }); L('h', .3);
TL.shots.push({ a: AT('h', .5), f: sh_spot, cam: [C(1.3, 640 - 60, 380), C(1.52, 660 + 60, 380)] });
S(sh_front, { cam: [C(1.1, 400 - -60, 340), C(1.32, 420 + -60, 340)] }); L('i', .3);
S(sh_corner, { cam: [C(2.0, 760 - 30, 380), C(2.38, 760 + 30, 370)] }); L('j', .25);
S(sh_corner, { cam: [C(1.4, 980 - -60, 380), C(1.62, 1020 + -60, 370)] }); L('k', .2);
S(sh_cornerYou, { cam: [C(1.5, 520 - 60, 360), C(1.72, 540 + 60, 360)] }); X('whoosh', 0, { amp: .3 }); L('l', .2);
S(sh_cornerYou, { cam: [CF(1060 - -25, 2.1, 300, 600 - 83 * 64 * PX_PER_IN / 100), CF(1060 + -25, 2.3, 300, 600 - 83 * 64 * PX_PER_IN / 100)] }); L('m', .3);
S(sh_cornerYou, { cam: [CF(330 - 25, 2.0, 320), CF(330 + 25, 2.2, 320)] }); L('n', .2);
L('o', .3);
S(sh_cornerYou, { cam: [C(1.4, 800 - -60, 380), C(1.72, 820 + -60, 400)] }); L('p', .25);
S(sh_cornerYou, { cam: [C(1.3, 640 - 60, 360), C(1.52, 640 + 60, 360)] }); L('q', .3);
S(sh_evac, { cam: [C(.95, 100 - -60, 340), C(1.17, -150 + -60, 350)] }); X('scrape', .2, { amp: .2 }); for (let i = 0; i < 9; i++) X('ding', DUR.r * (.12 + i * .08), { amp: .12, f: 2600 }); L('r', .3);
MUS('soft', 'track:hidden_agenda');
S(sh_side, { cam: [C(1.0, 640 - 60, 400), C(1.22, 700 + 60, 420)] }); X('noiseburst', DUR.s * .4, { d: 2.5, a: 500, b: 3000, amp: .12 }); L('s', .3);
S(sh_window, { cam: [C(1.0, 640 - -60, 370), C(1.22, 680 + -60, 370)] }); L('t', .3);
TL.shots.push({ a: AT('t', .55), f: sh_window, cam: [C(1.9, 720 - 30, 360), C(2.08, 730 + 30, 360)] });
S(sh_window, { cam: [C(1.4, 760 - -60, 360), C(1.72, 770 + -60, 360)] }); L('u', .3);
MUS('groove', 'track:bossa_antigua@30');
S(sh_side, { cam: [C(1.7, 640 - 30, 330), C(1.88, 650 + 30, 330)] }); L('v', .3);
S(sh_side, { cam: [C(1.7, 600 - -30, 330), C(1.88, 590 + -30, 330)] }); L('w', .2);
S(sh_side, { cam: [CF(380 - -25, 2.2, 320), CF(380 + -25, 2.45, 320)] }); L('x', .3);
S(sh_cup, { cam: [C(1.0, 640 - 60, 360), C(1.24, 640 + 60, 350)] }); L('y', .3);
S(sh_side, { cam: [C(1.6, 600 - -60, 330), C(1.82, 600 + -60, 330)] }); L('z', .3);
S(sh_chat, { cam: [C(1.0, 610, 360), C(1.3, 670, 385)] }); for (let i = 0; i < 6; i++) X('pop', DUR.aa * 0 + CHAT[i][2], { amp: .18, f: 1200 + i * 80 }); L('aa', .3);
S(sh_last, { cam: [C(1.5, 460 - -60, 340), C(1.77, 470 + -60, 330)] }); L('ab', .2);
S(sh_last, { cam: [CF(380 - 25, 2.4, 320), CF(380 + 25, 2.7, 320)] }); L('ac', .7);
TL.shots.sort((p, q) => p.a - q.a);
CH.fadeIn = .3; CH.fadeOut = .5;
END(.2);
