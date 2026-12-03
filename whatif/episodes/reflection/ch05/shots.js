// EP2 ch05 — FRIDAY: the warning. Night, rain, crosswalk, glass bus shelter. Sync bar steady at +1.0.
SYNCV = t => 1;
CH.overlay = t => syncCorner(t);
const HX = 520;                                       // you at the kerb
const lungeK = t => ioc(seg(t, at('g') + .3, at('g') + .8)) * (1 - ioc(seg(t, at('o') + 2.0, at('o') + 3.0)));
const jumpK = t => ioc(seg(t, at('n') + .05, at('n') + .45));
const stillK = t => t >= at('s') - .3 && t < at('t') + .3;
const shiver = t => t >= at('t') + .6 && t < at('v') ? Math.sin(t * 55) * 5 : 0;

function heroAt(t, o = {}) {
  const j = jumpK(t), step = ioc(seg(t, at('f') + .2, at('f') + .9)) * (1 - j);
  const sh = shiver(t);
  return HH(t, HX - 40 * j + sh, Object.assign({ y: GROUND - 18 * j + 10 * step, dy: -Math.sin(Math.PI * clamp((t - at('n')) / .45)) * 40 * (t >= at('n') && t < at('n') + .45 ? 1 : 0), mood: j > 0 ? 'shock' : 'worried', look: 1, rot: step * 4 - j * 6 }, o));
}
function shelterWorld(t, o = {}) {
  const h = heroAt(t, o.h || {}), lk = lungeK(t), still = stillK(t);
  const r = Object.assign({}, h, { x: 840 - 30 * lk, y: GROUND, flip: false, look: -1, dy: -10 * lk, rot: -28 * lk, mood: lk > .5 ? 'shock' : (still ? 'normal' : 'worried'), hands: [mix(DOWN[0], [-26, -78], lk), mix(DOWN[1], [26, -78], lk)] });
  if (still) Object.assign(r, { rot: 0, dy: 0, x: 840, hands: DOWN, mood: 'normal' });
  let w = nightStreet(t, 1) + crossing() + trafficLight(1150, t >= at('e') + .3 && !(t >= at('o') - .5 && t < at('q')));
  w += `<clipPath id="shel"><rect x="${SHEL.x}" y="${SHEL.y}" width="${SHEL.w}" height="${SHEL.h}"/></clipPath><rect x="${SHEL.x}" y="${SHEL.y}" width="${SHEL.w}" height="${SHEL.h}" fill="#6fa8ff" opacity=".22"/><g clip-path="url(#shel)" opacity=".6">${person(r, t)}</g>`;
  w += `<rect x="${SHEL.x - 8}" y="${SHEL.y - 14}" width="${SHEL.w + 16}" height="16" rx="4" fill="#2b2f45"/><rect x="${SHEL.x - 8}" y="${SHEL.y}" width="8" height="${SHEL.h}" fill="#2b2f45"/><rect x="${SHEL.x + SHEL.w}" y="${SHEL.y}" width="8" height="${SHEL.h}" fill="#2b2f45"/><path d="M${SHEL.x + 30},${SHEL.y + 20} l60,0 l-60,60Z" fill="#fff" opacity=".18"/>` + label(SHEL.x + SHEL.w / 2, SHEL.y - 26, 'BUS', 22, 700, '#ffd23f');
  w += person(h, t);
  if (o.extra) w += o.extra;
  return w;
}
// ---------- a b c ----------
function sh_rainWalk(t, lt) { const x = lerp(250, 560, seg(t, at('a'), at('a') + DUR.a)); const h = HH(t, x, { walk: t * 7, mood: 'worried', look: 1 }); return { world: nightStreet(t, 1) + person(h, t), screen: pacer(t, at('a') - .2, 'FRIDAY', 18, 40, 18, 41, 3) }; }
function sh_weather(t, lt) { // you glance at a glass door like a weather app
  const h = HH(t, 470, { mood: 'squint', look: 1, hands: [DOWN[0], [10, -70]], hold: PHONE_H });
  const r = R(t, h, { mood: 'normal' });
  return { world: office(t) + mirrorBack() + mirrorFront(floorStrip + person(r, t)) + person(h, t), screen: tag('FORECAST: CHECK THE GLASS', 640, 96, '#9fd3ff', 32) };
}
function sh_small(t, lt) { // it frowns → you smile a second later; it sits → you stand a second later
  const b = at('c') + DUR.c * .5;
  const itFrown = t >= at('c') + .2 && t < b, youSmile = t >= at('c') + 1.2 && t < b + .4;
  const itSit = t >= b + .1, youStand = t >= b + 1.1;
  const h = HH(t, 470, { mood: youSmile ? 'happy' : 'normal', dy: (t >= b - .3 && !youStand) ? 34 : 0, look: 1 });
  const r = R(t, h, { mood: itFrown ? 'frown' : 'normal', dy: itSit ? 34 : 0 });
  return { world: office(t) + bench(470) + mirrorBack() + mirrorFront(floorStrip + person(r, t)) + person(h, t) };
}
// ---------- d–n: crosswalk ----------
function sh_cross(t, lt) { return { world: shelterWorld(t) }; }
function sh_light(t, lt) {
  const g = t >= at('e') + .3;
  const man = `<g transform="translate(640,330) scale(3)"><rect x="-40" y="-50" width="80" height="100" rx="10" fill="#1b1a2a"/>${g ? `<g fill="#2ecc71"><circle cx="0" cy="-26" r="7"/><path d="M-3,-17 h8 l6,18 l-5,2 l-4,-10 l-4,24 h-6 l3,-24 l-6,8 l-4,-3z"/></g>` : `<g fill="#ff3b5c"><circle cx="0" cy="-26" r="7"/><rect x="-6" y="-17" width="12" height="34" rx="4"/></g>`}</g>`;
  return { world: nightStreet(t, 1) + man };
}
function sh_dive(t, lt) { return { world: shelterWorld(t) }; }
function sh_think(t, lt) {
  const h = heroAt(t, { mood: 'shock' });
  const k1 = pop(t, at('h') + .2, .3), k2 = pop(t, at('h') + DUR.h * .6, .3);
  return { world: shelterWorld(t), screen: `<g transform="translate(330,120) scale(${k1})">${tag('YOU: STEP', 0, 0, '#9fd3ff', 34)}</g><g transform="translate(950,120) scale(${k2})">${tag('IT: DIVE', 0, 0, '#ff7a3d', 40)}</g>` };
}
function sh_flip(t, lt) {
  const t0 = at('i'), r = 180 * ioc(seg(t, at('j') + .3, at('j') + 1.1));
  const p = `<rect width="${W}" height="720" fill="#14121c" opacity=".5"/>` + cardSparkles(t, t0) + `<g transform="translate(640,${300 + Math.sin(t * 2.2) * 14}) scale(${pop(t, t0, .35) * (1 + .05 * Math.sin(t * 3))}) rotate(${r + Math.sin(t * 1.4) * 4})"><path d="M-160,0 H120 M120,0 l-46,-40 M120,0 l-46,40" stroke="#ff7a3d" stroke-width="26" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` + label(640, 470, t > at('j') + 1.1 ? 'BACKWARD + HARD' : 'FORWARD + HARD', 46, 700, t > at('j') + 1.1 ? '#2ecc71' : '#fff');
  return { world: shelterWorld(t), blur: true, screen: p };
}
function sh_backHard(t, lt) { return { world: shelterWorld(t), screen: tag('BACKWARD + HARD', 640, 96, '#2ecc71', 40) }; }
function sh_lifeDepends(t, lt) { return { world: shelterWorld(t) }; }
function sh_jump(t, lt) { return { world: shelterWorld(t) }; }
// ---------- o–q: the scooter ----------
function scooterX(t) { return lerp(-500, 1900, seg(t, at('o') - .35, at('o') + .55)); }
function sh_scooter(t, lt) {
  const x = scooterX(t);
  const beam = `<ellipse cx="${x + 260}" cy="${690}" rx="260" ry="34" fill="#fff6c8" opacity=".0"/>`;
  const sc = scooter(x, 700, 1.4) + beam;
  let wind = ''; if (x > 200 && x < 1500) for (let i = 0; i < 8; i++) wind += `<path d="M${x - 200 - i * 40},${GROUND + 20 + i * 14} h-${120 + i * 20}" stroke="#fff" stroke-width="3" opacity=".4"/>`;
  return { world: shelterWorld(t, { extra: sc + wind }) };
}
function sh_replay(t, lt) { // slow-motion replay with a footprint where your foot was going to land
  const k = seg(t, at('o') + 2.0, at('o') + DUR.o - .2), x = lerp(-300, 1500, k);
  const foot = `<g transform="translate(${HX + 30},${684})"><ellipse rx="34" ry="14" fill="none" stroke="#ff3b5c" stroke-width="5" stroke-dasharray="8 6"/>${label(0, -26, 'YOUR FOOT', 18, 700, '#ff3b5c')}</g>`;
  return { world: shelterWorld(t, { extra: foot + scooter(x, 700, 1.4) }), screen: tag('REPLAY · SLOW-MO', 640, 96, '#fff', 30) + `<rect width="${W}" height="720" fill="#1d3a6b" opacity=".18"/>` };
}
function sh_hood(t, lt) {
  const f = Math.sin(t * 30) * (t < at('p') + 1.2 ? 6 : 1);
  let wind = ''; for (let i = 0; i < 7; i++) { const x = ((t * 1200 + i * 190) % 1500) - 200; wind += `<path d="M${x},${200 + i * 60} h160" stroke="#fff" stroke-width="4" opacity=".35"/>`; }
  return { world: shelterWorld(t, { h: { beanieTilt: f, mood: 'shock' } }) + wind };
}
function sh_gone(t, lt) { const k = seg(t, at('q'), at('q') + DUR.q + .3); const r = lerp(18, 3, k); return { world: nightStreet(t, 1) + crossing() + `<circle cx="${lerp(900, 1180, k)}" cy="${lerp(640, 560, k)}" r="${r}" fill="#ff3b5c"/><circle cx="${lerp(900, 1180, k)}" cy="${lerp(640, 560, k)}" r="${r * 3}" fill="#ff3b5c" opacity=".2"/>` }; }
function sh_heart(t, lt) {
  const beat = 1 + .25 * Math.max(0, Math.sin(t * 14));
  const h = heroAt(t, { mood: 'shock' });
  const hx = h.x, hy = GROUND - 18 - 48 * S29;
  return { world: shelterWorld(t) + `<g transform="translate(${hx},${hy}) scale(${beat})"><path d="M0,14 C-26,-6 -16,-26 0,-12 C16,-26 26,-6 0,14Z" fill="#ff3b5c" stroke="#fff" stroke-width="3"/></g>` };
}
function sh_still(t, lt) { return { world: shelterWorld(t) }; }
function sh_shake(t, lt) { return { world: shelterWorld(t) }; }
function sh_look(t, lt) { return { world: shelterWorld(t) }; }
// ---------- v w: flashbacks ----------
function sh_mon(t, lt) { const h = HH(t, 470, REST({ mood: 'happy' })); return { world: bath(t, h, R(t, h, { mood: 'frown' })), screen: tag('MONDAY', 200, 80) + `<rect width="${W}" height="720" fill="#e8d3a8" opacity=".25"/>` }; }
function sh_wed(t, lt) {
  const h = HH(t, 400, { look: .2, lookY: 1.3, mood: 'happy' }), roll = (t - at('v') - DUR.v * .5) * 1.6;
  const r = R(t, h, { look: Math.sin(roll) * 1.2, lookY: -1.4, mood: 'squint' });
  return { world: elevatorBG(t) + elevatorMirror(person(r, t)) + person(h, t), screen: tag('WEDNESDAY', 220, 80) + `<rect width="${W}" height="720" fill="#e8d3a8" opacity=".25"/>` };
}
function sh_ahead(t, lt) { return { world: shelterWorld(t), screen: syncBar(640, 140, 1.0, 1) }; }
// ---------- x–za: home ----------
function sh_walkHome(t, lt) {
  const x = lerp(150, 1000, seg(t, at('x'), at('y') + DUR.y + .3));
  const h = HH(t, x, { walk: t * 7, mood: 'normal', look: 1, lookY: -.2 });
  let wins = ''; for (const wx of [180, 560, 940]) { const r = Object.assign({}, h, { x: wx + (x - wx) * .0 + 60, y: 470, h: 150, flip: false, walk: -t * 7, look: -1 }); wins += `<rect x="${wx}" y="300" width="240" height="190" fill="#ffe7b0" opacity=".25"/><clipPath id="w${wx}"><rect x="${wx}" y="300" width="240" height="190"/></clipPath><g clip-path="url(#w${wx})" opacity=".5">${Math.abs(x - wx - 120) < 260 ? person(Object.assign(r, { x: wx + 120 + (x - wx - 120) * .5 }), t) : ''}</g>`; }
  return { world: nightStreet(t, 1) + wins + person(h, t) };
}
function sh_door(t, lt) { const h = HH(t, 470, REST({ mood: 'squint', look: 1 })); return { world: bath(t, h, R(t, h), { dark: .45 }) }; }
function sh_answer(t, lt) { // it starts a slow head shake before you ask anything
  const s = t >= at('za') + .5 ? Math.sin((t - at('za') - .5) * 3) : 0;
  const h = HH(t, 470, REST({ mood: 'normal' }));
  return { world: bath(t, h, R(t, h, { look: s * 1.1, rot: s * 4 }), { dark: .45 }) };
}

