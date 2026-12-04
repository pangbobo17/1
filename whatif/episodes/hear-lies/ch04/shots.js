// EP6 ch04 — THURSDAY: hearing the silence. The packed bus: nothing rings. Driver, grandma: white halos, the air goes clean.
// FACT 60% on a billboard while the bus waits at a light. Truth default (narration). The badge flips: LIES HEARD 30 -> SILENCES FOUND 0,
// then counts 1-9: kid, friend, you x2, deli worker, mechanic, Rosa x3 (Little Oak).
// RULE: multi-shot timing off at(k)/DUR, never `lt`.
CH.drift = 10;
BASE.lies = 30; BASE.pacerEnd = 3.9;
const AT = (k, f) => at(k) + DUR[k] * f;
const FS = [0, 0];
const scr = (t, o) => lieScreen(t, o);

// ---------- the bus ----------
const T_STOP = () => at('h') - 1.0, T_GO = () => at('i') + 1.0;
function busPos(t) {
  const v = 210, a = T_STOP(), b = T_GO();
  if (t < a) return v * t;
  const brake = Math.min(t - a, .9), p0 = v * a + v * (brake - brake * brake / 1.8);
  if (t < b) return p0;
  const g = t - b; return p0 + v * (g < .9 ? g * g / 1.8 : g - .45);
}
const STOP_X = 760;
function busW(t, o = {}) {
  const pos = busPos(t), P_STOP = busPos(T_STOP() + 1);
  const bb = billboard6(STOP_X + (P_STOP - pos), t);
  let w = busInside(t, pos, { billboard: bb });
  // passengers: on phones, chatting; nothing rings
  const pax = [[-120, 'GUEST', 'phone'], [80, 'CUSTOMER', ''], [260, 'PASSERBY', 'phone'], [1040, 'GUEST 2', ''], [1220, 'STRANGER', 'phone']];
  pax.forEach(([x, n, arms], i) => { w += person(Object.assign({}, NPC[n], { x, y: GROUND, h: 270, look: i % 2 ? .6 : -.6, mood: 'normal', arms: arms || undefined, talk: true, _who: 'pax' + i, mouth: (Math.floor(t * 5 + i * 3) % 4 === 0) ? 'vE' : undefined }), t); });
  w += npc('DRIVER', t, -330, { look: -.3, mood: 'normal', hands: [[-24, -48], [24, -48]] }) + `<circle cx="-330" cy="${GROUND - 48 * 2.85}" r="58" fill="none" stroke="#1b1a2a" stroke-width="10"/>`;
  w += npc('GRANDMA', t, 860, { h: 265, look: .8, mood: 'happy', hands: [[-19, -35], [36, -52]] }) + npc('KID', t, 960, { h: 170, look: -1, mood: 'happy' });
  // you, at the window pole, headphones on until you take them off
  const off = t > AT('c', .3);
  const p = hero(t, 560, { look: t > at('d') && t < at('f') ? (t < at('e') ? -1 : 1) : .3, mood: t < at('c') ? 'squint' : (t < at('f') ? 'shock' : 'normal'), lookY: 0, hands: off ? [[-19, -35], [34, -60]] : [[-19, -35], [10, -80]] });
  w += person(p, t) + (off ? '' : headphones(p));
  if (off && t < at('e')) w += `<g transform="translate(${560 + 34 * 2.9},${GROUND - 60 * 2.9})">${headphonesSmall()}</g>`;
  if (t > at('h') - .2) w += fact6('f60', STOP_X, 140, t, FS[0], FS[1], o.z || 1.5);
  if (o.thought) w += thought(t, AT('j', .1), AT('j', .95), 700, 200, 260, 120, [0, 1, 2].map(i => bubbleW(t, AT('j', .15 + i * .15), AT('j', .9), -70 + i * 70, 10 - (i % 2) * 18, '?', { fs: 22 })).join(''), { tailTo: [-120, 90] });
  return w + lieWorld(t, o.z || 1.4);
}
function headphonesSmall() { return `<path d="M-14,6 Q-15,-18 0,-19 Q15,-18 14,6" stroke="#2b2f45" stroke-width="4" fill="none"/><rect x="-19" y="0" width="9" height="13" rx="4" fill="#ff4fa0"/><rect x="10" y="0" width="9" height="13" rx="4" fill="#ff4fa0"/>`; }
const sh_bus = (t, lt, sh) => ({ world: busW(t, { z: sh.cam ? sh.cam[0].z : 1 }), screen: scr(t) + pacer(t, .2, 'THURSDAY', 7, 30, 7, 31, 3.4) });
const sh_b = (t, lt, sh) => ({ world: busW(t, { z: sh.cam ? sh.cam[0].z : 1, thought: true }), screen: scr(t) });

