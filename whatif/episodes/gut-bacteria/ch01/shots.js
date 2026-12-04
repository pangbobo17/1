// EP5 ch01 — MONDAY: kitchen. You reach for a donut; tiny voices chant from your stomach; your hoodie turns into a round window
// with a whole city of bacteria inside. Ends on three flash-forwards (Wednesday store aisle, Thursday city going dark, Saturday mirror).
// RULE: anything that spans several shots is timed off a line (t - at(key)) or a global constant, never the shot-local `lt`.
CH.drift = 10;
const HX = 560, BELLYY = GROUND + BELLY.y * S29_5, HY = GROUND - 83 * S29_5;   // you; belly-window and head centres (world y)
const TABLE = { x0: 600, x1: 900, y: 480 }, BOX = 715, DN = [676, 474];     // donut box on the table; where a put-down donut sits

// ---------- key moments (derived from line timings) ----------
const T_REACH = () => at('a') + DUR.a * .42, T_GRAB = () => T_REACH() + .55, T_LIFT = () => T_GRAB() + .45;
const T_CHANT = () => at('b') + DUR.b * .45;                // "...starts chanting": the first DONUT! bubble
const T_LOOK = () => at('c') + .15;
const T_WIN = () => at('c') + DUR.c * .2;                   // "...your stomach has turned into a window"
const T_DIVE = () => at('c') + DUR.c * .46;                 // "Behind it, there's a whole city" — camera goes through the glass
const T_GREEN = () => at('d') + DUR.d * .44;                // "A green, round one..."
const T_DOWN = () => at('e') + .15, T_GROAN = () => at('e') + DUR.e * .5;
const T_UP = () => at('f') + .1, T_CHEER = () => at('f') + DUR.f * .5;
const T_COVER = () => at('h') + .2, T_TAP = () => at('h') + DUR.h * .44, T_FACES = () => at('h') + DUR.h * .5;
const T_WIDE = () => at('k') + DUR.k * .45;                 // "And this morning, for the first time..." — back into the city, wide

// donut up/down: list of [time, up?]; g alternates four times
function donutStates() {
  const s = [[T_LIFT(), 1], [T_DOWN(), 0], [T_UP(), 1]];
  for (let i = 0; i < 4; i++) s.push([at('g') + DUR.g * (i * .2 + .05), i % 2 ? 1 : 0]);
  s.push([at('g') + DUR.g * .85, 1]);
  return s;
}
function donutUp(t) { if (t > T_COVER() - .3) return 0; let u = 0; for (const [ts, v] of donutStates()) if (t >= ts) u = v; return u; }
function lastSwitch(t) { let r = [0, 0]; for (const st of donutStates()) if (t >= st[0]) r = st; return r; }
// city mood: 'normal' / 'sad' / 'cheer' — follows the donut once the window is open
function cityMood(t) {
  if (t < T_GROAN()) return t < T_WIN() ? 'normal' : 'normal';
  const [ts, v] = lastSwitch(t); if (t - ts > 2.4 && t > at('h')) return 'normal';
  return v ? 'cheer' : 'sad';
}

