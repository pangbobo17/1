// EP4 ch01 — MONDAY: coffee shop. A spoon's "ting" stays in the air as a little silver star; every sound becomes a shape,
// and only you can see them. Ends on three flash-forwards (Wednesday subway, Friday café corner, Saturday-night shape).
// RULE: anything that spans several shots is timed off a line (t - at(key)) or a global constant, never the shot-local `lt`.
CH.drift = 10;
const HX = 470, GX = 690;                                   // you (in line) and the guy in front of you
const camZ = (t, sh) => { const k = seg(t, sh.a, sh.b), c = sh.cam || [C(1, 0, 0), C(1, 0, 0)]; return lerp(c[0].z, c[1].z, ioc(k)) * (1 + .1 * k); };

// ---------- key moments (all derived from line timings) ----------
const T_KNOCK = () => at('c') + DUR.c * .62;
const T_HIT = () => T_KNOCK() + .7;                        // the spoon lands: the ting becomes the first shape
const T_GRAB = () => at('g') + DUR.g * .42;
const T_WALK = () => at('g') + DUR.g * .62;
const T_TOUCH = () => at('h') + DUR.h * .3;                // your finger meets the star ("It doesn't pop")
const T_FADE = () => at('h') + DUR.h * .55;
const T_HISS = () => at('i') + DUR.i * .3;
const T_BOUNCE = () => at('k') + DUR.k * .74;               // "One of them bounces off your nose"
const T_AMB = () => T_HIT() + 1;                            // from here every sound in the room has a shape

// ---------- the star (T1: 70 dB · 6,000 Hz) ----------
function starPos(t) {
  const k = ioc(seg(t, T_HIT(), T_HIT() + 1.8));
  let x = lerp(730, 562, k), y = lerp(584, 374, k) - Math.sin(k * Math.PI) * 40 + Math.sin(t * 2.1) * 5 * k;
  if (t > T_TOUCH()) { const q = seg(t, T_TOUCH(), T_TOUCH() + .5); x += Math.sin(q * Math.PI) * 14; }
  if (t > T_FADE()) y -= (t - T_FADE()) * 12;
  return [x, y];
}
function star(t) {
  if (t < T_HIT()) return '';
  const a = 1 - seg(t, T_FADE(), at('h') + DUR.h + .35); if (a <= 0) return '';
  const [x, y] = starPos(t), g = pop(t, T_HIT(), .35);
  const w = t > T_TOUCH() && t < T_TOUCH() + .7 ? Math.sin((t - T_TOUCH()) * 22) * (1 - (t - T_TOUCH()) / .7) : 0;
  return sndStar(x, y, 24 * g, t, { a, sq: [1 + .22 * w, 1 - .22 * w], spin: 30, label: 'ting' });
}
const STAR_TAG = [[DUR.e * .52, ''], [DUR.e * .7, '70 dB'], [DUR.e * .86, '6,000 Hz']];
function starTag(t, z) {
  const t0 = at('e') + STAR_TAG[0][0]; if (t < t0) return '';
  const a = 1 - seg(t, T_FADE(), at('h') + DUR.h + .2); if (a <= 0) return '';
  const [x, y] = starPos(t);
  return `<g opacity="${a}">${soundTag(x + 18, y - 128, tagParts(t, at('e'), STAR_TAG), pop(t, t0, .3), z, { ax: x + 4, ay: y - 24 })}</g>`;
}

// ---------- espresso hiss cloud ----------
function hissCloud(t) {
  if (t < T_HISS()) return '';
  const g = ioc(seg(t, T_HISS(), T_HISS() + .9)), roll = seg(t, T_HISS() + .7, at('i') + DUR.i + .3);
  const a = 1 - seg(t, at('j') + .6, at('l') + .5); if (a <= 0) return '';
  const x = CAF.nozzle[0] - 40 - ioc(roll) * 340, y = 392 - g * 10 - seg(t, at('j'), at('l')) * 60;
  let s = sndCloud(x, y, 58 * g, t, { a, rot: -x / 60, label: 'HSSSS' });
  s += sndEmit(t, T_HISS(), at('i') + DUR.i, { x: CAF.nozzle[0] - 10, y: CAF.nozzle[1] - 10, rate: 4, life: 1.1, vx: -60, vy: -30, spread: 24, kind: 'star', n: 8, size: 9, fill: '#e3e5f1', seed: 3, a });
  return s;
}

