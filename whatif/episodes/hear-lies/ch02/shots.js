// EP6 ch02 — TUESDAY: testing the rules. Résumé on the fridge (FACT 81%), then six tests: thinking doesn't ring, sarcasm doesn't,
// TV doesn't (only live voices; phone calls count), a wish doesn't, an honest mistake doesn't; Mom's sweater = warm off-key (kind),
// café customer = sharp (cruel), pyjama neighbour small, miracle juice big, headphones don't help; 54% + the gaze myth; night: 12.
// Counter: LIES HEARD 6 -> 12. RULE: multi-shot timing off at(k)/DUR, never `lt`.
CH.drift = 10;
BASE.lies = 6; BASE.pacerEnd = 3.9;
const FX = 1000, RES = [1095, 300];                   // fridge x; résumé on it
const AT = (k, f) => at(k) + DUR[k] * f;
const scr = (t, o) => lieScreen(t, o);

// ---------- kitchen + fridge ----------
function kitchenW(t) {
  let w = kitchen(t) + fridge(FX) + fridgeResume(RES[0], RES[1], 1.6, t, ioc(seg(t, AT('a', .55), AT('a', .7))));
  w += person(hero(t, 820, { look: 1, lookY: -.2, mood: t > AT('a', .6) && t < at('b') ? 'worried' : 'normal' }), t);
  if (t > at('b')) { const z = 1.9; w += fact6('f81', RES[0] - 40, RES[1] - 150, t, FS[0], FS[1], z); }
  return w;
}
const FS = [0, 0];
const sh_kit = (t, lt, sh) => ({ world: kitchenW(t), screen: scr(t) + pacer(t, .2, 'TUESDAY', 8, 30, 8, 31, 3.4) });
const sh_k = (t, lt, sh) => ({ world: kitchenW(t), screen: scr(t) });

// ---------- bathroom mirror: thinking vs saying ----------
function bathW(t) {
  let w = bathroom();
  const p = hero(t, 640, { look: 0, mood: t < at('f') ? (t > at('e') ? 'squint' : 'normal') : 'shock', lookY: t < at('f') && t > at('e') ? -.4 : 0 });
  if (t > AT('e', .2) && t < at('f')) p.sq = [1 + .02 * Math.sin(t * 30), 1 - .02 * Math.sin(t * 30)];      // straining
  w += person(p, t);
  w += thought(t, AT('e', .25), at('f') - .1, 790, 250, 220, 90, label(0, 10, 'I LOVE MONDAYS.', 22, 700, '#1b1a2a'), { tailTo: [-110, 70] });
  return w + lieWorld(t, 2);
}
const sh_bath = (t, lt, sh) => ({ world: bathW(t), screen: scr(t) + ruleTag(t, AT('g', .45), at('h') - .3, 'RULE 1: ONLY WHEN IT\'S SAID OUT LOUD') });

// ---------- living room: sarcasm at the rain, the TV ----------
function homeW(t) {
  let w = homeRoom(t, { tv: true });
  const atWin = t < at('j') - .2;
  const p = hero(t, atWin ? 300 : 700, { look: atWin ? -.6 : 1, mood: atWin ? 'squint' : 'normal', lookY: atWin ? -.3 : 0, hands: atWin ? [[-19, -35], [24, -62]] : undefined });
  w += person(p, t);
  return w + lieWorld(t, 1.6);
}
const sh_home = (t, lt, sh) => ({ world: homeW(t), screen: scr(t) + ruleTag(t, AT('i', .25), at('j') - .3, 'SARCASM DOESN\'T COUNT') + ruleTag(t, AT('k', .2), AT('k', .98), t < AT('k', .55) ? 'ONLY LIVE VOICES' : 'PHONE CALLS: YES · COMMERCIALS: NO') });

// ---------- corner store: a wish ----------
function storeW(t) {
  let w = storeInside(t) + npc('CASHIER', t, 1060, { look: -1, mood: 'happy', hands: [[-34, -50], [19, -35]], dy: 0 }) + counterFront6();
  w += person(hero(t, 640, { look: 1, mood: 'normal', hands: [[-19, -35], [30, -48]], hold: t > AT('l', .4) ? `<rect x="-8" y="0" width="22" height="26" rx="4" fill="#fff" stroke="#9aa3b5" stroke-width="2"/>` : '' }), t);
  return w + lieWorld(t, 1.6);
}
const sh_store = (t, lt, sh) => ({ world: storeW(t), screen: scr(t) + ruleTag(t, AT('m', .2), at('n') - .3, 'A WISH ISN\'T A LIE') });

