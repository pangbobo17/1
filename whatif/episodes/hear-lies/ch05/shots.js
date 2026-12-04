// EP6 ch05 — FRIDAY: Glosscorp calls with the offer (true: silence 10), then three lies (31-33, the badge flips back each time, the last
// is the loudest of the film), you say no (silence 11, from you), the fear afterwards, the smug email (written words don't ring),
// Rosa calls (12-15), you call Mom about the sweater (16, 17). Ending lines land on the viewer.
// RULE: multi-shot timing off at(k)/DUR, never `lt`.
CH.drift = 10;
BASE.lies = 30; BASE.sil = 9; BASE.flip = -1; BASE.pacerEnd = 3.9;
const AT = (k, f) => at(k) + DUR[k] * f;
const scr = (t, o) => lieScreen(t, o);
const YX = 600;

// ---------- home: you on the couch in Mom's sweater ----------
function youCouch(t) {
  let o = Object.assign({ look: .4, mood: 'normal', arms: 'phone', dy: SEAT }, SWEATER);
  if (t > at('d') && t < at('j')) o.mood = t < at('g') ? 'worried' : 'normal';
  if (t > AT('f', .97) && t < at('g')) { o.mood = 'shock'; o.rot = -5 * Math.max(0, 1 - (t - AT('f', .97)) / 1.2); }
  if (t > at('i') && t < AT('i', .55)) { o.mood = 'happy'; o.mouth = 'vA'; }                  // almost: "I accept"
  if (t > AT('i', .55) && t < at('j')) { o.mood = 'normal'; o.mouth = 'flat'; }
  if (t > at('k') && t < at('o')) { o.mood = t > at('l') ? 'worried' : 'normal'; if (t > at('l')) o.dy = SEAT + Math.sin(t * 40) * 1.2; }
  if (t > at('n') && t < at('o')) { o.mood = 'squint'; o.mouth = 'smirk'; }
  if (t > at('o') - .3) { o.mood = 'happy'; }
  if (t > at('u') && t < at('v')) { o.arms = 'up'; o.mood = 'happy'; o.dy = SEAT - Math.abs(Math.sin((t - at('u')) * 7)) * 30; }
  if (t > at('w') && t < at('y')) { o.mood = 'happy'; o.hands = [[-8 + Math.sin(t * 25) * 3, -66], [9, -66]]; }
  if (t > at('x')) { o.mood = 'happy'; o.mouth = t < at('x') + 2 ? 'laugh' : undefined; }
  return hero(t, YX, o);
}
function homeW(t, o = {}) {
  let w = homeRoom(t, { tv: false });
  const p = youCouch(t);
  w += person(p, t) + knit(p) + (p.hands && t > at('w') ? handsOver(p) : '');
  w += `<rect x="430" y="${GROUND + SEAT - 92}" width="360" height="${92 - SEAT + 2}" rx="22" fill="#7986cb"/><rect x="440" y="${GROUND + SEAT - 92}" width="340" height="14" rx="7" fill="#fff" opacity=".15"/>`;
  if (o.think) w += thought(t, AT('i', .1), AT('i', .55), YX + 210, 230, 230, 120, label(-40, 18, '$$$', 50, 700, '#2ecc71') + `<path d="M30,-30 l14,18 l-8,10 l16,20" stroke="#ff3b5c" stroke-width="4" fill="none"/>`, { tailTo: [-110, 80] });
  return w + lieWorld(t, 1.6);
}
const sh_home = (t, lt, sh) => ({ world: homeW(t), screen: scr(t) + pacer(t, .2, 'FRIDAY', 14, 0, 14, 1, 3.4) + insets(t) });
const sh_h = (t, lt, sh) => ({ world: homeW(t, { think: true }), screen: scr(t) + insets(t) });
function insets(t) {
  return callInset(t, at('b') - .4, AT('f', 1) + 1.4, 'INTERVIEWER', { bg: '#cfe9ff', p: { mood: 'happy', h: 520, look: -.4 } }) +
    callInset(t, at('o') - .4, AT('t', 1) + .6, 'ROSA', { bg: '#f6e7cf' }) +
    callInset(t, at('w') - .4, AT('x', 1) + .8, 'MOM', { bg: '#ffe7cc' });
}
// the email (close-up of your phone)
function mailW(t) {
  const k = seg(t, at('n') + .3, at('n') + .9);
  const inner = `<rect x="-118" y="-246" width="236" height="60" fill="#3d5a80"/>${label(0, -206, 'Mail', 22, 700, '#fff')}` +
    `<g opacity="${k}"><rect x="-104" y="-170" width="208" height="150" rx="14" fill="#f4f7fb" stroke="#c8d0dc" stroke-width="2"/>${label(-90, -140, 'GLOSSCORP', 16, 700, '#ff4fa0', 'start')}${label(-90, -110, 'We totally respect', 16, 600, '#1b1a2a', 'start')}${label(-90, -88, 'your decision! :)', 16, 600, '#1b1a2a', 'start')}${label(-90, -60, '(Our loss!!!)', 13, 500, '#6d6880', 'start')}</g>`;
  return `<rect x="-600" y="-400" width="2600" height="1500" fill="#f3e3c8"/>` + phone(640, 400, 1.15, inner, { rot: -4 }) + `<circle cx="540" cy="560" r="40" fill="#1b1a2a" opacity=".85"/>`;
}
const sh_mail = (t, lt, sh) => ({ world: mailW(t), screen: scr(t) });
// ending: through the window, the street is full of small halos
function outroW(t) {
  let w = street(t);
  const pp = [[150, 'MOM'], [380, 'GUEST 2'], [620, 'FRIEND'], [860, 'DEREK'], [1100, 'PASSERBY']];
  pp.forEach(([x0, n], i) => { const x = x0 + Math.sin(t * .4 + i) * 40; w += person(Object.assign({}, NPC[n], { x, y: GROUND + 30, h: 250, look: i % 2 ? -1 : 1, talk: true, _who: 'ow' + i, mood: 'happy', mouth: Math.floor(t * 4 + i) % 3 ? undefined : 'vA', walk: t * 6 + i }), t); });
  for (let i = 0; i < 6; i++) w += halo({ t: at('y') + .4 + i * 1.6, x: 150 + i * 200, y: headY(30) + 20, s: .7, a: .8, i }, t);
  return w;
}
const sh_outro = (t, lt, sh) => ({ world: outroW(t), screen: scr(t, { specks: .4 }) });
// z: three quick reminders — the draft, the tuna, the kid
const sh_rem = (t, lt, sh) => {
  const q = (t - at('z')) / DUR.z;
  let w;
  if (q < .45) { w = studio(t) + npc('ROSA', t, 700, { look: -1, hands: [[-34, -56], [19, -35]], holdL: draftSheet(0, 0, .8) }) + npc('COWORKER', t, 480, { look: 1, mood: 'worried' }); }
  else if (q < .7) { w = deli(t) + npc('WORKER', t, 760, { look: -1, mouth: 'flat' }) + deliCase(760); }
  else { w = street(t) + npc('MOM', t, 560, { look: 1 }) + npc('KID', t, 720, { h: 165, look: -1, mood: 'worried', hands: [[-19, -40], [19, -40]] }); }
  return { world: w + halo({ t: sh.a + .3, x: 640, y: 330, s: 1.2, a: .7, i: 0 }, t), screen: scr(t, { specks: .4 }) };
};