// ---------- the barista's words (T2: 60 dB · 220 Hz) ----------
const B0 = [948, 332], BW = ['NEXT!', 'WHAT', 'CAN', 'I', 'GET', 'YOU?'];
// words leave her one after another and drift left in a loose staircase (2.6 s across), so each stays readable
function wordPos(i, t) { const s0 = at('j') + i * DUR.j / BW.length, k = (t - s0) / 2.6; return [lerp(B0[0], 620, k), B0[1] - 26 - (i % 2) * 22 - Math.sin(Math.min(k, 1) * Math.PI) * 36 - Math.max(0, k - 1) * 120]; }
function wordBubbles(t) {
  let s = '';
  for (let i = 0; i < BW.length; i++) {
    const s0 = at('j') + i * DUR.j / BW.length; if (t < s0) continue;
    let x, y, a = 1, sq = [1, 1];
    if (i === BW.length - 1) {                              // "YOU?" bounces off your nose
      const tb = T_BOUNCE(), k = seg(t, s0, tb);
      x = lerp(B0[0], 524, k); y = lerp(B0[1], 364, k) - Math.sin(k * Math.PI) * 50;
      if (t > tb) { const q = t - tb; x = 524 + q * 70; y = 364 - q * 55 - Math.sin(Math.min(q, .4) / .4 * Math.PI) * 10; const w = q < .45 ? Math.sin(q * 30) * (1 - q / .45) : 0; sq = [1 - .25 * w, 1 + .25 * w]; a = 1 - seg(q, 1.6, 2.4); }
    } else {
      [x, y] = wordPos(i, t); a = 1 - seg((t - s0) / 2.6, .9, 1.5);
    }
    s += sndWord(x, y, BW[i], t, { a, sq, k: pop(t, s0, .25), fill: ['#ffc9de', '#ffd9b3', '#e3d4ff', '#ffc9de', '#ffd9b3', '#ffc9de'][i] });
  }
  return s;
}
function wordTag(t, z) {
  const t0 = at('j') + .35; if (t < t0) return '';
  const a = 1 - seg(t, at('k') + DUR.k * .25, at('k') + DUR.k * .45); if (a <= 0) return '';
  const [wx, wy] = wordPos(0, t);                               // the tag stays by her mouth; its dotted line follows the first word
  return `<g opacity="${a}">${soundTag(B0[0] + 150, B0[1] - 62, ['60 dB', '220 Hz'], pop(t, t0, .3), z)}</g>`;
}

// ---------- your own voice (low = round, dark blue) ----------
const YW = ['DOES', 'ANYONE', 'ELSE', 'SEE', 'THAT?'];
function youVoice(t) {
  let s = '';
  // the sentence builds word by word in one row up-left of your head, then the whole row drifts up and fades
  const q = t - at('f'); if (q < 0 || q > DUR.f + 2.2) return '';
  const fs = 13, ws = YW.map(w => Math.max(fs * 1.7, w.length * fs * .62 + fs * 1.1)), gap = 6, tot = ws.reduce((a, b) => a + b + gap, -gap);
  let x = HX - 62 - tot, y = 286 - Math.max(0, q - DUR.f) * 30; const a = 1 - seg(q, DUR.f + 1.2, DUR.f + 2.2);
  YW.forEach((w, i) => { const s0 = at('f') + i * DUR.f / YW.length; if (t >= s0) s += sndWord(x + ws[i] / 2, y + Math.sin(t * 3 + i) * 2, w, t, { k: pop(t, s0, .2), a, fill: '#7986cb', ink: '#fff', fs }); x += ws[i] + gap; });
  return s;
}

