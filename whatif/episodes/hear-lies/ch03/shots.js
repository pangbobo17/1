// EP6 ch03 — WEDNESDAY: Maya's birthday party. Lies stack up (13-21), Derek tells most of them (FACT 5%), everyone talks at once
// (22-27, <=10 s, cut dead), the balcony: your own lies to yourself (28, 29), Maya comes out, you lie to her (30), she stays (faint quiet).
// RULE: multi-shot timing off at(k)/DUR, never `lt`.
CH.drift = 10;
BASE.lies = 12; BASE.pacerEnd = 3.9;
const AT = (k, f) => at(k) + DUR[k] * f;
const YX = 520, MX = 700, DX = 1010, G1 = 260, G2 = 380;    // you, Maya, Derek, two guests
const FS = [0, 0];
const scr = (t, o) => lieScreen(t, o) + derekTally(t);
function derekTally(t) {
  if (t < at('m') || t > at('u') || factUp(t)) return '';
  const d = LIES.filter(l => l.derek && l.t <= t).length;
  return `<g opacity="${pop(t, at('m'), .3)}">${derekRow(t, d, 4)}</g>`;
}

// ---------- the party ----------
function partyW(t, o = {}) {
  let w = bdayParty(t) + snackTable(DX - 20);
  const gift = t > AT('f', .5) && t < at('i') + 1;
  w += npc('GUEST', t, G1, { look: .6, mood: 'happy', hands: [[-19, -35], [22, -50]], hold: `<rect x="-5" y="-18" width="12" height="20" rx="3" fill="#ff7fb0"/>` });
  w += npc('GUEST 2', t, G2, { look: -.5, mood: 'happy' });
  const mood = t > AT('g', .95) && t < at('i') ? 'happy' : 'happy';
  w += npc('MAYA', t, MX, { look: t > at('a') && t < at('f') ? -1 : -.3, mood, hands: gift ? [[-26, -54], [26, -54]] : (t < at('c') && t > at('b') - .3 ? [[-40, -60], [-30, -45]] : undefined), hold: '' });
  if (gift) w += `<g transform="translate(${MX},${GROUND - 38 * 2.85}) scale(2.4)">${CATLAMP}</g>`;
  const dTalk = t > at('m') - .2 && t < at('r');
  w += npc('DEREK', t, DX, { look: -.8, mood: 'happy', arms: dTalk && Math.floor((t - at('m')) * 1.2) % 2 ? 'up' : undefined, hands: dTalk ? undefined : [[-19, -35], [26, -52]], hold: dTalk ? '' : `<circle r="5" fill="#f4a03c"/>` });
  // you
  let p = { look: 1, mood: 'normal' };
  if (t > at('b') - .3 && t < at('c')) p.hands = [[-34, -58], [-26, -46]];                                 // hug
  if (t > AT('e', .97) && t < at('g')) p.mood = 'worried';
  if (t > at('l') && t < at('u')) { p.look = 1; p.mood = t > at('m') ? 'squint' : 'normal'; }
  const cr = t > at('u') - .1;
  if (cr) { const k = seg(t, at('u'), at('u') + 4); p = { look: Math.sin(t * 9) * k, mood: k > .5 ? 'closed' : 'shock', mouth: k > .5 ? 'teeth' : undefined, dy: 50 * ioc(k), sq: [1 + .08 * k, 1 - .12 * k], hands: k > .2 ? [[-23, -84], [23, -84]] : undefined }; }
  const yp = hero(t, YX, p);
  w += person(yp, t) + (cr ? handsOver(yp) : '');
  if (t > at('r') - .2) w += fact6('f5', DX, 150, t, FS[0], FS[1], o.z || 1.6);
  return w + lieWorld(t, o.z || 1.3);
}
const sh_party = (t, lt, sh) => ({ world: partyW(t, { z: sh.cam ? sh.cam[0].z : 1 }), screen: scr(t) + pacer(t, .2, 'WEDNESDAY', 20, 0, 20, 1, 3.4) });
const sh_p = (t, lt, sh) => ({ world: partyW(t, { z: sh.cam ? sh.cam[0].z : 1 }), screen: scr(t) });

