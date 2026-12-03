// EP2 ch03 — WEDNESDAY: going out (bus window, café window, elevator mirror) → you start hiding. Sync bar stays at 0.
SYNCV = t => 0;
CH.overlay = t => syncCorner(t);
const SIT = 46;                                   // seated: body pushed down, legs hidden by the seat
const wob = (t, k0, d, f = 4.2, a = 1) => t >= k0 && t < k0 + d ? Math.sin((t - k0) * f) * a : 0;

// ---------- a b c: leaving home ----------
function sh_out(t, lt) {
  const x = lerp(200, 520, ioc(seg(t, at('a'), at('a') + 2.2)));
  const h = HH(t, x, { walk: t * 8, mood: 'squint', look: 1 });
  return { world: street(t) + person(h, t), screen: pacer(t, at('a') - .2, 'WEDNESDAY', 7, 48, 7, 49, 3) };
}
function sh_walkTalk(t, lt) {
  const x = lerp(300, 760, seg(t, at('b'), at('b') + DUR.b));
  const h = HH(t, x, { walk: t * 8, mood: 'worried', look: .6 });
  const th = thought(t, at('b') + .6, at('b') + DUR.b - .2, x + 220, 220, 300, 150, label(0, -8, 'old glass?', 30, 700, '#1b1a2a') + label(0, 32, 'weird light?', 30, 700, '#1b1a2a'), { tailTo: [-160, 90] });
  return { world: street(t) + person(h, t) + th };
}
// shop window close: you walk right, your reflection walks LEFT
const SHOP = { x: 360, y: 230, w: 560, h: 330 };
function shopWindow(t, inner) { const c = SHOP; return `<rect x="${c.x - 20}" y="${c.y - 60}" width="${c.w + 40}" height="${c.h + 80}" fill="#ef8f7a"/>${label(c.x + c.w / 2, c.y - 20, 'BAKERY', 34, 700, '#fff')}<clipPath id="shop"><rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}"/></clipPath><rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" fill="#bfe3f0"/><g clip-path="url(#shop)">${inner}<path d="M${c.x + 40},${c.y + 20} l90,0 l-90,90Z" fill="#fff" opacity=".35"/></g><rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" fill="none" stroke="#d9705c" stroke-width="14"/>`; }
function sh_notMirrors(t, lt) {
  const k = seg(t, at('c') - .4, at('c') + DUR.c + .4), x = lerp(380, 860, k);
  const h = HH(t, x, { walk: t * 8, mood: 'normal', look: 1 });
  const r = Object.assign({}, h, { x: lerp(860, 420, k), y: GROUND - 40, walk: -t * 8, look: -1, flip: true });   // it walks the other way
  return { world: `<rect x="-400" y="-300" width="2100" height="1300" fill="#efe5d6"/><rect x="-400" y="600" width="2100" height="400" fill="#cfc2ae"/>` + shopWindow(t, `<g opacity=".7">${person(r, t)}</g>`) + person(h, t) };
}
// ---------- d–h: bus ----------
function busWorld(t, o = {}) {
  const smile = t > at('d') + DUR.d * .72 && t < at('i');
  const nod = smile ? Math.max(0, Math.sin((t - at('d') - DUR.d * .72) * 8)) : 0;
  const h = HH(t, 380, { mood: smile ? 'happy' : 'normal', look: 1, dy: SIT + nod * 3, lookY: nod });
  const ladyX = o.ladyX != null ? o.ladyX : 880, ladyWalk = o.ladyWalk;
  const look = t >= at('f') && t < at('h') + .3 ? -1 : (t >= at('h') ? 1 : -1);
  const lady = char('lady', t, ladyX, 62, { flip: true, look: t >= at('f') && t < at('g') + DUR.g ? 1 : look, mood: t >= at('f') ? 'squint' : 'happy', dy: ladyWalk ? 0 : SIT, walk: ladyWalk });
  // your reflection in the dark window behind her: frown + head shake while you smile + nod
  const shk = smile ? wob(t, at("e"), DUR.e + 1.5, 4.2, 1.1) : 0;
  const refl = person(Object.assign({}, h, { x: 1110, y: GROUND - 70, flip: false, mood: t > at('e') - .5 && t < at('i') ? 'frown' : h.mood, look: shk || -1, rot: shk * 4, dy: 0, lookY: 0 }), t);
  const win = `<clipPath id="bwin"><rect x="960" y="156" width="420" height="240"/></clipPath><g clip-path="url(#bwin)" opacity=".55">${refl}</g>`;
  return busBG(t) + win + person(h, t) + busSeat(380) + (ladyWalk ? '' : '') + lady + (ladyWalk ? '' : busSeat(880));
}
function sh_bus(t, lt) { return { world: busWorld(t) }; }
function sh_busWin(t, lt) { return { world: busWorld(t) + say(t, 'g', 760, 250, { tail: 'right' }) }; }
function sh_ladyLeaves(t, lt) { const x = lerp(880, 1500, ioc(seg(t, at('h') + .1, at('h') + 1.4))); return { world: busWorld(t, { ladyX: x, ladyWalk: t * 9 }) }; }
// ---------- i–p: café ----------
function cafeWorld(t, o = {}) {
  const up = t >= at('k') && t < at('o') + DUR.o;
  const nod = t >= at('o') ? Math.max(0, Math.sin((t - at('o')) * 9)) : 0, shk = t >= at('o') ? Math.sin((t - at('o')) * 9) : 0;
  const h = HH(t, 470, { look: 1, hands: [DOWN[0], up ? [26, -66] : DOWN[1]], hold: up ? THUMB(true) : '', mood: t >= at('n') ? 'shock' : 'happy', dy: nod * 4, lookY: nod });
  const r = Object.assign({}, h, { x: 190, y: GROUND - 30, flip: false, hold: up ? THUMB(false) : '', mood: t >= at('l') ? 'frown' : h.mood, look: shk * 1.1, rot: shk * 4, dy: 0, lookY: 0 });
  const bLook = t >= at('l') + .3 && t < at('n') ? -1.4 : -1;
  const cupX = t >= at('p') ? lerp(720, 960, ioc(seg(t, at('p') + .1, at('p') + .7))) : (t >= at('i') + .8 ? 720 : lerp(960, 720, ioc(seg(t, at('i') + .2, at('i') + .8))));
  const cup = `<path d="M${cupX - 20},${405} L${cupX + 20},${405} L${cupX + 15},${428} L${cupX - 15},${428}Z" fill="#fff"/><rect x="${cupX - 22}" y="397" width="44" height="10" rx="4" fill="#ff7a3d"/>`;
  const bar = char('barista', t, 980, 63, { dy: -45, flip: true, look: bLook, mood: t >= at('m') ? 'worried' : 'happy' });
  return cafe(t) + cafeWindow(t, person(r, t)) + bar + cafeCounter + cup + person(h, t);
}
function sh_cafe(t, lt) { return { world: cafeWorld(t) + say(t, 'j', 880, 230, { tail: 'right' }) + say(t, 'm', 880, 230, { tail: 'right' }) + say(t, 'n', 520, 230, { tail: 'left' }) }; }
// ---------- q–v: the city is covered in glass + FACT ----------
function sh_city(t, lt) {
  const x = lerp(250, 900, seg(t, at('q'), at('q') + DUR.q + 1));
  const h = HH(t, x, { walk: t * 8, mood: 'worried', look: 1, lookY: .4 });
  return { world: street(t) + person(h, t) };
}
function glassPanel(t, kind) { // quick montage frames: each one shows your reflection doing the opposite (frowning at you)
  const h = Object.assign({}, HERO, { x: 640, y: 560, h: 300, mood: 'frown', look: 0 });
  const frames = { win: ['#ef8f7a', 'WINDOW'], door: ['#8ec5e8', 'DOOR'], car: ['#ff6b6b', 'CAR DOOR'], phone: ['#1b1a2a', 'PHONE'] };
  const [col, txt] = frames[kind];
  return `<rect x="-400" y="-300" width="2100" height="1300" fill="${col}"/><rect x="380" y="110" width="520" height="500" rx="${kind === 'phone' ? 60 : kind === 'car' ? 120 : 10}" fill="#9fc9d9"/><g opacity=".75">${person(h, t)}</g><path d="M420,140 l110,0 l-110,110Z" fill="#fff" opacity=".35"/>` + tag(txt, 640, 590, '#fff', 34);
}
const sh_g1 = t => ({ world: glassPanel(t, 'win') }), sh_g2 = t => ({ world: glassPanel(t, 'door') }), sh_g3 = t => ({ world: glassPanel(t, 'car') }), sh_g4 = t => ({ world: glassPanel(t, 'phone') });
function sh_oneGuy(t, lt) { const h = HH(t, 640, { mood: 'squint', look: 0, hands: [DOWN[0], [24, -96 + Math.sin(t * 14) * 3]] }); return { world: street(t) + person(h, t) }; }
function sh_fact(t, lt) { const h = HH(t, 640, REST({ mood: 'squint', look: 0 })); return { world: street(t) + person(h, t), blur: true, screen: factBig(t, at('t') - .1, { big: '1835', lines: ['German chemist Justus von Liebig found a way', 'to coat glass with silver. Mirrors got much easier to make.'], src: 'Encyclopaedia Britannica, "Silvering"' }) }; }
function sh_factStrip(t, lt) { const h = HH(t, 640, REST({ mood: 'squint', look: 0 })); return { world: street(t) + person(h, t), screen: tag('1835 · JUSTUS VON LIEBIG · SILVER ON GLASS', 640, 600, '#ffd23f', 28) }; }
function sh_justus(t, lt) { const h = HH(t, 640, { mood: 'squint', look: 0, hands: [DOWN[0], [26, -66]], hold: THUMB(true) }); return { world: street(t) + person(h, t) }; }
// ---------- w–zd: elevator ----------
function elevWorld(t) {
  const bossIn = t >= at('x') - .2, bx = bossIn ? lerp(-150, 620, ioc(seg(t, at('x') - .2, at('x') + 1.1))) : -400;
  const leave = t >= at('zd') + .4, bx2 = leave ? lerp(620, 1500, ioc(seg(t, at('zd') + .4, at('zd') + 1.4))) : bx;
  const shy = t >= at('z') && t < at('zd') + .6;
  const h = HH(t, 400, { look: shy ? .2 : (t >= at('x') ? 1 : .6), lookY: shy ? 1.3 : 0, mood: shy ? 'happy' : (t >= at('zb') ? 'shock' : 'normal') });
  const roll = t >= at('za') + .3 && t < at('zd') + .6 ? (t - at('za') - .3) * 1.6 : null;      // slow eye roll: up, around
  const r = R(t, h, { x: RX, look: roll != null ? Math.sin(roll) * 1.2 : -1, lookY: roll != null ? -1.4 - .2 * Math.cos(roll) : 0, mood: roll != null ? 'squint' : h.mood });
  const bossLook = t >= at('zb') && t < at('zd') + .4 ? 1.4 : -1;
  const bossO = { flip: false, look: bossLook, mood: t >= at('zb') ? 'squint' : 'happy', walk: (t < at('x') + 1.1 && bossIn) || leave ? t * 9 : null };
  const bossRefl = bossIn && bx2 < 1100 ? person(Object.assign({}, STY.boss, { x: 1370 - bx2, y: GROUND, h: 64 * PX_PER_IN, flip: true, look: -bossLook, mood: bossO.mood, walk: bossO.walk }), t) : '';
  let w = elevatorBG(t) + elevatorMirror(person(r, t) + bossRefl);
  w += person(h, t) + (bossIn ? char('boss', t, bx2, 64, bossO) : '');
  return w;
}
function sh_elev(t, lt) { return { world: elevWorld(t) + say(t, 'y', 760, 200, { tail: 'right' }) + say(t, 'zc', 760, 200, { tail: 'right' }), screen: pacer(t, at('w') - .2, 'WEDNESDAY', 9, 1, 9, 2, 3) }; }
// ---------- ze–zm: hiding ----------
function sh_hideFace(t, lt) { const h = HH(t, 640, REST({ mood: 'worried', hands: [[-14, -88], [14, -88]] })); return { world: street(t) + `<rect x="-400" y="-300" width="2100" height="1300" fill="#000" opacity=".1"/>` + person(h, t) }; }
function sh_stairs(t, lt) {
  const k = seg(t, at('zf'), at('zf') + DUR.zf + .6), x = lerp(200, 900, k), y = lerp(780, 380, k);
  const h = hero(t, x, { y, walk: t * 10, mood: 'worried', sweat: true, look: 1 });
  const fl = 1 + Math.floor(k * 8.99);
  return { world: stairsBG(t) + person(h, t), screen: tag('FLOOR ' + fl, 1080, 640, '#ffd23f', 34) };
}
function sh_feet(t, lt) { const x = lerp(250, 950, seg(t, at('zg') - .2, at('zg') + DUR.zg + .5)); const h = HH(t, x, { walk: t * 8, mood: 'worried', look: .3, lookY: 1.4 }); return { world: street(t) + person(h, t) }; }
function sh_phoneDown(t, lt) {
  const k = ioc(seg(t, at('zh') + .4, at('zh') + 1.2));
  const ph = `<g transform="translate(${640 + Math.sin(t * 2) * 10},470) scale(${2.2}) rotate(${lerp(-10, 0, k) + Math.sin(t * 1.7) * 3})"><rect x="-38" y="-62" width="76" height="124" rx="12" fill="${k > .5 ? '#2b2f45' : '#1b1a2a'}"/>${k < .5 ? `<rect x="-32" y="-56" width="64" height="112" rx="8" fill="#0c0c14"/><g opacity=".35">${person(Object.assign({}, HERO, { x: 0, y: 40, h: 80, mood: 'frown', look: 0 }), t)}</g>` : `<rect x="-14" y="-50" width="28" height="18" rx="6" fill="#3a3f5c"/>`}</g>`;
  return { world: office(t) + `<rect x="-400" y="430" width="2100" height="600" fill="#c49a6c"/>` + ph };
}
function sh_brick(t, lt) {
  const bite = Math.max(0, Math.sin((t - at('zi')) * 3));
  const h = HH(t, 560, { hands: [DOWN[0], [10, -74 - bite * 4]], hold: SANDWICH, mood: 'worried', look: 1, dy: 34 });
  return { world: brickBG() + bench(560) + person(h, t) };
}
function sh_towel(t, lt) {
  const k = ioc(seg(t, at('zj') + .6, at('zj') + 1.5));
  const h = HH(t, 470, { hands: [[-30, lerp(-110, -70, k)], [30, lerp(-110, -70, k)]], mood: 'squint', look: 1 });
  const r = R(t, h, { mood: 'normal' });
  const towel = `<g transform="translate(${MIR.x + MIR.w / 2},${lerp(MIR.y - 420, MIR.y - 20, k)})"><path d="M-185,0 L185,0 L195,${MIR.h + 40} Q100,${MIR.h + 70} 0,${MIR.h + 40} Q-100,${MIR.h + 70} -195,${MIR.h + 40}Z" fill="#ff8fab"/><rect x="-185" y="${MIR.h - 10}" width="370" height="14" fill="#fff" opacity=".6"/></g>`;
  return { world: bath(t, h, r, { dark: .45, extra: towel }), screen: pacer(t, at('zj') - .2, 'WEDNESDAY', 22, 50, 22, 51, 3) };
}
function sh_bed(t, lt) {
  const h = Object.assign({}, HERO, { x: 640, y: 520, h: HPX, rot: -90, mood: 'closed', look: 0 });
  return { world: bedroomNight(t) + `<rect x="300" y="470" width="700" height="130" rx="20" fill="#5b7fb5"/>` + person(h, t) + `<rect x="420" y="430" width="560" height="120" rx="30" fill="#7fa6e0"/>`, screen: thought(t, at('zk') + .2, at('zl') + DUR.zl, 880, 200, 220, 120, label(0, 10, 'Z z z', 34, 700, '#1b1a2a')) };
}
function sh_towelDawn(t, lt) {
  const twitch = t > at('zm') + DUR.zm * .3 ? Math.sin((t - at('zm')) * 30) * 2 * (1 - seg(t, at('zm') + DUR.zm * .6 + .3, at('zm') + DUR.zm + .5)) : 0;
  const towel = `<g transform="translate(${MIR.x + MIR.w / 2 + twitch},${MIR.y - 20})"><path d="M-185,0 L185,0 L195,${MIR.h + 40} Q100,${MIR.h + 70} 0,${MIR.h + 40} Q-100,${MIR.h + 70} -195,${MIR.h + 40}Z" fill="#ff8fab"/></g>`;
  return { world: bath(t, null, null, { dark: .55 + .12 * Math.sin(t * 7) * Math.sin(t * 2.3), extra: towel }) };
}