// ---------- the room's ambient sounds, once the spell is on ----------
function ambient(t) {
  if (t < T_AMB()) return '';
  const full = clamp(seg(t, at('l') - .3, at('l') + .4) * .6 + .4);
  let s = '';
  s += sndEmit(t, T_AMB(), 1e9, { x: 268, y: 482, rate: 3.5, life: 1.7, vx: 45, vy: -60, spread: 26, kind: 'key', size: 15, fill: '#e8f6ff', seed: 21, a: full });                  // laptop keys: little key caps
  s += sndEmit(t, T_AMB(), 1e9, { x: 125, y: 318, rate: 1.6, life: 2.1, vx: 20, vy: -70, spread: 16, kind: 'bubble', size: 15, fill: '#ff9fc4', label: 'HA', seed: 31, a: full });   // laughing
  s += sndEmit(t, T_AMB(), 1e9, { x: -128, y: 384, rate: .8, life: 2.2, vx: 6, vy: -40, spread: 8, kind: 'bubble', size: 13, fill: '#ffe0a8', label: 'sip', seed: 41, a: full });    // sipping
  s += sndEmit(t, T_AMB(), 1e9, { x: -350, y: 425, rate: 1.5, life: 1.5, vx: 35, vy: -45, spread: 10, kind: 'tri', size: 8, fill: '#d7c8ff', seed: 51, a: full });                 // phone taps
  return s;
}

// ---------- people ----------
function patrons(t) {
  const laughing = (t > at('b') + DUR.b * .55 && t < at('b') + DUR.b + .6) || t > T_AMB();
  const jig = laughing ? -Math.abs(Math.sin(t * 11)) * 4 : 0;
  let s = PP('pScroll', t, -390, 64, { arms: 'phone', look: .6, lookY: .6 });
  s += PP('pSip', t, -150, 66, { hands: [[-19, -35], [12, -74]], hold: MUG(t), look: -.4 });
  s += PP('pLaugh', t, 112, 65, { mood: laughing ? 'happy' : 'normal', dy: jig, look: .8 });
  s += PP('pLaptop', t, 250, 68, { hands: [[-12, -37 + Math.sin(t * 19) * 1.5], [12, -37 + Math.cos(t * 23) * 1.5]], look: 0, lookY: .7 });
  return s + ledgeFront() + laptop(250);
}
function guy(t) {
  if (t > T_WALK() + 4) return '';
  let o = { look: 1, hands: [[-19, -35], [12, -58]] };
  const tk = T_KNOCK();
  if (t > tk - .15 && t < tk + .25) o.hands = [[-19, -35], [12 + 8 * Math.sin(seg(t, tk - .15, tk + .25) * Math.PI), -57]];
  if (t > T_HIT() && t < T_GRAB() - .2) o.look = -.4, o.lookY = .8;
  if (t > T_GRAB() - .2 && t < T_WALK()) { const q = Math.sin(seg(t, T_GRAB() - .2, T_WALK()) * Math.PI); o.dy = q * 60; o.hands = [[-19, -35], [20, -35 + q * 25]]; o.look = .6; o.lookY = .9; }
  let x = GX;
  if (t > T_WALK()) { x = GX + (t - T_WALK()) * 170; o.walk = (t - T_WALK()) * 9; o.look = 1; o.hands = null; }
  if (!o.hands) delete o.hands;
  return PP('guy', t, x, 70, o);
}
function you(t) {
  let o = { look: 1, lookY: -.6, mood: 'normal' };
  if (t > T_HIT() - .1) o.lookY = .9, o.look = 1.2, o.mood = 'shock';
  if (t > at('e') + .4) { const [sx, sy] = starPos(t); o.lookY = (sy - 359) / 60; o.look = 1.2; o.mood = t < at('e') + DUR.e * .5 ? 'shock' : 'normal'; }
  if (t > at('f') - .1 && t < at('g') + DUR.g * .4) { o.look = Math.sin((t - at('f')) * 4) * 1.2; o.lookY = 0; o.mood = 'worried'; }
  if (t > at('h') - .1 && t < at('i')) { o.look = 1.2; o.lookY = -.1; o.mood = 'normal'; const r = ioc(seg(t, at('h'), T_TOUCH())) * (1 - seg(t, T_FADE(), T_FADE() + .5)); o.hands = [[-19, -35], [lerp(19, 23, r), lerp(-35, -82, r)]]; }
  if (t > T_HISS() - .2 && t < at('j')) { o.look = 1.4; o.lookY = -.2; o.mood = 'shock'; }
  if (t > at('j') - .1) { o.look = 1.1; o.lookY = 0; o.mood = 'normal'; }
  if (t > T_BOUNCE() && t < T_BOUNCE() + .7) { o.mood = t < T_BOUNCE() + .3 ? 'closed' : 'shock'; o.dy = Math.sin(seg(t, T_BOUNCE(), T_BOUNCE() + .5) * Math.PI) * 6; }
  if (t > at('l') - .1) { o.look = Math.sin((t - at('l')) * 2.6) * 1.3; o.lookY = -.2 + Math.cos((t - at('l')) * 1.7) * .3; o.mood = 'normal'; }
  if (t > at('m')) o.mood = 'shock';
  return person(hero(t, HX, o), t);
}
function cafeWorld(t, o = {}) {
  let w = cafe4(t);
  w += steam(CAF.nozzle[0] - 4, CAF.nozzle[1] - 8, t, 3, t < T_AMB() ? .45 : 0);   // ordinary steam before the spell
  w += patrons(t);
  w += PP('barista', t, CAF.baristaX, 64, { y: 556, look: -1, talk: talking('barista', t), hands: t > T_HISS() - .4 && t < at('j') ? [[-24, -58], [19, -35]] : undefined });
  w += counterFront(t);
  w += spoonAt(t, T_KNOCK(), T_HIT(), T_GRAB() + .25);
  w += guy(t) + you(t);
  w += ambient(t) + hissCloud(t) + star(t) + youVoice(t) + wordBubbles(t);
  return w;
}
const tagsOn = (t, sh) => { const z = camZ(t, sh); return starTag(t, z) + wordTag(t, z); };