// ---------- timeline ----------
MUS('soft', 'tense');
S(sh_rainWalk, { cam: [C(1.1, 400, 400), C(1.25, 520, 390)] }); Wt(.2); X('wind', 0, { gain: .5 }); L('a', .2);
S(sh_weather, { cam: [C(1.1, 690, 360), C(1.25, 700, 350)] }); L('b', .15);
S(sh_small, { cam: [C(1.15, 690, 350), C(1.3, 690, 340)] }); L('c', .2);
MUS('break', 'tense');
S(sh_cross, { cam: [C(1.0, 680, 380), C(1.15, 700, 370)] }); L('d', .15);
S(sh_light, { cam: [C(1.0, 640, 360), C(1.15, 640, 350)] }); X('ding', .3, { gain: .4 }); L('e', .1);
S(sh_cross, { cam: [CF(HX, 1.5), CF(HX + 40, 2.1)] }); L('f', .1);
S(sh_dive, { cam: [C(1.4, 820, 360), C(1.7, 830, 350)] }); X('whoosh', .3, { gain: .7 }); X('stinger', .35); L('g', .2);
S(sh_think, { cam: [C(1.05, 680, 380), C(1.2, 680, 370)] }); L('h', .1);
{ const t0 = TL.cur; S(sh_flip, { cam: [C(1.0, 600, 380), C(1.2, 680, 350)] }); X('whoosh', DUR.i + .3, { gain: .5 }); L('i', .05); L('j', .2); TL.shots.push({ a: at('j') + 1.25, f: sh_backHard, cam: [CF(HX, 1.6), CF(HX, 2.0)] }); }
S(sh_lifeDepends, { cam: [CF(HX, 1.6), CF(HX, 2.4)] }); X('drone', 0, { gain: .5 }); L('k', .1);
MUS('stop', 'tense');
S(sh_lifeDepends, { cam: [CF(HX, 2.5), CF(HX, 2.6)] }); L('l', .2);
S(sh_jump, { cam: [C(1.2, 600, 380), C(1.3, 600, 380)] }); L('m', .05); X('thud', .3); L('n', .0);
S(sh_scooter, { cam: [C(1.0, 640, 400), C(1.06, 640, 400)] }); X('whoosh', -.2, { gain: 1.2 }); X('whoosh', .05, { gain: .8 });
{ const t0 = TL.cur; L('o', .2); TL.shots.push({ a: t0 + 2.0, f: sh_replay, cam: [C(1.05, 640, 480), C(1.2, 660, 490)] }); }
S(sh_hood, { cam: [CF(HX, 2.0, 300, HEADY - 18), CF(HX, 2.2, 300, HEADY - 18)] }); X('wind', 0, { gain: .6 }); L('p', .15);
S(sh_gone, { cam: [C(1.2, 1000, 520), C(1.5, 1100, 520)] }); L('q', .2);
MUS('soft', 'tender');
S(sh_heart, { cam: [CF(HX - 40, 1.8, 300, HEADY - 18), CF(HX - 40, 2.0, 300, HEADY - 18)] }); X('thud', .3, { gain: .5 }); X('thud', .7, { gain: .5 }); X('thud', 1.1, { gain: .5 }); L('r', .2);
S(sh_still, { cam: [C(1.5, 840, 380), C(1.7, 840, 370)] }); L('s', .2);
{ const t0 = TL.cur; S(sh_shake, { cam: [C(1.5, 840, 360), C(1.7, 840, 350)] }); L('t', .2); TL.shots.push({ a: t0 + DUR.t * .35, f: sh_shake, cam: [CF(HX - 40, 1.8, 300, HEADY - 18), CF(HX - 40, 2.3, 300, HEADY - 18)] }); }
S(sh_look, { cam: [C(1.1, 680, 380), C(1.35, 700, 360)] }); L('u', .2);
{ const t0 = TL.cur; S(sh_mon, { cam: [C(1.1, 690, 350), C(1.2, 690, 345)] }); X('whoosh', 0, { gain: .4 }); L('v', .2); TL.shots.push({ a: t0 + DUR.v * .5, f: sh_wed, cam: [C(1.2, 700, 330), C(1.3, 720, 320)] }); }
S(sh_ahead, { cam: [C(1.05, 680, 380), C(1.2, 700, 370)] }); L('w', .3);
MUS('groove', 'tender');
S(sh_walkHome, { cam: [C(1.0, 500, 380), C(1.15, 760, 370)] }); L('x', .1); L('y', .25);
S(sh_door, { cam: [C(1.2, 690, 340), C(1.4, 760, 330)] }); L('z', .15);
S(sh_answer, { cam: [CF(RX, 1.9), CF(RX, 2.3)] }); L('za', .9);
MUS('stop', 'tender');
END(.3);