// ---------- sidewalk: the kid, the apology, you ----------
function walkW(t) {
  let w = street(t) + `<rect x="-700" y="560" width="3300" height="10" fill="#d0c3ae"/>`;
  if (t < at('o')) {
    const k = seg(t, at('m') - 1, at('m') + .2);
    w += npc('MOM', t, 300, { look: 1, mood: 'normal' });
    w += npc('KID', t, lerp(520, 400, k), { h: 165, look: -1, mood: 'worried', walk: k < 1 ? t * 10 : null, hands: [[-19, -40], [19, -40]], hold: `<path d="M-14,-6 l10,0 l-2,14 l-8,-2z M2,-2 l12,2 l-3,12 l-9,-4z" fill="#e0794f" stroke="#1b1a2a" stroke-width="1.5"/>` });
    w += `<rect x="760" y="500" width="300" height="14" rx="5" fill="#7a5236"/><rect x="780" y="514" width="10" height="86" fill="#5a3a26"/><rect x="1030" y="514" width="10" height="86" fill="#5a3a26"/>`;
    w += npc('FRIEND', t, 850, { dy: 30, look: 1, mood: 'sad', lookY: .4 }) + npc('GUEST', t, 960, { dy: 30, look: -1, mood: 'normal' });
  } else {
    const p = hero(t, 640, { look: 0, mood: t > at('q') ? 'normal' : 'closed', lookY: .2 });
    w += person(p, t);
  }
  return w + lieWorld(t, 1.6);
}
const sh_walk = (t, lt, sh) => ({ world: walkW(t), screen: scr(t) });

// ---------- deli ----------
function deliW(t) {
  let w = deli(t) + npc('WORKER', t, 980, { look: -1, mood: 'normal', mouth: t > AT('t', .9) && t < at('u') + 2 ? 'flat' : undefined }) + deliCase(980);
  w += person(hero(t, 560, { look: 1, mood: t > AT('t', 1) && t < at('u') + 3 ? 'squint' : 'normal', mouth: t > AT('t', 1) && t < at('u') + 3 ? 'smirk' : undefined }), t);
  return w + lieWorld(t, 1.6);
}
const sh_deli = (t, lt, sh) => ({ world: deliW(t), screen: scr(t) });

// ---------- garage ----------
function garageW(t) {
  let w = garage(t) + npc('MECHANIC', t, 680, { look: .4, arms: 'phone', mood: 'normal' });
  w += person(hero(t, lerp(-100, 300, seg(t, at('v') - 1, at('v') + 1.5)), { look: 1, walk: t < at('v') + 1.5 ? t * 8 : null }), t);
  return w + lieWorld(t, 1.6);
}
const sh_garage = (t, lt, sh) => ({ world: garageW(t), screen: scr(t) });

// ---------- lunchtime walk ----------
function lunchW(t) {
  let w = street(t);
  const pp = [[200, 'MOM'], [420, 'GUEST 2'], [980, 'DEREK'], [1150, 'PASSERBY']];
  pp.forEach(([x0, n], i) => { const x = x0 + Math.sin(t * .3 + i) * 30; w += person(Object.assign({}, NPC[n], { x, y: GROUND + 30, h: 250, look: i % 2 ? -1 : 1, talk: true, _who: 'lw' + i, mood: 'happy', mouth: Math.floor(t * 4 + i) % 3 ? undefined : 'vA' }), t); });
  const k = seg(t, at('x'), at('x') + DUR.x);
  w += person(hero(t, lerp(500, 780, k), { look: 1, walk: t * 8, mood: 'happy' }), t);
  [[200, .2], [420, .45], [980, .7]].forEach(([x, f], i) => { w += halo({ t: AT('x', f), x, y: headY(30) + 20, s: .7, a: .8, i }, t); });
  return w;
}
const sh_lunch = (t, lt, sh) => ({ world: lunchW(t), screen: scr(t) });