// ---------- you ----------
function youO(t) {
  let o = { look: .6, lookY: 0, mood: 'normal' };
  let hR = [19, -35];
  if (t > T_REACH() - .3) { const k = ioc(seg(t, T_REACH() - .3, T_REACH() + .2)); hR = mix(hR, [42, -40], k); o.look = 1; o.lookY = .6; }
  if (t > T_LIFT() - .1) {
    const up = donutUp(t), [ts] = lastSwitch(t), k = ioc(seg(t, ts, ts + .22));
    const UP = [30, -54], DOWN_ = [40, -41];
    hR = up ? mix(DOWN_, UP, k) : mix(UP, DOWN_, k);
    if (t < T_DOWN()) hR = mix([42, -40], [30, -54], ioc(seg(t, T_LIFT() - .1, T_LIFT() + .3)));
    o.look = .8; o.lookY = -.2;
  }
  if (t > T_CHANT() - .1 && t < T_LOOK()) { o.mood = 'shock'; o.look = Math.sin((t - T_CHANT()) * 5) * 1.2; o.lookY = 0; }
  if (t > T_LOOK()) { o.lookY = 1; o.look = 0; o.mood = t < T_WIN() + 1 ? 'normal' : 'shock'; }
  if (t > at('d')) { o.mood = 'normal'; o.lookY = 1; }
  if (t > at('e') - .1) { const m = cityMood(t); o.mood = m === 'cheer' ? 'happy' : m === 'sad' ? 'worried' : 'normal'; o.lookY = .9; }
  if (t > at('g') + DUR.g * .9) o.mood = 'happy';
  let hL = [-19, -35];
  if (t > T_COVER() - .2 && t < T_FACES()) {           // both hands over the window, then a tap
    const k = ioc(seg(t, T_COVER() - .2, T_COVER() + .25)), rel = ioc(seg(t, T_TAP() - .6, T_TAP() - .3));
    hL = mix([-19, -35], [-9, -51], k); hR = mix(mix(hR, [9, -44], k), [13, -40], rel);
    if (t > T_TAP() - .3) { const q = seg(t, T_TAP() - .2, T_TAP() + .2); hR = [4 + 4 * Math.sin(q * Math.PI * 2), -47 - 2 * Math.sin(q * Math.PI)]; }
    o.mood = 'shock'; o.lookY = 1;
  }
  if (t > at('i') - .1 && t < at('j')) {                 // window, donut, window again
    const q = (t - at('i')) / DUR.i; o.mood = 'worried';
    if (q < .3) { o.look = 0; o.lookY = 1; } else if (q < .62) { o.look = 1.2; o.lookY = .5; } else { o.look = 0; o.lookY = 1; }
  }
  if (t > at('j') - .15) { o.mood = 'worried'; o.look = .3; o.lookY = .1; }
  if (t > at('k')) { o.mood = 'shock'; o.lookY = .9; o.look = 0; }
  o.hands = [hL, hR];
  if (t > T_GRAB() && donutUp(t) && !(t > T_COVER() - .2 && t < T_FACES())) o.hold = DONUT(.9, 0);
  return hero(t, HX, o);
}
function winK(t) { return ioc(seg(t, T_WIN(), T_WIN() + .9)); }
function cityLit() { return () => 1; }
function bellyFX(p, t, o = {}) {
  const m = cityMood(t);
  return bellyWin(p, t, winK(t), Object.assign({ glow: .55, jump: m === 'cheer', crowd: 6 }, o));
}

