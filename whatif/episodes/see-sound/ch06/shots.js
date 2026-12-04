// EP4 ch06 — SATURDAY: picnic with Maya and Kyle (her laugh = the best shape of the week, pops like a firework),
// then the bedroom at night: shapes thin out, 3:00 AM silence, and a shape with no sound appears. 0 dB · 0 Hz.
// RULE: anything spanning shots is timed off a line (t - at(key)), never the shot-local `lt`. Pose switches land on cuts.
CH.drift = 30;
const camZ = (t, sh) => { const k = seg(t, sh.a, sh.b), c = sh.cam || [C(1, 0 - 60, 0), C(1.12, 0 + 60, 0)]; return lerp(c[0].z, c[1].z, ioc(k)) * (1 + .1 * k); };
const AT = (k, f) => at(k) + DUR[k] * f;

// ---------- the park ----------
const MX = 120, YX = 300, KX = 480, SIT = 44, LX = MX - 100;            // Maya, you, Kyle (sitting on the blanket)
const T_LIE = () => AT('e', .55);                       // Maya lies down on this cut
const T_BOOM = () => AT('f', .8);                       // the big laugh pops
const BOOM = [330, 70];
function words(t, key, list, from, fill, col = true) {
  let s = ''; list.forEach((wd, i) => { const s0 = at(key) + i * DUR[key] / list.length; if (t < s0) return; const off = col ? [(i % 2 ? 22 : -22), (i - (list.length - 1) / 2) * 34] : [(i - (list.length - 1) / 2) * 120, (i % 2) * 10];
    s += sndWord(from[0] + off[0], from[1] + off[1] - Math.sin((t - s0) * 3) * 3, wd, t, { k: pop(t, s0, .25), a: 1 - seg(t, at(key) + DUR[key] + .3, at(key) + DUR[key] + .8), fill, fs: 20 }); });
  return s;
}
function picnic(t) {
  let w = park4(t, { treeX: -260 });
  // background life: soft shapes everywhere (d), quieter during the laugh
  const amb = 1 - .6 * seg(t, at('f'), AT('f', .3));
  w += sndEmit(t, 0, 1e9, { x: 655, y: 470, rate: 1.3, life: 2.2, vx: 10, vy: -50, spread: 40, kind: 'bubble', size: 12, fill: '#ffe08a', label: 'wee', seed: 3, a: amb });
  w += sndEmit(t, 0, 1e9, { x: 760, y: 200, rate: 1.6, life: 1.6, vx: -60, vy: -10, spread: 60, kind: 'tri', size: 9, fill: '#b9f0ff', label: 'tweet', seed: 5, a: amb });
  w += sndEmit(t, 0, 1e9, { x: -120, y: 440, rate: .7, life: 1.8, vx: 70, vy: -30, spread: 20, kind: 'star', n: 8, size: 12, fill: '#fff6a8', label: 'ring', seed: 8, a: amb });
  w += `<path d="M-330,640 L620,640 L680,700 L-390,700Z" fill="#ff6b6b"/><path d="M-330,640 L620,640" stroke="#fff" stroke-width="4" stroke-dasharray="40 40"/>`;
  w += `<rect x="365" y="612" width="70" height="40" rx="8" fill="#c48a5c" stroke="#1b1a2a" stroke-width="3"/><path d="M375,612 q25,-26 50,0" stroke="#1b1a2a" stroke-width="3" fill="none"/>`;
  // Maya: sits, then lies back laughing (switch lands on the cut at T_LIE)
  const lie = t >= T_LIE(), laughing = t > AT('e', .5) && t < at('g');
  const mo = lie ? { y: 642, rot: -90, mood: 'happy', look: 0, talk: laughing && Math.sin(t * 18) > 0 } : { dy: SIT, look: t > at('d') ? .6 : .8, mood: laughing ? 'happy' : 'normal', talk: talking('friend', t), hands: [[-22, -40], [22, -40]] };
  w += PP('friend', t, lie ? LX : MX, 62, mo);
  w += PP('kyle', t, KX, 68, { dy: SIT, look: -1, talk: talking('kyle', t) || (t > at('e') && t < AT('e', .45)), mood: t > AT('e', .4) ? 'happy' : 'normal', hands: t > at('e') && t < AT('e', .45) ? [[-30, -70 + Math.sin(t * 9) * 8], [22, -40]] : [[-22, -40], [22, -40]] });
  w += person(hero(t, YX, { dy: SIT, look: t > at('e') ? -1 : 1, mood: t > AT('c', .2) && t < at('d') ? 'normal' : 'happy', hands: [[-22, -40], [22, -40]] }), t);
  // Kyle's terrible joke: low, round, plodding blobs
  if (t > at('e') - .2 && t < AT('e', .6)) w += sndEmit(t, at('e'), AT('e', .45), { x: KX - 30, y: 470, rate: 3, life: 1.4, vx: -40, vy: -40, spread: 20, kind: 'blob', size: 16, fill: '#8fb3ff', seed: 13 });
  // Maya's laugh: little HAs, then one big bouncy round shape climbing up and up
  const head = lie ? [LX - 60, 610] : [MX, 450];
  if (t > AT('e', .55)) w += sndEmit(t, AT('e', .55), T_BOOM(), { x: head[0], y: head[1], rate: 5, life: 2.0, vx: 40, vy: -150, spread: 40, kind: 'bubble', size: 16, fill: ['#ffc9de', '#ffe08a', '#c9f0ff'], label: 'HA', seed: 17 });
  w += bigLaugh(t, head) + boom(t);
  return w;
}
function bigLaugh(t, head) {
  const t0 = at('f') + .3, t1 = T_BOOM(); if (t < t0 || t >= t1) return '';
  const k = (t - t0) / (t1 - t0), y = lerp(head[1] - 60, BOOM[1], ioc(k)), x = lerp(head[0] + 40, BOOM[0], k) + Math.sin(k * 14) * 30;
  const r = lerp(26, 92, k), b = Math.abs(Math.sin(t * 7)), sq = [1 + .12 * b, 1 - .12 * b];
  return sndBubble(x, y, r * pop(t, t0, .3), t, { fill: '#ffc9de', sq }) + sndWord(x, y + 6, 'HAHAHA', t, { fs: 14 + r * .2, fill: '#fff', a: 1 });
}
function boom(t) {
  const q = t - T_BOOM(); if (q < 0 || q > 6) return ''; let s = '';
  if (q < .5) s += `<circle cx="${BOOM[0]}" cy="${BOOM[1]}" r="${40 + q * 500}" fill="#fff6c8" opacity="${.7 * (1 - q / .5)}"/>`;
  for (let i = 0; i < 36; i++) { const ang = i / 36 * Math.PI * 2 + rnd(i) * .2, v = 260 + rnd(i + 50) * 220, d = v * (1 - Math.exp(-q * 1.6)) / 1.6;
    const x = BOOM[0] + Math.cos(ang) * d, y = BOOM[1] + Math.sin(ang) * d + 30 * q * q; const a = 1 - seg(q, 2.6 + rnd(i + 9) * 2, 5.5);
    s += sndBubble(x, y, (7 + rnd(i + 3) * 9) * (1 - .4 * seg(q, 1, 4)), t, { fill: ['#ffc9de', '#ffe08a', '#c9f0ff', '#d9c9ff'][i % 4], a }); }
  return s;
}
function sh_park(t, lt, sh) {
  let w = picnic(t);
  w += words(t, 'b', ['SO YOU', 'JUST...', 'SMELLED IT?', 'FROM THE', 'LINE?'], [MX - 175, 390], '#ffe08a');
  w += words(t, 'c', ['SOMETHING', 'LIKE THAT.'], [YX + 20, 305], '#7986cb');
  return { world: w, screen: t < 4 ? pacer(t, .2, 'SATURDAY', 14, 0, 14, 2, 3.2) : '' };
}

