// EP6 ch01 — MONDAY: job interview at Glosscorp. The interviewer's first line is a lie and you HEAR it (title promise, ~4.5 s);
// then your own answer rings too (~20 s). Plan to tell only the truth fails at once; the one true answer is silent (faint halo, not
// counted). Lobby employee lies; outside, six lies in fifteen minutes. Flash-forwards: Wednesday party noise, Thursday bus halo,
// next Monday a crack at your quiet desk.
// RULE: anything spanning several shots is timed off a line (at(k) / DUR) — never the shot-local `lt`.
CH.drift = 10;
const YX = 420, IX = 860, HYs = headY(SEAT), MYs = mouthY(SEAT);
const YM = [YX + 92, MYs - 14], IM = [IX - 92, MYs - 14];       // beside the mouths, clear of the face (where a lie cracks the air)
const TA = () => at('a') + DUR.a;                             // first lie (big)
const T_TRUTH = () => at('n') + DUR.n * .98;

// ---------- you, seated ----------
function youSeat(t, o = {}) {
  let p = { dy: SEAT, look: 1, mood: 'normal', lookY: 0 };
  const sinceA = t - TA();
  if (sinceA > 0 && sinceA < 1.4) { p.mood = 'shock'; p.rot = -4 * Math.max(0, 1 - sinceA); }
  else if (t > TA() && t < at('d')) { p.mood = 'worried'; p.look = .4; }
  if (t > at('d') - .1 && t < at('f')) { p.mood = 'normal'; p.look = 1; }
  if (t >= at('e') + DUR.e * .97 && t < at('h')) {             // your own lie: hands fly to your mouth
    const k = ioc(seg(t, at('e') + DUR.e * .97, at('e') + DUR.e + .25));
    p.hands = [mix([-19, -35], [-7, -75], k), mix([19, -35], [7, -74], k)]; p.mood = 'shock'; p.look = .3; p.mouth = false; p.top = true;
  }
  if (t > at('h') - .1 && t < at('j')) { p.mood = 'squint'; p.look = 1; p.lookY = -.2; p.dy = SEAT - 4 * Math.abs(Math.sin((t - at('h')) * 3)) * seg(t, at('h'), at('h') + .5) * (1 - seg(t, at('h') + 1.6, at('h') + 2)); }
  if (t > at('j') - .05 && t < at('k')) { p.mood = 'normal'; p.look = 1; }
  if (t >= at('j') + DUR.j * .97 && t < at('l')) {             // facepalm
    const k = ioc(seg(t, at('j') + DUR.j * .97, at('j') + DUR.j + .4));
    p.hands = [[-19, -35], mix([19, -35], [9, -86], k)]; p.mood = 'closed'; p.mouth = 'frown'; p.top = true;
  }
  if (t > at('l') - .1 && t < at('n')) { p.mood = 'worried'; p.look = 1; }
  if (t > at('n') - .05 && t < at('o')) { p.mood = 'worried'; p.look = .8; p.lookY = -.6; if (t > at('n') + DUR.n * .3) { p.lookY = 0; p.look = 1; } }
  if (t > at('o') - .05 && t < at('p')) {                     // nothing rings: look around, then sweat
    const q = (t - at('o')) / DUR.o; p.mood = 'shock'; p.look = q < .3 ? Math.sin(q * 30) * 1.2 : 1; p.lookY = 0;
    if (q > .6) { p.mood = 'worried'; p.sweat = true; }
  }
  if (t > at('p') - .05) { p.mood = 'normal'; p.look = 1; }
  const TP = at('p') + DUR.p;
  if (t > TP && t - TP < 1.2) { p.mood = 'shock'; p.rot = -9 * Math.max(0, 1 - (t - TP) / 1.2); }
  return hero(t, YX, Object.assign(p, o));
}
function intvSeat(t) {
  const o = {};
  if (t > at('g') - .1 && t < at('h')) o.hands = [[-14, -40], [Math.sin(t * 22) * 3 + 2, -40]];     // typing, not listening
  if (t > at('l') - .3 && t < at('m') + .2) { o.hands = [[-22, -54], [8, -56]]; o.lookY = .5; }        // holding your résumé (upside down)
  if (t > at('o') + DUR.o * .25 && t < at('o') + DUR.o * .75) {                                   // the blink: smile frozen
    const q = (t - at('o') - DUR.o * .25) / (DUR.o * .5); o.mood = (q < .12 || (q > .45 && q < .57)) ? 'closed' : 'normal'; o.mouth = 'flat';
  }
  if (t > at('p') - .05 && t < at('p') + DUR.p + 1.5) o.hands = [[-19, -35], [40, -46]];          // hand out to shake
  return interviewer(t, IX, o);
}
function heldResume(t) {
  if (t < at('l') - .3 || t > at('m') + .2) return '';
  return resume(IX - 52, HYs + 82, 1.25, -8, true);
}
// teeth glint on the interviewer's smile
function glint(t, t0) { const k = t - t0; if (k < 0 || k > .6) return ''; const s = Math.sin(k / .6 * Math.PI) * 1.4; return `<path transform="translate(${IX - 4},${MYs + 2}) rotate(${k * 200}) scale(${s})" d="M0,-9 Q1.5,-1.5 9,0 Q1.5,1.5 0,9 Q-1.5,1.5 -9,0 Q-1.5,-1.5 0,-9Z" fill="#fff" stroke="#ffd23f" stroke-width="1"/>`; }

