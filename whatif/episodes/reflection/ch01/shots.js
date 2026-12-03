// EP2 ch01 — MONDAY: Discovery (cold open) · v2
// Reflection = "opposite" copy: drawn UNFLIPPED (hands land on the wrong side); facial moves mapped to their opposites.
// Hero at x=470 facing camera, mirror on the right (MIR), reflection at x=900.
// RULE: anything that spans several shots is timed off a line (t - at(key)), never the shot-local `lt`.
const HPX = 69 * PX_PER_IN, S29 = HPX / 100;           // hero height in px, body-unit scale
const RX = 900;                                          // reflection x
const HEADY = GROUND - 83 * S29;                         // head-centre world y for a standing hero
const FING = n => { let s = ''; for (let i = 0; i < n; i++) s += `<path transform="rotate(${(i - (n - 1) / 2) * 16})" d="M0,0 v-13" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>`; return s; };
const DOWN = [[-19, -35], [19, -35]];
const BEANIE_HAND = t => [20 + Math.sin(t * 18) * 1.2, -104];
const mix = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const dark = (a = .55) => `<rect x="-400" y="-300" width="2100" height="1300" fill="#0d0b1e" opacity="${a}"/>`;
const floorStrip = `<rect x="${MIR.x}" y="${GROUND - 4}" width="${MIR.w}" height="40" fill="#8fbccc"/>`;
// close-up camera: puts the face (head centre at world x, hy) at screen height `sy`, clear of the subtitle band
const CF = (x, z, sy = 290, hy = HEADY) => C(z, x, hy + (360 - sy) / z);

function bath(t, h, r, o = {}) {
  let w = bathroomSide(t) + (o.switchOn ? lightSwitch() : '') + mirrorBack() + mirrorFront(floorStrip + (r ? person(r, t) : '') + (o.inMirror || ''));
  w += sinkEdge(560, 470, 360);
  if (h) w += person(h, t);
  if (o.dark) w += dark(o.dark);
  return w + (o.extra || '');
}
function lightSwitch() { return `<rect x="370" y="388" width="46" height="70" rx="8" fill="#f4f1ea" stroke="#c9c2b4" stroke-width="3"/><rect x="386" y="406" width="14" height="22" rx="4" fill="#d8d2c4"/>`; }
const HH = (t, x, o = {}) => hero(t, x, Object.assign({ look: 1 }, o));
const R = (t, h, o = {}) => Object.assign({}, h, { x: RX, flip: false, talk: false, look: -1, lookY: 0 }, o);   // opposite copy, unflipped

