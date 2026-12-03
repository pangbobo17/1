// EP3 ch01 — MONDAY: cold open (rooftop, the city's dreams) → six days earlier (Sunday night, can't sleep) → Monday morning
// RULE: anything that spans several shots is timed off a line (t - at(key)), never the shot-local `lt`.
CH.drift = 10;
skyline(0);                                              // fills SKY_WINS so cameras can aim at specific dreams
const pickWin = (kind, x0 = 250, x1 = 1050) => SKY_WINS.find(w => w.dream && w.kind === kind && w.x > x0 && w.x < x1) || SKY_WINS.find(w => w.dream);
const W_DOG = pickWin('dog'), W_STAR = pickWin('stars', 300, 1100);
const [DOGX, DOGY] = bubPos(W_DOG), [STARX, STARY] = bubPos(W_STAR);
const MYX = MY_WIN.x + 13, MYY = MY_WIN.y + 17;
const ROOFX = 240;
const LIE = { x: 840, y: 440 };                          // feet of the lying hero (head lands on the pillow ~x 600)
const HEAD_L = [LIE.x - 83 * 2.9, LIE.y];

// ---------- the city at 3 AM (cold open) ----------
const T_DREAMS = () => at('a') + .5;                     // dreams fade in one by one from here
const whaleX = t => 1300 - (t - at('b')) * 45;           // far-off silhouette drifting left across the sky
function city(t, o = {}) {
  let w = nightSky(t);
  if (t > at('b') + DUR.b * .4) w += whaleBus(whaleX(t), 190 + Math.sin(t * .8) * 6, .8, t, { sil: true, a: clamp(seg(t, at('b') + DUR.b * .4, at('b') + DUR.b * .6)) * .9 });
  w += skyline(t, { dreamAt: T_DREAMS() });
  w += emptyDream(t, o.empty ? clamp(seg(t, at('c') + DUR.c * .55, at('c') + DUR.c * .9)) : 0);
  if (o.feature) { const [fw, fx, fy] = o.feature; w += dreamBubble(fx, fy, bubR(fw) * 1.05, fw.kind, t, 1, { tx: fw.x + 13, ty: fw.y }); }   // the dream the VO names, on top
  if (o.roof) w += roofFront(t) + person(hero(t, ROOFX, Object.assign({ y: 600, look: 1, lookY: -.4 }, o.hero || {})), t);
  return w;
}
function sh_city(t) { return { world: city(t, { roof: true }), screen: pacer(t, .2, 'SATURDAY', 3, 0, 3, 1, 3.0) }; }
function sh_cityMid(t) { return { world: city(t, { roof: true }) }; }
function sh_dog(t) { return { world: city(t, { feature: [W_DOG, DOGX, DOGY] }) }; }
function sh_stars(t) { return { world: city(t, { feature: [W_STAR, STARX, STARY] }) }; }
function sh_whale(t) { return { world: city(t) }; }
function sh_pan(t) { return { world: city(t, { empty: true }) }; }
function sh_mine(t) { return { world: city(t, { empty: true }) }; }
function sh_youRoof(t) { return { world: city(t, { roof: true, empty: true, hero: { mood: 'worried', look: .8, lookY: .5 } }) }; }
function sh_rewind(t) { return { world: city(t, { roof: true, empty: true, hero: { mood: 'worried', look: .8, lookY: .5 } }), screen: rewindFX(t, TL.marks.rw, .95), noPush: true }; }