function roomWorld(t, z = 1) {
  const sh = lieShake(t);
  let w = `<g transform="translate(${sh[0] / z},${sh[1] / z})">` + meetingRoom(t) + chairBack(YX, '#3a4366') + chairBack(IX, '#2f3550');
  const yp = youSeat(t);
  w += person(yp, t) + (yp.top ? handsOver(yp) : '') + person(intvSeat(t), t);
  w += tableFront(t) + (t < at('l') - .3 ? resume(700, TBL.y - 4, .8, 90) : '') + heldResume(t);
  w += glint(t, at('c') + DUR.c * .55) + glint(t, at('d') - .4);
  w += lieWorld(t, z) + '</g>';
  return w;
}
const sh_room = (t, lt, sh) => ({ world: roomWorld(t, sh.cam ? sh.cam[0].z : 1), screen: lieScreen(t) + pacer(t, .2, 'MONDAY', 10, 0, 10, 1, 3.4) });
const sh_r = (t, lt, sh) => ({ world: roomWorld(t, sh.cam ? sh.cam[0].z : 1), screen: lieScreen(t) });

// ---------- lobby: you walk out past a tired employee on the phone ----------
const EMX = 900;
function lobbyWorld(t) {
  const k = seg(t, at('q') - .6, at('q') + DUR.q + .9);
  const yx = lerp(260, 640, k);
  let w = lobby(t);
  const emp = Object.assign({ x: EMX, y: GROUND, h: 282, look: -.6, mood: 'happy', arms: 'phone', talk: talking('employee', t), _who: 'employee', sweat: true }, EMPL);
  w += person(emp, t) + eyeBags(emp);
  w += person(hero(t, yx, { walk: k < 1 ? t * 9 : null, look: 1, mood: t > at('q') + DUR.q * .97 ? 'worried' : 'normal' }), t);
  return w + lieWorld(t, 1.6);
}
const sh_lobby = (t, lt, sh) => ({ world: lobbyWorld(t), screen: lieScreen(t) });

// ---------- outside ----------
function streetWorld(t) {
  let w = streetGloss(t);
  const q = (t - at('r')) / DUR.r;
  const p = hero(t, 640, { look: 0, mood: q > .8 ? 'worried' : 'closed', hands: [[-20 + Math.sin(t * 9) * 2, -86], [20 - Math.sin(t * 9) * 2, -86]], mouth: q > .8 ? 'wavy' : 'frown' });
  // a few passers-by for motion
  for (let i = 0; i < 3; i++) { const x = ((i * 520 + t * 70) % 1900) - 300; w += person(Object.assign({ x, y: GROUND + 40, h: 250, walk: t * 8 + i, look: 1, mood: 'normal', _who: 'p' + i }, [KYLE, MOM, FRIEND][i]), t); }
  return w + person(p, t) + handsOver(p);
}
const sh_street = (t, lt, sh) => ({ world: streetWorld(t), screen: lieScreen(t) });