// ---------- street: wrong directions, then the dead end ----------
function streetDirW(t) {
  let w = street(t) + signPost(1150, 'LIBRARY', 1);
  const walk = t > at('o');
  if (!walk) {
    w += npc('STRANGER', t, 520, { look: -1, mood: 'happy', arms: 'point', flip: true });
    w += person(hero(t, 760, { look: -1, mood: 'normal' }), t);
  } else {
    const k = seg(t, at('o'), AT('o', .6)); w += person(hero(t, lerp(700, 120, k), { look: -1, walk: k < 1 ? t * 9 : null, mood: 'normal' }), t);
  }
  return w + lieWorld(t, 1.4);
}
function deadEndW(t) {
  let w = street(t) + brickWall(-200, 1500);
  const p = hero(t, 640, { look: 0, mood: 'worried', hands: [[-19, -35], [22, -88]] });
  return w + person(p, t);
}
const sh_dir = (t, lt, sh) => ({ world: streetDirW(t), screen: scr(t) });
const sh_dead = (t, lt, sh) => ({ world: deadEndW(t), screen: scr(t) + ruleTag(t, AT('o', .62), AT('o', 1.0), 'AN HONEST MISTAKE MAKES NO SOUND') });

// ---------- phone call with Mom (you in the itchy sweater) ----------
function momCallW(t) {
  let w = street(t);
  const k = seg(t, at('p') - .6, AT('s', 1));
  const scratch = t > at('p') && t < AT('r', .5);
  const p = hero(t, lerp(300, 900, k), Object.assign({ look: 1, walk: t * 7, mood: t > AT('q', .95) && t < at('r') + 1 ? 'worried' : 'normal', arms: 'phone' }, SWEATER,
    scratch ? { hands: [[-8 + Math.sin(t * 25) * 3, -66], [9, -66]] } : {}));
  w += person(p, t) + knit(p) + (scratch ? handsOver(p) : '');
  return w + lieWorld(t, 1.4);
}
const sh_mom = (t, lt, sh) => ({ world: momCallW(t), screen: scr(t) + callInset(t, at('p') - .3, AT('q', 1) + .5, 'MOM', { bg: '#ffe7cc' }) });

// ---------- café: the cruel one ----------
function cafeW(t) {
  let w = cafe4(t);
  const fell = t > AT('t', .98);
  w += person(Object.assign({ x: 980, y: GROUND, h: 280, look: -1, mood: fell ? 'sad' : 'happy', _who: 'barista' }, NPC.WORKER, { hair: 'bob', hairC: '#ff7fb0' }), t);
  w += `<rect x="760" y="440" width="420" height="160" fill="#b9805a"/><rect x="750" y="428" width="440" height="16" rx="5" fill="#d29a6c"/>`;
  const smug = t > AT('t', 1) + .4, cx = smug ? lerp(720, 420, seg(t, AT('t', 1) + .4, at('u') + 2.4)) : 720;
  w += npc('CUSTOMER', t, cx, { look: smug ? -1 : 1, mood: smug ? 'squint' : 'frown', walk: smug ? t * 8 : null, hands: smug ? [[-19, -35], [24, -60]] : [[-19, -35], [40, -52]], hold: `<path d="M-7,-14 l14,0 l-2,18 l-10,0z" fill="#fff" stroke="#6b4a36" stroke-width="2"/>` });
  w += person(hero(t, 260, { look: 1, mood: t > AT('t', .98) ? 'shock' : 'normal' }), t);
  return w + lieWorld(t, 1.5);
}
const sh_cafe = (t, lt, sh) => ({ world: cafeW(t), screen: scr(t) });