// ---------- Little Oak: outside the window, then inside ----------
function oakInner(t) {   // what you see through the window: Rosa and the intern at a desk
  let s = `<rect x="320" y="250" width="420" height="270" fill="#f6e7cf"/><rect x="560" y="280" width="140" height="110" rx="6" fill="#bfe8ff"/><circle cx="620" cy="320" r="20" fill="#6fbf73"/>`;
  s += npc('COWORKER', t, 420, { y: 560, h: 230, look: 1, mood: t > at('y') + .6 ? 'happy' : 'worried', lookY: .3 });
  s += npc('ROSA', t, 560, { y: 560, h: 245, look: -1, mood: 'normal', hands: [[-34, -56], [19, -35]], holdL: draftSheet(0, 0, .7) });
  s += `<rect x="330" y="470" width="400" height="14" rx="4" fill="#b07d52"/>`;
  return s;
}
function oakOutW(t) {
  let w = littleOakOutside(t, oakInner(t));
  w += person(hero(t, lerp(1300, 870, seg(t, at('y') - 1.6, at('y') + .2)), { look: -1, walk: t < at('y') + .2 ? t * 8 : null, mood: t > AT('y', .4) ? 'shock' : 'normal' }), t);
  return w + lieWorld(t, 1.5);
}
function oakInW(t) {
  let w = studio(t);
  w += npc('ROSA', t, 820, { look: -1, mood: t > AT('ad', .6) ? 'happy' : 'normal', hands: t > AT('ad', .5) ? [[-34, -58], [19, -35]] : undefined, holdL: t > AT('ad', .5) ? resume(0, 0, .55, -6) : '' });
  w += npc('COWORKER', t, 1080, { look: -1, mood: 'normal' });
  w += person(hero(t, 520, { look: 1, mood: 'happy', hands: t > at('ad') - .5 && t < AT('ad', .5) ? [[-19, -35], [40, -58]] : undefined, hold: t > at('ad') - .5 && t < AT('ad', .5) ? resume(0, 0, .55, 6) : '' }), t);
  w += studioDesk(t).replace(/translate\(0,0\)/, '');
  return w + lieWorld(t, 1.5);
}
const sh_oakOut = (t, lt, sh) => ({ world: oakOutW(t), screen: scr(t) });
const sh_oakIn = (t, lt, sh) => ({ world: oakInW(t), screen: scr(t) });
// résumé close-up: the crossed-out line, Rosa's raised eyebrow
function resumeCU(t) {
  let w = `<rect x="-600" y="-400" width="2600" height="1500" fill="#f6e7cf"/>` + fridgeResume(640, 360, 4.2, t, 1);
  return w;
}
const sh_resCU = (t, lt, sh) => ({ world: resumeCU(t), screen: scr(t) });