// ---------- flash-forwards (fake lie marks: they are NOT counted) ----------
const FB = {};
function sh_party(t) {
  const t0 = FB.s;
  let w = party() + partyGuests(t);
  { const hp = hero(t, 640, { dy: 60, sq: [1.08, .88], mood: 'closed', mouth: 'teeth', hands: [[-21, -96], [21, -96]] }); w += person(hp, t) + handsOver(hp); }
  for (let i = 0; i < 12; i++) { const ts = t0 + .1 + i * .13; w += lieMark({ t: ts, kind: i % 3 ? 'small' : 'kind', x: 120 + rnd(i + 3) * 1040, y: 260 + rnd(i + 8) * 200, i: 90 + i, s: 1.3 }, t, 1); }
  const fake = { t: t0 + .9, kind: 'big', i: 77, full: true };
  return { world: w, screen: specks(t) + bigCracks(fake, t) + flashFX(t, t0) + flashTag(t, t0, 'WEDNESDAY') };
}
const GRANNY = Object.assign({}, MOM, { hairC: '#d9d9e3', apron: false, shirt: '#b98bd6', shirt2: '#9a6fbb', shoe: '#7a5236' });
function sh_bus(t) {
  const t0 = FB.t, q = { t: t0 + .7, x: 640, y: 300, i: 0, s: 1.4 };
  let w = busBG(t);
  w += person(Object.assign({ x: 560, y: GROUND, h: 270, look: 1, mood: 'happy', hands: [[-19, -35], [40, -60]] }, GRANNY), t);
  w += person(Object.assign({ x: 690, y: GROUND, h: 170, look: -1, mood: 'happy' }, KYLE), t);
  w += halo(q, t);
  const c = seg(t, t0 + .7, t0 + 1.6);
  return { world: w, screen: specks(t, 1 - c) + flashFX(t, t0) + flashTag(t, t0, 'THURSDAY', '#ffffff') };
}
function sh_desk(t) {
  const t0 = FB.u;
  let w = studio(t) + person(hero(t, 760, { dy: SEAT, look: 1, mood: 'normal', lookY: -.2, mouth: 'smile' }), t) + studioDesk(t);
  const k = t - (t0 + 1.4); let crack = '';
  if (k > 0) { const d = crackPath(5, -4, 330, 300, .15, .7, 7, ioc(clamp(k / .3))); crack = `<path d="${d}" stroke="#3b3f52" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="${d}" stroke="#c9cfdc" stroke-width="2.4" fill="none" stroke-linejoin="round"/>`; }
  return { world: w, screen: specks(t, .6) + crack + flashFX(t, t0) + flashTag(t, t0, 'NEXT MONDAY') };
}