// ---------- the bedroom at night ----------
const LIE = { x: 890, y: 440 }, SHP = [1250, 290], WIN = [120, 120, 260, 220];
const T_MORPH = () => AT('o', .45);
function winShapes(t) {
  // what drifts past the window: dog barks (tiny triangles), a late car (one long soft stripe), fewer and fewer
  let s = `<clipPath id="wc"><rect x="${WIN[0]}" y="${WIN[1]}" width="${WIN[2]}" height="${WIN[3]}" rx="10"/></clipPath><g clip-path="url(#wc)">`;
  const thin = 1 - seg(t, at('k'), at('l'));
  s += sndEmit(t, 0, at('k') + .5, { x: 40, y: 200, rate: 2.2, life: 3.2, vx: 70, vy: -6, spread: 60, kind: 'tri', size: 9, fill: '#fff1b3', seed: 23, a: thin });
  s += sndEmit(t, 0, AT('j', .2), { x: 90, y: 300, rate: 1, life: 3, vx: 80, vy: -10, spread: 30, kind: 'bubble', size: 10, fill: '#c9f0ff', seed: 29, a: thin });
  for (const [b, k] of [[AT('j', .1), 'woof'], [AT('j', .22), 'woof'], [AT('j', .3), '']]) { const q = t - b; if (q > 0 && q < 2.2) for (let i = 0; i < 4; i++) s += sndTri(150 + q * 60 + i * 18, 170 + i * 9 - q * 10, 8, q * 90 + i * 40, { fill: '#fff1b3', a: (1 - q / 2.2) * thin }); }
  const cq = seg(t, AT('j', .5), AT('j', .5) + 4.5); if (cq > 0 && cq < 1) s += sndRibbon(WIN[0] - 520 + cq * 900, 285, 480, t, { fill: '#ffd9b3', amp: .25, a: 1 - seg(cq, .8, 1) });
  return s + `</g>`;
}
function bedNight6(t, o = {}) {
  let w = bedroom().replace('<circle cx="1120" cy="380" r="110" fill="url(#lamp)"/>', '').replace('fill="#ffd23f"/>', 'fill="#8a7a3a"/>');
  w += winShapes(t);
  const late = seg(t, at('l') - .3, at('l') + 1.2);
  // moonlight across the room after 3:00 AM: clean, clear air
  w += `<path d="M380,140 L1000,600 L640,600 L130,330Z" fill="#dfe6ff" opacity="${.05 + .06 * late + .015 * Math.sin(t * .8)}"/>`;
  const mood = t > T_MORPH() ? (t > at('s') ? 'worried' : 'shock') : t > at('m') ? 'happy' : 'normal';
  w += person(hero(t, LIE.x, { y: LIE.y, rot: -90, mood, look: t > T_MORPH() ? .9 : -.6, lookY: t > T_MORPH() ? -.2 : -.5 }), t) + blanket(LIE.x - 175, LIE.x + 180, LIE.y - 26, t);
  w += `<rect x="-400" y="-300" width="2100" height="1300" fill="#0d0b2a" opacity="${.4 - .08 * late}"/>`;
  w += sndMorph(SHP[0], SHP[1], 44 * ioc(seg(t, T_MORPH(), at('p') + .8)), t, { a: seg(t, T_MORPH(), AT('o', .9)) });
  return w;
}
function tagTo(t, z) {
  if (t < AT('r', .3)) return '';
  const parts = t > AT('r', .72) ? ['0 dB', '0 Hz'] : ['0 dB'];
  return soundTag(SHP[0] - 20, SHP[1] - 100, parts, pop(t, AT('r', .3), .35), z, { ax: SHP[0], ay: SHP[1] - 50, col: '#c9b8ff' });
}
function sh_night(t, lt, sh) {
  const z = camZ(t, sh);
  return { drift: 48, world: bedNight6(t) + tagTo(t, z), screen: t > at('l') - .2 && t < at('l') + 3.2 ? pacer(t, at('l') - .2, 'SUNDAY', 2, 58, 3, 0, 3.0) : t > at('i') - .2 && t < at('i') + 3.2 ? pacer(t, at('i') - .2, 'SATURDAY', 23, 40, 23, 42, 3.0) : '' };
}
// q inserts: the fridge (no hum), the window (no cars, no wind)
function sh_fridge(t, lt, sh) {
  let w = `<rect x="-400" y="-300" width="2100" height="1300" fill="#2b2f4a"/><rect x="-400" y="600" width="2100" height="400" fill="#3a3555"/>` + fridge4(640);
  w += `<rect x="-400" y="-300" width="2100" height="1300" fill="#0d0b2a" opacity=".45"/>`;
  return { world: w };
}
function sh_win(t, lt, sh) {
  let w = bedNight6(t);
  return { drift: 48, world: w };
}