// ---------- the kitchen ----------
function tableFront(t) {
  let s = `<rect x="${TABLE.x0}" y="${TABLE.y}" width="${TABLE.x1 - TABLE.x0}" height="16" rx="6" fill="#f08a5d" stroke="${INK}" stroke-width="3"/><rect x="${TABLE.x0 + 20}" y="${TABLE.y + 16}" width="12" height="104" fill="#c96b42"/><rect x="${TABLE.x1 - 32}" y="${TABLE.y + 16}" width="12" height="104" fill="#c96b42"/>`;
  s += donutBox(BOX + 70, TABLE.y);
  s += `<rect x="850" y="${TABLE.y - 34}" width="26" height="34" rx="6" fill="#4ecdc4" stroke="${INK}" stroke-width="2.5"/>`;
  if (t < T_GRAB()) s += `<g transform="translate(${DN[0]},${DN[1]})">${DONUT(.9)}</g>`;
  else if (!donutUp(t)) s += `<g transform="translate(${DN[0]},${DN[1]})">${DONUT(.9)}</g>`;
  return s;
}
function kitchenWorld(t, o = {}) {
  let w = kitchen(t);
  const p = youO(t);
  w += person(p, t) + tableFront(t);
  w += bellyFX(p, t);
  if (t > T_COVER() - .2 && t < T_FACES()) {
    // light leaking between your fingers
    const [cx, cy, r] = bellyPos(p), a = .7 + .3 * Math.sin(t * 8);
    for (let i = 0; i < 7; i++) { const an = -1.2 + i * .4 + Math.sin(t * 2 + i) * .05; w += `<path d="M${cx},${cy} L${cx + Math.cos(an) * r * 3.2},${cy + Math.sin(an) * r * 3.2} L${cx + Math.cos(an + .08) * r * 3.2},${cy + Math.sin(an + .08) * r * 3.2}Z" fill="#fff6a8" opacity="${.35 * a * winK(t)}"/>`; }
    w += armsOver(p, p.hands);
  }
  w += chant(t, p) + reactBubbles(t, p);
  return w;
}
// DONUT! bubbles come out of your stomach (before and after the window appears)
function chant(t, p) {
  if (t < T_CHANT() || t > at('c') + DUR.c * .3) return '';
  const [cx, cy] = bellyPos(p); let s = '';
  for (let i = 0; i < 3; i++) {
    const t0 = T_CHANT() + i * .45, q = t - t0; if (q < 0) continue;
    const a = 1 - seg(q, 1.4, 1.9);
    s += sndWord(cx + 40 + i * 50 + q * 22, cy - 30 - i * 28 - q * 30, 'DONUT!', t, { k: pop(t, t0, .22), a, fill: '#ffc9de', fs: 15 });
  }
  return s;
}
function reactBubbles(t, p) {
  const [cx, cy] = bellyPos(p); let s = '';
  s += bugSay(t, T_GROAN(), at('e') + DUR.e + .2, cx - 70, cy - 46, 'Awww...', { fs: 20, tail: 'right' });
  s += bugSay(t, T_CHEER(), at('f') + DUR.f + .2, cx - 70, cy - 46, 'YAAAY!', { fs: 20, fill: '#fff6c8', tail: 'right' });
  // g: alternating small bubbles
  const st = donutStates().slice(3);
  for (let i = 0; i < st.length; i++) { const t0 = st[i][0] + .12, t1 = (st[i + 1] ? st[i + 1][0] : t0 + 1.2) - .05; s += bugSay(t, t0, t1, cx - 66 - (i % 2) * 16, cy - 40 - (i % 2) * 14, st[i][1] ? 'YAY!' : 'Aww...', { fs: 18, fill: st[i][1] ? '#fff6c8' : '#fff', tail: 'right' }); }
  return s;
}

