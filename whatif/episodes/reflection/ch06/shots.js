// EP2 ch06 — SATURDAY: working with it; the countdown; end screen. Sync bar +1.0, slides off the scale on "This isn't one second from now."
SYNCV = t => t < at('zk') ? 1 : lerp(1, 3, ioc(seg(t, at('zk') + .2, at('zk') + 1.6)));
CH.overlay = t => (TL.marks.end != null && t >= TL.marks.end) ? '' : syncCorner(t);
CH.fadeOut = 0;

// ---------- a–h: mirror by the front door; "are we friends now?" ----------
function doorRoom(t, h, r, o = {}) { return livingRoom(t) + doorframe(1100) + mirrorStand() + mirrorFront(floorStrip + (r ? person(r, t) : '') + (o.inMirror || '')) + (h ? person(h, t) : '') + (o.extra || ''); }
function sh_carry(t, lt) {
  const k = ioc(seg(t, at('a'), at('a') + 2.0)), x = lerp(-150, 520, k);
  const h = HH(t, x, { hands: [[-30, -70], [30, -70]], walk: k < 1 ? t * 9 : null, mood: 'happy' });
  const mir = `<g transform="translate(${x},${GROUND - 70 * S29}) rotate(-6)"><rect x="-70" y="-150" width="140" height="210" rx="10" fill="#a0703f"/><rect x="-58" y="-138" width="116" height="186" rx="6" fill="#bfe3f0"/></g>`;
  return { world: livingRoom(t) + doorframe(1100) + person(h, t) + mir, screen: pacer(t, at('a') - .2, 'SATURDAY', 9, 30, 9, 31, 3) };
}
function sh_byDoor(t, lt) { const h = HH(t, 470, REST({ mood: 'happy' })); return { world: doorRoom(t, h, R(t, h, { mood: 'happy' })) + `<g transform="translate(1175,330) scale(${pop(t, at('b') + DUR.b * .6, .3)})">${tag('EVERY DAY', 0, 0, '#ffd23f', 26)}</g>` }; }
const SITY = 62;   // sitting on a floor pouf (legs hidden); it stands — sitting's opposite
const POUF = `<ellipse cx="470" cy="630" rx="100" ry="20" fill="#d65a7a"/><rect x="370" y="575" width="200" height="56" rx="26" fill="#ff7fa0"/><ellipse cx="470" cy="577" rx="100" ry="18" fill="#ff9fb6"/>`;
// your question + its answer (it shakes "no" a second early; you nod "yes" a second later)
function askState(t) {
  const iS = t >= at('e') + .2 && t < at('g') + .4 ? Math.sin((t - at('e') - .2) * 3) : 0;
  const yN = t >= at('g') && t < at('g') + DUR.g + .6 ? Math.max(0, Math.sin((t - at('g')) * 7)) : 0;
  return [iS, yN];
}
function askWorld(t) {
  const [iS, yN] = askState(t);
  const h = HH(t, 470, { dy: SITY + yN * 4, lookY: yN * 1.2, mood: t >= at('h') ? 'happy' : 'normal', hands: [[-24, -40], [24, -40]] });
  return doorRoom(t, h, R(t, h, { look: iS ? iS * 1.1 : -1, rot: iS * 4, dy: 0, lookY: 0, mood: 'normal', hands: DOWN }), { extra: POUF });
}
function sh_sit(t, lt) { return { world: askWorld(t) }; }
function sh_ask(t, lt) { return { world: askWorld(t) + say(t, 'd', 560, 260, { tail: 'left' }) }; }
function sh_flipIt(t, lt) {
  const r = 180 * ioc(seg(t, at('f') + .1, at('f') + .5));
  return { world: askWorld(t), blur: true, screen: `<rect width="${W}" height="720" fill="#14121c" opacity=".45"/><g transform="translate(640,320) rotate(${r})"><path d="M-130,0 H100 M100,0 l-40,-34 M100,0 l-40,34" stroke="#ff7a3d" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` + label(640, 450, t > at('f') + .5 ? 'NO → YES' : 'NO', 52, 700, '#fff') };
}
// ---------- i–l: three rules as sticky notes on the mirror frame ----------
function sh_rules(t, lt) {
  const h = HH(t, 470, REST({ mood: 'squint', hands: [[-12, -60], [14, -62]], hold: `<rect x="-2" y="-12" width="4" height="16" rx="2" fill="#ff7a3d"/>` }));
  const NW = noteW(['SMALL = YOU', 'BIG = COMING']);      // one width for all three, sized to the longest line
  const n1 = stickyFit(MIR.x + 290, MIR.y + 50, ['SMALL = YOU', 'BIG = COMING'], pop(t, at('j') + .2, .3), 5, NW);
  const n2 = stickyFit(MIR.x + 290, MIR.y + 190, ['FLIP IT.', 'TRUST IT.'], pop(t, at('k') + .2, .3), -4, NW);
  const n3 = stickyFit(MIR.x + 290, MIR.y + 330, ['NO TOWELS!'], pop(t, at('l') + .3, .3), 6, NW);
  return { world: doorRoom(t, h, R(t, h, { hands: [[-14, -62], [12, -60]], hold: '', holdL: `<rect x="-2" y="-12" width="4" height="16" rx="2" fill="#ff7a3d"/>` }), { extra: n1 + n2 + n3 }) };
}
// ---------- m–r: eggs; the toaster warns you ----------
const TOAST = { x: 330, y: 330, w: 170, h: 110 };
function kitchenWorld(t, o = {}) {
  const grabIt = t >= at('n') + DUR.n * .45 && t < at('o') + DUR.o;          // it lunges at the pan handle
  const mitt = t >= at('q') + .3;
  const reachY = mitt ? ioc(seg(t, at('q') + .4, at('q') + 1.0)) : 0;
  const h = HH(t, 640, { look: -1, mood: o.mood || (grabIt ? 'shock' : 'happy'), hands: [DOWN[0], mitt ? mix([10, -50], [-30, -48], reachY) : [10, -50]], hold: mitt ? `<g transform="scale(1.4)"><rect x="-8" y="-8" width="16" height="16" rx="6" fill="#ff7a3d"/><rect x="-11" y="-3" width="6" height="8" rx="3" fill="#ff7a3d"/></g>` : '' });
  let w = kitchen(t);
  // stove + pan
  w += `<rect x="380" y="430" width="230" height="20" rx="6" fill="#5a5f73"/><ellipse cx="470" cy="428" rx="70" ry="12" fill="#2b2f45"/><rect x="530" y="420" width="90" height="10" rx="5" fill="#2b2f45"/><ellipse cx="455" cy="424" rx="22" ry="7" fill="#fff"/><circle cx="455" cy="423" r="6" fill="#ffd23f"/>`;
  if (t > at('p') && t < at('q')) w += `<rect x="575" y="418" width="45" height="14" rx="5" fill="#ff3b5c" opacity="${.6 + .4 * Math.sin(t * 10)}"/>`;
  // toaster with your (opposite, one-second-early) reflection
  const T = TOAST, sx = .35;
  const r = Object.assign({}, h, { x: T.x + T.w / 2, y: T.y + T.h - 4, h: HPX * sx, flip: false, look: 1, mood: grabIt ? 'shock' : 'normal', hands: grabIt ? [DOWN[0], [42, -60]] : DOWN, hold: '' });
  w += `<rect x="${T.x - 8}" y="${T.y - 8}" width="${T.w + 16}" height="${T.h + 26}" rx="22" fill="#c9ced8"/><clipPath id="tst"><rect x="${T.x}" y="${T.y}" width="${T.w}" height="${T.h}" rx="14"/></clipPath><rect x="${T.x}" y="${T.y}" width="${T.w}" height="${T.h}" rx="14" fill="#e6eef2"/><g clip-path="url(#tst)" opacity=".7">${person(r, t)}</g><rect x="${T.x + 30}" y="${T.y - 16}" width="40" height="10" rx="4" fill="#8f99a5"/><rect x="${T.x + 100}" y="${T.y - 16}" width="40" height="10" rx="4" fill="#8f99a5"/>`;
  w += person(h, t);
  return w;
}
function sh_kitchen(t, lt) { return { world: kitchenWorld(t), screen: pacer(t, at('m') - .2, 'SATURDAY', 12, 10, 12, 11, 3) }; }
function sh_toaster(t, lt) { return { world: kitchenWorld(t) }; }
function sh_yank(t, lt) {
  const p = `<rect width="${W}" height="720" fill="#14121c" opacity=".4"/>` + tag('IT: GRAB', 420, 140, '#ff7a3d', 38) + label(640, 152, '→', 56, 700, '#fff') + `<g transform="scale(${pop(t, at('o') + DUR.o * .3, .3)})" transform-origin="860 140">${tag('YOU: YANK BACK', 860, 140, '#2ecc71', 38)}</g>`;
  return { world: kitchenWorld(t), screen: p };
}
function sh_hotPart(t, lt) { return { world: kitchenWorld(t, { mood: 'worried' }) + thought(t, at('p') + .4, at('p') + DUR.p + .1, 860, 200, 230, 140, `<rect x="-60" y="-8" width="120" height="16" rx="7" fill="#ff3b5c"/>` + label(0, 44, 'HOT!', 30, 700, '#ff3b5c'), { tailTo: [-110, 100] }) }; }
function sh_mitt(t, lt) { return { world: kitchenWorld(t, { mood: 'happy' }) }; }
function sh_eat(t, lt) {
  const bite = Math.max(0, Math.sin((t - at('r')) * 5));
  const h = HH(t, 640, { look: 0, mood: 'happy', hands: [[-20, -60 - bite * 6], [20, -60 - bite * 6]], hold: FORK, dy: 0 });
  return { world: kitchen(t) + kitchenFront() + person(h, t) };
}
// ---------- s–u: rock paper scissors with Maya ----------
const RPS = { r: `<circle r="7" fill="${INK}"/>`, p: `<rect x="-8" y="-12" width="16" height="18" rx="5" fill="${INK}"/>`, s: FING(2) };
function rpsRound(t) { const t0 = at('t') + DUR.t * .3, i = Math.floor((t - t0) / (DUR.t * .22)); return t < t0 ? -1 : Math.min(2, i); }
function sh_notPerfect(t, lt) { const h = HH(t, 470, REST({ mood: 'squint', look: 1 })); return { world: doorRoom(t, h, R(t, h)) }; }
function sh_rps(t, lt) {
  const rd = rpsRound(t), you = ['r', 'p', 's'][Math.max(0, rd)], her = ['p', 's', 'r'][Math.max(0, rd)];
  const shakeP = rd < 0 ? Math.abs(Math.sin(t * 10)) * 8 : 0;
  const h = HH(t, 470, { look: 1, mood: rd >= 0 ? 'worried' : 'squint', hands: [DOWN[0], [30, -66 - shakeP]], hold: rd >= 0 ? RPS[you] : RPS.r });
  const maya = char('friend', t, 1180, 62, { flip: true, look: -1, mood: rd >= 0 ? 'happy' : 'squint', hands: [[-30, -66 - shakeP], DOWN[1]], holdL: rd >= 0 ? RPS[her] : RPS.r });
  const r = R(t, h, { hold: rd >= 0 ? RPS[['r', 'p', 's'][Math.min(2, rd + 1)]] : RPS.r, mood: 'normal' });
  const score = rd >= 0 ? tag(`YOU 0 : ${rd + 1} MAYA`, 640, 96, '#ffd23f', 36) : '';
  return { world: doorRoom(t, h, r) + maya, screen: score };
}
function sh_onlyYou(t, lt) { const h = HH(t, 470, { look: 0, mood: 'squint', hands: [[-30, -60], [30, -60]] }); return { world: doorRoom(t, h, R(t, h, { hands: [[-30, -60], [30, -60]] })) }; }
// ---------- v–x: not scared anymore; a smoke alarm with your face ----------
function sh_dinner(t, lt) { const h = HH(t, 470, REST({ mood: 'happy', look: 1 })); return { world: livingRoom(t, true) + doorframe(1100) + mirrorStand() + mirrorFront(floorStrip + person(R(t, h, { mood: 'happy' }), t)) + person(h, t), screen: pacer(t, at('v') - .2, 'SATURDAY', 18, 30, 18, 31, 3) }; }
function sh_alarm(t, lt) {
  const blink = Math.sin(t * 4) > .6;
  const rings = [0, .5, 1].map(d => { const k = ((t + d) % 1.5) / 1.5; return `<circle cx="${640 + 58 * 2.2}" cy="${300 - 2 * 2.2}" r="${20 + k * 120}" fill="none" stroke="#ff3b5c" stroke-width="7" opacity="${.85 * (1 - k)}"/>`; }).join('');
  const a = rings + `<g transform="translate(640,${300 + Math.sin(t * 1.8) * 12}) scale(${2.2 + .08 * Math.sin(t * 2.6)}) rotate(${Math.sin(t * 1.2) * 4})"><rect x="-120" y="-200" width="240" height="40" fill="#e9e3d6"/><ellipse cx="0" cy="0" rx="90" ry="34" fill="#f4f1ea" stroke="#c9c2b4" stroke-width="5"/><ellipse cx="0" cy="-8" rx="60" ry="18" fill="#fff"/><circle cx="58" cy="-2" r="6" fill="${blink ? '#ff3b5c' : '#7a2a2a'}"/>` +
    `<g transform="translate(0,-4)"><ellipse cx="-14" cy="0" rx="6" ry="9" fill="#17151f"/><ellipse cx="14" cy="0" rx="6" ry="9" fill="#17151f"/></g><path d="M-34,-24 Q0,-58 34,-24 Z" fill="#ffc93c"/><rect x="-36" y="-30" width="72" height="9" rx="4" fill="#f2a200"/><circle cx="0" cy="-58" r="6" fill="#ffdf73"/></g>`;
  return { world: `<rect x="-400" y="-300" width="2100" height="1300" fill="#8f86a8"/>` + [0,1,2,3,4,5,6,7,8].map(i => `<rect x="${-400 + i * 260 + (t * 40) % 260}" y="-300" width="120" height="1300" fill="#9b92b3"/>`).join('') + a + `<rect x="-400" y="560" width="2100" height="500" fill="#3b3a5c" opacity=".08"/>` };
}
// ---------- y–zm: the last night (bathroom) ----------
function nightPose(t) {
  const reach = t >= at('zb') - .2;
  const h = HH(t, 470, { hands: [reach ? mix(DOWN[0], [-27, -62], ioc(seg(t, at('zb') - .2, at('zb') + .4))) : DOWN[0], t < at('z') ? BEANIE_HAND(t) : DOWN[1]], mood: t >= at('zc') ? (t >= at('zj') ? 'shock' : 'worried') : (t >= at('z') ? 'happy' : 'normal'), look: 1, dy: 0, beanieTilt: lerp(-10, 0, ioc(seg(t, at('y') + .5, at('y') + 1.2))) });
  if (t >= at('zj')) h.hands = [[-27, -62], DOWN[1]];
  const up = ioc(seg(t, at('zd') - .4, at('zd') + .2));
  const n = t >= at('zh') + DUR.zh * .6 ? 2 : 3;
  const r = R(t, h, { hands: [t < at('zc') ? (t < at('z') ? DOWN[0] : DOWN[0]) : DOWN[0], t < at('z') ? BEANIE_HAND(t) : mix(DOWN[1], [22, -80], up)], hold: up > .6 ? FINGR(n) : '', mood: t >= at('z') && t < at('zc') ? 'frown' : 'normal', look: -1, beanieTilt: h.beanieTilt });
  return [h, r];
}
function sh_lastNight(t, lt) { const [h, r] = nightPose(t); return { world: bath(t, h, r, { dark: .42, switchOn: true }), screen: pacer(t, at('y') - .2, 'SATURDAY', 23, 4, 23, 5, 3) }; }
function sh_night(t, lt) { const [h, r] = nightPose(t); return { world: bath(t, h, r, { dark: .42 + .1 * Math.sin(t * 6.3) * Math.sin(t * 2.1), switchOn: true }) }; }
function sh_flip32(t, lt) {
  const [h, r] = nightPose(t);
  const p = `<rect width="${W}" height="720" fill="#14121c" opacity=".3"/>` + cardSparkles(t, at('zf')) + [0, .35].map(o => { const q = ((t - at('zf')) / .7 + o) % 1; return `<circle cx="950" cy="330" r="${60 + q * 420}" fill="#ff7a3d" fill-opacity="${.22 * (1 - q)}" stroke="#ff7a3d" stroke-width="${18 * (1 - q)}" stroke-opacity="${.8 * (1 - q)}"/>`; }).join('') + `<g transform="translate(830,${250 + Math.sin(t * 3) * 22}) rotate(${Math.sin(t * 2.2) * 5}) scale(${pop(t, at('zf') + .3, .3)})">${tag('IT: 3', 0, 0, '#ff7a3d', 50)}</g>` + label(650 + Math.sin(t * 4) * 18, 266, '←', 60, 700, '#fff') + `<g transform="translate(460,${250 + Math.sin(t * 3 + 2) * 22}) rotate(${Math.sin(t * 2.2 + 1) * 5}) scale(${pop(t, at('zf') + DUR.zf * .6, .3)})">${tag('YOU: 2 ?', 0, 0, '#9fd3ff', 50)}</g>`;
  return { world: bath(t, h, r, { dark: .45, switchOn: true }), screen: p };
}
function sh_fade(t, lt) { const [h, r] = nightPose(t); const f = seg(t, at('zm') + DUR.zm * .4, at('zm') + DUR.zm + .9); return { world: bath(t, h, r, { dark: .5, switchOn: true }), screen: `<rect width="${W}" height="720" fill="#000" opacity="${f}"/>` }; }
function sh_end(t, lt) { const r = endScreen(t, TL.marks.end); r.screen = (r.screen || '') + `<rect width="${W}" height="720" fill="#000" opacity="${1 - seg(t, TL.marks.end, TL.marks.end + .6)}"/>`; return r; }

