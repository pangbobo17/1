// EP2 ch04 — THURSDAY: it goes first. Sync bar 0 → +0.5 (line d) → +1.0 (line p). Lunch bench + pigeon; elevator test.
SYNCV = t => t < at('d') ? 0 : t < at('p') ? .5 * ioc(seg(t, at('d') + .2, at('d') + 1.2)) : .5 + .5 * ioc(seg(t, at('p') + .3, at('p') + 1.6));
CH.overlay = t => syncCorner(t);
const nodA = (t, t0, t1, f = 8) => t >= t0 && t < t1 ? Math.max(0, Math.sin((t - t0) * f)) : 0;   // nod (down-bob)
const shkA = (t, t0, t1, f = 7) => t >= t0 && t < t1 ? Math.sin((t - t0) * f) : 0;              // head shake

// ---------- a–g: morning, it moves first ----------
function sh_towelOff(t, lt) {
  const k = ioc(seg(t, at('a') + .5, at('a') + 1.3));
  const h = HH(t, 470, { hands: [[-30, lerp(-70, -112, k)], [30, lerp(-70, -112, k)]], mood: 'squint' });
  const towel = `<g transform="translate(${MIR.x + MIR.w / 2 - 300 * k},${MIR.y - 20 - 380 * k}) rotate(${-30 * k})"><path d="M-185,0 L185,0 L195,${MIR.h + 40} Q100,${MIR.h + 70} 0,${MIR.h + 40} Q-100,${MIR.h + 70} -195,${MIR.h + 40}Z" fill="#ff8fab"/></g>`;
  return { world: bath(t, h, R(t, h, { mood: 'normal', hands: [[-30, lerp(-70, -112, k)], [30, lerp(-70, -112, k)]] }), { extra: towel }), screen: pacer(t, at('a') - .2, 'THURSDAY', 7, 5, 7, 6, 3) };
}
function sh_plan(t, lt) { const h = HH(t, 470, REST({ mood: 'squint', look: 0, lookY: .2 })); return { world: bath(t, h, R(t, h, { look: -1 })) }; }
// it pulls its hand down off its head BEFORE you even start to reach up
function reachPose(t) {
  const it = ioc(seg(t, at('d') + .3, at('d') + 1.0)), you = ioc(seg(t, at('d') + DUR.d * .75, at('d') + DUR.d * .75 + .6));
  return [mix(DOWN[1], BEANIE_HAND(t), you), mix(BEANIE_HAND(t), DOWN[1], it)];
}
function sh_reach(t, lt) { const [hy, ry] = reachPose(t); const h = HH(t, 470, { hands: [DOWN[0], hy], mood: 'squint' }); return { world: bath(t, h, R(t, h, { hands: [DOWN[0], ry], mood: 'normal' })) }; }
function sh_reachIt(t, lt) { const [hy, ry] = reachPose(t); const h = HH(t, 470, { hands: [DOWN[0], hy], mood: 'shock' }); return { world: bath(t, h, R(t, h, { hands: [DOWN[0], ry], mood: 'normal' })) }; }
function sh_didnt(t, lt) { const h = HH(t, 470, { hands: [DOWN[0], BEANIE_HAND(t)], mood: 'shock' }); return { world: bath(t, h, R(t, h, { hands: [DOWN[0], DOWN[1]] })) }; }
function sh_212(t, lt) {
  const ph = phoneShot(t, 640, 380, 1.15, 'FRAME 212', { hands: [DOWN[0], [26, -66]], hold: THUMB(true), mood: 'squint' }, { hands: [DOWN[0], [26, -66]], hold: `<g transform="rotate(90)">${THUMB(true)}</g>`, mood: 'normal' });
  return { world: `<rect x="-400" y="-300" width="2100" height="1300" fill="#1d1c33"/>` + `<g transform="rotate(${Math.sin(t * 1.5) * 3} 640 380)">${ph}</g>` };
}
function sh_explain(t, lt) {
  const h = HH(t, 470, REST({ mood: 'worried' }));
  const p = `<rect width="${W}" height="720" fill="#14121c" opacity=".4"/>` + tag('MONDAY: AFTER YOU', 640, 250, '#9fd3ff', 34) + (t > at('g') + DUR.g * .4 ? tag('THURSDAY: BEFORE YOU', 640, 340, '#ff7a3d', 40) : '');
  return { world: bath(t, h, R(t, h)), screen: p + syncBar(640, 470 + Math.sin(t * 1.6) * 10, 1.1 + .04 * Math.sin(t * 2.3), SYNCV(t)) + cardSparkles(t, at('g')) };
}
// ---------- h–o: trying to trick it (nod → shake) ----------
function trickState(t) { // [you nod, you shake, it nod, it shake]
  const i0 = at('i') + DUR.i * .55, j0 = at('j') + DUR.j * .35, sw = at('l') + DUR.l * .7;   // your plan: nod at j0, switch to shake at sw
  const yN = nodA(t, j0, sw), yS = shkA(t, sw, sw + 1.6), yN0 = nodA(t, at('i') + DUR.i * .95, at('i') + DUR.i + .8);
  const iS0 = shkA(t, at('i') + .2, at('i') + DUR.i), iS = shkA(t, at('k'), sw - .5), iN = nodA(t, sw - .5, sw + 1.4);
  return [Math.max(yN, yN0), yS, iN, iS + iS0];
}
function trickWorld(t, moodY) {
  const [yN, yS, iN, iS] = trickState(t);
  const h = HH(t, 470, REST({ mood: moodY || 'squint', dy: yN * 5, lookY: yN * 1.2, look: yS * 1.1, rot: yS * 4 }));
  return bath(t, h, R(t, h, { dy: iN * 5, lookY: iN * 1.2, look: iS * 1.1 || -1, rot: iS * 4, mood: 'normal' }));
}
function sh_beat(t, lt) { const h = HH(t, 470, { hands: [[-6, -48], [6, -48]], mood: 'squint', dy: Math.sin(t * 9) }); return { world: bath(t, h, R(t, h, { hands: [[-6, -48], [6, -48]] })) }; }
function sh_trick(t, lt) { return { world: trickWorld(t) }; }
function sh_trickYou(t, lt) { return { world: trickWorld(t, t > at('l') ? 'shock' : 'squint') }; }
function sh_tenTimes(t, lt) {
  const n = Math.min(10, 1 + Math.floor((t - at('m')) / (DUR.m / 10)));
  const ph = Math.sin((t - at('m')) * 14);
  const h = HH(t, 470, REST({ mood: n > 6 ? 'worried' : 'squint', look: ph > 0 ? ph : 0, dy: ph < 0 ? -ph * 4 : 0 }));
  const r = R(t, h, { look: ph < 0 ? -ph : -1, dy: ph > 0 ? ph * 4 : 0 });
  return { world: bath(t, h, r), screen: tag(`TRY ${n}/10`, 640, 96, '#ffd23f', 38) + (n === 10 && t > at('m') + DUR.m * .9 ? bigText(t, at('m') + DUR.m * .9, 640, 220, 'IT WINS', { fs: 60, fill: '#ff3b5c' }) : '') };
}
function sh_mind(t, lt) {
  const h = HH(t, 470, REST({ mood: 'squint', look: .3, lookY: -.6 }));
  const pizza = `<g transform="scale(1.4)"><path d="M0,-40 L-34,30 Q0,44 34,30Z" fill="#ffd27a" stroke="#d99a3d" stroke-width="5"/><circle cx="-8" cy="6" r="7" fill="#e85d5d"/><circle cx="10" cy="18" r="6" fill="#e85d5d"/><circle cx="2" cy="-14" r="5" fill="#e85d5d"/></g>`;
  return { world: bath(t, h, R(t, h, { look: -1, lookY: 0 })) + thought(t, at('n') + .4, at('n') + DUR.n + .3, 600, 160, 200, 150, pizza, { tailTo: [-90, 110] }) };
}
function sh_body(t, lt) { const h = HH(t, 470, REST({ mood: 'worried' })); return { world: bath(t, h, R(t, h, { mood: 'normal', look: 0 })) }; }
function sh_lunchBar(t, lt) { const h = HH(t, 470, REST({ mood: 'worried' })); return { world: bath(t, h, R(t, h)), blur: true, screen: `<rect width="${W}" height="720" fill="#14121c" opacity=".35"/>` + syncBar(640, 330, 1.35, SYNCV(t)) + tag('BY LUNCH', 640, 470, '#ffd23f', 36) }; }
// ---------- q–y: lunch bench in front of a glass building ----------
function glassFacade(t, inner) {
  let s = `<rect x="-400" y="-300" width="2100" height="900" fill="#7fb7e6"/>`;
  s += `<clipPath id="fac"><rect x="-400" y="-300" width="2100" height="800"/></clipPath><g clip-path="url(#fac)"><g opacity=".55">${inner}</g></g>`;
  for (let x = -400; x < 1700; x += 210) s += `<rect x="${x}" y="-300" width="10" height="800" fill="#4f6f8f"/>`;
  for (let y = -100; y < 500; y += 200) s += `<rect x="-400" y="${y}" width="2100" height="10" fill="#4f6f8f"/>`;
  s += `<path d="M-200,-300 l300,0 l-500,800Z" fill="#fff" opacity=".12"/><rect x="-400" y="500" width="2100" height="100" fill="#d9d2c4"/><rect x="-400" y="600" width="2100" height="400" fill="#bdb4a3"/>`;
  return s;
}
function lunchState(t) {
  const beck = t >= at('s') + 1.0 && t < at('u') + 1.2;                  // it waves "come here" (one second before you'll shoo)
  const shoo = t >= at('u') + 1.0 && t < at('x') + DUR.x;                // you: "go away" waving
  const bird = t >= at('u') + .7;
  return { beck, shoo, bird };
}
function lunchWorld(t, o = {}) {
  const { beck, shoo, bird } = lunchState(t), sw = Math.sin(t * 12);
  const bite = t > at('r') + DUR.r * .6 && t < at('r') + DUR.r + .5;
  const h = HH(t, 520, { dy: 34, look: o.look != null ? o.look : 1, mood: shoo ? 'shock' : 'happy', hands: shoo ? [[-12, -66], [32 + sw * 6, -80 + sw * 4]] : [[-12, -66], [12, -66 - (bite ? 6 : 0)]], hold: shoo ? '' : SANDWICH });
  const r = Object.assign({}, h, { x: 880, y: GROUND - 30, flip: false, mood: 'normal', look: -1, hands: beck ? [[-12, -60], [30, -78 - Math.abs(sw) * 10]] : [[-12, -66], [12, -66]], hold: beck ? '' : SANDWICH });
  const refl = bench(880) + person(r, t);
  let w = glassFacade(t, refl) + bench(520) + person(h, t);
  if (bird) { const k = ioc(seg(t, at('u') + .7, at('u') + 1.4)), bx = lerp(1300, 560, k), by = lerp(-80, GROUND + 34 - 66 * S29 + 10, k); w += pigeon(bx, by, 1.6, t, k < 1 || shoo); }
  return w;
}
function sh_lunch(t, lt) { return { world: lunchWorld(t), screen: pacer(t, at('q') - .1, 'THURSDAY', 12, 20, 12, 21, 3) }; }
function sh_lunchIt(t, lt) { return { world: lunchWorld(t) }; }
function sh_shoo(t, lt) { return { world: lunchWorld(t) + say(t, 'v', 640, 200, { tail: 'left' }) }; }
function sh_opposite(t, lt) {
  const k1 = pop(t, at('x') - .1, .35), k2 = pop(t, at('x') + .5, .35);
  const p = `<rect width="${W}" height="720" fill="#14121c" opacity=".35"/>` + `<g transform="translate(400,330) scale(${k1})">${tag('COME HERE', 0, 0, '#9fd3ff', 44)}</g>` + `<g transform="translate(640,330) scale(${k2})">${label(0, 16, '↔', 70, 700, '#fff')}</g>` + `<g transform="translate(880,330) scale(${k2})">${tag('GO AWAY', 0, 0, '#ff7a3d', 44)}</g>`;
  return { world: lunchWorld(t), screen: p };
}
function sh_clicks(t, lt) {
  const h = HH(t, 520, { dy: 34, look: 0, mood: t > at('y') + DUR.y * .7 ? 'shock' : 'worried', hands: [[-12, -66], [12, -66]], hold: `<g transform="scale(1.2)"><path d="M-10,-4 L2,-4 L0,4 L-8,4Z" fill="#f3c77a"/></g>` });
  const bulb = t > at('y') + DUR.y * .7 ? `<g transform="translate(520,${GROUND + 34 - 135 * S29}) scale(${pop(t, at('y') + DUR.y * .7, .3) * 1.6})"><circle r="18" fill="#ffd23f"/><rect x="-7" y="16" width="14" height="10" rx="2" fill="#8f99a5"/><circle r="30" fill="#ffd23f" opacity=".25"/></g>` : '';
  return { world: glassFacade(t, '') + bench(520) + person(h, t) + bulb };
}
function sh_rule(t, lt) {
  const t0 = at('z') - .1;
  const p = `<rect width="${W}" height="720" fill="#14121c" opacity="${.5 * clamp(seg(t, t0, t0 + .3))}"/>` + cardSparkles(t, t0) + bigText(t, t0, 640, 290, "ITS MOVE NOW, FLIPPED", { fs: 62 }) + bigText(t, t0 + DUR.z * .45, 640, 390, '= YOUR MOVE IN 1 SECOND', { fs: 62, fill: '#ff7a3d', rot: Math.sin(t * 2) * 1.5 });
  return { world: glassFacade(t, '') + bench(520) + person(HH(t, 520, { dy: 34, look: 0, mood: 'shock' }), t), screen: p };
}
// ---------- za–zf: testing it in the elevator ----------
function elev4(t) {
  const bossIn = t >= at('zc') + .2, k = ioc(seg(t, at('zc') + .2, at('zc') + 1.0));
  const scared = t >= at('zb') + DUR.zb * .55 + 1.0 || t >= at('zc') + .25;
  const h = HH(t, 420, { look: bossIn ? -1 : 1, mood: scared ? 'shock' : 'normal', dy: scared && t < at('zc') + .6 ? -6 : 0 });
  const r = R(t, h, { mood: t >= at('zb') + 1.0 ? 'happy' : 'normal', look: -1, dy: 0 });
  const doorL = `<rect x="${-120 - 260 * k}" y="120" width="260" height="480" fill="#a6b0bb" stroke="#8f99a5" stroke-width="6"/>`;
  let w = elevatorBG(t) + elevatorMirror(person(r, t)) + (bossIn ? char('boss', t, lerp(-60, 170, k), 64, { look: 1, mood: 'squint' }) : '') + doorL + person(h, t);
  return w;
}
function sh_restOfDay(t, lt) { const x = lerp(250, 900, seg(t, at('za'), at('za') + DUR.za + .4)); const h = HH(t, x, { walk: t * 8, look: 1, mood: 'squint' }); return { world: street(t) + person(h, t) }; }
function sh_elev(t, lt) { return { world: elev4(t) + say(t, 'zd', 300, 200, { tail: 'left' }) }; }
function sh_ticks(t, lt) {
  const h = HH(t, 420, REST({ mood: 'happy' }));
  let ck = ''; [0, .3, .6].forEach((d, i) => { const k = pop(t, at('zf') + d, .3); if (k) ck += `<g transform="translate(${500 + i * 140},200) scale(${k})"><circle r="34" fill="#2ecc71" stroke="#fff" stroke-width="5"/><path d="M-14,0 l9,10 l18,-20" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; });
  return { world: elevatorBG(t) + elevatorMirror(person(R(t, h, { mood: 'happy' }), t)) + person(h, t), screen: ck };
}
function sh_nextSecond(t, lt) {
  const h = HH(t, 470, REST({ mood: 'worried' }));
  const clock = `<g transform="translate(640,200) scale(${1 + .05 * Math.sin(t * 6)})"><circle r="70" fill="#fff" stroke="#1b1a2a" stroke-width="8"/><path d="M0,0 L${Math.sin(t * 6.283) * 52},${-Math.cos(t * 6.283) * 52}" stroke="#ff3b5c" stroke-width="6" stroke-linecap="round"/><circle r="7" fill="#1b1a2a"/></g>`;
  return { world: bath(t, h, R(t, h)), screen: clock };
}
function sh_pigeonCute(t, lt) { return { world: glassFacade(t, '') + bench(640) + pigeon(640, 500, 3, t, 0) }; }
function sh_notPigeon(t, lt) { const h = HH(t, 520, REST({ mood: 'worried', look: 1 })); return { world: nightStreet(t) + crossing() + person(h, t) }; }

// ---------- timeline ----------
MUS('groove', 'mischief');
S(sh_towelOff, { cam: [C(1.1, 690, 350), C(1.3, 760, 330)] }); Wt(.15); X('whoosh', .6, { gain: .5 }); L('a', .2);
S(sh_plan, { cam: [CF(470, 1.9), CF(470, 2.15)] }); L('b', .2);
S(sh_reach, { cam: [C(1.2, 690, 330), C(1.35, 700, 320)] }); L('c', .1);
{ const t0 = TL.cur; S(sh_reachIt, { cam: [CF(RX, 1.8), CF(RX, 2.1)] }); X('stinger', .3); L('d', .2); TL.shots.push({ a: t0 + DUR.d * .7, f: sh_reach, cam: [C(1.2, 690, 330), C(1.4, 690, 320)] }); }
S(sh_didnt, { cam: [CF(470, 2.2), CF(470, 2.45)] }); L('e', .25);
S(sh_212, { cam: [C(1.3, 640, 370), C(1.6, 700, 380)] }); X('tick', 0); L('f', .2);
S(sh_explain, { cam: [C(1.0, 640, 380), C(1.35, 760, 330)] }); X('cardpop', 0, { gain: .5 }); X('cardpop', DUR.g * .4, { gain: .5 }); L('g', .3);
S(sh_beat, { cam: [CF(470, 2.0), CF(470, 2.3)] }); X('pop', .5, { gain: .4 }); L('h', .2);
S(sh_trick, { cam: [C(1.25, 690, 330), C(1.4, 690, 320)] }); L('i', .2);
S(sh_trickYou, { cam: [CF(470, 2.0), CF(470, 2.2)] }); L('j', .1);
S(sh_trick, { cam: [CF(RX, 2.0), CF(RX, 2.25)] }); L('k', .1);
S(sh_trickYou, { cam: [C(1.3, 690, 330), C(1.5, 690, 320)] }); X('whistlefall', DUR.l * .7, { gain: .5 }); L('l', .25);
S(sh_tenTimes, { cam: [C(1.1, 690, 350), C(1.35, 690, 330)] }); X('taps', 0, { n: 10 }); L('m', .25);
S(sh_mind, { cam: [C(1.2, 560, 320), C(1.35, 600, 310)] }); L('n', .15);
S(sh_body, { cam: [CF(RX, 2.0), CF(RX, 2.3)] }); L('o', .2);
S(sh_lunchBar, { cam: [C(1.0, 690, 370), C(1.1, 690, 360)] }); X('whoosh', .3, { gain: .5 }); L('p', .4);
{ const t0 = TL.cur; S(sh_lunch, { cam: [C(1.0, 700, 370), C(1.2, 640, 360)] }); X('chewing', 3.5, { gain: .6 }); L('q', .15); TL.shots.push({ a: t0 + DUR.q * .5, f: sh_lunchIt, cam: [C(1.5, 880, 330), C(1.25, 760, 350)] }); }
S(sh_lunch, { cam: [CF(520, 2.0, 290, HEADY + 34), CF(520, 2.2, 290, HEADY + 34)] }); L('r', .15);
{ const t0 = TL.cur; S(sh_lunchIt, { cam: [C(1.5, 880, 330), C(1.75, 880, 320)] }); L('s', .15); TL.shots.push({ a: t0 + DUR.s * .55, f: sh_lunchIt, cam: [C(1.1, 700, 360), C(1.25, 760, 350)] }); }
S(sh_lunch, { cam: [CF(520, 2.1, 290, HEADY + 34), CF(520, 2.3, 290, HEADY + 34)] }); L('t', .15);
S(sh_lunchIt, { cam: [C(1.1, 700, 360), C(1.3, 640, 360)] }); X('whoosh', 1.0, { gain: .6 }); X('squeak', 1.6, { gain: .5 }); L('u', .1);
S(sh_shoo, { cam: [C(1.4, 560, 330), C(1.6, 560, 320)] }); L('v', .15);
S(sh_lunchIt, { cam: [C(1.05, 700, 360), C(1.2, 700, 350)] }); L('w', .15);
S(sh_opposite, { cam: [C(1.05, 700, 360), C(1.12, 700, 360)] }); X('cardpop', 0, { gain: .5 }); L('x', .25);
S(sh_clicks, { cam: [CF(520, 1.8, 300, HEADY + 34), CF(520, 2.2, 300, HEADY + 34)] }); X('ding', DUR.y * .7); L('y', .25);
S(sh_rule, { cam: [C(1.0, 560, 370), C(1.22, 720, 345)] }); X('cardpop', -.05); L('z', .4);
S(sh_restOfDay, { cam: [C(1.1, 500, 380), C(1.25, 700, 370)] }); L('za', .15);
{ const t0 = TL.cur; S(sh_elev, { cam: [C(1.2, 760, 330), C(1.5, 860, 310)] }); L('zb', .1); TL.shots.push({ a: t0 + DUR.zb * .5, f: sh_elev, cam: [CF(420, 1.8), CF(420, 2.2)] }); }
S(sh_elev, { cam: [C(1.2, 380, 340), C(1.45, 330, 320)] }); X('ding', .1); L('zc', .1); L('zd', .1);
S(sh_elev, { cam: [CF(420, 2.3), CF(420, 2.5)] }); X('pop', 0); L('ze', .2);
S(sh_ticks, { cam: [C(1.05, 690, 360), C(1.15, 690, 350)] }); X('ding', 0, { gain: .4 }); X('ding', .3, { gain: .4 }); X('ding2', .6, { gain: .5 }); L('zf', .2);
MUS('soft', 'tense');
S(sh_nextSecond, { cam: [C(1.1, 690, 350), C(1.3, 690, 330)] }); X('clockticks', 0, { gain: .5 }); L('zg', .2);
S(sh_pigeonCute, { cam: [C(1.6, 640, 400), C(1.9, 650, 400)] }); X('squeak', .5, { gain: .4 }); L('zh', .2);
S(sh_notPigeon, { cam: [C(1.1, 600, 400), C(1.4, 620, 380)] }); X('drone', 0, { gain: .6 }); L('zi', .9);
MUS('stop', 'tense'); MUS('stop', 'mischief');
END(.3);
