// EP4 ch04 — THURSDAY: the park at dusk. Bats (50,000 Hz), a dog whistle (25,000 Hz), a truck's infrasound (15 Hz),
// an elephant aside, the "hearing window" band (FACT TAG 20 Hz – 20 kHz), then the apartment is never quiet.
// RULE: anything spanning shots is timed off a line (t - at(key)), never the shot-local `lt`.
CH.drift = 40;
const camZ = (t, sh) => { const k = seg(t, sh.a, sh.b), c = sh.cam || [C(1, 0 - 60, 0), C(1.12, 0 + 60, 0)]; return lerp(c[0].z, c[1].z, ioc(k)) * (1 + .1 * k); };
const AT = (k, f) => at(k) + DUR[k] * f;
const TX = 260, HX = 840;
const ROOST = [[140, 268], [175, 262], [205, 258], [370, 246], [400, 240], [430, 236], [110, 280]];
const T_FLY = () => AT('f', .4);                // bats drop off the branches and start hunting
const T_WHISTLE = () => AT('j', .4), T_TRUCK = () => at('m') - .3;
const MAN = t => lerp(-80, 330, ioc(seg(t, AT('d', .7), AT('e', .8))));
const DOGX = t => { const w = T_WHISTLE() + .5; if (t < w) return MAN(t) + 90 + Math.min(1, Math.max(0, t - AT('e', .9))) * 220; return lerp(MAN(t) + 310, MAN(t) + 60, ioc(seg(t, w + .3, w + 1.6))); };