// ---------- inside the city ----------
function cityCrowd(t, o = {}) {
  const m = o.mood || cityMood(t);
  return crowd(t, o.n || 22, Object.assign({ x0: -120, w: 1520, y0: 600, h: 100, s: 1.25 }, o, {
    who: (b, t) => {
      const ov = { mood: m === 'normal' ? (b.i % 4 ? 'normal' : 'happy') : m, up: .9, look: (b.x - 640) / -900 };
      if (m === 'cheer') ov.jump = Math.abs(Math.sin(t * 9 + b.i)) * 26;
      if (m === 'sad') ov.sq = [1.06, .9];
      if (!o.noWave && b.i % 3 === 0 && m === 'normal') ov.wave = true;
      return Object.assign(ov, o.who ? o.who(b, t) : {});
    }
  }));
}
// the two stars of the reveal: the pink one with a sign, the green one chewing lettuce
const PINK = [470, 590], GREEN = [820, 600];
function stars(t, o = {}) {
  const m = o.mood || cityMood(t);
  let s = bug('pink', PINK[0], PINK[1], t, { s: 2.3, mood: m === 'normal' ? 'normal' : m, up: .9, look: .3, sign: 'MORE SUGAR', signS: .62, seed: 2, jump: m === 'cheer' ? Math.abs(Math.sin(t * 9)) * 30 : Math.abs(Math.sin(t * 4)) * 6 });
  const waving = t > T_GREEN() + DUR.d * .3;
  s += bug('green', GREEN[0], GREEN[1], t, { s: 2.3, mood: m === 'normal' ? 'normal' : m, up: .9, look: -.3, chew: m === 'normal' && !waving, hold: waving || m !== 'normal' ? '' : LETTUCE, wave: waving && m === 'normal', seed: 5, jump: m === 'cheer' ? Math.abs(Math.sin(t * 9 + 1)) * 30 : 0 });
  return s;
}
function cityWorld(t, o = {}) { return gutCity(t, { lit: o.lit || cityLit(), extra: '' }) + cityCrowd(t, o) + (o.noStars ? '' : stars(t, o)); }
function sh_kitchen(t, lt, sh) { return { world: kitchenWorld(t), screen: pacer(t, .2, 'MONDAY', 7, 45, 7, 46, 3.2) }; }
function sh_k(t, lt, sh) { return { world: kitchenWorld(t) }; }
// the camera dives into the window: zoom from your upper body to fill the frame with the glass
function sh_dive(t, lt, sh) {
  const k = ioc(seg(t, sh.a + .2, sh.b));
  return { world: kitchenWorld(t), cam: { z: lerp(2.4, 9, k * k), x: HX, y: lerp(430, BELLYY, k) }, noPush: true };
}
function sh_city(t, lt, sh) {
  const k = seg(t, sh.a, sh.a + .7);
  return { world: cityWorld(t), screen: sh.iris ? porthole(t, k) : '' };
}
// faces pressed against the inside of the glass
function sh_faces(t, lt, sh) {
  let w = gutCity(t, { lit: cityLit() }) + `<rect x="-500" y="-400" width="2300" height="1300" fill="#fff" opacity=".25"/>`;
  const row = [['pink', 300], ['green', 510], ['quiet', 715], ['pink', 905], ['quiet', 1090]];
  const q = t - T_FACES();
  row.forEach(([kind, x], i) => { const arr = ioc(seg(q, i * .12, i * .12 + .4)); w += bug(kind, x, lerp(900, 500, arr), t, { s: 4.3, mood: 'happy', wave: true, sq: [1.16, .88], seed: i + 3, up: 0 }); });
  // the glass: smudges + highlight + ripple from your tap
  w += `<path d="M150,80 L380,80 L150,310Z" fill="#fff" opacity=".18"/><path d="M1050,600 q60,-40 120,0" stroke="#fff" stroke-width="10" opacity=".25" fill="none" stroke-linecap="round"/>`;
  const rp = t - T_TAP(); if (rp > 0 && rp < 1.6) for (let i = 0; i < 3; i++) { const rr = (rp - i * .18) * 260; if (rr > 0) w += `<circle cx="640" cy="200" r="${rr}" fill="none" stroke="#fff" stroke-width="4" opacity="${(1 - rp / 1.6) * .6}"/>`; }
  return { world: w, screen: porthole(t, .55) };
}

