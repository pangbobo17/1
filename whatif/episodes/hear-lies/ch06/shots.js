// EP6 ch06 — NEXT MONDAY: first day at Little Oak. Rosa (silence 18), the coworker's terrible coffee (19), your desk by the window,
// the quiet. Your phone buzzes; you turn it face down; you THINK "I'm happy" — mouth closed — and it rings (lie 34). No explanation.
// RULE: multi-shot timing off at(k)/DUR, never `lt`.
CH.drift = 10;
BASE.lies = 33; BASE.sil = 17; BASE.flip = -1; BASE.pacerEnd = 3.9;
const AT = (k, f) => at(k) + DUR[k] * f;
const scr = (t, o) => lieScreen(t, o);
const DESKX = 760;
// sunbeams through the window + drifting dust (motion in a quiet room)
function sunbeams(t) {
  let s = '';
  for (let i = 0; i < 4; i++) { const x = 780 + i * 110 + Math.sin(t * .5 + i) * 20; s += `<path d="M${x},110 l60,0 l${-260 + i * 20},500 l-90,0Z" fill="#fff6c2" opacity="${.16 + .06 * Math.sin(t * 1.3 + i)}"/>`; }
  return s + motes(t * 1.8, 60, 300, 100, 900, 500, '#fff3c0');
}
let T_THINK = 0, T_RING = 0;
const MUG6 = `<g><rect x="-7" y="-14" width="14" height="16" rx="3" fill="#fff" stroke="#1b1a2a" stroke-width="1.6"/><path d="M7,-10 q6,0 6,5 q0,5 -6,5" stroke="#1b1a2a" stroke-width="1.6" fill="none"/><rect x="-6" y="-12" width="12" height="4" fill="#6b4a36"/></g>`;
// arrival: Rosa walks past with drafts, the coworker hands you coffee
function arriveW(t) {
  let w = studio(t) + sunbeams(t);
  const rk = seg(t, at('b') - 1.2, at('b') + DUR.b + 1);
  w += npc('ROSA', t, lerp(1200, 900, rk), { look: -1, walk: rk < 1 ? t * 8 : null, mood: 'happy', hands: [[-26, -50], [26, -50]], holdL: `<g>${draftSheet(26, -4, .7, -8)}${draftSheet(30, -8, .7, 6)}</g>` });
  const give = t > at('c') - .2 && t < AT('c', .8);
  w += npc('COWORKER', t, 980, { look: -1, mood: 'happy', hands: give ? [[-40, -52], [19, -35]] : undefined, holdL: give ? MUG6 : '' });
  const has = t > AT('c', .8), sip = has && t < at('e');
  const grim = t > AT('c', 1) + .2 && t < at('d') + .4;
  const p = hero(t, lerp(200, 560, seg(t, at('a') - .5, at('a') + 2.4)), { look: 1, walk: t < at('a') + 2.4 ? t * 8 : null, mood: grim ? 'closed' : 'happy', mouth: grim ? 'tongue' : undefined,
    hands: has ? [[-19, -35], [sip ? 14 : 28, sip ? -72 : -50]] : undefined, hold: has ? MUG6 : '' });
  w += person(p, t) + (sip ? handsOver(p) : '');
  return w + lieWorld(t, 1.6);
}
const sh_arrive = (t, lt, sh) => ({ world: arriveW(t), screen: scr(t) + pacer(t, .2, 'NEXT MONDAY', 9, 0, 9, 1, 3.4) });
const sh_a = (t, lt, sh) => ({ world: arriveW(t), screen: scr(t) });
// the desk by the window
const lit6 = t => t > at('i') + .1 && t < AT('i', .6);
function deskW(t) {
  let w = studio(t) + sunbeams(t);
  // the coworker crosses the back of the room now and then
  if (!T_THINK || t < T_THINK - 2) { const q = ((t * 70) % 1900) - 300; w += npc('COWORKER', t, q, { y: GROUND - 40, h: 220, walk: t * 8, look: 1, mood: 'happy' }); }
  const think = t > T_THINK - .3;
  const p = hero(t, DESKX, { dy: -24, look: think ? 0 : 1, lookY: think ? -.1 : (t > at('i') && t < AT('i', .7) ? .8 : -.2), mood: t > T_RING + .3 ? 'shock' : 'normal', mouth: 'smile' });
  w += person(p, t) + studioDesk(t);
  // the phone on the desk: lights up, then turned face down
  const down = t > AT('i', .7);
  if (!down) { const lit = t > at('i') + .1; w += `<g transform="translate(870,457) rotate(-6)"><rect x="-24" y="-8" width="48" height="10" rx="3" fill="#1b1a2a"/>${lit ? `<rect x="-20" y="-7" width="40" height="7" rx="2" fill="#9fd5f7"/><circle cx="-12" cy="-3.5" r="2.4" fill="#ff4fa0"/><rect x="-6" y="-5" width="20" height="3" rx="1.5" fill="#fff" opacity=".85"/>` : ''}</g>`; }
  else w += `<g transform="translate(870,457) rotate(-6)"><rect x="-24" y="-8" width="48" height="10" rx="3" fill="#2b2f45"/></g>`;
  if (lit6(t)) w += `<circle cx="870" cy="452" r="${14 + (t * 30) % 10}" fill="none" stroke="#9fd5f7" stroke-width="2" opacity=".6"/>`;
  if (t > T_THINK) w += thought(t, T_THINK, 1e9, DESKX + 165, 232, 190, 78, label(0, 10, "I'M HAPPY.", 26, 700, '#1b1a2a'), { tailTo: [-100, 70] });
  return w + lieWorld(t, 1.6);
}
// the closing crack: a thin grey line creeping in from the left edge (screen space)
function edgeCrack(t) {
  const k = t - T_RING; if (k < 0) return '';
  const d = crackPath(5, -4, 330, 340, .15, .7, 7, ioc(clamp(k / .35)));
  return `<path d="${d}" stroke="#3b3f52" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="${d}" stroke="#c9cfdc" stroke-width="2.4" fill="none" stroke-linejoin="round"/>`;
}
const sh_desk = (t, lt, sh) => ({ world: deskW(t), screen: scr(t) + edgeCrack(t) });