// ---------- timeline ----------
MUS('soft', 'track:musicbox');
S(sh_bus, { cam: [C(1.0, 560, 360), C(1.08, 600, 365)] }); Wt(.4); L('a', .3);
S(sh_b, { cam: [C(1.3, 200, 360), C(1.3, 900, 360)] }); X('chatter', .2, { amp: .08 }); L('b', .3);
S(sh_b, { cam: [CF(560, 2.3, 290, headY(0)), CF(560, 2.45, 290, headY(0))] }); L('c', .45);
S(sh_b, { cam: [C(1.8, -280, 340), C(1.9, -280, 340)] }); L('d', .4);
TRUTH('d', .98, -330 + 92, mouthY(0) - 14, { s: .9, amp: .2 });
S(sh_b, { cam: [C(1.9, 900, 350), C(2.0, 900, 352)] }); L('e', .5);
TRUTH('e', .98, 860 + 92, mouthY(0) - 30, { s: 1.4, amp: .26, hold: 2.4 });
S(sh_b, { cam: [CF(560, 2.1, 290, headY(0)), CF(560, 2.25, 290, headY(0))] }); L('f', .3);
S(sh_b, { cam: [C(1.05, 640, 360), C(1.15, 640, 362)] }); L('g', .35);
TL.shots.push({ a: AT('g', .45), f: sh_b, cam: [C(1.6, 860, 340), C(1.7, 860, 342)] });
// quiet halos ripple through the bus during g (not counted: the badge hasn't flipped yet)
[[260, .15], [1040, .5], [80, .78]].forEach(([x, f]) => TRUTHS.push({ t: AT('g', f), x, y: headY(0) + 10, s: .9, a: .8, i: TRUTHS.length }));
S(sh_b, { cam: [C(1.5, STOP_X, 300), C(1.6, STOP_X, 300)] }); L('h', .35);
FS[0] = AT('h', .3); FS[1] = at('h') + DUR.h + .6; FACT_ON.push([FS[0], FS[1]]); X('cardpop', FS[0] - TL.cur, { amp: .25 });
S(sh_b, { cam: [C(1.1, 640, 360), C(1.2, 680, 362)] }); L('i', .3);
S(sh_b, { cam: [C(1.4, 640, 340), C(1.5, 640, 342)] }); L('j', .3);
S(sh_b, { cam: [CF(560, 2.2, 290, headY(0)), CF(560, 2.35, 290, headY(0))] }); L('k', .35);
S(sh_b, { cam: [C(1.2, 600, 360), C(1.3, 600, 362)] }); L('l', .4);
BASE.flip = AT('l', .55); X('cardpop', BASE.flip - TL.cur, { amp: .3 }); X('whoosh', BASE.flip - TL.cur, { amp: .15 });
// counted silences start here
MUS('soft', 'track:musicbox');
S(sh_walk, { cam: [C(1.6, 360, 380), C(1.7, 380, 380)] }); L('m', .5);
TRUTH('m', .98, 400 - 70, mouthY(0) + 70, { count: true, s: .8 });
S(sh_walk, { cam: [C(1.7, 900, 390), C(1.8, 900, 392)] }); L('n', .5);
TRUTH('n', .98, 850 + 92, mouthY(30) - 14, { count: true, s: .9 });
S(sh_walk, { cam: [C(1.4, 640, 370), C(1.5, 640, 372)] }); L('o', .3);
S(sh_walk, { cam: [CF(640, 2.3, 290, headY(0)), CF(640, 2.4, 290, headY(0))] }); L('p', .45);
TRUTH('p', .98, 640 + 92, mouthY(0) - 14, { count: true, s: .9 });
L('q', .5);
TRUTH('q', .98, 640 + 92, mouthY(0) - 14, { count: true, s: 1.1 });
S(sh_walk, { cam: [C(1.5, 640, 360), C(1.6, 640, 362)] }); L('r', .35);
S(sh_deli, { cam: [C(1.4, 760, 380), C(1.5, 760, 380)] }); L('s', .3); L('t', .5);
TRUTH('t', .98, 980 - 92, mouthY(0) - 14, { count: true, s: .9 });
S(sh_deli, { cam: [CF(560, 2.2, 290, headY(0)), CF(560, 2.35, 290, headY(0))] }); L('u', .35);
S(sh_garage, { cam: [C(1.3, 640, 370), C(1.4, 660, 372)] }); X('scrape', .3, { amp: .1 }); L('v', .5);
TRUTH('v', .98, 680 + 92, mouthY(0) - 14, { count: true, s: 1 });
S(sh_garage, { cam: [C(1.6, 520, 370), C(1.7, 500, 372)] }); L('w', .35);
S(sh_lunch, { cam: [C(1.0, 640, 360), C(1.1, 700, 362)] }); L('x', .4);
S(sh_oakOut, { cam: [C(1.15, 700, 360), C(1.25, 680, 362)] }); L('y', .5);
TRUTH('y', .98, 560 - 92, 560 - 73 * 2.45 - 14, { count: true, s: 2.2, amp: .3, hold: 2.8 });
S(sh_oakOut, { cam: [CF(870, 2.2, 290, headY(0)), CF(870, 2.35, 290, headY(0))] }); L('z', .4);
S(sh_oakIn, { cam: [C(1.3, 670, 370), C(1.4, 670, 372)] }); X('doorbell', 0, { amp: .14 }); Wt(.3); L('aa', .3); L('ab', .5);
TRUTH('ab', .98, 820 - 92, mouthY(0) - 14, { count: true, s: 1 });
S(sh_oakIn, { cam: [CF(520, 2.1, 290, headY(0)), CF(520, 2.25, 290, headY(0))] }); L('ac', .35);
S(sh_oakIn, { cam: [C(1.5, 670, 370), C(1.6, 690, 372)] }); L('ad', .5);
TRUTH('ad', .98, 820 - 92, mouthY(0) - 14, { count: true, s: 1 });
S(sh_resCU, { cam: [C(1.0, 640, 360), C(1.12, 640, 380)] }); Wt(1.2);
S(sh_oakIn, { cam: [CF(820, 2.4, 290, headY(0)), CF(820, 2.55, 290, headY(0))] }); Wt(1.4);
MUS('stop', 'track:musicbox');
TL.sfx.push(['roomtone', 0, { amp: .04, d: at('d') + DUR.d }]);
splitLong(4.5, 3.2, s => true, 'push');
TL.shots.sort((p, q) => p.a - q.a);
CH.fadeIn = .3; CH.fadeOut = .6;
END(.2);