// ---------- flash-forwards ----------
const FB = {};
function sh_wed(t) {
  const t0 = FB.l;
  let w = storeInside(t);
  const p = hero(t, 430, { look: -1, lookY: -.2, mood: 'worried', hands: [[lerp(-19, -48, ioc(seg(t, t0, t0 + 2.2))), lerp(-35, -70, ioc(seg(t, t0, t0 + 2.2)))], [19, -35]] });
  w += person(p, t) + bellyWin(p, t, 1, { glow: .7, tint: '#ff9fc4', lit: (i) => GB[i].grp === 'pink' ? 1 : .2, jump: true, crowd: 7 });
  const [cx, cy] = bellyPos(p);
  for (let i = 0; i < 5; i++) { const ts = t0 + .2 + i * .42, q = t - ts; if (q > 0) w += sndWord(cx + 70 + (i % 2) * 40 + q * 60, cy + 10 - q * 55, 'CANDY!', t, { k: pop(t, ts, .2), a: 1 - seg(q, 1.2, 1.7), fill: '#ff9fc4', fs: 16 }); }
  return { world: w, screen: flashFX(t, t0) + flashTag(t, t0, 'WEDNESDAY') };
}
function sh_thu(t) {
  const t0 = FB.m, sweep = b => t0 + .3 + (b.x + 360) / 2000 * 1.6;
  const lit = (i, t) => 1 - seg(t, sweep(GB[i]), sweep(GB[i]) + .25);
  let w = gutCity(t, { lit }) + crowd(t, 18, { x0: -120, w: 1520, y0: 610, h: 90, s: 1.1, who: (b) => ({ mood: 'shock', look: Math.sin(t * 2 + b.i), up: .5 }) });
  w += `<rect x="-500" y="-400" width="2300" height="1300" fill="#120c22" opacity="${.5 * seg(t, t0 + .3, t0 + 2)}"/>`;
  return { world: w, screen: flashFX(t, t0) + flashTag(t, t0, 'THURSDAY', '#c9b8ff') };
}
function sh_sat(t) {
  const t0 = FB.n;
  const h = hero(t, 545, { look: 1, mood: 'worried', lookY: .2, dy: -70 });
  const r = Object.assign({}, h, { x: 1370 - h.x, flip: true, look: 1, talk: false });
  let w = mirrorWall(t, h, r);
  w += bellyWin(r, t, ioc(seg(t, t0 + .4, t0 + 1.3)), { glow: .8, crowd: 6 });
  return { world: w, screen: flashFX(t, t0) + flashTag(t, t0, 'SATURDAY') };
}