// ---------- pyjama neighbour, miracle juice ----------
function neighW(t) {
  let w = street(t) + houseDoor(820);
  w += npc('NEIGHBOR', t, 820, { look: -.3, arms: 'phone', mood: 'happy', shirt: '#a7c4f2' });
  w += `<g opacity=".8">${[0, 1, 2].map(i => `<path d="M${780},${GROUND - 120 + i * 20} h80" stroke="#fff" stroke-width="3"/>`).join('')}</g>`;   // pyjama stripes
  w += person(hero(t, 420, { look: 1, mood: 'normal', walk: null }), t);
  return w + lieWorld(t, 1.5);
}
function juiceW(t) {
  let w = street(t) + juiceStall(860, t);
  w += npc('SELLER', t, 860, { y: GROUND - 10, look: -1, mood: 'happy', hands: [[-30, -80], [19, -35]], holdL: `<path d="M-7,-30 l14,0 l-2,32 l-10,0z" fill="#9be15d" stroke="#1b1a2a" stroke-width="2"/>` });
  const wince = t > AT('w', 1);
  w += person(hero(t, 420, { look: 1, mood: wince ? 'closed' : 'normal', mouth: wince ? 'teeth' : undefined }), t);
  return w + lieWorld(t, 1.5);
}
const sh_neigh = (t, lt, sh) => ({ world: neighW(t), screen: scr(t) });
const sh_juice = (t, lt, sh) => ({ world: juiceW(t), screen: scr(t) });

// ---------- headphones ----------
function phonesW(t) {
  let w = street(t);
  const cover = t > AT('z', .3) && t < AT('z', .75);
  const p = hero(t, 560, { look: .3, mood: t > AT('y', .97) ? 'worried' : 'squint', hands: cover ? [[-23, -86], [23, -86]] : undefined });
  w += npc('PASSERBY', t, lerp(1100, 820, seg(t, at('y') - 1, at('y') + .5)), { look: -.2, arms: 'phone', walk: t < at('y') + .5 ? t * 8 : null });
  w += person(p, t) + headphones(p) + (cover ? handsOver(p) : '');
  return w + lieWorld(t, 1.5);
}
const sh_phones = (t, lt, sh) => ({ world: phonesW(t), screen: scr(t) });

// ---------- footbridge: 54% and the gaze myth ----------
function bridgeW(t) {
  let w = overpass(t);
  for (let i = 0; i < 5; i++) { const x = ((i * 400 + t * (i % 2 ? 60 : -50)) % 2000 + 2000) % 2000 - 360; w += person(Object.assign({ x, y: GROUND + 60, h: 210, walk: t * 8 + i, look: i % 2 ? 1 : -1, _who: 'w' + i }, [KYLE, MOM, FRIEND, NPC.GUEST, NPC.CUSTOMER][i]), t); }
  w += person(hero(t, 640, { y: 470, look: 0, lookY: .8, mood: 'normal', hands: [[-24, -32], [24, -32]] }), t);
  return w;
}
// the myth demo: two people side by side — one looks away and is honest (soft halo); one stares straight at you and lies (crack)
function mythW(t) {
  let w = `<rect x="-600" y="-400" width="2600" height="1500" fill="#e8f1f8"/><rect x="-600" y="${GROUND}" width="2600" height="500" fill="#c9d7e6"/>`;
  for (let i = 0; i < 9; i++) { const x = ((i * 300 + t * 90) % 2700) - 700; w += `<path d="M${x},-400 l140,0 l-420,1100 l-140,0Z" fill="#fff" opacity=".45"/>`; }
  w += motes(t * 2.2, 50, -200, -50, 1700, 700, '#9fd5f7');
  const t0 = AT('ab', .05);
  const showGlobe = t < at('ac');
  if (showGlobe) {
    w += globe(640, 330, 190, t, pop(t, t0, .4));
    const spots = [[520, 250], [720, 220], [600, 400], [770, 380], [480, 360]];
    spots.forEach(([x, y], i) => { w += bubbleW(t, t0 + .9 + i * .55, at('ac') - .2, x, y - 20, 'They look away!', { fs: 16, max: 30, tail: i % 2 ? 'left' : 'right' }); });
  } else {
    const k = t - at('ac');
    const A = npcP('FRIEND', t, 440, { look: -1.2, lookY: .5, mood: 'normal', talk: k > .3 && k < 2.4 });
    const B = npcP('DEREK', t, 840, { look: 0, mood: 'happy', talk: k > .3 && k < 2.4 });
    w += person(A, t) + person(B, t);
    w += halo({ t: at('ac') + 1.2, x: 440, y: headOf(A), s: .8, a: .7 }, t);
    w += lieMark({ t: at('ac') + 1.4, kind: 'small', x: 930, y: headOf(B) - 20, i: 61 }, t, 1);
    w += label(440, 250, 'looks away · honest', 24, 700, '#2a9d8f') + label(840, 250, 'eye contact · lying', 24, 700, '#ff3b5c');
  }
  return w;
}
const sh_bridge = (t, lt, sh) => ({ world: bridgeW(t), screen: scr(t) });
const sh_myth = (t, lt, sh) => ({ world: mythW(t), screen: scr(t), noShake: true });