function batPos(i, t) {
  if (t < T_FLY() + i * .25) return null;
  const q = t - T_FLY() - i * .25, a = q * (1.1 + i * .13) + i;
  return [lerp(ROOST[i][0], 640 + Math.cos(a) * (260 + i * 25), seg(q, 0, 1.2)), lerp(ROOST[i][1], 160 + Math.sin(a * 1.4) * 70 + (i % 3) * 25, seg(q, 0, 1.2))];
}
function parkWorld(t, o = {}) {
  // the truck drives on the road behind the fence (passed into park4 so the fence, the swing set and everyone in the park stay in front of it)
  let w = park4(t, { dusk: true, treeX: TX, road: t > T_TRUCK() ? `<g transform="translate(${lerp(-400, 2000, seg(t, T_TRUCK(), T_TRUCK() + 7))},492) scale(.62)">${truck4(0, 0)}</g>` : '' });
  const dark = seg(t, at('c'), at('e')) * .22;
  // kid on the swing, bicycle bell, bird on the lamp
  const sw = Math.sin(t * 2.4) * 22;
  w += `<g transform="rotate(${sw} 656 380)"><path d="M640,380 V520 M672,380 V520" stroke="#1b1a2a" stroke-width="2"/><rect x="630" y="520" width="52" height="8" rx="3" fill="#ff7a3d"/>${person(Object.assign({}, STY.pLaugh, { x: 656, y: 548, h: 40 * PX_PER_IN, mood: 'happy', hands: [[-14, -52], [14, -52]] }), t)}</g>`;
  w += `<g transform="translate(1185,312)"><ellipse cx="0" cy="0" rx="10" ry="8" fill="#5b8def"/><circle cx="-8" cy="-6" r="6" fill="#5b8def"/><path d="M-14,-6 l-5,2 l5,2Z" fill="#ffb347"/></g>`;
  const bx = ((t - at('b')) * 160) % 2400 - 400;
  if (t > at('b') && t < at('d')) w += `<g transform="translate(${bx},600)"><circle cx="-34" cy="-18" r="18" fill="none" stroke="#1b1a2a" stroke-width="4"/><circle cx="34" cy="-18" r="18" fill="none" stroke="#1b1a2a" stroke-width="4"/><path d="M-34,-18 L-6,-48 L22,-48 L34,-18 M-6,-48 L-14,-18" stroke="#ff4d6d" stroke-width="4" fill="none"/></g>` + person(Object.assign({}, STY.guy, { x: bx - 6, y: 556, h: 64 * PX_PER_IN, hands: [[14, -50], [20, -50]] }), t);
  // the man and his dog
  const mx = MAN(t), wh = t > T_WHISTLE() - .3 && t < T_WHISTLE() + .6;
  w += person(Object.assign({}, STY.guy, { x: mx, y: GROUND, h: 70 * PX_PER_IN, walk: t < AT('e', .8) && t > AT('d', .7) ? t * 8 : null, look: wh ? 1 : .4, hands: wh ? [[-19, -35], [6, -80]] : [[-19, -35], [22, -42]], hold: wh ? `<rect x="-2" y="-6" width="10" height="4" rx="2" fill="#dfe5eb" stroke="#1b1a2a" stroke-width=".8"/>` : '' }), t);
  w += dog4(DOGX(t), 600, t, { ears: t > T_WHISTLE() + .15 && t < T_WHISTLE() + 2.5, flip: t > T_WHISTLE() + .4 });
  // you
  w += person(hero(t, HX, Object.assign({ look: -1, lookY: -.4, mood: 'normal' }, o.hero || {})), t);
  // bats: hanging, then hunting
  ROOST.forEach((r, i) => { const p = batPos(i, t); w += p ? bat4(p[0], p[1], t, 1.1) : bat4(r[0], r[1], t, 1, true); });
  // the moth near the lamp (eaten in h)
  const T_EAT = AT('h', .55);
  if (t < T_EAT) w += `<g transform="translate(${1060 + Math.sin(t * 7) * 30},${250 + Math.cos(t * 9) * 20})"><ellipse rx="8" ry="5" fill="#f3e0b5" stroke="#1b1a2a" stroke-width="1.2"/></g>`;
  w += `<rect x="-700" y="-300" width="2700" height="1300" fill="#2a1a50" opacity="${dark}"/>`;
  return w;
}
// ---------- shapes ----------
function parkShapes(t) {
  let s = '';
  // early evening: ordinary, audible shapes (kid laughing, bird, bell)
  s += sndEmit(t, at('b'), 1e9, { x: 670, y: 470, rate: 1.5, life: 2, vx: 10, vy: -60, spread: 30, kind: 'bubble', size: 13, fill: '#ff9fc4', label: 'WHEE', seed: 3 });
  s += sndEmit(t, AT('b', .4), 1e9, { x: 1170, y: 295, rate: 1.2, life: 1.6, vx: -40, vy: -30, spread: 10, kind: 'star', n: 6, size: 12, fill: '#c6f1ff', label: 'tweet', seed: 5 });
  if (t > AT('b', .7) && t < AT('b', .7) + 2) s += sndStar(((AT('b', .7) - at('b')) * 160) % 2400 - 400 + 20, 520 - (t - AT('b', .7)) * 30, 18, t, { n: 10, inner: .5, fill: '#fff6a8', label: 'ding', a: 1 - seg(t, AT('b', .7) + 1.4, AT('b', .7) + 2) });
  // bat needles: too high to hear, bright and fast
  const T_N = AT('c', .5);
  if (t > T_N) {
    const live = ROOST.map((r, i) => batPos(i, t) || [r[0], r[1] + 10]);
    live.forEach(([bx, by], i) => { s += sndEmit(t, T_N + i * .1, 1e9, { x: bx, y: by, rate: 4, life: .9, vx: (i % 2 ? 1 : -1) * 260, vy: -40 + (i % 3) * 40, spread: 6, kind: 'needle', ang: i % 2 ? 0 : 180, size: 9, fill: '#eaffff', seed: 100 + i * 7 }); });
  }
  // one needle bounces off the moth and comes back (h)
  const hb = AT('h', .12), hit = AT('h', .35);
  if (t > hb && t < AT('h', .6)) { const p0 = batPos(2, hb) || [700, 200], mx = 1060, my = 250; const k = t < hit ? seg(t, hb, hit) : 1 - seg(t, hit, AT('h', .55)); s += sndNeedle(lerp(p0[0], mx, k), lerp(p0[1], my, k), 40, Math.atan2(my - p0[1], mx - p0[0]) * 57.3, { fill: '#7dffe0' }); }
  // dog whistle (j): one long thin needle across the lawn
  const tw = T_WHISTLE();
  if (t > tw && t < tw + 1.6) { const k = seg(t, tw, tw + .7); s += sndNeedle(lerp(MAN(t) + 30, DOGX(tw) - 20, k), lerp(370, 560, k), 110, 32, { fill: '#7dffe0', a: 1 - seg(t, tw + 1, tw + 1.6) }); }
  // the truck's infrasound: huge, slow, pale, rolling across the grass
  const tt = T_TRUCK() + .8;
  if (t > tt) s += sndBlob(lerp(-200, 1500, seg(t, tt, tt + 9)), 560, 150, t, { fill: '#cfe0ff', a: .45 * (1 - seg(t, at('p') + DUR.p * .9, at('q') + 1)), flat: .55 });
  return s;
}
function parkTags(t, z) {
  let s = ''; const T_N = AT('f', .6);
  if (t > T_N && t < at('j')) { const p = batPos(3, t) || [400, 240]; s += soundTag(p[0] + 20, p[1] - 70, ['50,000 Hz'], pop(t, T_N, .3), z, { ax: p[0], ay: p[1] - 12, col: '#7dffe0' }); }
  const tw = T_WHISTLE() + .3;
  if (t > tw && t < at('m')) s += soundTag(MAN(t) + 140, 300, ['25,000 Hz'], pop(t, tw, .3), z, { ax: MAN(t) + 90, ay: 400, col: '#7dffe0' });
  const tr = at('m') + DUR.m * .5;
  if (t > tr && t < at('p')) { const bx = lerp(-200, 1500, seg(t, T_TRUCK() + .8, T_TRUCK() + 9.8)); s += soundTag(bx + 140, 170, ['15 Hz'], pop(t, tr, .3), z, { ax: bx, ay: 470, col: '#cfe0ff' }); }
  return s;
}
// the hearing window (p): band across the sky, audible shapes inside, the rest outside and glowing
function bandScene(t, z) {
  const k = seg(t, at('p') - .2, AT('p', .3)); let s = hearingBand(80, 1200, 205, k, t);
  if (k > .5) {
    const g = (x, y, inner) => `<circle cx="${x}" cy="${y}" r="40" fill="#7dffe0" opacity="${.25 + .1 * Math.sin(t * 6)}" filter="url(#blur6)"/>${inner}`;
    s += sndBubble(380, 205, 18, t, { fill: '#ff9fc4', label: 'WHEE' }) + sndStar(620, 205, 18, t, { n: 6, fill: '#c6f1ff', label: 'tweet' }) + sndWord(860, 205, 'HELLO', t, { fill: '#ffd9b3' });
    s += g(520, 90, sndNeedle(520, 90, 80, 0, { fill: '#7dffe0' })) + g(760, 76, sndNeedle(760, 76, 120, -8, { fill: '#7dffe0' }));
    s += g(540, 318, sndBlob(540, 318, 50, t, { fill: '#cfe0ff', flat: .6 }));
    s += label(640, 52, 'TOO HIGH', 20, 700, '#fff') + label(540, 382, 'TOO LOW', 20, 700, '#fff');
  }
  const f0 = AT('p', .35);
  if (t > f0) s += factTag(1090, 470, '20 Hz – 20 kHz', 'The range of human hearing', 'Purves et al., Neuroscience, 2nd ed. (NCBI Bookshelf)', pop(t, f0, .35), z);
  return s;
}
function sh_park(t, lt, sh) { return { world: parkWorld(t) + parkShapes(t) + parkTags(t, camZ(t, sh)), screen: t < 4 ? pacer(t, .2, 'THURSDAY', 18, 20, 18, 21, 3.2) : '' }; }
function sh_elephant(t, lt, sh) { return { world: parkWorld(t) + parkShapes(t) + elephantInset(980, 220, pop(t, at('o') - .1, .35), t) }; }
function sh_band(t, lt, sh) { return { world: parkWorld(t, { hero: { look: 0, lookY: -1, mood: 'shock' } }) + `<rect x="-700" y="-300" width="2700" height="1300" fill="#1a1035" opacity=".35"/>` + bandScene(t, camZ(t, sh)) }; }
// ---------- apartment (r–u) ----------
function aptWorld(t) {
  let w = livingRoom(t, true) + fridge4(900);
  w += `<rect x="560" y="560" width="26" height="34" rx="4" fill="#e9eef3" stroke="#1b1a2a" stroke-width="2"/><path d="M573,594 Q600,640 660,600" stroke="#1b1a2a" stroke-width="3" fill="none"/>`;
  const route = [[at('r') - .3, 240], [AT('r', .35), 760], [AT('r', .7), 640], [at('s'), 640]];
  let x = route[0][1]; for (let i = 1; i < route.length; i++) if (t > route[i - 1][0]) x = lerp(route[i - 1][1], route[i][1], ioc(seg(t, route[i - 1][0], route[i][0])));
  const moving = t < AT('r', .7) + .1;
  w += person(hero(t, x, { look: x < 700 && t > AT('r', .5) ? -1 : 1, lookY: .1, mood: t > at('s') ? 'shock' : 'normal', walk: moving ? t * 8 : null, hands: [[-16, -46], [16, -46]] }), t);
  // fridge hum: long low waves; charger whine: a tiny sharp needle
  w += sndEmit(t, at('r'), 1e9, { x: 900, y: 360, rate: 1, life: 2.6, vx: -40, vy: -20, spread: 20, kind: 'blob', size: 24, fill: '#cfe0ff', seed: 61 });
  w += sndEmit(t, AT('r', .5), 1e9, { x: 573, y: 556, rate: 6, life: .9, vx: -60, vy: -70, spread: 6, kind: 'needle', ang: -50, size: 7, fill: '#7dffe0', seed: 63 });
  if (t > at('s')) w += sndEmit(t, at('s'), 1e9, { x: 640, y: 300, rate: 8, life: 1.8, vx: 0, vy: -30, spread: 1000, kind: 'needle', ang: 20, size: 8, fill: '#7dffe0', seed: 65 }) + sndEmit(t, at('s'), 1e9, { x: 640, y: 420, rate: 3, life: 2.4, vx: 0, vy: -20, spread: 1000, kind: 'blob', size: 16, fill: '#cfe0ff', seed: 67 });
  return w;
}
function aptTags(t, z) {
  let s = '';
  if (t > AT('r', .25) && t < at('s')) s += sndWord(860, 300, 'hmmmm', t, { k: pop(t, AT('r', .25), .25), fill: '#cfe0ff' });
  if (t > AT('r', .62) && t < at('s')) s += sndWord(500, 470, 'eeee', t, { k: pop(t, AT('r', .62), .25), fill: '#c9fff2', fs: 12 });
  return s;
}
function sh_apt(t, lt, sh) { return { world: aptWorld(t) + aptTags(t, camZ(t, sh)), screen: t < at('r') + 3.4 ? pacer(t, at('r') - .2, 'THURSDAY', 21, 30, 21, 31, 3.0) : '' }; }