// ---------- shots ----------
function sh_cafe(t, lt, sh) { return { world: cafeWorld(t) + tagsOn(t, sh), screen: pacer(t, .2, 'MONDAY', 8, 10, 8, 11, 3.2) }; }
function sh_c(t, lt, sh) { return { world: cafeWorld(t) + tagsOn(t, sh) }; }
// d: the camera starts on the spoon and rides up with the star to your face
function sh_follow(t, lt, sh) {
  const [sx, sy] = t < T_HIT() ? [740, 584] : starPos(t), k = ioc(seg(t, sh.a, sh.b));
  return { world: cafeWorld(t) + tagsOn(t, sh), cam: { z: lerp(3.0, 2.3, k), x: sx - 20 * k, y: sy - 30 + 40 * (1 - k) }, noPush: true };
}

// flash-forwards
const FB = {};
function sh_wed(t) {
  const t0 = FB.o, k = t - t0;
  let w = subway4(t) + train4(-200 + k * 900);
  w += sndBlob(-200 + k * 900 - 300, 330, 120, t, { fill: '#8fb3ff', a: .85 }) + sndBlob(-200 + k * 900 - 800, 360, 150, t, { fill: '#a6c4ff', a: .8, seed: 3 });
  w += sndEmit(t, t0 - 1.5, t0 + 4, { x: 640, y: -20, rate: 6, life: 1.6, vx: 0, vy: 160, spread: 1100, kind: 'slab', size: 14, fill: '#b8bfcc', seed: 81 });
  w += sndRibbon(980, 470, 300, t, { fill: '#ff7fb0', rise: 120 });
  const crowd = [[120, 'pSip'], [300, 'guy'], [470, 'pLaptop'], [820, 'pScroll'], [990, 'pLaugh'], [1160, 'guy']];
  for (const [x, st] of crowd) w += PP(st, t, x, 66 + (x % 5), { y: 720, look: (x > 640 ? -1 : 1) });
  w += sndEmit(t, t0 - 1.5, t0 + 4, { x: 640, y: 450, rate: 14, life: 1.4, vx: 0, vy: -80, spread: 1000, kind: 'bubble', size: 12, fill: ['#ffd9b3', '#e3d4ff', '#c6f1ff', '#ffc9de'], seed: 91 });
  w += person(hero(t, 640, { y: 720, mood: 'shock', hands: [[-21, -100], [21, -100]], look: Math.sin(t * 5) }), t);
  return { world: w, screen: flashFX(t, t0) + flashTag(t, t0, 'WEDNESDAY') };
}
function sh_fri(t) {
  const t0 = FB.p;
  let w = cafeCorner(t) + PP('barista', t, 1080, 64, { look: 1, flip: true }) + `<rect x="900" y="440" width="380" height="160" fill="#2f5d50"/>`;
  w += PP('pSip', t, 470, 66, { hands: [[-19, -35], [12, -74]], hold: MUG(t), look: -1 }) + PP('guy', t, 330, 70, { look: 1, arms: 'phone' });
  w += sndEmit(t, t0 - 1, t0 + 5, { x: 770, y: 410, rate: 11, life: 1.9, vx: -55, vy: -110, spread: 70, kind: 'needle', ang: -60, size: 11, fill: '#eaf7ff', seed: 101 });
  return { world: w, screen: flashFX(t, t0) + flashTag(t, t0, 'FRIDAY') };
}
const LIE4 = { x: 840, y: 440 }, SHP = [1250, 290];
function bedNight(t) {
  let w = bedroom().replace('<circle cx="1120" cy="380" r="110" fill="url(#lamp)"/>', '').replace('fill="#ffd23f"/>', 'fill="#8a7a3a"/>');
  w += person(hero(t, LIE4.x, { y: LIE4.y, rot: -90, mood: 'shock', look: .9, lookY: -.2 }), t) + blanket(LIE4.x - 230, LIE4.x + 180, LIE4.y - 26, t);
  w += `<rect x="-400" y="-300" width="2100" height="1300" fill="#0d0b2a" opacity=".55"/>`;
  w += sndMorph(SHP[0], SHP[1], 44 * ioc(seg(t, FB.q + .3, FB.q + 1.4)), t, { a: seg(t, FB.q + .3, FB.q + 1.1) });
  return w;
}
function sh_sat(t, lt, sh) { return { world: bedNight(t), screen: flashFX(t, FB.q) + flashTag(t, FB.q, 'SATURDAY NIGHT', '#c9b8ff') }; }
function sh_sat2(t, lt, sh) {
  const z = camZ(t, sh), t0 = at('r') + DUR.r * .35;
  const g = soundTag(SHP[0], SHP[1] - 78, ['?? dB', '?? Hz'], pop(t, t0, .35), z, { ax: SHP[0], ay: SHP[1] - 44, col: '#c9b8ff' });
  return { world: bedNight(t) + g };
}