// ---------- timeline ----------
MUS('soft', 'track:hyperfun');
S(sh_park, { cam: [C(1.0, 440 - -60, 380), C(1.22, 380 + -60, 400)] }); X('chatter', .5, { amp: .1 }); Wt(.3); L('a', .3);
S(sh_park, { cam: [CF(MX - -25, 2.1, 330, 450 - 30), CF(MX + 20 + -25, 2.3, 330, 450 - 30)] }); L('b', .25);
S(sh_park, { cam: [CF(YX - 25, 2.2, 330, 470 - 30), CF(YX + 10 + 25, 2.4, 330, 470 - 30)] }); L('c', .3);
MUS('groove', 'track:hyperfun');
S(sh_park, { cam: [C(1.25, 180 - 60, 370), C(1.42, 420 + 60, 390)] }); L('d', .3);
S(sh_park, { cam: [C(1.7, KX - 60 - -30, 420), C(1.88, KX - 80 + -30, 430)] }); X('chatter', .3, { amp: .1 });
for (let i = 0; i < 6; i++) X('bubblepop', DUR.e * .58 + i * .3, { amp: .12 }); L('e', .25);
TL.shots.push({ a: T_LIE(), f: sh_park, cam: [C(1.3, 110 - 60, 470), C(1.52, 90 + 60, 460)] });
S(sh_park, { cam: [C(1.15, 140 - -60, 430), C(1.12, 330 + -60, 170)] }); for (let i = 0; i < 12; i++) X('bubblepop', i * .55, { amp: .14 }); X('pop', DUR.f * .8, { amp: .5, f: 300 }); X('confetti', DUR.f * .8 + .05, { amp: .3 }); for (let i = 0; i < 10; i++) X('bubblepop', DUR.f * .8 + .1 + i * .12, { amp: .2 });
L('f', .3);
TL.shots.push({ a: AT('f', .55), f: sh_park, cam: [C(1.2, 340 - 60, 200), C(1.22, 340 + 60, 150)] });
S(sh_park, { cam: [C(1.05, 340 - -60, 220), C(1.12, 360 + -60, 330)] }); L('g', .3);
TL.shots.push({ a: AT('g', .45), f: sh_park, cam: [CF(YX, 2.2, 330, 440), CF(YX + 20, 2.45, 330, 440)] });   // your face watching the last pieces
S(sh_park, { cam: [CF(YX - -25, 2.3, 330, 470 - 30), CF(YX + -25, 2.55, 330, 470 - 30)] }); L('h', .8);
MUS('soft', 'track:wallpaper');
S(sh_night, { cam: [C(1.0, 640, 340), C(1.3, 720, 360)] }); L('i', .3);                       // push in on the bed
S(sh_night, { cam: [C(2.5, 250, 185), C(2.6, 255, 265)] });  X('tap', DUR.j * .1, { amp: .05 }); X('tap', DUR.j * .22, { amp: .04 }); X('whoosh', DUR.j * .5, { amp: .05 }); L('j', .3);   // tilt down the window
S(sh_night, { cam: [C(2.6, 260, 240), C(1.7, 360, 290)] }); L('k', .5);                       // pull back from the window
MUS('break', 'track:wallpaper');
S(sh_night, { cam: [C(1.35, 820, 330), C(1.4, 430, 320)] }); L('l', .4);                      // right to left
S(sh_night, { cam: [CF(LIE.x - 150, 2.6, 330, LIE.y - 60), CF(LIE.x - 140, 2.75, 330, LIE.y - 60)] }); L('m', .3);   // your face first,
TL.shots.push({ a: AT('m', .3), f: sh_night, cam: [C(1.9, 200, 260), C(1.15, 640, 340)] });   // then from the window wall, pull out to the whole clean room
S(sh_night, { cam: [CF(LIE.x - 150 - 25, 2.4, 330, LIE.y - 60), CF(LIE.x - 150 + 25, 2.65, 330, LIE.y - 60)] }); L('n', .6);
TL.shots.push({ a: AT('n', .5), f: sh_night, cam: [C(2.3, 250, 205), C(2.55, 255, 225)] });   // the moon in the quiet window
MUS('stop', 'track:wallpaper');
S(sh_night, { cam: [C(1.15, 900, 330), C(1.5, 1100, 320)] }); L('o', .3);                     // creep toward the spot by the bed
S(sh_night, { cam: [C(2.8, SHP[0] - 110, SHP[1] + 40), C(1.9, SHP[0] + 50, SHP[1] - 20)] }); L('p', .3);   // drift past the shape while pulling back
TL.shots.push({ a: AT('p', .33), f: sh_night, cam: [CF(LIE.x - 150, 2.4, 330, LIE.y - 60), CF(LIE.x - 160, 2.6, 330, LIE.y - 60)] });   // your eyes on it
TL.shots.push({ a: AT('p', .64), f: sh_night, cam: [C(2.5, SHP[0] + 40, SHP[1] - 10), C(1.9, SHP[0] - 60, SHP[1] + 10)] });   // back to the shape, other side
S(sh_night, { cam: [CF(LIE.x - 150 - -25, 2.3, 330, LIE.y - 60), CF(LIE.x - 150 + -25, 2.5, 330, LIE.y - 60)] });
L('q', .3);
TL.shots.push({ a: AT('q', .4), f: sh_fridge, cam: [C(1.4, 640 - -60, 420), C(1.62, 640 + -60, 420)] });
TL.shots.push({ a: AT('q', .62), f: sh_win, cam: [C(2.3, 250 - 30, 230), C(2.48, 250 + 30, 230)] });
TL.shots.push({ a: AT('q', .86), f: sh_night, cam: [C(1.3, 1000 - -60, 330), C(1.52, 1060 + -60, 320)] });
S(sh_night, { cam: [C(1.5, SHP[0] - 160, SHP[1] + 10), C(2.5, SHP[0] - 30, SHP[1] - 50)] }); X('pop', DUR.r * .3, { amp: .12, f: 900 }); L('r', .5);   // push hard onto the tag
S(sh_night, { cam: [C(1.6, 1050, 310), C(1.1, 820, 340)] }); L('s', .4);                      // pull back: you and the shape
S(sh_night, { cam: [C(2.6, SHP[0] - 30, SHP[1]), C(2.98, SHP[0] + 30, SHP[1])] }); L('t', .5);
S(sh_night, { cam: [CF(LIE.x - 150 - 60, 1.9, 330, LIE.y - 60), CF(LIE.x - 150 + 40, 2.8, 330, LIE.y - 60)] }); L('u', .8);
TL.shots.push({ a: at('u') + DUR.u, f: sh_night, cam: [C(1.7, SHP[0] - 80, SHP[1] + 20), C(3.6, SHP[0], SHP[1])] });   // last beat: a fast push into the shape
splitLong(3.6, 2.6, s => Math.abs(s.a - at('p')) > 1, 'push');   // p keeps one continuous pull-back past the shape TL.shots.sort((p, q) => p.a - q.a);
CH.fadeIn = .3; CH.fadeOut = .5;
END(.2);