// ---------- timeline ----------
MUS('groove', 'tender');
S(sh_carry, { cam: [C(1.05, 400, 370), C(1.2, 520, 360)] }); Wt(.15); L('a', .15);
S(sh_byDoor, { cam: [C(1.05, 760, 360), C(1.2, 820, 350)] }); X('thud', .2, { gain: .4 }); L('b', .15);
S(sh_sit, { cam: [C(1.2, 690, 360), C(1.35, 690, 350)] }); L('c', .2);
S(sh_ask, { cam: [CF(470, 1.9, 300, HEADY + SITY), CF(470, 2.1, 300, HEADY + SITY)] }); L('d', .15);
S(sh_sit, { cam: [CF(RX, 1.9), CF(RX, 2.2)] }); L('e', .15);
S(sh_flipIt, { cam: [C(1.2, 690, 360), C(1.25, 690, 360)] }); X('whoosh', .1, { gain: .4 }); L('f', .1);
S(sh_sit, { cam: [CF(470, 2.0, 300, HEADY + SITY), CF(470, 2.2, 300, HEADY + SITY)] }); L('g', .15);
S(sh_sit, { cam: [C(1.2, 690, 360), C(1.4, 690, 350)] }); X('ding', .3, { gain: .4 }); L('h', .3);
S(sh_rules, { cam: [C(1.1, 760, 350), C(1.25, 860, 330)] }); L('i', .1); X('pop', .2); L('j', .15); X('pop', .2); L('k', .15); X('pop', .3); L('l', .4);
MUS('busy', 'tender');
S(sh_kitchen, { cam: [C(1.05, 560, 360), C(1.2, 520, 360)] }); L('m', .15);
{ const t0 = TL.cur; S(sh_toaster, { cam: [C(2.2, 415, 380), C(2.6, 415, 380)] }); X('whoosh', DUR.n * .45, { gain: .6 }); L('n', .15); TL.shots.push({ a: t0 + DUR.n * .75, f: sh_toaster, cam: [C(1.4, 520, 380), C(1.55, 540, 370)] }); }
S(sh_yank, { cam: [C(1.1, 560, 360), C(1.2, 560, 360)] }); X('cardpop', 0, { gain: .5 }); L('o', .15);
S(sh_hotPart, { cam: [C(1.3, 700, 330), C(1.45, 720, 320)] }); L('p', .15);
S(sh_mitt, { cam: [C(1.4, 560, 380), C(1.6, 560, 380)] }); X('pop', .3); L('q', .1);
S(sh_eat, { cam: [C(1.2, 640, 360), C(1.35, 640, 350)] }); X('chewing', .3); L('r', .3);
MUS('groove', 'tender');
S(sh_notPerfect, { cam: [CF(470, 1.9), CF(470, 2.1)] }); L('s', .1);
S(sh_rps, { cam: [C(1.0, 640, 360), C(1.15, 660, 350)] }); X('tap', DUR.t * .3); X('tap', DUR.t * .52); X('tap', DUR.t * .74); X('whistlefall', DUR.t * .9, { gain: .5 }); L('t', .2);
S(sh_onlyYou, { cam: [CF(470, 2.0), CF(470, 2.2)] }); L('u', .25);
S(sh_dinner, { cam: [C(1.1, 690, 360), C(1.25, 690, 350)] }); L('v', .1); L('w', .2);
S(sh_alarm, { cam: [C(.85, 520, 380), C(1.5, 760, 300)] }); X('ding', 2.5, { gain: .4 }); L('x', .4);
MUS('soft', 'tense');
S(sh_lastNight, { cam: [C(1.05, 690, 350), C(1.25, 690, 340)] }); L('y', .15);
{ const t0 = TL.cur; S(sh_night, { cam: [C(1.2, 640, 340), C(1.5, 760, 320)] }); L('z', .1); TL.shots.push({ a: TL.cur, f: sh_night, cam: [CF(470, 1.8), CF(470, 2.2)] }); L('za', .25); }
S(sh_night, { cam: [CF(470, 1.9), CF(470, 2.1)] }); X('lightswitch', .3, { gain: .5 }); L('zb', .1);
S(sh_night, { cam: [CF(RX, 1.7), CF(RX, 2.2)] }); L('zc', .1); { TL.shots.push({ a: TL.cur, f: sh_night, cam: [CF(930, 2.2, 280), CF(950, 2.8, 280)] }); } L('zd', .2);
S(sh_night, { cam: [C(1.3, 640, 330), C(1.5, 600, 330)] }); L('ze', .2);
S(sh_flip32, { cam: [C(1.0, 600, 360), C(1.4, 780, 330)] }); X('cardpop', .3, { gain: .5 }); L('zf', .15);
S(sh_night, { cam: [CF(470, 2.2), CF(470, 2.4)] }); L('zg', .2);
S(sh_night, { cam: [CF(930, 2.6, 280), CF(950, 3.0, 280)] }); X('drone', 0, { gain: .7 }); L('zh', .1); X('tick', .0); L('zi', .35);
S(sh_night, { cam: [CF(470, 2.4), CF(470, 2.6)] }); L('zj', .2);
S(sh_night, { cam: [C(1.2, 690, 330), C(1.35, 760, 320)] }); L('zk', .2);
S(sh_night, { cam: [CF(940, 2.6, 280), CF(950, 2.9, 280)] }); X('tick', .2); L('zl', .3);
S(sh_fade, { cam: [C(1.25, 690, 330), C(1.6, 600, 320)] }); L('zm', 1.0);
MUS('stop', 'tense');
// the series end card (claude/片尾源码.md, WhatIf_endcard) is appended after this chapter when assembling — no end screen here
END(0);