// ---------- timeline ----------
MUS('groove', 'mischief');
S(sh_out, { cam: [C(1.2, 380, 400), C(1.35, 450, 390)] }); Wt(.15); L('a', .2);
S(sh_walkTalk, { cam: [C(1.05, 560, 380), C(1.2, 700, 370)] }); L('b', .15);
S(sh_notMirrors, { cam: [C(1.15, 640, 400), C(1.35, 640, 390)] }); X('stinger', .2); L('c', .5);
S(sh_bus, { cam: [C(1.0, 640, 380), C(1.15, 600, 380)] }); X('whoosh', 0, { gain: .3 }); L('d', .2);
S(sh_bus, { cam: [C(1.35, 1000, 330), C(1.6, 1060, 320)] }); L('e', .2);
S(sh_bus, { cam: [CF(880, 2.0, 300, HEADY + SIT), CF(880, 2.2, 300, HEADY + SIT)] }); L('f', .15);
S(sh_busWin, { cam: [C(1.2, 760, 350), C(1.35, 760, 340)] }); L('g', .2);
S(sh_ladyLeaves, { cam: [C(1.05, 700, 370), C(1.15, 760, 370)] }); X('whoosh', .2, { gain: .4 }); L('h', .4);
S(sh_cafe, { cam: [C(1.05, 640, 370), C(1.2, 660, 360)] }); X('ding', 0, { gain: .4 }); L('i', .15); L('j', .2);
S(sh_cafe, { cam: [CF(470, 1.9), CF(470, 2.1)] }); L('k', .1);
S(sh_cafe, { cam: [C(1.6, 200, 340), C(1.8, 210, 330)] }); X('whistlefall', .3, { gain: .6 }); L('l', .2);
S(sh_cafe, { cam: [C(1.3, 760, 340), C(1.45, 760, 330)] }); L('m', .1); L('n', .2);
S(sh_cafe, { cam: [C(1.1, 420, 360), C(1.3, 360, 350)] }); L('o', .15);
S(sh_cafe, { cam: [C(1.4, 860, 380), C(1.6, 900, 380)] }); X('whoosh', .2, { gain: .4 }); L('p', .4);
S(sh_city, { cam: [C(1.0, 640, 360), C(1.15, 760, 350)] }); L('q', .1);
{ const t0 = TL.cur; S(sh_g1, { cam: [C(1, 640, 360), C(1.1, 640, 360)] }); X('whoosh', 0, { gain: .3 }); L('r', .15);
  const d = DUR.r / 4; TL.shots.push({ a: t0 + d, f: sh_g2, cam: [C(1.05, 640, 360), C(1.15, 640, 360)] }); TL.shots.push({ a: t0 + 2 * d, f: sh_g3, cam: [C(1.1, 640, 360), C(1.2, 640, 360)] }); TL.shots.push({ a: t0 + 3 * d, f: sh_g4, cam: [C(1.15, 640, 360), C(1.25, 640, 360)] }); }