// ---------- balcony ----------
function balcW(t) {
  let w = balcony(t);
  const doorOpen = t > at('ac') - 1.2 && t < at('ac');
  w += `<rect x="40" y="200" width="260" height="${GROUND - 220}" fill="#2b2448"/><rect x="52" y="212" width="236" height="${GROUND - 240}" fill="${doorOpen ? '#ffcf87' : '#6b4f9a'}" opacity=".85"/>`;
  for (let i = 0; i < 3; i++) w += `<rect x="${60 + i * 76}" y="230" width="60" height="${GROUND - 270}" fill="${['#ff7fb0', '#4ecdc4', '#ffd23f'][(Math.floor(t * 2) + i) % 3]}" opacity=".18"/>`;   // party light through the glass
  const mayaIn = t > at('ac') - .8;
  let p = { look: .4, mood: 'sad', lookY: .5 };
  if (t > at('w') - .1 && t < at('y')) { p.mood = 'worried'; p.lookY = .6; }
  if (t > at('y') && t < at('ac')) { p.mood = 'sad'; p.lookY = -.2; }
  if (mayaIn) { p.look = -1; p.mood = t > AT('ad', .97) && t < at('ae') ? 'closed' : 'normal'; p.lookY = 0; }
  if (t > at('ae') + DUR.ae * .6) { p.mood = 'normal'; p.hands = [[-19, -35], [-26, -50]]; p.hold = ''; }
  const yp = hero(t, 760, p);
  w += person(yp, t);
  if (mayaIn) {
    const k = seg(t, at('ac') - .8, at('ac') + .6);
    const sit = t > at('ae') - .4;
    w += npc('MAYA', t, lerp(220, 560, k), { look: 1, mood: 'normal', walk: k < 1 ? t * 8 : null, hands: sit ? [[-19, -35], [30, -46]] : [[-19, -35], [26, -52]], hold: `<path d="M-8,0 l16,0 l-8,-12z" fill="#ffe0b5" stroke="#1b1a2a" stroke-width="1.5"/>` });
  }
  w += balconyRail();
  return w + lieWorld(t, 1.6);
}
const sh_balc = (t, lt, sh) => ({ world: balcW(t), screen: scr(t, { specks: .7 }) });