// ---------- Sunday night: in bed, wide awake ----------
const clockTxt = t => { const m0 = 23 * 60 + 2 + Math.floor(Math.max(0, t - at('e')) * 9); const h = Math.floor(m0 / 60) % 24, m = m0 % 60; return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')}`; };
const LAMP_OFF = () => at('e') + DUR.e * .5;
const EYES_SHUT = t => t >= at('e') + DUR.e * .7 && t < at('f') + .05;
function lying(t) {
  const shut = EYES_SHUT(t), open = t >= at('f');
  const mood = shut ? 'closed' : (open && t < at('f') + DUR.f * .45 ? 'shock' : 'normal');
  const h = hero(t, LIE.x, { y: LIE.y, rot: -90, mood, look: open ? Math.sin(t * 2.2) * .9 : 0, lookY: -.6 });
  return person(h, t) + blanket(LIE.x - 230, LIE.x + 180, LIE.y - 26, t);
}
function bed(t) {
  const lamp = t < LAMP_OFF();
  let w = bedroom3(t, { lamp }) + lying(t) + deskClock(360, 440, clockTxt(t));
  w += `<rect x="-400" y="-300" width="2100" height="1300" fill="#0d0b2a" opacity="${.12 + .36 * ioc(seg(t, LAMP_OFF(), LAMP_OFF() + .3))}"/>`;
  return w;
}
function sh_bed(t) {
  return { world: bed(t), screen: pacer(t, at('e') - .1, 'SUNDAY', 23, 2, 23, 4, 3.4) + (t < at('e') + 2.2 ? `<g transform="translate(640,${150}) scale(${pop(t, at('e') - .3, .35) * (t > at('e') + 1.9 ? 1 - (t - at('e') - 1.9) / .3 : 1)})">${tag('SIX DAYS EARLIER', 0, 0, '#9fd3ff', 40)}</g>` : '') };
}
function sh_eyes(t) {
  const open = t >= at('f'), mood = open && t < at('f') + DUR.f * .45 ? 'shock' : (open ? 'normal' : 'closed');
  let w = `<rect x="-400" y="-300" width="2100" height="1300" fill="#6f7cc4"/>`;
  for (let i = 0; i < 9; i++) w += `<path d="M-400,${-200 + i * 120} Q640,${-160 + i * 120} 1700,${-200 + i * 120}" stroke="#7f8bd0" stroke-width="10" fill="none"/>`;   // sheet folds
  w += `<ellipse cx="640" cy="380" rx="230" ry="120" fill="#f4f1ea"/><ellipse cx="640" cy="372" rx="200" ry="96" fill="#fff"/>`;    // pillow (seen from above)
  w += person(hero(t, 640, { y: 700, mood, look: open ? Math.sin(t * 2.6) * 1 : 0, lookY: open ? Math.cos(t * 1.9) * .5 : 0, hands: [[-19, -35], [19, -35]] }), t);
  w += blanket(300, 980, 560, t);
  const hx = ((t * 520) % 2600) - 700;
  w += `<path d="M${hx},-200 L${hx + 160},-200 L${hx + 260},1000 L${hx - 60},1000Z" fill="#fff4d0" opacity=".13"/>`;       // the passing headlights, same as the wide shot
  return { world: w + `<rect x="-400" y="-300" width="2100" height="1300" fill="#0d0b2a" opacity=".42"/>` };
}
// sitting up: warm milk, then the podcast
function sitting(t, o = {}) {
  const h = hero(t, 600, Object.assign({ y: 520, look: .6, mood: 'normal', hands: [[-12, -50], [8, -54]], hold: o.mug ? MUG(t) : '' }, o));
  return bedroom3(t, { lamp: true }) + person(h, t) + blanket(470, 1010, 430, t) + deskClock(360, 440, o.clock || '12:31') + `<rect x="-400" y="-300" width="2100" height="1300" fill="#0d0b2a" opacity=".18"/>`;
}
function sh_milk(t) { return { world: sitting(t, { mug: true, clock: '12:31' }) }; }
function sh_pod(t) { return { world: sitting(t, { mug: false, clock: '1:47', hold: PHONE_H }), screen: podcastPhone(t, at('g') + DUR.g * .2) }; }
function sh_pod2(t) { return { world: sitting(t, { mug: false, clock: '1:52', hold: PHONE_H }), screen: podcastPhone(t, at('g') + DUR.g * .2, 640, 470, 1.7) }; }
function sh_dont(t) { return { world: sitting(t, { mug: false, clock: '2:14', mood: 'shock', look: 0, hold: PHONE_H }) }; }

// ---------- Monday 7:00 AM ----------
function sh_alarm(t) {
  const ring = t < at('h') + DUR.h * .55;
  const th = t - at('h'), hop = th > 0 && th < .5 ? Math.sin(th / .5 * Math.PI) * 26 : 0, wave = Math.sin(t * 8);
  const h = hero(t, 700, { y: 545, dy: -hop, look: -1, mood: ring ? 'normal' : 'happy', hands: ring ? [[-19, -35], [19, -35]] : [[-30 + wave * 4, -92], [19, -35]] });
  let w = bedroom3(t, { day: true }) + sunRays(t) + person(h, t);
  w += `<rect x="455" y="470" width="570" height="130" rx="18" fill="#5c6bc0"/><path d="M455,470 Q740,450 1025,472 L1025,500 L455,500Z" fill="#7986cb"/>`;   // mattress front hides the legs = sitting on the edge
  w += deskClock(360, 440, '7:00', { ring, t });
  return { world: w, screen: pacer(t, at('h') - .1, 'MONDAY', 7, 0, 7, 1, 3.0) };
}
// mirror check (normal mirror: reflection is a flipped copy)
function mirrorPair(t) {
  const k = ioc(seg(t, at('i') + .2, at('i') + 1.2));
  const h = HH(t, lerp(470, 540, k), REST({ mood: t > at('i') + DUR.i * .8 ? 'happy' : 'normal', look: 1, lookY: Math.sin(t * 3) * .3 }));
  const r = Object.assign({}, h, { x: 1370 - h.x, flip: true, look: 1, talk: false });
  return [h, r];
}
// the three ticks sit in screen space, top centre, in the same place in both shots (no jump on the cut, never over a face)
const mirrorChips = t => { const i0 = at('i'); return checkChip(t, i0 + DUR.i * .3, 640, 92, 'NO DARK CIRCLES', .82) + checkChip(t, i0 + DUR.i * .5, 640, 150, 'NO HEAVY EYES', .82) + checkChip(t, i0 + DUR.i * .78, 640, 208, 'BETTER THAN FRIDAY', .82); };
function sh_mirror(t) { const [h, r] = mirrorPair(t); return { world: mirrorWall(t, h, r), screen: mirrorChips(t) }; }

// ---------- timeline ----------
MUS('soft', 'track:brittle_rille');
S(sh_city, { cam: [C(1.0, 640, 360), C(1.1, 660, 340)] }); X('chime', 1.2, { gain: .35 }); Wt(.6); L('a', .1);
TL.shots.push({ a: at('a') + DUR.a * .55, f: sh_cityMid, cam: [C(1.9, 560, 300), C(2.1, 600, 290)] });
S(sh_dog, { cam: [C(7.5, DOGX, DOGY), C(8.3, DOGX, DOGY)] }); L('b', .25);
TL.shots.push({ a: at('b') + DUR.b * .32, f: sh_stars, cam: [C(7.5, STARX, STARY), C(8.2, STARX, STARY)] });
TL.shots.push({ a: at('b') + DUR.b * .52, f: sh_whale, cam: [C(1.35, 900, 300), C(1.5, 820, 290)] });
X('ding', DUR.b * .75 - (TL.cur - at('b')), { gain: .25 }); X('ding', DUR.b * .9 - (TL.cur - at('b')), { gain: .2 });
S(sh_pan, { cam: [C(2.2, 330, 330), C(2.4, MYX - 40, MYY - 20)] }); L('c', .3);
S(sh_mine, { cam: [C(3.4, MYX, MYY - 20), C(3.9, MYX, MYY - 25)] }); L('d', .3);
TL.shots.push({ a: at('d') + DUR.d * .38, f: sh_youRoof, cam: [C(2.0, ROOFX + 120, 360), C(2.25, ROOFX + 110, 350)] });
M('rw'); S(sh_rewind, { cam: [C(2.25, ROOFX + 110, 350), C(2.25, ROOFX + 110, 350)] }); X('whoosh', 0, { gain: .7 }); X('whoosh', .45, { gain: .5 }); Wt(.95);
MUS('soft', 'track:brittle_rille');
S(sh_bed, { cam: [C(1.25, 640, 400), C(1.45, 620, 410)] }); Wt(.25); X('lightswitch', DUR.e * .5); L('e', .2);
S(sh_eyes, { cam: [C(2.2, 640, 470), C(2.5, 640, 465)] }); X('pop', 0, { gain: .5 }); L('f', .35);
S(sh_milk, { cam: [C(1.6, 640, 380), C(1.8, 620, 370)] }); L('g', .3);
TL.shots.push({ a: at('g') + DUR.g * .2, f: sh_pod, cam: [C(1.6, 640, 380), C(1.7, 640, 375)] });
TL.shots.push({ a: at('g') + DUR.g * .6, f: sh_pod2, cam: [C(1.7, 640, 380), C(1.8, 640, 375)] });
TL.shots.push({ a: at('g') + DUR.g * .87, f: sh_dont, cam: [C(2.5, 600, 300), C(2.75, 600, 295)] });
MUS('groove', 'track:brittle_rille');
S(sh_alarm, { cam: [C(1.3, 620, 400), C(1.45, 620, 390)] }); X('alarm', 0, { gain: .8 }); L('h', .3);
S(sh_mirror, { cam: [CF(685, 1.2, 330), CF(685, 1.32, 330)] }); L('i', .8);
TL.shots.push({ a: at('i') + DUR.i * .45, f: sh_mirror, cam: [CF(685, 1.9, 300), CF(685, 2.05, 300)] });   // both faces whole, upper-middle, clear of subtitles
MUS('stop', 'track:brittle_rille');
CH.fadeIn = .4; CH.fadeOut = .6;
END(.2);
