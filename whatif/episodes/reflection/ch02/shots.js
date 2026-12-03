// EP2 ch02 — TUESDAY: testing the rules (living-room mirror + phone on a tripod). Reflection = opposite copy (unflipped).
// All gags are timed off lines (at(key)); shots only choose the camera.
SYNCV = t => (t >= at('zf') + DUR.zf * .55 && t < at('zf') + DUR.zf * .55 + .35) ? .1 : 0;   // frame-212 blip
CH.overlay = t => syncCorner(t);
const TRI = 600;
const RM = (t, h, r, o = {}) => room(t, h, r, Object.assign({ tripod: TRI }, o));
const ease = (k0, d = .35) => t => ioc(seg(t, k0, k0 + d));

// ---------- a/b/c: set-up ----------
function sh_call(t, lt) {
  const cough = Math.max(0, Math.sin((t - at('a')) * 9)) * (t < at('a') + 1.2 ? 1 : 0);
  const h = HH(t, 470, { hands: [DOWN[0], [10, -78]], hold: PHONE_H, mood: 'squint', look: .2, dy: cough * 3, rot: -cough * 3 });
  return { world: room(t, h, R(t, h, { hands: [[-10, -78], DOWN[1]], hold: '', holdL: PHONE_H, mood: 'normal' })), screen: pacer(t, at('a') - .2, 'TUESDAY', 10, 15, 10, 16, 3) };
}
function sh_carry(t, lt) { // first half of b: you carry the big mirror in
  const k = ioc(seg(t, at('b'), at('b') + 2.6)), x = lerp(-150, 330, k);
  const h = HH(t, x, { hands: [[-30, -70], [30, -70]], walk: k < 1 ? t * 9 : null, mood: 'squint' });
  const mir = `<g transform="translate(${x},${GROUND - 70 * S29}) rotate(-6)"><rect x="-70" y="-150" width="140" height="210" rx="10" fill="#a0703f"/><rect x="-58" y="-138" width="116" height="186" rx="6" fill="#bfe3f0"/><path d="M-40,-120 l30,0 l-30,30Z" fill="#fff" opacity=".5"/></g>`;
  return { world: livingRoom(t) + person(h, t) + mir };
}
function sh_setup(t, lt) { // second half of b: mirror leaning, you set the phone on the tripod
  const h = HH(t, 470, { hands: [DOWN[0], [26, -64]], mood: 'normal', look: .6 });
  return { world: RM(t, h, R(t, h, { hands: [[-26, -64], DOWN[1]] })) };
}
function sh_rules(t, lt) {
  const h = HH(t, 470, REST({ mood: 'squint', hands: [[-22, -40], [22, -40]] }));
  return { world: RM(t, h, R(t, h, { mood: 'normal' }), { extra: stickyNote(MIR.x + 270, MIR.y + 70, ['RULES?'], pop(t, at('c') + .3, .3), 6) }) };
}
// ---------- arms (d e f g h) ----------
function armsPose(t) { // you → reflection, every beat keyed to the lines
  const tT = ease(at('e') + .1)(t), up = ease(at('f') + .2)(t), drop = ease(at('g') + .1)(t), lift = ease(at('g') + DUR.g * .35)(t);
  let hy = [mix(DOWN[0], TPOSE[0], tT), mix(DOWN[1], TPOSE[1], tT)], ry = [hy[0].slice(), hy[1].slice()];
  if (up > 0) { hy[1] = mix(TPOSE[1], UPR, up); ry[0] = mix(TPOSE[0], [-19, -35], up); }                 // you: one arm up · it: the arm across drops
  if (drop > 0) { hy = [mix(hy[0], DOWN[0], drop), mix(hy[1], DOWN[1], drop)]; ry = [mix(ry[0], DOWN[0], drop), mix(ry[1], DOWN[1], drop)]; }
  if (lift > 0) { hy[1] = mix(DOWN[1], UPR, lift); ry[1] = mix(DOWN[1], UPR, lift); }                       // you lift near arm · it lifts its far arm
  return [hy, ry];
}
function sh_arms(t, lt) {
  const [hy, ry] = armsPose(t);
  const h = HH(t, 470, { hands: hy, mood: t > at('f') + .5 ? 'shock' : 'squint' });
  return { world: RM(t, h, R(t, h, { hands: ry, mood: 'normal' })), screen: testTag(t, at('d') - .1, 'TEST 1: ARMS', 2.2) };
}
function sh_armsIt(t, lt) { const [hy, ry] = armsPose(t); const h = HH(t, 470, { hands: hy, mood: 'worried' }); return { world: RM(t, h, R(t, h, { hands: ry, mood: 'normal', look: -.5 })) }; }
// ---------- thumbs (i j) ----------
function thumbsUp(t) { const b = t - at('j'); return b < 0 ? true : Math.floor(b / (DUR.j / 4)) % 2 === 0; }
function sh_thumbs(t, lt) {
  const u = thumbsUp(t), on = t >= at('j') - .2;
  const h = HH(t, 470, { hands: [DOWN[0], on ? [26, -66] : DOWN[1]], hold: on ? THUMB(u) : '', mood: 'squint' });
  return { world: RM(t, h, R(t, h, { hands: [DOWN[0], on ? [26, -66] : DOWN[1]], hold: on ? THUMB(!u) : '', mood: 'normal' })), screen: testTag(t, at('i') - .1, 'TEST 2: THUMBS', 2.2) };
}
// ---------- faces (k l m n) ----------
function faceMoods(t) {
  if (t >= at('n')) return [t > at('n') + .3 ? 'winkR' : 'normal', t > at('n') + DUR.n * .55 ? 'winkL' : 'normal'];
  if (t >= at('m')) return [t > at('m') + .3 ? 'shock' : 'normal', t > at('m') + DUR.m * .5 ? 'closed' : 'normal'];
  if (t >= at('l')) return [t > at('l') + .3 ? 'happy' : 'normal', t > at('l') + DUR.l * .4 ? 'worried' : 'normal'];
  return ['normal', 'normal'];
}
function sh_faceYou(t, lt) { const [a, b] = faceMoods(t); const h = HH(t, 470, REST({ mood: a })); return { world: RM(t, h, R(t, h, { mood: b })), screen: testTag(t, at('k') - .1, 'TEST 3: FACES', 2.2) }; }
function sh_faceIt(t, lt) { const [a, b] = faceMoods(t); const h = HH(t, 470, REST({ mood: a })); return { world: RM(t, h, R(t, h, { mood: b, sweat: b === 'worried' })) }; }
// ---------- fingers (o p q r s t u) ----------
function fingerCount(t) { // [you, it]
  if (t >= at('s')) return [0, t > at('s') + DUR.s * .3 ? 5 : 0];
  if (t >= at('r')) return [1, t > at('r') + DUR.r * .5 ? 4 : 1];
  if (t >= at('p')) return [2, t >= at('q') ? 3 : 2];
  return [-1, -1];
}
const HANDF = n => n < 0 ? '' : n === 0 ? `<circle r="5" fill="${INK}"/>` : FING(n);
function fingersWorld(t) {
  const [a, b] = fingerCount(t), on = a >= 0;
  const h = HH(t, 470, { hands: [DOWN[0], on ? [24, -80] : DOWN[1]], hold: HANDF(a), mood: 'squint' });
  return RM(t, h, R(t, h, { hands: [DOWN[0], on ? [24, -80] : DOWN[1]], hold: HANDF(b), mood: 'normal' }));
}
function sh_fingers(t, lt) { return { world: fingersWorld(t), screen: testTag(t, at('o') - .1, 'TEST 4: FINGERS', 2.4) }; }
function sh_math(t, lt) {
  const eqs = [['2 + 3 = 5', 0], ['1 + 4 = 5', .34], ['0 + 5 = 5', .62]];
  let p = `<rect width="${W}" height="720" fill="#14121c" opacity="${.45 * clamp(seg(t, at('t'), at('t') + .3))}"/>`;
  eqs.forEach(([e, f], i) => { const t0 = at('t') + DUR.t * f; p += bigText(t, t0, 640, 220 + i * 100, e, { fs: 76, fill: i === 2 ? '#ffd23f' : '#fff', rot: Math.sin(t * 2 + i) * 2 }); });
  return { world: fingersWorld(t), screen: p };
}
function sh_doingMath(t, lt) {
  const h = HH(t, 470, REST({ mood: 'worried' }));
  const r = R(t, h, { hands: [DOWN[0], [24, -80]], hold: FING(5), mood: 'normal' });
  return { world: RM(t, h, r), screen: bigText(t, at('u') + .5, 640, 160, '✋ = 5', { fs: 70, fill: '#ffd23f', rot: -4 }) };
}
// ---------- FACT (v w x y) ----------
function sh_think(t, lt) { const h = HH(t, 470, REST({ mood: 'squint', hands: [[-8, -70], DOWN[1]] })); return { world: RM(t, h, R(t, h, { hands: [DOWN[0], [8, -70]] })) }; }
function sh_fact(t, lt) {
  const h = HH(t, 470, REST({ mood: 'squint' }));
  return { world: RM(t, h, R(t, h)), blur: true, screen: factBig(t, at('w') - .1, { big: '1970', lines: ['In a mirror test, chimps learned in a few days', 'that the face in the glass was their own.'], src: 'Gordon G. Gallup Jr., Science (1970)' }) };
}
function sh_myface(t, lt) {
  const pat = Math.sin(t * 5) * 2;
  const h = HH(t, 470, { hands: [[-14, -88 + pat], [14, -88 - pat]], mood: 'worried' });
  return { world: RM(t, h, R(t, h, { hands: [[-30, -40], [30, -40]], mood: 'normal', look: 0 })) };
}
// ---------- speed (z za zb) ----------
function speedUp(t) { const b = t - at('za') - .6; if (b < 0) return true; const rate = 3 + b * 2.2; return Math.floor(b * rate) % 2 === 0; }
function sh_speed(t, lt) {
  const u = speedUp(t), on = t >= at('za') - .1, sh = on ? Math.sin(t * 50) * 1.5 : 0;
  const h = HH(t, 470 + sh, { hands: [DOWN[0], on ? [26, -66] : DOWN[1]], hold: on ? THUMB(u) : '', mood: t > at('za') + 2.5 ? 'shock' : 'squint', sweat: t > at('za') + 2.5 });
  const r = R(t, h, { x: RX - sh, hands: [DOWN[0], on ? [26, -66] : DOWN[1]], hold: on ? THUMB(!u) : '', mood: 'normal' });
  let lines = ''; if (on) for (let i = 0; i < 6; i++) lines += `<path d="M${520 + i * 6},${GROUND - 80 * S29 - 30 + i * 12} l${30 + i * 4},0" stroke="#1b1a2a" stroke-width="3" opacity=".35"/>`;
  return { world: RM(t, h, r, { extra: lines }), screen: testTag(t, at('z') - .1, 'LAST TEST: SPEED', 2.4) };
}
// ---------- that night: watching it back (zc … zj) ----------
function sh_couch(t, lt) {
  const h = HH(t, 120, { hands: [[-10, -60], [12, -66]], hold: PHONE_H, mood: 'squint', look: .4, dy: 30 });
  return { world: livingRoom(t, true) + mirrorStand() + mirrorFront(floorStrip) + person(h, t), screen: pacer(t, at('zc') - .1, 'TUESDAY', 23, 40, 23, 41, 3) };
}
function frameState(t) { // returns [label, heroThumbUp, reflThumbRot]
  if (t >= at('zf')) { const k = ioc(seg(t, at('zf') + DUR.zf * .55, at('zf') + DUR.zf * .55 + .4)); return ['FRAME 212', true, k]; }
  if (t >= at('ze')) return ['FRAME 211', true, 0];
  return ['FRAME 210', true, 0];
}
function sh_frames(t, lt) {
  const [lab, up, k] = frameState(t);
  const rThumb = `<g transform="rotate(${180 * (1 - k)})">${THUMB(true)}</g>`;   // it: thumb already turning from down to up
  const ph = `<g transform="rotate(${Math.sin(t * 1.3) * 2.5} 640 380)">` + phoneShot(t, 640, 380, 1.25, lab, { hands: [DOWN[0], [26, -66]], hold: THUMB(up), mood: 'squint' }, { hands: [DOWN[0], [26, -66]], hold: rThumb, mood: 'normal' }) + '</g>';
  const ring = t >= at('zf') + DUR.zf * .5 ? `<circle cx="${640 + 150 * .42 * 1.25 + 26 * 3 * .42 * 1.25}" cy="${380 + (40 + (120 - 66 * 3) * .42) * 1.25}" r="${34 + 4 * Math.sin(t * 8)}" fill="none" stroke="#ff3b5c" stroke-width="6"/>` : '';
  return { world: `<rect x="-400" y="-300" width="2100" height="1300" fill="#1d1c33"/>` + filmStrip(t, 300, 1) + filmStrip(t, 1000, -1) + ph + ring, noGrade: false };
}
// vertical film strip scrolling beside the phone (frame-by-frame mood); dir 1 = up, -1 = down
function filmStrip(t, x, dir) {
  const fh = 130, off = ((t * 150 * dir) % fh + fh) % fh;
  let s = `<rect x="${x - 75}" y="-300" width="150" height="1300" fill="#2b2a47"/>`;
  for (let i = -3; i < 12; i++) { const y = i * fh - off - 100;
    s += `<rect x="${x - 52}" y="${y + 12}" width="104" height="${fh - 24}" rx="8" fill="${((i + Math.floor(t * 150 * dir / fh)) % 3 + 3) % 3 ? '#3d3c63' : '#55548a'}"/>`;
    for (let j = 0; j < 3; j++) s += `<rect x="${x - 70}" y="${y + 14 + j * 40}" width="10" height="16" rx="3" fill="#1d1c33"/><rect x="${x + 60}" y="${y + 14 + j * 40}" width="10" height="16" rx="3" fill="#1d1c33"/>`; }
  return s;
}
function sh_movedFirst(t, lt) {
  const ph = phoneShot(t, 640, 380, 1.25, 'FRAME 212', { hands: [DOWN[0], [26, -66]], hold: THUMB(true), mood: 'squint' }, { hands: [DOWN[0], [26, -66]], hold: `<g transform="rotate(90)">${THUMB(true)}</g>`, mood: 'normal' });
  return { world: `<rect x="-400" y="-300" width="2100" height="1300" fill="#1d1c33"/>` + ph };
}
function sh_shrug(t, lt) {
  const sh = t >= at('zi') ? Math.max(0, Math.sin((t - at('zi')) * 5)) : 0;
  const h = HH(t, 470, { hands: [[-30, -60 - sh * 10], [30, -60 - sh * 10]], mood: 'squint', look: 0 });
  return { world: livingRoom(t, true) + person(h, t) };
}
function sh_blackPhone(t, lt) { // the phone lies dark on the couch; in its black screen your reflection's eyes slide to look at you
  const lk = lerp(0, -1, ioc(seg(t, at('zj') + .3, at('zj') + .9)));
  const face = person(Object.assign({}, HERO, { x: 0, y: 150, h: 260, look: lk, lookY: -.3, mood: 'normal' }), t);
  const inner = `<rect x="-118" y="-246" width="236" height="492" rx="28" fill="#0c0c14"/><g opacity=".35">${face}</g><path d="M-90,-220 l60,0 l-60,80Z" fill="#fff" opacity=".08"/>`;
  return { world: `<rect x="-400" y="-300" width="2100" height="1300" fill="#2a2748"/><rect x="-400" y="430" width="2100" height="600" fill="#3f4f7a"/>` + phone(640 + Math.sin(t * 1.4) * 20, 360, 1.15, inner, { bg: '#0c0c14', rot: -8 + Math.sin(t * 1.1) * 5 }) };
}