// ---------- timeline ----------
MUS('soft', 'track:human');
S(sh_arrive, { cam: [C(1.05, 640, 370), C(1.12, 600, 372)] }); X('doorbell', .3, { amp: .12 }); Wt(.4); L('a', .3);
S(sh_a, { cam: [C(1.4, 760, 370), C(1.5, 800, 372)] }); L('b', .45);
TRUTH('b', .98, 900 - 92, mouthY(0) - 14, { count: true, s: .9 });
S(sh_a, { cam: [C(1.5, 780, 370), C(1.6, 780, 372)] }); L('c', .5);
TRUTH('c', .98, 980 - 92, mouthY(0) - 14, { count: true, s: .9 });
S(sh_a, { cam: [CF(560, 2.3, 290, headY(0)), CF(560, 2.45, 290, headY(0))] }); X('squelch', -.4, { amp: .12 }); L('d', .35);
S(sh_a, { cam: [C(1.3, 760, 370), C(1.4, 760, 372)] }); L('e', .4);
S(sh_desk, { cam: [C(1.05, 980, 360), C(1.3, 760, 380)] }); L('f', .35);
S(sh_desk, { cam: [C(1.6, 1000, 300), C(1.35, 800, 340)] }); L('g', .35);
S(sh_desk, { cam: [CF(DESKX - 60, 2.0, 290, headY(-24)), CF(DESKX + 60, 2.3, 290, headY(-24))] }); L('h', .4);
S(sh_desk, { cam: [C(2.4, 860, 430), C(2.5, 860, 432)] }); X('buzz', .1, { amp: .14 }); L('i', .5);
MUS('stop', 'track:human');
S(sh_desk, { cam: [CF(DESKX + 40, 1.7, 330, headY(-24)), CF(DESKX + 40, 1.95, 330, headY(-24))], noPush: true });
T_THINK = TL.cur + .4; Wt(1.9);
T_RING = TL.cur;
LIES.push({ t: T_RING, kind: 'small', x: DESKX + 92, y: mouthY(-24) - 30, i: LIES.length, s: .6 }); TL.sfx.push(['lie_small', T_RING, { amp: .24 }]);
BASE.lastLies = T_RING + .9;
Wt(.6); L('j', .5);
S(sh_desk, { cam: [CF(DESKX + 40, 2.0, 330, headY(-24)), CF(DESKX + 40, 2.15, 330, headY(-24))], noPush: true }); L('k', 1.2);
splitLong(4.5, 3.2, s => true, 'push');
TL.shots.sort((p, q) => p.a - q.a);
CH.fadeIn = .3; CH.fadeOut = .5;
END(.1);