// ---------- zh subtitles live in zh.json; timeline ----------
MUS('soft', 'track:bossa_antigua');
S(sh_cafe, { cam: [C(1.0, 560, 330), C(1.06, 545, 338)] }); X('chatter', .3, { amp: .12 }); Wt(.5); L('a', .3);
TL.shots.push({ a: at('a') + DUR.a * .5, f: sh_c, cam: [CF(560, 1.7, 300), CF(575, 1.8, 300)] });
S(sh_c, { cam: [C(2.2, 1150, 330), C(2.35, 1140, 335)] }); X('noiseburst', .2, { d: 1.2, a: 2500, b: 9000, amp: .1 }); X('clink', DUR.b * .4, { amp: .25 }); L('b', .3);
TL.shots.push({ a: at('b') + DUR.b * .52, f: sh_c, cam: [C(2.0, 150, 360), C(2.15, 170, 365)] });
S(sh_c, { cam: [C(2.0, 640, 420), C(2.15, 660, 425)] }); L('c', .3);
X('tap', T_KNOCK() - TL.cur, { amp: .3 }); X('ding', T_HIT() - TL.cur, { amp: .32, f: 2637 }); X('clink', T_HIT() + .3 - TL.cur, { amp: .12 });
S(sh_follow, { cam: [C(3.0, 735, 530), C(2.3, 620, 430)] }); L('d', .3);
S(sh_c, { cam: [CF(520, 2.4, 330), CF(525, 2.55, 330)] }); X('pop', DUR.e * .52, { amp: .2, f: 1400 }); X('pop', DUR.e * .7, { amp: .15, f: 1800 }); X('pop', DUR.e * .86, { amp: .15, f: 2200 }); L('e', .3);
TL.shots.push({ a: at('e') + DUR.e * .6, f: sh_c, cam: [C(2.5, 600, 345), C(2.65, 605, 345)] });
S(sh_c, { cam: [CF(400, 1.55, 330), CF(410, 1.65, 330)] }); X('bubblepop', .1, { amp: .12 }); X('bubblepop', .45, { amp: .1 }); L('f', .3);
S(sh_c, { cam: [C(1.5, 560, 390), C(1.6, 520, 395)] }); L('g', .3);
S(sh_c, { cam: [CF(515, 2.6, 330), CF(520, 2.75, 330)] }); X('pop', T_TOUCH() - TL.cur, { amp: .22, f: 700 }); L('h', .35);
S(sh_c, { cam: [C(2.2, 1120, 350), C(2.3, 1100, 355)] }); X('noiseburst', T_HISS() - TL.cur, { d: 2.6, a: 3000, b: 11000, amp: .22 }); L('i', .3);
TL.shots.push({ a: at('i') + DUR.i * .55, f: sh_c, cam: [C(1.45, 900, 360), C(1.5, 860, 362)] });
S(sh_c, { cam: [CF(965, 2.3, 300, 556 - 83 * 64 * PX_PER_IN / 100), CF(955, 2.4, 300, 556 - 83 * 64 * PX_PER_IN / 100)] }); L('j', .3);
for (let i = 0; i < 6; i++) X('bubblepop', -DUR.j - .3 + i * DUR.j / 6, { amp: .1 });
S(sh_c, { cam: [C(1.55, 740, 360), C(1.6, 700, 360)] }); L('k', .3);
TL.shots.push({ a: at('k') + DUR.k * .6, f: sh_c, cam: [CF(500, 2.7, 330), CF(505, 2.85, 330)] });
X('pop', T_BOUNCE() - TL.cur, { amp: .3, f: 600 });
S(sh_c, { cam: [C(1.5, -260, 380), C(1.5, 150, 380)] }); X('typing', .2, { amp: .12 }); X('clink', 1.4, { amp: .12 }); L('l', .3);
S(sh_c, { cam: [C(.92, 470, 330), C(1.0, 480, 340)] }); X('chatter', 0, { amp: .18 }); X('chatter', 1, { amp: .14 }); L('m', .2);
S(sh_c, { cam: [CF(480, 2.4, 330), CF(480, 2.65, 330)] }); L('n', .35);
MUS('break', 'track:bossa_antigua');
FB.o = M('o'); S(sh_wed, { cam: [C(1.0, 640, 360), C(1.1, 640, 360)] }); X('whoosh', 0, { amp: .6 }); X('noiseburst', .1, { d: 2.6, a: 60, b: 500, amp: .45 }); Wt(.15); L('o', .3);
FB.p = M('p'); S(sh_fri, { cam: [C(1.45, 640, 360), C(1.65, 680, 365)] }); X('whoosh', 0, { amp: .6 }); Wt(.15); L('p', .35);
MUS('stop', 'track:bossa_antigua');
FB.q = M('q'); S(sh_sat, { cam: [C(1.2, 900, 370), C(1.4, 980, 360)] }); X('whoosh', 0, { amp: .5 }); X('drone', .2, { amp: .12, d: 5 }); Wt(.15); L('q', .25);
S(sh_sat2, { cam: [C(2.0, 1180, 320), C(2.8, SHP[0], SHP[1] - 25)] }); L('r', .9);
CH.fadeIn = .4; CH.fadeOut = .7;
END(.2);