// ---------- timeline ----------
MUS('soft', 'track:pretending');
S(sh_room, { cam: [C(1.0, 640, 380), C(1.06, 640, 384)] }); Wt(.3); L('a', .75);
TL.shots.push({ a: at('a') + DUR.a * .45, f: sh_r, cam: [CF(IX, 1.9, 300, HYs), CF(IX - 20, 2.0, 300, HYs)] });
LIE('big', 'a', 1.0, 0, 0);
TL.shots.push({ a: TA() + .05, f: sh_r, cam: [CF(YX, 2.3, 290, HYs), CF(YX, 2.45, 290, HYs)] });
// b: you, then through the glass (the sleeper, the coffee drip), then you again
S(sh_r, { cam: [CF(YX, 2.45, 290, HYs), CF(YX + 10, 2.55, 290, HYs)] }); L('b', .3);
TL.shots.push({ a: at('b') + DUR.b * .33, f: sh_r, cam: [C(1.8, 190, 360), C(1.8, 1060, 360)] });
TL.shots.push({ a: at('b') + DUR.b * .76, f: sh_r, cam: [CF(YX, 2.2, 290, HYs), CF(YX, 2.4, 290, HYs)] });
X('snore', at('b') + DUR.b * .4 - TL.cur, { amp: .06 });
S(sh_r, { cam: [CF(IX, 2.4, 290, HYs), CF(IX, 2.6, 290, HYs)] }); L('c', .3);
X('clink', at('c') + DUR.c * .55 - TL.cur, { amp: .12 });
S(sh_r, { cam: [C(1.45, 700, 400), C(1.55, 690, 400)] }); L('d', .25);
S(sh_r, { cam: [CF(YX, 2.3, 290, HYs), CF(YX, 2.5, 290, HYs)] }); L('e', .5);
LIE('small', 'e', .97, YM[0], YM[1]);
S(sh_r, { cam: [CF(YX, 3.1, 285, HYs), CF(YX, 3.3, 285, HYs)] }); L('f', .35);
S(sh_r, { cam: [C(1.05, 640, 380), C(1.15, 660, 385)] }); X('typing', .3, { amp: .1 }); L('g', .35);
S(sh_r, { cam: [CF(YX, 2.0, 290, HYs), CF(YX, 2.2, 290, HYs)] }); L('h', .35);
TL.shots.push({ a: at('h') + DUR.h * .52, f: sh_r, cam: [C(1.5, 560, 400), C(1.6, 540, 400)] });
S(sh_r, { cam: [CF(IX, 2.2, 290, HYs), CF(IX, 2.35, 290, HYs)] }); L('i', .25);
S(sh_r, { cam: [CF(YX, 2.3, 290, HYs), CF(YX, 2.45, 290, HYs)] }); L('j', .5);
LIE('small', 'j', .97, YM[0], YM[1]);
S(sh_r, { cam: [CF(YX, 2.7, 290, HYs), CF(YX, 2.9, 290, HYs)] }); X('pat', .15, { amp: .2 }); L('k', .3);
S(sh_r, { cam: [CF(IX - 30, 1.9, 300, HYs), CF(IX - 30, 2.05, 300, HYs)] }); X('scrape', -.3, { amp: .08 }); L('l', .5);
LIE('small', 'l', .97, IM[0], IM[1]);
S(sh_r, { cam: [C(1.4, 660, 400), C(1.5, 680, 400)] }); L('m', .4);
S(sh_r, { cam: [CF(YX, 2.4, 290, HYs), CF(YX, 2.6, 290, HYs)] }); L('n', .5);
TRUTH('n', .98, YM[0], YM[1], { s: .7, a: .55, amp: .14, hold: 1.0 });
S(sh_r, { cam: [CF(YX, 2.0, 290, HYs), CF(YX, 2.1, 290, HYs)] }); L('o', .35);
TL.shots.push({ a: at('o') + DUR.o * .25, f: sh_r, cam: [CF(IX, 2.6, 290, HYs), CF(IX, 2.75, 290, HYs)] });
TL.shots.push({ a: at('o') + DUR.o * .72, f: sh_r, cam: [CF(YX, 2.4, 290, HYs), CF(YX, 2.55, 290, HYs)] });
S(sh_r, { cam: [C(1.2, 640, 390), C(1.3, 640, 395)] }); L('p', .85);
LIE('big', 'p', 1.0, 0, 0);
TL.shots.push({ a: at('p') + DUR.p + .05, f: sh_r, cam: [CF(YX, 2.0, 290, HYs), CF(YX, 2.2, 290, HYs)] });
// lobby
S(sh_lobby, { cam: [C(1.25, 640, 390), C(1.35, 700, 395)] }); X('doorbell', .05, { amp: .12 }); Wt(.5); L('q', .6);
LIE('small', 'q', .97, EMX - 92, mouthY(0) - 14);
// outside
S(sh_street, { cam: [C(1.0, 640, 360), C(1.08, 640, 368)] }); X('whoosh', 0, { amp: .2 }); L('r', .5);
TL.shots.push({ a: at('r') + DUR.r * .42, f: sh_street, cam: [camOn(640, GROUND, 290, .62), camOn(640, GROUND, 290, .7)] });
TL.shots.push({ a: at('r') + DUR.r * .78, f: sh_street, cam: [CF(640, 2.4, 290, headY(0)), CF(640, 2.6, 290, headY(0))] });
// flash-forwards
MUS('break', 'track:pretending');
FB.s = M('s'); S(sh_party, { cam: [C(1.05, 640, 370), C(1.2, 640, 380)] }); X('whoosh', 0, { amp: .5 }); X('cheer', .1, { amp: .14, d: 2 });
for (let i = 0; i < 6; i++) X(i % 3 ? 'lie_small' : 'lie_kind', .1 + i * .26, { amp: .22 }); X('lie_big', .9, { amp: .4 }); Wt(.15); L('s', .4);
FB.t = M('t'); S(sh_bus, { cam: [C(1.15, 620, 360), C(1.25, 630, 360)] }); X('whoosh', 0, { amp: .5 }); X('quiet_in', .7, { amp: .3 }); Wt(.15); L('t', .45);
MUS('stop', 'track:pretending');
FB.u = M('u'); S(sh_desk, { cam: [C(1.6, 800, 360), C(1.75, 790, 360)] }); X('whoosh', 0, { amp: .45 }); X('lie_small', 1.4, { amp: .28 }); Wt(.15); L('u', 1.0);
// the room hum under the whole chapter, dropping out at the one true answer
TL.sfx.push(['roomtone', 0, { amp: .045, d: T_TRUTH() }]);
TL.sfx.push(['roomtone', T_TRUTH() + 1.6, { amp: .045, d: at('s') - T_TRUTH() - 1.6 }]);
splitLong(4.5, 3.2, s => s.f !== sh_party && s.f !== sh_bus && s.f !== sh_desk, 'push');
TL.shots.sort((p, q) => p.a - q.a);
CH.fadeIn = .4; CH.fadeOut = .8;
END(.2);