// ---------- timeline ----------
const TWO = [C(1.0, 690, 370), C(1.08, 680, 360)];
MUS('groove', 'mischief');
S(sh_call, { cam: [CF(470, 1.8), CF(470, 2.1)] }); Wt(.2); X('pop', .3, { gain: .4 }); L('a', .25);
S(sh_carry, { cam: [C(1.1, 300, 360), C(1.2, 360, 350)] }); X('whoosh', .3, { gain: .5 }); { const t0 = TL.cur; L('b', .25); TL.shots.push({ a: t0 + 3.0, f: sh_setup, cam: [C(1.05, 690, 360), C(1.25, 640, 350)] }); X('thud', 3.1 - (TL.cur - t0)); X('ding', 5.4 - (TL.cur - t0), { gain: .4 }); }
S(sh_rules, { cam: [CF(470, 2.0), CF(560, 1.6)] }); X('pop', .35); L('c', .3);
S(sh_arms, { cam: TWO }); X('cardpop', -.1, { gain: .5 }); L('d', .15); L('e', .2);
S(sh_arms, { cam: [C(1.2, 690, 330), C(1.35, 700, 320)] }); X('whoosh', .25, { gain: .4 }); L('f', .25);
{ const t0 = TL.cur; S(sh_arms, { cam: [C(1.1, 690, 350), C(1.3, 760, 330)] }); L('g', .25); TL.shots.push({ a: t0 + DUR.g * .45, f: sh_armsIt, cam: [CF(RX, 1.7), CF(RX, 2.1)] }); }
S(sh_armsIt, { cam: [CF(RX, 1.9), CF(RX, 2.2)] }); L('h', .3);
S(sh_thumbs, { cam: [C(1.25, 690, 330), C(1.45, 690, 320)] }); X('cardpop', -.1, { gain: .5 }); L('i', .1); X('tap', .0); X('tap', DUR.j / 4); X('tap', DUR.j / 2); X('tap', DUR.j * .75); L('j', .3);
S(sh_faceYou, { cam: [CF(470, 2.1), CF(470, 2.3)] }); X('cardpop', -.1, { gain: .5 }); L('k', .1); { const t0 = TL.cur; L('l', .25); TL.shots.push({ a: t0 + DUR.l * .38, f: sh_faceIt, cam: [CF(RX, 2.2), CF(RX, 2.45)] }); }
S(sh_faceYou, { cam: [CF(470, 2.3), CF(470, 2.5)] }); { const t0 = TL.cur; L('m', .2); TL.shots.push({ a: t0 + DUR.m * .48, f: sh_faceIt, cam: [CF(RX, 2.3), CF(RX, 2.5)] }); }
S(sh_faceYou, { cam: [C(1.4, 690, 320), C(1.6, 690, 300)] }); L('n', .3);
S(sh_fingers, { cam: TWO }); X('cardpop', -.1, { gain: .5 }); L('o', .1);
S(sh_fingers, { cam: [CF(470, 2.0, 300), CF(470, 2.2, 300)] }); L('p', .05);
S(sh_fingers, { cam: [CF(RX, 2.0, 300), CF(RX, 2.2, 300)] }); L('q', .2);
S(sh_fingers, { cam: [C(1.3, 690, 320), C(1.45, 690, 310)] }); L('r', .15); L('s', .25);
S(sh_math, { cam: [C(1.1, 690, 340), C(1.25, 690, 330)] }); X('ding', DUR.t * .0 + .05, { gain: .4 }); X('ding', DUR.t * .34, { gain: .4 }); X('ding2', DUR.t * .62, { gain: .5 }); L('t', .2);
S(sh_doingMath, { cam: [CF(RX, 1.9), CF(RX, 2.2)] }); L('u', .3);
S(sh_think, { cam: [C(1.2, 600, 340), C(1.35, 560, 330)] }); L('v', .1);
S(sh_fact, { cam: TWO }); X('cardpop', -.1); L('w', .1);
S(sh_myface, { cam: [CF(470, 1.8), CF(470, 2.0)] }); L('x', .3);
S(sh_myface, { cam: [CF(RX, 2.0), CF(RX, 2.3)] }); L('y', .35);
S(sh_speed, { cam: TWO }); X('cardpop', -.1, { gain: .5 }); L('z', .15);
MUS('busy', 'mischief');
S(sh_speed, { cam: [C(1.25, 690, 330), C(1.6, 700, 320)] }); X('taps', .6, { n: 14 }); L('za', .2);
S(sh_speed, { cam: [C(1.6, 700, 320), C(1.4, 690, 330)] }); L('zb', .45);
MUS('soft', 'tense');
S(sh_couch, { cam: [C(1.4, 200, 380), C(1.7, 150, 360)] }); L('zc', .2);
S(sh_frames, { cam: [C(1.35, 640, 370), C(1.75, 700, 390)] }); X('tick', 0); L('zd', .15); X('tick', 0); L('ze', .15); X('tick', 0); { const t0 = TL.cur; L('zf', .2); X('stinger', DUR.zf * .55 - (TL.cur - t0)); }
S(sh_movedFirst, { cam: [C(1.6, 720, 380), C(2.0, 730, 380)] }); L('zg', .25);
S(sh_shrug, { cam: [C(1.3, 470, 350), C(1.45, 470, 340)] }); L('zh', .15); L('zi', .25);
S(sh_blackPhone, { cam: [C(.9, 600, 380), C(1.6, 660, 310)] }); X('drone', 0, { gain: .6 }); L('zj', .9);
MUS('stop', 'tense'); MUS('stop', 'mischief');
END(.3);