// ---------- timeline ----------
MUS('soft', 'track:carefree');
S(sh_kitchen, { cam: [C(1.05, 640, 380), C(1.12, 620, 385)] }); Wt(.4); L('a', .3);
TL.shots.push({ a: T_REACH() - .4, f: sh_k, cam: [C(2.0, 650, 450), C(2.1, 655, 455)] });
X('tap', T_GRAB() - TL.cur, { amp: .2 });
S(sh_k, { cam: [CF(HX + 40, 1.9, 310, HY), CF(HX + 50, 2.0, 310, HY)] }); X('chirps', DUR.b * .45, { amp: .1, d: 1.4, n: 9, beat: 6 }); L('b', .3);
S(sh_k, { cam: [C(2.3, HX, 420), C(2.5, HX, 440)] }); X('chirps', -.2, { amp: .08, d: 1.2, n: 8, beat: 6 }); L('c', .3);
X('spotlight', T_WIN() - TL.cur, { amp: .25 });
TL.shots.push({ a: T_WIN() + 1.0, f: sh_dive });
X('whoosh', T_DIVE() - .5 - TL.cur, { amp: .45 });
TL.shots.push({ a: T_DIVE(), f: sh_city, iris: true, cam: [C(1.2, 640, 500), C(1.3, 640, 520)] });
X('chirps', T_DIVE() + .3 - TL.cur, { amp: .1, d: 2.5, n: 30 });
S(sh_city, { cam: [C(1.9, PINK[0], 535), C(2.0, PINK[0] + 20, 535)] }); X('squeak', .6, { amp: .15 }); L('d', .3, {});
TL.shots.push({ a: T_GREEN(), f: sh_city, cam: [C(2.0, GREEN[0], 545), C(2.1, GREEN[0] - 15, 545)] });
X('chewing', T_GREEN() + .2 - TL.cur, { amp: .12 });
// e / f: medium shot, window big in frame, the crowd reacts inside it
S(sh_k, { cam: [C(2.6, HX + 60, 450), C(2.7, HX + 60, 452)] }); X('thud', .15, { amp: .12 }); X('tinygroan', DUR.e * .5, { amp: .14 }); L('e', .3);
S(sh_k, { cam: [C(2.7, HX + 60, 445), C(2.8, HX + 60, 447)] }); X('tinycheer', DUR.f * .5, { amp: .14 }); L('f', .3);
// g: down / up montage: cut inside on each switch
S(sh_k, { cam: [C(2.4, HX + 50, 450), C(2.5, HX + 50, 450)] }); L('g', .35);
{ const st = donutStates().slice(3); st.forEach(([ts, v], i) => { X(v ? 'tinycheer' : 'tinygroan', ts + .1 - TL.cur, { amp: .1, seed: i }); if (i === 1 || i === 3) TL.shots.push({ a: ts + .05, f: sh_city, cam: [C(1.3, 640, 525), C(1.35, 640, 525)] }); if (i === 2 || i === 4) TL.shots.push({ a: ts + .05, f: sh_k, cam: [C(2.4, HX + 50, 450), C(2.5, HX + 50, 450)] }); }); }
// h: cover the window, tap, faces at the glass
S(sh_k, { cam: [C(2.9, HX, BELLYY - 10), C(3.1, HX, BELLYY - 5)] }); L('h', .35);
X('glasstap', T_TAP() - TL.cur, { amp: .5 });
TL.shots.push({ a: T_FACES(), f: sh_faces, cam: [C(1.0, 640, 400), C(1.05, 640, 400)] });
X('tinycheer', T_FACES() + .3 - TL.cur, { amp: .12, seed: 7 });
// i: window / donut / window
S(sh_k, { cam: [C(3.0, HX, BELLYY), C(3.1, HX, BELLYY)] }); L('i', .3);
TL.shots.push({ a: at('i') + DUR.i * .3, f: sh_k, cam: [C(2.6, DN[0] + 10, 455), C(2.7, DN[0] + 10, 455)] });
TL.shots.push({ a: at('i') + DUR.i * .62, f: sh_k, cam: [CF(HX, 2.2, 300, HY), CF(HX, 2.35, 300, HY)] });
// j: your line, close
S(sh_k, { cam: [CF(HX, 2.5, 300, HY), CF(HX, 2.6, 300, HY)] }); L('j', .35);
// k: wide, then back through the glass to the whole lit skyline
S(sh_k, { cam: [C(1.0, 640, 370), C(1.15, 600, 380)] }); L('k', .4);
TL.shots.push({ a: T_WIDE(), f: (t, lt, sh) => ({ world: cityWorld(t, { mood: 'normal', noStars: true }), screen: porthole(t, seg(t, sh.a, sh.a + .8)) }), cam: [C(.72, 640, 300), C(.8, 640, 320)] });
// flash-forwards
MUS('break', 'track:carefree');
FB.l = M('l'); S(sh_wed, { cam: [C(1.7, 330, 360), C(1.85, 360, 365)] }); X('whoosh', 0, { amp: .55 }); X('chirps', .3, { amp: .1, d: 2, n: 14, beat: 5, seed: 3 }); Wt(.15); L('l', .35);
FB.m = M('m'); S(sh_thu, { cam: [C(.85, 640, 330), C(.9, 640, 340)] }); X('whoosh', 0, { amp: .55 }); X('lightswitch', .5, { amp: .3 }); X('lightswitch', 1.0, { amp: .25 }); X('lightswitch', 1.5, { amp: .2 }); Wt(.15); L('m', .45);
MUS('stop', 'track:carefree');
FB.n = M('n'); S(sh_sat, { cam: [C(1.9, 860, 300), C(2.1, 840, 300)] }); X('whoosh', 0, { amp: .5 }); X('drone', .3, { amp: .1, d: 4.5 }); Wt(.15); L('n', 1.0);
CH.fadeIn = .4; CH.fadeOut = .8;
END(.2);