S(sh_oneGuy, { cam: [CF(640, 1.8), CF(640, 2.1)] }); L('s', .1);
{ const t0 = TL.cur; S(sh_fact, { cam: [C(1.0, 640, 360), C(1.05, 640, 360)] }); X('cardpop', -.1); L('t', .15); TL.shots.push({ a: t0 + 3.4, f: sh_factStrip, cam: [CF(640, 1.6), CF(640, 1.9)] }); }
S(sh_justus, { cam: [CF(640, 1.7), CF(640, 1.95)] }); L('u', .1); L('v', .4);
MUS('break', 'mischief');
S(sh_elev, { cam: [C(1.0, 640, 360), C(1.15, 620, 350)] }); X('ding', .3); L('w', .1); L('x', .1);
S(sh_elev, { cam: [C(1.25, 560, 320), C(1.4, 560, 310)] }); L('y', .15);
S(sh_elev, { cam: [CF(400, 2.0), CF(400, 2.2)] }); L('z', .1);
S(sh_elev, { cam: [CF(RX, 1.9), CF(RX, 2.3)] }); X('whistlefall', 1.0, { gain: .5 }); L('za', .2);
S(sh_elev, { cam: [C(1.3, 640, 330), C(1.45, 680, 320)] }); L('zb', .1); L('zc', .2);
S(sh_elev, { cam: [C(1.0, 640, 360), C(1.1, 700, 360)] }); X('ding', .1); X('whoosh', .5, { gain: .5 }); L('zd', .3);
MUS('groove', 'mischief');
S(sh_hideFace, { cam: [CF(640, 2.0), CF(640, 2.3)] }); L('ze', .1);
S(sh_stairs, { cam: [C(.9, 560, 420), C(1.0, 760, 360)] }); L('zf', .2);
S(sh_feet, { cam: [C(1.2, 500, 400), C(1.35, 700, 400)] }); L('zg', .15);
S(sh_phoneDown, { cam: [C(1.1, 600, 420), C(1.7, 660, 450)] }); X('thud', 1.1, { gain: .4 }); L('zh', .15);
S(sh_brick, { cam: [C(1.25, 600, 380), C(1.45, 620, 370)] }); X('chewing', .6); L('zi', .3);
MUS('soft', 'tense');
S(sh_towel, { cam: [C(1.05, 690, 360), C(1.25, 760, 340)] }); X('whoosh', .6, { gain: .5 }); L('zj', .2);
S(sh_bed, { cam: [C(1.2, 660, 400), C(1.35, 680, 390)] }); X('clockticks', 0, { gain: .6 }); L('zk', .1); L('zl', .3);
S(sh_towelDawn, { cam: [C(1.0, 760, 380), C(1.9, 885, 340)] }); X('drone', 0, { gain: .6 }); L('zm', .9);
MUS('stop', 'tense'); MUS('stop', 'mischief');
END(.3);