// ---------- timeline ----------
MUS('groove', 'track:groovy');
S(sh_party, { cam: [C(1.0, 640, 370), C(1.08, 640, 375)] }); X('cheer', .3, { amp: .1, d: 2.5 }); Wt(.4); L('a', .3);
S(sh_p, { cam: [C(1.9, (YX + MX) / 2, 360), C(2.0, (YX + MX) / 2, 362)] }); L('b', .5);
TRUTH('b', .98, MX - 92, mouthY(0) - 14, { s: .6, a: .5, amp: .1, hold: .8 });
S(sh_p, { cam: [CF(YX, 2.2, 290, headY(0)), CF(YX, 2.35, 290, headY(0))] }); L('c', .3);
S(sh_p, { cam: [CF(MX, 2.2, 290, headY(0)), CF(MX, 2.3, 290, headY(0))] }); L('d', .3);
S(sh_p, { cam: [CF(YX, 2.3, 290, headY(0)), CF(YX, 2.45, 290, headY(0))] }); L('e', .5);
LIE('small', 'e', .97, YX + 92, mouthY(0) - 14);
S(sh_p, { cam: [C(1.6, (YX + MX) / 2, 370), C(1.7, (YX + MX) / 2, 372)] }); L('f', .3);
S(sh_p, { cam: [C(2.0, MX, 330), C(2.15, MX, 330)] }); X('scrape', -.2, { amp: .1 }); L('g', .5);
LIE('kind', 'g', .97, MX - 92, mouthY(0) - 14);
S(sh_p, { cam: [C(1.5, MX - 40, 360), C(1.6, MX - 40, 362)] }); L('h', .35);
S(sh_p, { cam: [C(1.9, (G1 + G2) / 2, 350), C(2.0, (G1 + G2) / 2, 352)] }); L('i', .45);
LIE('small', 'i', .97, G1 + 92, mouthY(0) - 14);
L('j', .5);
LIE('small', 'j', .97, G2 - 92, mouthY(0) - 14);
S(sh_p, { cam: [C(1.05, 640, 370), C(1.12, 660, 372)] }); L('k', .35);
TL.shots.push({ a: AT('k', .45), f: sh_p, cam: [CF(YX, 2.0, 290, headY(0)), CF(YX + 20, 2.1, 290, headY(0))] });
TL.shots.push({ a: AT('k', .75), f: sh_p, cam: [C(1.5, (G1 + G2) / 2 + 80, 365), C(1.6, (G1 + G2) / 2 + 80, 365)] });
S(sh_p, { cam: [C(1.2, 760, 370), C(1.5, DX, 360)] }); L('l', .3);
['m', 'n', 'o', 'p', 'q'].forEach((k, i) => {
  S(sh_p, { cam: i % 2 ? [C(1.6, DX - 80, 360), C(1.7, DX - 80, 362)] : [CF(DX, 2.1, 290, headY(0)), CF(DX, 2.25, 290, headY(0))] });
  L(k, .45);
  LIE(k === 'o' ? 'big' : 'small', k, .97, DX - 92, mouthY(0) - 14, { derek: true });
});
S(sh_p, { cam: [C(1.6, DX - 40, 300), C(1.7, DX - 40, 300)] }); L('r', .35);
FS[0] = AT('r', .35); FS[1] = at('r') + DUR.r + .6; FACT_ON.push([FS[0], FS[1]]); X('cardpop', FS[0] - TL.cur, { amp: .25 });
S(sh_p, { cam: [C(1.2, 760, 370), C(1.3, 800, 372)] }); L('s', .3);
S(sh_p, { cam: [CF(DX, 2.0, 290, headY(0)), CF(DX, 2.15, 290, headY(0))] }); L('t', .35);
// everyone at once (<=10 s), then cut dead
MUS('busy', 'track:groovy');
S(sh_p, { cam: [C(1.0, 640, 370), C(1.5, YX, 420)], noPush: true }); L('u', .2);
X('crowd03', 0, { amp: .55 });
const NOISE = [[G1, .6, 'small'], [G2, 1.4, 'kind'], [DX, 2.2, 'small'], [MX, 3.1, 'small'], [G1, 3.9, 'small'], [DX, 4.8, 'small']];
NOISE.forEach(([x, dt, kind], i) => LIES.push({ t: at('u') + dt, kind, x: x + (i % 2 ? -92 : 92), y: mouthY(0) - 14 - i * 6, i: LIES.length, s: 1.2 }));
NOISE.forEach(([x, dt, kind]) => TL.sfx.push(['lie_' + kind, at('u') + dt, { amp: .22 }]));
TL.shots.push({ a: at('u') + 2.6, f: sh_p, cam: [CF(YX, 1.8, 300, headY(0)), CF(YX, 2.6, 300, headY(50))], noPush: true });
Wt(4.6);
MUS('stop', 'track:groovy');
// balcony
X('thud', 0, { amp: .4 }); X('wind', .1, { amp: .12 });
MUS('soft', 'track:keepsakes@8');
S(sh_balc, { cam: [C(1.05, 600, 370), C(1.12, 620, 372)] }); Wt(.5); L('v', .45);
S(sh_balc, { cam: [CF(760, 2.3, 290, headY(0)), CF(760, 2.45, 290, headY(0))] }); L('w', .5);
LIE('small', 'w', .97, 760 + 92, mouthY(0) - 14);
L('x', .5);
LIE('small', 'x', .97, 760 + 92, mouthY(0) - 30);
S(sh_balc, { cam: [C(1.3, 720, 360), C(1.4, 740, 362)] }); L('y', .35);
S(sh_balc, { cam: [C(1.0, 640, 340), C(1.08, 640, 345)] }); L('z', .3);
S(sh_balc, { cam: [CF(760, 2.0, 290, headY(0)), CF(760, 2.15, 290, headY(0))] }); L('aa', .3);
S(sh_balc, { cam: [C(1.2, 700, 360), C(1.3, 700, 362)] }); L('ab', .5);
S(sh_balc, { cam: [C(1.3, 560, 370), C(1.4, 600, 372)] }); X('scrape', -.3, { amp: .12 }); L('ac', .3);
S(sh_balc, { cam: [CF(760, 2.2, 290, headY(0)), CF(760, 2.35, 290, headY(0))] }); L('ad', .5);
LIE('small', 'ad', .97, 760 + 92, mouthY(0) - 14);
S(sh_balc, { cam: [C(1.7, 660, 360), C(1.8, 660, 362)] }); L('ae', .45);
TRUTH('ae', .98, 560 - 92, mouthY(0) - 14, { s: .6, a: .5, amp: .1, hold: .8 });
S(sh_balc, { cam: [C(1.4, 660, 370), C(1.5, 660, 372)] }); L('af', .35);
S(sh_balc, { cam: [C(.9, 640, 320), C(1.0, 640, 330)] }); L('ag', .35);
S(sh_balc, { cam: [C(1.6, 660, 360), C(1.75, 660, 360)] }); L('ah', .9);
TL.sfx.push(['roomtone', 0, { amp: .04, d: at('v') }]);
TL.sfx.push(['roomtone', at('v') + 2, { amp: .03, d: TL.cur - at('v') - 2 }]);
splitLong(4.5, 3.2, s => true, 'push');
TL.shots.sort((p, q) => p.a - q.a);
CH.fadeIn = .3; CH.fadeOut = .6;
END(.2);
