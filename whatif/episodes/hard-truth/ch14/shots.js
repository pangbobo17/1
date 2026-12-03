// ch14 — The party (storyboard 13.1–13.8)  counter 2'11" -> 5'9" (34 reverse-BOINKs) -> 5'10"
window.CH.cue = 'party';
const G = { mom: 290, nb: 430, maya: 815, boss: 990, kyle: 1130 };
const MIC2 = `<g transform="rotate(-25) scale(1.5)"><rect x="-2.2" y="-4" width="4.4" height="16" rx="2" fill="#3a3550"/><circle cx="0" cy="-8" r="6" fill="#d9dde6" stroke="#8a8f9e" stroke-width="1.2"/><path d="M-4,-9 h8 M-4,-6.5 h8" stroke="#8a8f9e" stroke-width=".8"/></g>`;
function guests(t, o = {}) {
  const up = o.up || 0, lookH = x => o.lookAt != null ? Math.sign(o.lookAt - x) * .8 : 0;
  const ar = o.arms || 'down', jump = o.jump ? Math.max(0, Math.sin((t - o.jump) * 7)) * 14 * (t - o.jump < 1.4 && t > o.jump ? 1 : 0) : 0;
  const m = o.mood || 'happy';
  return char('mom', t, G.mom, 64, { look: lookH(G.mom), lookY: -up, mood: m, arms: ar, dy: -jump })
    + char('neighbor', t, G.nb, 68, { look: lookH(G.nb), lookY: -up, mood: m, arms: ar === 'up' ? 'up' : 'down', dy: -jump * .8 })
    + char('boss', t, G.boss, 72, { look: lookH(G.boss), lookY: -up, mood: m, arms: ar === 'up' ? 'up' : 'hips', dy: -jump * .7 })
    + char('kyle', t, G.kyle, 70, { look: lookH(G.kyle), lookY: -up, mood: o.kyleMood || m, arms: ar === 'up' ? 'up' : 'down', dy: -jump * .9 });
}
const maya = (t, o = {}) => char('friend', t, G.maya, 66, Object.assign({ look: -1, mood: 'happy' }, o));
function confetti(t, t0, n = 60) {
  if (t < t0) return ''; let s = '';
  for (let i = 0; i < n; i++) { const lt = t - t0, x = rnd(i) * 1280, y = -40 + lt * (140 + rnd(i + 5) * 160) + Math.sin(lt * 3 + i) * 10; if (y > 760) continue;
    s += `<rect x="${x + Math.sin(lt * 2 + i) * 30}" y="${y}" width="12" height="7" rx="2" fill="${['#ff7a3d', '#4ecdc4', '#ffd23f', '#ff7fb0', '#b9a3e3', '#2ecc71'][i % 6]}" transform="rotate(${lt * 200 + i * 40} ${x} ${y})"/>`; }
  return s;
}
function sh_lights(t, lt) {
  const on = t >= TL.marks.on;
  const h = hero(t, 640, { mood: on ? 'shock' : 'normal', look: 0 });
  let w = party() + guests(t, { arms: on ? 'up' : 'down', jump: on ? TL.marks.on : null, mood: on ? 'happy' : 'normal' }) + maya(t, { arms: on ? 'up' : 'down', dy: on ? -Math.max(0, Math.sin((t - TL.marks.on) * 7)) * 12 : 0 }) + person(h, t);
  if (!on) w += `<rect x="-400" y="-300" width="2100" height="1300" fill="#0d0b1a" opacity=".86"/>`;
  return { world: w + (on ? confetti(t, TL.marks.on, 40) : ''), hero: on ? h : null, screen: (on ? bigText(t, TL.marks.on, 640, 140, 'SURPRISE!', { fs: 90, fill: '#ffd23f', t1: TL.marks.on + 1.3 }) : '') + pacer(t, 0, 'SATURDAY', 20, 0, 20, 1, 3.0) };
}
function sh_pan(t, lt) {
  const h = hero(t, 640, { mood: 'happy', look: 1 });
  return { world: party() + guests(t, { lookAt: 640, arms: 'down' }) + maya(t) + person(h, t), hero: h,
    cam: (() => { const k = ioc(seg(t, at('a'), atEnd('a') - .2)); return C(1.6, lerp(G.mom + 80, G.kyle - 80, k), 380); })() };
}
function sh_mic(t, lt) {
  const hand = ioc(seg(lt, .4, 1.4));
  const h = hero(t, 640, { arms: hand > .9 ? 'phone' : 'down', hold: hand > .9 ? MIC2 : '', mood: lt > 2.5 ? 'happy' : 'worried', look: 1 });
  const mx = lerp(G.maya, 700, hand);
  const m = char('friend', t, G.maya, 66, { look: -1, mood: 'happy', arms: 'point', hands: [[-19, -36], [lerp(20, -40, hand), -55]], hold: hand <= .9 ? MIC2 : '' });
  return { world: party() + guests(t, { lookAt: 640 }) + m + person(h, t), hero: h };
}
function sh_breath(t, lt) {
  const h = hero(t, 640, { arms: 'phone', hold: MIC2, mood: lt < 1.5 ? 'worried' : 'normal', sq: [1 + Math.sin(lt * 2.4) * .03, 1 + Math.sin(lt * 2.4) * .04] });
  return { world: party() + guests(t, { lookAt: 640 }) + maya(t) + person(h, t), hero: h };
}
function sh_montage(t, lt) {
  const prog = seg(t, TL.marks.m0, TL.marks.m1);
  const h = hero(t, 640, { arms: 'phone', hold: MIC2, mood: 'happy', talk: true });
  return { world: party() + guests(t, { lookAt: 640, up: prog * 1.3, mood: prog > .5 ? 'hearts' : 'happy', kyleMood: 'happy' }) + maya(t, { lookY: -prog * 1.3, mood: 'hearts' }) + person(h, t), hero: h };
}
function backRow(g) { return `<g transform="translate(640,${GROUND - 25}) scale(.86) translate(-640,${-GROUND})">${g}</g>`; }
function sh_full(t) {
  const h = hero(t, 640, { arms: 'up', mood: 'happy' });
  return { world: party() + backRow(guests(t, { lookAt: 640, up: .8 }) + maya(t, { lookY: -.6 })) + person(h, t), hero: h };
}
function sh_hair(t, lt) {
  const h = hero(t, 640, { look: 1, mood: 'normal' });
  const w = party() + guests(t, { lookAt: 640, up: .5 }) + char('friend', t, 800, 66, { look: -1, mood: 'happy', arms: 'heart', hands: [[-19, -36], [16, -92 + Math.sin(lt * 8) * 2]] }) + person(h, t) + say(t, 'd', 900, 290, { max: 24 });
  return { world: w, hero: h };
}
function sh_answer(t, lt) {
  const h = hero(t, 640, { look: 1, mood: t > atEnd('e') ? undefined : 'happy' });
  const w = party() + guests(t, { lookAt: 640, up: .5 }) + char('friend', t, 760, 66, { look: -1, mood: t > atEnd('e') + .3 ? 'hearts' : 'normal' }) + person(h, t) + say(t, 'e', 520, 250, { tail: 'right', max: 22 });
  return { world: w, hero: h };
}
function sh_final(t, lt) {
  const h = hero(t, 640, { arms: 'up', mood: 'happy' });
  return { world: party() + backRow(guests(t, { lookAt: 640, up: .6, arms: 'up' }) + maya(t, { arms: 'up', mood: 'hearts' })) + person(h, t) + confetti(t, TL.marks.conf, 80), hero: h };
}
// --- timeline ---
MUS('intro');
S(sh_lights, { cam: [C(1.0, 640, 360), C(1.06, 640, 360)] }); Wt(.7); M('on'); X('lightswitch'); X('surprise', .05); MUS('busy'); Wt(1.6);
S(sh_pan, {}); MUS('groove'); L('a', .35);
S(sh_mic, { cam: [C(1.55, 700, 400), C(1.7, 690, 395)] }); X('feedback', 1.3); L('b', 0, { dt: .2 }); Wt(-DUR.b * .45);
S(sh_breath, { cam: [C(2.0, 640, 390), C(2.3, 640, 385)] }); Wt(DUR.b * .45 + .4);
S(sh_montage, { cam: [C(1.0, 640, 330), C(1.0, 640, 300)] }); MUS('busy'); M('m0'); EB(+1, 34); M('m1'); X('cheer', 0, { amp: .3, d: 2 }); Wt(.5);
S(sh_full, { cam: [C(1.1, 640, 330), C(1.25, 640, 330)] }); MUS('groove'); L('c', .4);
S(sh_hair, { cam: [C(1.5, 730, 350), C(1.7, 730, 340)] }); L('d', .3);
S(sh_answer, { cam: [C(1.9, 620, 330), C(2.2, 630, 325)] }); L('e', .15); E(+1); Wt(.9);
S(sh_final, { cam: [C(1.3, 640, 340), C(1.0, 640, 360)] }); M('conf'); X('confetti'); X('cheer', .1, { amp: .3, d: 2.5 }); L('f', 1.2);
END(.2);