// ---------- timeline ----------
MUS('soft', 'track:tension');
S(sh_home, { cam: [C(1.05, 640, 370), C(1.12, 640, 372)] }); X('ring', .3, { amp: .2 }); Wt(.8); L('a', .3);
S(sh_h, { cam: [CF(YX, 2.0, 290, headY(SEAT)), CF(YX, 2.1, 290, headY(SEAT))] }); L('b', .5);
TRUTH('b', .98, 1100 - 150, 190, { count: true, s: .7, scrHalo: true });
S(sh_h, { cam: [CF(YX, 2.3, 290, headY(SEAT)), CF(YX, 2.45, 290, headY(SEAT))] }); L('c', .35);
MUS('groove', 'track:tension');
S(sh_h, { cam: [C(1.5, YX + 60, 370), C(1.6, YX + 60, 372)] }); L('d', .7);
LIE('big', 'd', 1.0, 0, 0);
S(sh_h, { cam: [CF(YX, 2.2, 290, headY(SEAT)), CF(YX, 2.3, 290, headY(SEAT))] }); L('e', .55);
LIE('small', 'e', .97, YX + 92, mouthY(SEAT) - 14);
S(sh_h, { cam: [C(1.3, YX + 80, 370), C(1.4, YX + 80, 372)] }); L('f', 1.0);
LIE('big', 'f', 1.0, 0, 0, { full: true });
MUS('soft', 'track:tension');
S(sh_h, { cam: [CF(YX, 2.3, 290, headY(SEAT)), CF(YX, 2.45, 290, headY(SEAT))] }); L('g', .3);
S(sh_h, { cam: [C(1.4, YX + 40, 370), C(1.5, YX + 40, 372)] }); L('h', .3);
S(sh_h, { cam: [C(1.35, YX + 120, 340), C(1.45, YX + 120, 342)] }); L('i', .4);
MUS('stop', 'track:tension');
S(sh_h, { cam: [CF(YX, 2.4, 290, headY(SEAT)), CF(YX, 2.55, 290, headY(SEAT))] }); L('j', .6);
TRUTH('j', .98, YX + 92, mouthY(SEAT) - 14, { count: true, s: 1.3, amp: .3, hold: 2.4 });
MUS('soft', 'track:startagain');
S(sh_h, { cam: [C(1.6, YX, 360), C(1.7, YX, 362)] }); L('k', .4);
S(sh_h, { cam: [C(1.15, 640, 370), C(1.25, 640, 372)] }); L('l', .3);
S(sh_h, { cam: [CF(YX, 2.2, 290, headY(SEAT)), CF(YX, 2.35, 290, headY(SEAT))] }); L('m', .4);
S(sh_mail, { cam: [C(1.4, 640, 330), C(1.6, 640, 320)] }); X('ding', .5, { amp: .15 }); L('n', .5);
S(sh_h, { cam: [C(1.3, YX + 100, 370), C(1.4, YX + 100, 372)] }); X('ring', -.4, { amp: .16 }); L('o', .45);
TRUTH('o', .98, 1100 - 150, 190, { count: true, s: .7, scrHalo: true });
L('p', .45);
TRUTH('p', .98, 1100 - 150, 190, { count: true, s: .7, scrHalo: true });
S(sh_h, { cam: [CF(YX, 2.1, 290, headY(SEAT)), CF(YX, 2.25, 290, headY(SEAT))] }); L('q', .3);
S(sh_h, { cam: [C(1.4, YX + 100, 370), C(1.5, YX + 100, 372)] }); L('r', .45);
TRUTH('r', .98, 1100 - 150, 190, { count: true, s: .7, scrHalo: true });
S(sh_h, { cam: [CF(YX, 2.2, 290, headY(SEAT)), CF(YX, 2.35, 290, headY(SEAT))] }); L('s', .3);
S(sh_h, { cam: [C(1.4, YX + 100, 370), C(1.5, YX + 100, 372)] }); L('t', .45);
TRUTH('t', .98, 1100 - 150, 190, { count: true, s: .7, scrHalo: true });
S(sh_h, { cam: [C(1.1, 640, 370), C(1.2, 640, 372)] }); X('cheer', .3, { amp: .08, d: 1.2 }); L('u', .4);
S(sh_h, { cam: [CF(YX, 2.0, 290, headY(SEAT)), CF(YX, 2.15, 290, headY(SEAT))] }); X('ring', 0, { amp: .14 }); L('v', .4);
S(sh_h, { cam: [C(1.4, YX + 100, 370), C(1.5, YX + 100, 372)] }); L('w', .45);
TRUTH('w', .98, YX + 92, mouthY(SEAT) - 14, { count: true, s: 1 });
L('x', .6);
TRUTH('x', .98, 1100 - 150, 190, { count: true, s: .7, scrHalo: true });
S(sh_outro, { cam: [C(1.2, 640, 380), C(1.0, 640, 360)] }); L('y', .3);
S(sh_rem, { cam: [C(1.2, 640, 370), C(1.3, 640, 372)] }); L('z', .3);
TL.shots.push({ a: AT('z', .45), f: sh_rem, cam: [C(1.3, 760, 380), C(1.4, 760, 380)] });
TL.shots.push({ a: AT('z', .7), f: sh_rem, cam: [C(1.3, 640, 380), C(1.4, 640, 380)] });
S(sh_outro, { cam: [C(1.0, 640, 360), C(1.1, 640, 360)] }); L('aa', .8);
// halos for phone-call truths sit next to the call inset (screen space)
for (const q of TRUTHS) if (q.scrHalo) { q.scr = true; }
TL.sfx.push(['roomtone', 0, { amp: .04, d: at('j') }]);
splitLong(4.5, 3.2, s => s.f !== sh_rem, 'push');
TL.shots.sort((p, q) => p.a - q.a);
CH.fadeIn = .3; CH.fadeOut = .6;
END(.2);