// ---------- night ----------
function nightW(t) {
  const dim = seg(t, AT('af', .3), AT('af', .8));
  let w = nightBedroom(t, dim);
  const p = hero(t, 640, { dy: 30, look: 0, lookY: -.3, mood: t > AT('af', .25) ? 'closed' : 'happy', arms: t < at('af') ? 'up' : undefined });
  w += person(p, t) + `<path d="M440,${GROUND - 70} Q640,${GROUND - 110} 1020,${GROUND - 80} L1020,${GROUND} L440,${GROUND}Z" fill="#7986cb"/>`;
  for (let i = 0; i < 3; i++) { const q = (t * .5 + i / 3) % 1; if (t > AT('af', .4)) w += `<text x="${700 + q * 40}" y="${300 - q * 80}" ${F} font-weight="700" font-size="${20 + q * 14}" fill="#fff" opacity="${Math.sin(q * Math.PI) * dim}">z</text>`; }
  return w;
}
const sh_night = (t, lt, sh) => ({ world: nightW(t), screen: scr(t, { specks: .5 }) + pacer(t, at('ae') + .1, 'TUESDAY', 23, 0, 23, 1, 3) });

// ---------- timeline ----------
MUS('soft', 'track:walk');
S(sh_kit, { cam: [C(1.05, 700, 370), C(1.12, 760, 375)] }); Wt(.4); L('a', .3);
TL.shots.push({ a: AT('a', .5), f: sh_k, cam: [C(2.6, RES[0], RES[1] + 10), C(2.8, RES[0], RES[1] + 10)] });
X('scrape', AT('a', .58) - TL.cur, { amp: .1 });
S(sh_k, { cam: [C(1.9, RES[0] - 60, 260), C(2.0, RES[0] - 70, 262)] }); L('b', .35);
FS[0] = AT('b', .3); FS[1] = at('b') + DUR.b + .7; FACT_ON.push([FS[0], FS[1]]); X('cardpop', FS[0] - TL.cur, { amp: .25 });
S(sh_k, { cam: [CF(820, 2.3, 290, headY(0)), CF(820, 2.45, 290, headY(0))] }); L('c', .3); L('d', .4);
// test 1
S(sh_bath, { cam: [CF(640, 2.0, 300, headY(0)), CF(660, 2.15, 300, headY(0))] }); X('whoosh', 0, { amp: .2 }); L('e', .45);
S(sh_bath, { cam: [CF(640, 2.4, 290, headY(0)), CF(640, 2.55, 290, headY(0))] }); L('f', .5);
LIE('small', 'f', .97, 640 + 92, mouthY(0) - 14);
S(sh_bath, { cam: [C(1.4, 660, 360), C(1.5, 660, 365)] }); L('g', .4);
// sarcasm, TV
S(sh_home, { cam: [C(1.8, 280, 360), C(1.9, 290, 360)] }); X('wind', 0, { amp: .08 }); L('h', .35);
S(sh_home, { cam: [C(1.2, 450, 370), C(1.3, 480, 370)] }); L('i', .4);
S(sh_home, { cam: [C(2.2, 960, 300), C(2.35, 960, 300)] }); L('j', .4);
S(sh_home, { cam: [C(1.15, 760, 370), C(1.25, 800, 372)] }); L('k', .4);
TL.shots.push({ a: AT('k', .5), f: sh_home, cam: [CF(700, 2.2, 290, headY(0)), CF(700, 2.35, 290, headY(0))] });
// a wish
S(sh_store, { cam: [C(1.3, 860, 370), C(1.4, 880, 370)] }); X('ding', .3, { amp: .1 }); L('l', .3);
S(sh_store, { cam: [CF(640, 2.2, 290, headY(0)), CF(640, 2.3, 290, headY(0))] }); L('m', .4);
// wrong directions, dead end
S(sh_dir, { cam: [C(1.3, 640, 370), C(1.4, 660, 370)] }); L('n', .35);
S(sh_dir, { cam: [C(1.0, 560, 360), C(1.08, 400, 360)] }); L('o', .5);
TL.shots.push({ a: AT('o', .28), f: sh_dir, cam: [CF(560, 2.0, 290, headY(0)), CF(440, 2.1, 290, headY(0))] });
TL.shots.push({ a: AT('o', .6), f: sh_dead, cam: [C(1.05, 640, 380), C(1.2, 640, 390)] });
TL.shots.push({ a: AT('o', .82), f: sh_dead, cam: [CF(640, 2.2, 290, headY(0)), CF(640, 2.4, 290, headY(0))] });
X('thud', AT('o', .62) - TL.cur, { amp: .18 });
// Mom's sweater (kind)
S(sh_mom, { cam: [C(1.4, 360, 380), C(1.5, 480, 380)] }); X('ring', -.5, { amp: .14 }); L('p', .25);
S(sh_mom, { cam: [CF(560, 2.2, 290, headY(0)), CF(600, 2.3, 290, headY(0))] }); L('q', .5);
{ const tq = AT('q', .97); LIES.push({ t: tq, kind: 'kind', x: 0, y: 0, i: LIES.length, dyn: true }); TL.sfx.push(['lie_kind', tq, { amp: .32 }]); }
S(sh_mom, { cam: [C(1.6, 680, 380), C(1.7, 740, 380)] }); L('r', .35);
S(sh_mom, { cam: [C(1.1, 760, 370), C(1.2, 860, 372)] }); L('s', .45);
// café (cruel)
S(sh_cafe, { cam: [C(1.4, 760, 380), C(1.5, 740, 380)] }); X('clink', .2, { amp: .1 }); L('t', .5);
LIE('cruel', 't', .97, 720 - 90, mouthY(0) - 14);
S(sh_cafe, { cam: [C(1.2, 600, 370), C(1.3, 560, 372)] }); L('u', .4);
// neighbour, juice
S(sh_neigh, { cam: [C(1.4, 700, 380), C(1.5, 720, 380)] }); L('v', .5);
LIE('small', 'v', .97, 820 - 92, mouthY(0) - 14);
S(sh_juice, { cam: [C(1.35, 700, 370), C(1.45, 720, 372)] }); L('w', .7);
LIE('big', 'w', 1.0, 0, 0);
S(sh_juice, { cam: [CF(420, 2.3, 290, headY(0)), CF(420, 2.45, 290, headY(0))] }); L('x', .35);
// headphones
S(sh_phones, { cam: [C(1.3, 700, 380), C(1.4, 720, 380)] }); L('y', .5);
LIE('small', 'y', .97, 0, 0, { follow: 'passerby' });
S(sh_phones, { cam: [CF(560, 2.1, 290, headY(0)), CF(560, 2.25, 290, headY(0))] }); L('z', .4);
TL.shots.push({ a: AT('z', .55), f: sh_phones, cam: [C(1.25, 600, 370), C(1.35, 620, 370)] });
// footbridge: 54%, the gaze myth
S(sh_bridge, { cam: [C(1.0, 640, 360), C(1.1, 640, 372)] }); X('whoosh', 0, { amp: .2 }); L('aa', .35);
S(sh_myth, { cam: [C(1.0, 560, 380), C(1.25, 720, 340)] }); L('ab', .3);
TL.shots.push({ a: AT('ab', .5), f: sh_myth, cam: [C(1.5, 760, 300), C(1.35, 520, 330)] });
S(sh_myth, { cam: [C(1.45, 640, 400), C(1.55, 640, 400)] }); L('ac', .3);
S(sh_bridge, { cam: [CF(640, 2.3, 290, headY(-130)), CF(640, 2.45, 290, headY(-130))] }); L('ad', .45);
// night
MUS('break', 'track:walk');
S(sh_night, { cam: [C(1.15, 700, 370), C(1.25, 700, 375)] }); L('ae', .35); BASE.pacers.push([at('ae') + .1, at('ae') + 3.1]);
S(sh_night, { cam: [C(1.6, 660, 400), C(1.8, 660, 410)] }); L('af', .8);
MUS('stop', 'track:walk');
// fix up lie positions that follow a moving person
for (const l of LIES) {
  if (l.dyn) { l.x = lerp(300, 900, seg(l.t, at('p') - .6, AT('s', 1))) + 92; l.y = mouthY(0) - 14; }
  if (l.follow === 'passerby') { l.x = 820 - 92; l.y = mouthY(0) - 14; }
}
TL.sfx.push(['roomtone', 0, { amp: .04, d: TL.cur }]);
splitLong(4.5, 3.2, s => true, 'push');
TL.shots.sort((p, q) => p.a - q.a);
CH.fadeIn = .3; CH.fadeOut = .6;
END(.2);
