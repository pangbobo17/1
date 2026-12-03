// ch10 — The new rule (storyboard 9.1–9.8)  counter 1" -> 2" -> 3" (first reverse-BOINKs)
window.CH.cue = 'tender'; window.CH.drift = 16;
function cPacer(t, t0, day, h0, m0, h1, m1, dur = 3.2) {
  const g = pacer(t, t0, day, h0, m0, h1, m1, dur); if (!g) return '';
  return g.replace('<rect width="330"', '<rect width="400"').replace('text-anchor="end" fill="#fff">', 'text-anchor="end" fill="#fff" dx="70">');
}
const P10 = 150, HX = 500;
const MS = 230 / 18.5 * 100;   // Maya's (huge, cheated) scale: head radius ≈ 230 px
function c10_maya(t, hx, mood, extra = {}) {
  // lying on the floor, face sideways at the couch gap; head centre at (hx, 370)
  const s = MS / 100, ox = hx + 83 * s;
  return `<g transform="translate(${ox},370) rotate(-90)">${person(Object.assign({}, FRIEND, { x: 0, y: 0, h: MS, mood, talk: talking('friend', t), look: -1 }, extra), t).replace('<ellipse cx="0" cy="0" rx="24" ry="4" fill="#1a1030" opacity=".2"/>', '')}</g>`;
}
function c10_motes(lt) { let m = ''; for (let i = 0; i < 26; i++) { const mx = (rnd(i) * 1400 + lt * (20 + rnd(i + 3) * 40)) % 1400 - 60, my = 120 + rnd(i + 5) * 420 + Math.sin(lt * 1.5 + i) * 20; m += `<circle cx="${mx}" cy="${my}" r="${3 + rnd(i + 8) * 5}" fill="#ffe9c0" opacity="${.35 + .3 * Math.sin(lt * 2 + i)}"/>`; } return m; }
function c10_scene(t, lt, o = {}) {
  const h = hero(t, HX, Object.assign({ ppi: P10 }, o.hero || {}));
  let w = underCouch() + c10_motes(t);
  if (o.glow) w += `<circle cx="${HX}" cy="${h.y - h.h * .55}" r="${h.h * 1.1 * o.glow}" fill="url(#lamp)"/>`;
  w += person(h, t);
  if (o.mayaX != null) w += c10_maya(t, o.mayaX, o.mayaMood || 'normal');
  return { world: w + (o.extra || ''), hero: h };
}
// 9.1 Maya's face slides in sideways
function sh_find(t, lt) {
  const mx = lerp(1700, 1080, ioc(seg(lt, .9, 3.6)));
  const r = c10_scene(t, lt, { hero: { mood: lt > 2.4 ? 'shock' : 'normal', look: lt > 2.4 ? 1 : 0, sweat: true, dy: -Math.abs(Math.sin(lt * 7)) * 8 * (1 - seg(lt, 0, 2.5)) }, mayaX: mx, mayaMood: 'worried' });
  r.screen = cPacer(t, 0, 'WEDNESDAY', 20, 30, 20, 34, 3.2); return r;
}
function sh_maya(t, lt) { const r = c10_scene(t, lt, { mayaX: 1080, mayaMood: 'worried', hero: { look: 1 } }); r.world += say(t, 'b', 760, 200, { tail: 'right' }); return r; }
// 9.3 hesitate; imagined "phone died" lie pops
function sh_hes(t, lt) {
  const tp = at('c') + 1.2, tq = at('c') + 3.4;
  const ph = `<g transform="translate(0,6)"><rect x="-34" y="-58" width="68" height="116" rx="12" fill="#1b1a2a"/><rect x="-28" y="-48" width="56" height="94" rx="6" fill="#2b2f45"/><rect x="-16" y="-14" width="32" height="18" rx="3" fill="none" stroke="#ff3b5c" stroke-width="3"/><rect x="-13" y="-11" width="5" height="12" fill="#ff3b5c"/><rect x="16" y="-9" width="4" height="8" fill="#ff3b5c"/></g>` + label(0, 84, '"My phone died."', 20, 700, '#1b1a2a');
  const r = c10_scene(t, lt, { mayaX: 1080, mayaMood: 'worried', hero: { mood: 'worried', lookY: 1, look: -.3 + Math.sin(lt * 2) * .5, rot: Math.sin(lt * 2.2) * 5, dy: Math.sin(lt * 3) * 4 } });
  r.world += thought(t, tp, tq, HX - 210, 320, 240, 230, ph, { tailTo: [120, 120] });
  if (t > tq && t < tq + .4) { const k = (t - tq) / .4; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; r.world += `<circle cx="${HX - 210 + Math.cos(a) * (60 + k * 120)}" cy="${320 + Math.sin(a) * (60 + k * 90)}" r="${10 * (1 - k)}" fill="#fff"/>`; } }
  return r;
}
function sh_hard1(t, lt) { const r = c10_scene(t, lt, { mayaX: 1080, mayaMood: 'worried', hero: { mood: t < atEnd('d') ? 'worried' : undefined, look: .5 } }); r.world += say(t, 'd', HX + 230, 400, { max: 22, hold: .3 }); return r; }
function sh_stare(t, lt) { return c10_scene(t, lt, { mayaX: 1080, mayaMood: 'shock', hero: { mood: 'shock', lookY: -1.3, look: .3 } }); }
function sh_hard2(t, lt) { const r = c10_scene(t, lt, { mayaX: 1080, mayaMood: 'shock', hero: { mood: t < atEnd('f') ? 'worried' : undefined, look: .6 } }); r.world += say(t, 'f', HX + 250, 250, { max: 22, hold: .3 }); return r; }
function sh_glow(t, lt) { return c10_scene(t, lt, { mayaX: 1080, mayaMood: 'hearts', glow: .9 + .1 * Math.sin(lt * 3), hero: { mood: 'happy', dy: -Math.abs(Math.sin(lt * 2.5)) * 8 } }); }
function sh_fact(t, lt, sh) {
  const r = c10_scene(t, lt, { mayaX: 1080, mayaMood: 'hearts', glow: 1, hero: { mood: 'happy' } });
  const sc = 1 + .12 * ioc(seg(lt, 0, sh.b - sh.a)), card = factBig(t, sh.a + .15, { big: '10 WEEKS', lines: ['less lying, fewer headaches', 'and sore throats'], src: 'Kelly & Wang, Notre Dame, 2012' });
  r.blur = true; r.cam = C(1.0 + lt * .05, 640 + Math.sin(lt * .6) * 120, 360 + Math.cos(lt * .5) * 40);
  r.screen = `<g transform="translate(${640 + Math.sin(lt * .9) * 34},${360 + Math.cos(lt * 1.1) * 14}) scale(${sc}) rotate(${Math.sin(lt * .7) * 3}) translate(-640,-360)">${card}</g>`;
  return r;
}
// --- timeline ---
MUS('soft');
S(sh_find, { cam: [C(1.5, 520, 420), C(1.0, 760, 350)] }); Wt(.3); L('a', .5);
S(sh_maya, { cam: [C(1.6, 960, 330), C(1.85, 1000, 340)] }); L('b', .8);
S(sh_hes, { cam: [C(1.15, HX + 140, 350), C(2.2, HX - 90, 410)] }); MUS('stop'); X('bubblepop', 1.2 + .0); X('bubblepop', 3.4); L('c', .7);
S(sh_hard1, { cam: [C(1.45, HX + 120, 420), C(1.75, HX + 90, 370)] }); L('d', .2); E(+1); Wt(1.5);
S(sh_stare, { cam: [C(1.0, 760, 330), C(1.15, 760, 340)] }); Wt(.5); L('e', .5);
S(sh_hard2, { cam: [C(1.3, HX + 140, 340), C(1.08, HX + 120, 330)] }); L('f', .2); E(+1); Wt(1.2);
S(sh_glow, { cam: [C(.95, 720, 330), C(1.15, 700, 300)] }); MUS('groove'); L('g', .5);
S(sh_fact, {}); X('cardpop', .15); L('h', 1.2);
END(.2);