// ---------- sync bar (this episode's fixed prop) ----------
function syncBar(cx, cy, s, v, a = 1) {
  const PX = 110, x = clamp(v, -1.6, 1.6) * PX, ahead = v > .05, col = ahead ? '#ff7a3d' : '#4ecdc4';
  let g = `<g transform="translate(${cx},${cy}) scale(${s})" opacity="${a}" filter="url(#ds)"><rect x="-230" y="-58" width="460" height="104" rx="26" fill="#1b1a2a"/>`;
  g += label(-206, -26, 'SYNC', 22, 700, '#ffd23f', 'start') + label(206, -26, (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(1) + ' s', 22, 700, ahead ? '#ff7a3d' : '#fff', 'end');
  g += `<rect x="-180" y="-4" width="360" height="12" rx="6" fill="#3a3650"/>`;
  for (const k of [-1, 0, 1]) g += `<rect x="${k * PX - 1.5}" y="-10" width="3" height="24" rx="1.5" fill="${k ? '#6d6880' : '#fff'}"/>`;
  g += label(-180, 36, 'BEHIND', 15, 700, '#9b95b3', 'start') + label(180, 36, 'AHEAD', 15, 700, '#9b95b3', 'end');
  g += `<g transform="translate(${x},2)"><path d="M-10,-22 L10,-22 L0,-8Z" fill="${col}"/><circle cx="0" cy="0" r="10" fill="${col}" stroke="#fff" stroke-width="3"/></g></g>`;
  return g;
}

// dark pill caption (readable over any background)
function tag(txt, x, y, col = '#ffd23f', fs = 34) { const w = txt.length * fs * .62 + 48; return `<g transform="translate(${x},${y})" filter="url(#ds)"><rect x="${-w / 2}" y="${-fs * .95}" width="${w}" height="${fs * 1.5}" rx="${fs * .75}" fill="#1b1a2a" opacity=".88"/>${label(0, fs * .12, txt, fs, 700, col)}</g>`; }
// ---------- poses ----------
// hero lifts LEFT hand (screen right, nearest the mirror) to straighten the crooked beanie; it straightens as the hand lands
function fixPose(t, t0, o = {}) {
  const k = ioc(seg(t, t0, t0 + .55)), st = ioc(seg(t, t0 + .45, t0 + 1.0));
  return Object.assign({ hands: [DOWN[0], mix(DOWN[1], BEANIE_HAND(t), k)], beanieTilt: lerp(-14, 0, st) }, o);
}
const T_FIX = () => at('c') + DUR.c * .45;              // moment the hand goes up (shared by every shot until 'k')
const handUp = (t, o = {}) => HH(t, 470, fixPose(t, T_FIX(), o));

// ---------- scenes ----------
function sh_fix(t, lt) {
  const h = handUp(t, { mood: t < T_FIX() + .6 ? 'squint' : 'normal' });
  return { world: bath(t, h, R(t, h, { mood: 'squint' })), screen: pacer(t, 0.15, 'MONDAY', 7, 2, 7, 3, 3.2) };
}
function sh_mirror(t, lt) {
  const h = handUp(t, { mood: 'normal' });
  return { world: bath(t, h, R(t, h, { mood: 'normal' })) };
}
// markers: dashed line from your raised hand to where its hand SHOULD be (?) + red ring on where it actually is
function markers(t, t0) {
  const k = seg(t, t0, t0 + .5); if (k <= 0) return '';
  const hy = GROUND - 104 * S29, hx = 470 + 20 * S29, gx = RX - 20 * S29, ax = RX + 20 * S29;
  let ex = `<path d="M${hx + 18},${hy} L${lerp(hx + 18, gx - 22, k)},${hy}" stroke="#fff" stroke-width="5" stroke-dasharray="12 10" stroke-linecap="round"/>`;
  ex += `<g transform="translate(${gx},${hy}) scale(${pop(t, t0, .35)})"><circle r="22" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="8 7"/>${label(0, 11, '?', 32, 700, '#fff')}</g>`;
  ex += `<g transform="translate(${ax},${hy}) scale(${pop(t, t0 + .35, .35)})"><circle r="26" fill="none" stroke="#ff3b5c" stroke-width="6"/></g>`;
  return ex;
}
function sh_wrong(t, lt) {
  const h = handUp(t, { mood: 'normal' });
  return { world: bath(t, h, R(t, h, { mood: 'normal' }), { extra: markers(t, at('f') + .1) }) };
}
function sh_freeze(t, lt) {
  const h = handUp(t, { mood: 'shock', dy: Math.sin(t * 40) * .8 });
  return { world: bath(t, h, R(t, h, { mood: 'shock' })) };
}
function sh_howto(t, lt) { // inset diagram of a NORMAL mirror. Timed off line 'h' so a mid-line cut can't restart it.
  const th = t - at('h');
  const h = handUp(t, { mood: 'worried' });
  const base = bath(t, h, R(t, h, { mood: 'worried' }));
  const k = pop(t, at('h') - .1, .4), up1 = ioc(seg(th, 1.0, 1.5)), up2 = ioc(seg(th, 1.8, 2.3)), ln = seg(th, 2.5, 3.1), ok = pop(t, at('h') + 3.4, .35);
  const bob = Math.sin(th * 1.7) * 16, rot = Math.sin(th * 1.1) * 2, wv = th > 4.0 ? Math.sin(th * 7) * 5 : 0;
  const mh = Object.assign({}, HERO, { x: -150, y: 120, h: 150, look: 1, hands: [DOWN[0], mix(DOWN[1], [21 + wv, -101], up1)] });
  const mr = Object.assign({}, mh, { x: 150, flip: true, look: 1, hands: [DOWN[0], mix(DOWN[1], [21 + wv, -101], up2)] });
  let p = `<rect width="${W}" height="720" fill="#14121c" opacity="${.5 * clamp(k)}"/><g transform="translate(640,${345 + bob}) rotate(${rot}) scale(${k * (1 + .04 * Math.sin(th * 2.3))})" filter="url(#ds)"><rect x="-360" y="-230" width="720" height="440" rx="34" fill="#fff"/>`;
  p += `<path d="M-360,-156 v-40 a34,34 0 0 1 34,-34 h652 a34,34 0 0 1 34,34 v40z" fill="#4ecdc4"/>` + label(0, -181, 'A NORMAL MIRROR', 30, 700, '#fff');
  p += `<rect x="40" y="-130" width="230" height="270" rx="14" fill="#bfe3f0"/><path d="M60,-110 l50,0 l-50,50Z" fill="#fff" opacity=".5"/>`;
  p += person(mh, t) + person(mr, t);
  const hy = 120 - 101 * 1.5;
  if (ln > 0) p += `<path d="M${-150 + 21 * 1.5 + 12},${hy} L${lerp(-150 + 21 * 1.5 + 12, 150 - 21 * 1.5 - 12, ln)},${hy}" stroke="#2ecc71" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round"/>`;
  p += `<g transform="translate(0,${hy - 40}) scale(${ok})"><circle r="24" fill="#2ecc71"/><path d="M-10,0 l7,8 l13,-15" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  p += label(0, 186, 'Same side of the glass. Every time.', 26, 600, '#6d6880') + `</g>` + cardSparkles(t, at('h'));
  return { world: base, screen: p };
}
function sh_fact(t, lt) {
  const h = handUp(t, { mood: 'worried' });
  return { world: bath(t, h, R(t, h)), blur: true, screen: factBig(t, at('i') - .15, { big: 'FRONT ↔ BACK', bigSize: 92, lines: ["Mirrors don't really swap left and right.", 'They flip you front to back.'], src: 'Richard Feynman, BBC "Fun to Imagine" (1983)' }) };
}
function sh_matches(t, lt) { // second half of line i: back to the two-shot, markers already fully drawn
  const h = handUp(t, { mood: 'worried', look: .6 });
  return { world: bath(t, h, R(t, h, { mood: 'normal' }), { extra: markers(t, at('f') + .1) }) };
}
function sh_matched(t, lt) {
  const h = handUp(t, { mood: 'worried', look: .4 });
  return { world: bath(t, h, R(t, h, { mood: 'worried' })) };
}
function sh_down(t, lt) {
  const k = ioc(seg(t, at('k') + .3, at('k') + .8));
  const h = HH(t, 470, { hands: [DOWN[0], mix(BEANIE_HAND(t), DOWN[1], k)], mood: 'worried' });
  return { world: bath(t, h, R(t, h, { mood: 'worried' })) };
}
const REST = (o = {}) => Object.assign({ hands: DOWN }, o);
function sh_smile(t, lt) { const h = HH(t, 470, REST({ mood: t > at('l') + .3 ? 'happy' : 'normal' })); return { world: bath(t, h, R(t, h, { mood: 'normal' })) }; }
function sh_frown(t, lt) { const h = HH(t, 470, REST({ mood: 'happy' })); const f = t > at('m') + .15; return { world: bath(t, h, R(t, h, { mood: f ? 'frown' : 'normal', dy: f && t < at('m') + .4 ? 3 : 0 })) }; }
function sh_nod(t, lt) {
  const nod = t >= at('n') ? Math.max(0, Math.sin((t - at('n')) * 7)) : 0;
  const shk = t >= at('o') ? Math.sin((t - at('o')) * 4.2) : 0;
  const h = HH(t, 470, REST({ mood: t > at('o') ? 'worried' : 'normal', lookY: nod * 1.2, dy: nod * 5 }));
  const r = R(t, h, { mood: 'frown', look: shk * 1.1, rot: shk * 4, lookY: 0, dy: 0 });
  return { world: bath(t, h, r) + say(t, 'p', 560, 220, { tail: 'left' }) };
}
function sh_eyes(t, lt) {
  const shut = t >= at('q') + .4 && t < at('r') + .25;
  const h = HH(t, 470, REST({ mood: shut ? 'closed' : 'normal', dy: shut ? Math.sin(t * 40) * 1.2 : 0, rot: shut ? Math.sin(t * 3) * 2 : 0 }));
  const r = R(t, h, { mood: shut ? 'normal' : (t >= at('r') + .25 ? 'closed' : 'normal'), look: -1, rot: 0, dy: 0 });
  let ex = '';
  [['1', 1.4], ['2', 2.0], ['3', 2.6]].forEach(([n, d], i) => { const t0 = at('q') + d; if (t >= t0 && t < t0 + .55 && t < at('r')) ex += bigText(t, t0, 470 + i * 40, 170, n, { fs: 110, fill: '#ffd23f', rot: (i - 1) * 10 }); });
  return { world: bath(t, h, r) + ex };
}
function sh_lean(t, lt) {
  const k = ioc(seg(t, at('s') + .2, at('s') + 1.1));
  const h = HH(t, lerp(470, 395, k), REST({ mood: 'shock' }));
  const r = R(t, h, { x: lerp(RX, 860, k), h: h.h * (1 + .12 * k), y: GROUND + 20 * k, mood: 'normal', look: -1 });
  return { world: bath(t, h, r) };
}
const AFTER_LEAN = t => { const h = HH(t, 395, REST({ mood: 'worried' })); return [h, R(t, h, { x: 860, h: h.h * 1.12, y: GROUND + 20 })]; };
function sh_rule(t, lt) {
  const [h, r] = AFTER_LEAN(t), t0 = at('t') + DUR.t * .45;
  const k = pop(t, t0, .4);
  let p = `<rect width="${W}" height="720" fill="#14121c" opacity="${.55 * clamp(k)}"/>`;
  p += bigText(t, t0, 640, 310, 'WHATEVER YOU DO,', { fs: 64 });
  p += bigText(t, at('t') + DUR.t * .62, 640, 405, 'IT DOES THE OPPOSITE.', { fs: 74, fill: '#ff7a3d', rot: Math.sin((t - t0) * 2) * 1.5 });
  return { world: bath(t, h, r), screen: p };
}
function sh_tease(t, lt) {
  const [h, r] = AFTER_LEAN(t);
  return { world: bath(t, h, r), blur: true, screen: `<rect width="${W}" height="720" fill="#14121c" opacity=".45"/>` + cardSparkles(t, at('u')) + tag('BY FRIDAY', 640, 480 + Math.sin(t * 2) * 6, '#ffd23f', 36) };
}
function sh_save(t, lt) { // "By Saturday, your reflection is going to save your life." — it raises a flat palm toward you
  const h = HH(t, 470, REST({ mood: 'worried' }));
  const up = ioc(seg(t, at('a') + .2, at('a') + .8));
  const r = R(t, h, { hands: [DOWN[0], mix(DOWN[1], [24, -78], up)], mood: 'normal', look: 0, lookY: 0 });
  const palm = up > .5 ? `<circle cx="${RX + 24 * S29}" cy="${GROUND - 78 * S29}" r="${16 + 3 * Math.sin(t * 6)}" fill="#fff" opacity=".25"/>` : '';
  return { world: bath(t, h, r, { inMirror: palm }), screen: tag('BY SATURDAY', 250, 80 + Math.sin(t * 2) * 4) };
}
function sh_night(t, lt) {
  const up = ioc(seg(t, at('v') + .8, at('v') + 1.4));
  const h = HH(t, 470, { hands: [[-27, -62], DOWN[1]], mood: 'worried', look: 1 });
  const r = R(t, h, { hands: [DOWN[0], mix(DOWN[1], [22, -80], up)], hold: up > .6 ? FING(3) : '', mood: 'normal', look: -1, lookY: -.2 });
  return { world: bath(t, h, r, { dark: .5, switchOn: true }), screen: tag('SATURDAY NIGHT', 270, 80, '#9fd3ff') };
}
function sh_fingers(t, lt) {
  const h = HH(t, 470, { hands: [[-27, -62], DOWN[1]], mood: 'worried' });
  const r = R(t, h, { hands: [DOWN[0], [22, -80]], hold: FING(3), mood: 'normal', look: -.6 });
  return { world: bath(t, h, r, { dark: .5, switchOn: true }) };
}

// ---------- sync bar overlay ----------
CH.overlay = t => {
  const tu = TL.marks.sync, tv = TL.marks.night;
  if (tu == null || t < tu) return '';
  const uEnd = TL.marks.syncEnd;
  if (t < uEnd) { // big, centred intro: pointer slides to +1.0 then returns, then shrinks into the corner
    const lt = t - tu, v = ioc(seg(lt, .7, 2.1)) * (1 - ioc(seg(t, uEnd - 1.1, uEnd - .35)));
    const k = pop(t, tu, .4), sh = ioc(seg(t, uEnd - .35, uEnd));
    return syncBar(lerp(640, W - 170, sh), lerp(330, 66, sh), k * lerp(1.35, .62, sh), v);
  }
  return syncBar(W - 170, 66, .62, t >= tv ? 1 : 0);
};

// ---------- timeline ----------
// cut to a new shot partway through the line that is playing (foreground stays continuous: all timing is line-based)
const CUT = (t, f, cam) => TL.shots.push({ a: t, f, cam });
const TWO = [C(1.0, 690, 370), C(1.06, 680, 360)];
MUS('groove', 'mischief');
S(sh_fix, { cam: [C(1.35, 640, 340), CF(500, 1.9)] }); Wt(.15); L('c', .1);
S(sh_mirror, { cam: [CF(RX, 2.0), CF(RX + 20, 2.2)] }); L('e', .1);
MUS('break', 'mischief');
S(sh_wrong, { cam: [C(1.25, 690, 330), C(1.45, 700, 320)] }); X('stinger', .1); L('f', .8);
S(sh_freeze, { cam: [CF(470, 2.3), CF(470, 2.5)] }); X('pop', 0); L('g', .35);
MUS('groove', 'mischief');
S(sh_howto, { cam: [C(1.0, 690, 370), C(1.15, 640, 340)] }); X('cardpop', 0); { const t0 = TL.cur; L('h', .4); CUT(t0 + DUR.h * .5, sh_howto, [C(1.5, 900, 330), C(1.3, 760, 350)]); }
S(sh_fact, { cam: TWO }); X('cardpop', -.1); { const t0 = TL.cur; L('i', .5); CUT(t0 + DUR.i * .6, sh_matches, [C(1.3, 700, 330), C(1.5, 700, 320)]); }
S(sh_matched, { cam: [CF(470, 2.0), CF(470, 1.8)] }); L('j', .45);
S(sh_down, { cam: TWO }); L('k', .3);
S(sh_smile, { cam: [CF(470, 2.4), CF(470, 2.55)] }); L('l', .15);
S(sh_frown, { cam: [CF(RX, 2.4), CF(RX, 2.6)] }); X('whistlefall', .1, { gain: .6 }); L('m', .35);
S(sh_nod, { cam: [C(1.3, 690, 330), C(1.45, 690, 320)] }); L('n', .2); L('o', .3); L('p', .4);
S(sh_eyes, { cam: [C(1.2, 700, 340), C(1.8, 590, 300)] }); L('q', .2); X('tick', 1.4 - DUR.q - .2); X('tick', 2.0 - DUR.q - .2); X('tick', 2.6 - DUR.q - .2); X('pop', .3); L('r', .35);
S(sh_lean, { cam: [C(1.15, 660, 350), C(1.4, 650, 320)] }); X('whoosh', .2, { gain: .6 }); L('s', .35);
MUS('busy', 'mischief');
S(sh_rule, { cam: [C(1.4, 640, 330), C(1.25, 640, 350)] }); X('cardpop', DUR.t * .45); L('t', .4);
MUS('soft', 'tense');
M('sync'); S(sh_tease, { cam: [C(1.0, 560, 380), C(1.5, 760, 320)] }); X('whoosh', .6, { gain: .5 }); L('u', 1.0); M('syncEnd');
S(sh_save, { cam: [CF(RX, 1.9, 300), CF(RX + 20, 2.3, 300)] }); L('a', .4);
M('night'); S(sh_night, { cam: [C(1.2, 690, 330), C(1.5, 860, 300)] }); X('lightswitch', -.05); L('v', .3);
S(sh_fingers, { cam: [CF(930, 2.4, 280), CF(950, 2.9, 280)] }); X('drone', 0, { gain: .7 }); L('w', .9);
MUS('stop', 'tense'); MUS('stop', 'mischief');
END(.3);