// ---------- timeline ----------
MUS('soft', 'track:investigations');
S(sh_park, { cam: [C(1.0, 640 - -60, 360), C(1.2, 660 + -60, 360)] }); Wt(.3); L('a', .3);
S(sh_park, { cam: [C(1.6, 700 - 60, 440), C(1.82, 720 + 60, 430)] }); X('chime', DUR.b * .4, { amp: .15 }); X('ding', DUR.b * .7, { amp: .25, f: 2200 }); L('b', .3);
S(sh_park, { cam: [C(1.4, 300 - -60, 300), C(1.62, 290 + -60, 290)] }); X('needles', DUR.c * .5, { amp: .05 }); L('c', .3);
S(sh_park, { cam: [C(2.0, 280 - 30, 250), C(2.23, 300 + 30, 240)] }); L('d', .3);
S(sh_park, { cam: [C(1.4, 330 - -60, 420), C(1.62, 340 + -60, 420)] }); L('e', .3);
S(sh_park, { cam: [C(1.6, 280 - 30, 300), C(2.08, 290 + 30, 260)] }); L('f', .3);
S(sh_park, { cam: [C(1.2, 600 - -60, 260), C(1.42, 620 + -60, 250)] }); L('g', .3);
TL.shots.push({ a: AT('g', .5), f: sh_park, cam: [C(1.8, 400 - 30, 230), C(1.98, 420 + 30, 220)] });
S(sh_park, { cam: [C(1.5, 900 - -60, 260), C(1.72, 920 + -60, 250)] }); X('pop', DUR.h * .55, { amp: .2, f: 1300 }); L('h', .3);
S(sh_park, { cam: [CF(HX - -25, 1.9, 330), CF(HX + -25, 2.15, 330)] }); L('i', .3);
TL.shots.push({ a: AT('i', .45), f: sh_park, cam: [C(1.05, 640 - 60, 330), C(1.24, 640 + 60, 320)] });
S(sh_park, { cam: [C(1.4, 520 - -60, 420), C(1.62, 540 + -60, 420)] }); L('j', .3);
S(sh_park, { cam: [C(1.7, 460 - 30, 470), C(1.88, 450 + 30, 470)] }); X('cheer', DUR.k * .2, { amp: .05 }); L('k', .3);
S(sh_park, { cam: [CF(HX - 25, 2.2, 330), CF(HX + 25, 2.45, 330)] }); L('l', .3);
S(sh_park, { cam: [C(1.1, 640 - -60, 430), C(1.32, 660 + -60, 440)] }); X('noiseburst', -.2, { d: 6, a: 40, b: 200, amp: .35 }); L('m', .3);
S(sh_park, { cam: [C(1.6, 600 - 60, 470), C(1.82, 640 + 60, 470)] }); L('n', .3);
S(sh_elephant, { cam: [C(1.5, 960 - -60, 260), C(1.72, 970 + -60, 250)] }); L('o', .3);
TL.shots.push({ a: AT('o', .5), f: sh_elephant, cam: [C(1.1, 760 - 60, 330), C(1.32, 780 + 60, 320)] });
MUS('groove', 'track:investigations');
S(sh_band, { cam: [C(.95, 640 - -60, 340), C(1.17, 640 + -60, 330)] }); X('chime', .4, { amp: .2 }); L('p', .3);
TL.shots.push({ a: AT('p', .55), f: sh_band, cam: [C(1.3, 780 - 60, 300), C(1.52, 800 + 60, 300)] });
S(sh_band, { cam: [CF(HX - -25, 2.0, 330), CF(HX + -25, 2.3, 330)] }); L('q', .5);
MUS('soft', 'track:investigations');
S(sh_apt, { cam: [C(1.2, 500 - -60, 380), C(1.42, 560 + -60, 380)] }); X('drone', .5, { amp: .08, d: 8 }); L('r', .3);
TL.shots.push({ a: AT('r', .45), f: sh_apt, cam: [C(1.8, 840 - 30, 380), C(1.98, 860 + 30, 370)] });
TL.shots.push({ a: AT('r', .7), f: sh_apt, cam: [C(1.9, 580 - -30, 450), C(2.08, 590 + -30, 440)] });
S(sh_apt, { cam: [C(1.0, 640 - 60, 360), C(1.22, 640 + 60, 350)] }); L('s', .3);
S(sh_apt, { cam: [CF(640 - 25, 1.9, 320), CF(640 + 25, 2.15, 320)] }); L('t', .25);
S(sh_apt, { cam: [CF(640 - -25, 2.4, 320), CF(640 + -25, 2.7, 320)] }); L('u', .8);
splitLong(3.6, 2.6, s => s.f !== sh_band); TL.shots.sort((p, q) => p.a - q.a);
CH.fadeIn = .3; CH.fadeOut = .5;
END(.2);
