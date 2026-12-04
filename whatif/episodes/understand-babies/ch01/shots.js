// EP7 ch01 — MONDAY: a crying baby on the morning bus, and only you hear the words ("I'm hungry." ~2 s: title promise).
// Sock under your seat; mom gets suspicious; the bus relaxes; you pinch yourself; three more babies (hat / bump / door);
// you get off; flash-forwards: Wednesday supermarket chaos, Thursday café coo, Friday night at the neighbour's door.
// Every shot = 3 depth layers (lib/depth.js): FG blurred, MID sharp, BG one-point perspective + haze.
// UI (bubbles, pacer, flash tags) is drawn on top, never blurred.
// RULE: anything spanning several shots is timed off lines / globals (at(k), T_*), never the shot-local `lt`.
CH.drift = 0;
WMAP['BUS MOM'] = 'busmom';
const FLR = 1.6, CEIL = -.78;
const MOMST = { hair: 'bob', hairC: '#ff7fb0', shirt: '#ffd23f', shirt2: '#f2b705', shoe: '#fff' };
const HATMAN = { shirt: '#8d99ae', shirt2: '#6c7a92', hair: 'neat', hairC: '#3b2a20', shoe: '#2b2b2b' };
const PHONES = { shirt: '#4ecdc4', shirt2: '#36b0a7', hair: 'cap', hairC: '#2f3e66', shoe: '#fff' };
const ROLLER = { shirt: '#b9a3e3', shirt2: '#9c86c9', hair: 'bun', hairC: '#2b2030', shoe: '#ff9fb6' };
const DADST = { shirt: '#3fb68b', shirt2: '#2f9572', hair: 'neat', hairC: '#6b3b24', shoe: '#fff' };
const T = {};                                         // global event times (filled while the timeline is built)
const bub = (t, t0, t1, x, y, txt, kind, o = {}) => (t < t0 || t > t1 + .22) ? '' : babyBubble(t, x, y, txt, kind, Object.assign({ k: pop(t, t0, .3) * (t > t1 ? Math.max(0, 1 - (t - t1) / .22) : 1) }, o));
const mixP = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

// ---------- the bus baby: state over the whole chapter ----------
function busBaby(t) {
  const o = { stage: 'newborn', blank: '#fff4e8', hat: '#ffd6df', seed: 2, foot: t < T.sock ? 'bare' : 'sock' };
  if (t < T.cry0) o.state = 'calm';
  else if (t < T.fed) { o.state = 'cry'; o.open = 1; }
  else if (t < T.fed + 2.2) { o.state = 'coo'; o.open = t < T.fed + 1.2 ? 1 : 0; }
  else o.state = 'calm';
  return o;
}
// mom standing at (X, Z) holding the pole at poleX; returns {svg, head (baby head info), o}
function momAt(t, X, Z, extra = {}, poleX = null) {
  const hm = 1.72 * DPC.f / Z, ft = dpProj(X, FLR, Z);
  const o = Object.assign({ x: ft[0], y: ft[1] + Math.sin(t * 5.2) * hm * .01, h: hm, _who: 'busmom', talk: talking('busmom', t), mood: 'worried', look: -.3 }, MOMST, extra);
  if (poleX != null && !extra.hands) o.hands = [[-19, -38], [(dpProj(poleX, 0, Z)[0] - ft[0]) / (hm / 100) - 2, -96]];
  const cb = carrierBaby(o), bo = Object.assign(busBaby(t), { s: cb.s });
  let svg = person(o, t) + carrierStraps(o) + baby(cb.x, cb.y, t, bo) + carrierPouch(o);
  const head = babyHead(cb.x, cb.y, bo);
  if (t >= T.bottle && t < T.bottle + 5) svg += bottleSVG(head.x + head.r * .9, head.mouthY + head.r * .2, head.r / 18, 35);
  return { svg, head, o };
}
function youAt(t, X, Z, extra = {}) {
  const h = 1.6 * DPC.f / Z, ft = dpProj(X, FLR, Z);
  const o = Object.assign({ x: ft[0], y: ft[1], h, _who: 'hero', talk: talking('hero', t), mood: 'normal' }, HERO, extra);
  return { svg: person(o, t), o };
}
const poleAt = (X, Z) => dpPole(X, Z);
// depth shot wrapper: build(t, k, sh) -> {bg, mid, fg, f, ui, haze, hazeC}
function DS(build) {
  const f = (t, lt, sh) => {
    const k = ioc(seg(t, sh.a, sh.b));
    DPC.x = 0; DPC.y = 0; DPC.f = 700; DPC.cx = 640; DPC.cy = 300;
    const r = build(t, k, sh);
    return { world: depthLayers({ bg: r.bg, mid: r.mid, fg: r.fg }, r.f || DOF.midFocus, { haze: r.haze, hazeC: r.hazeC }), cam: C(1, 640, 360), noPush: true, drift: 0, noShake: true, screen: (r.ui || '') + UI(t) };
  };
  return f;
}
function UI(t) { return pacer(t, .3, 'MONDAY', 8, 10, 8, 11, 3.4); }
const busPas = (id, list) => ({ id, list });
const PAS_A = busPas('a', [
  { z: 3.7, x: -.85, st: Object.assign({}, PHONES, { mood: 'frown', look: .6 }) },
  { z: 5.4, x: .85, st: Object.assign({}, ROLLER, { mood: 'squint', look: -.6 }) },
  { z: 7.1, x: -.85, st: Object.assign({}, HATMAN, { mood: 'frown', look: .4 }) },
  { z: 8.8, x: .8, st: Object.assign({}, KYLE, { mood: 'squint' }) },
]);

// 1. over your shoulder at the mom + crying baby; rack focus from your head to the baby
const sh_open = DS((t, k) => {
  DPC.x = lerp(-.12, .1, k); DPC.f = lerp(690, 760, k); DPC.y = Math.sin(t * 1.7) * .006;
  const f = rackFocus(t, T.cry0 + .1, .7, DOF.fgFocus, { bF: 11, bM: 0, bB: 2.6 });
  const m = momAt(t, .3, 2.55, {}, .68);
  const ui = bub(t, T.b1, T.b1e, m.head.x + 250, m.head.top - 120, "I'm hungry.", 'cry', { to: [m.head.x + 30, m.head.top + 8], seed: 4, size: 34 });
  return { bg: busPersp(t, 1, PAS_A), mid: poleAt(.68, 2.55) + m.svg, fg: backHead(fgX(190), 515, 185, 'you'), f, ui };
});
// 2. the passengers: headphones go on, an eye-roll, a sigh
const sh_annoyed = DS((t, k) => {
  DPC.x = lerp(.15, -.15, k); DPC.f = 720;
  const tp = seg(t, T.annoy + .3, T.annoy + .9);
  const a = dpPerson(t, -.55, 2.3, 1.72, PHONES, { mood: 'frown', look: .8, hands: tp < 1 ? [mixP([-19, -35], [-21, -84], tp), mixP([19, -35], [21, -84], tp)] : [[-21, -84], [21, -84]] });
  const b = dpPerson(t, .6, 2.6, 1.68, ROLLER, { mood: 'squint', look: -.5, lookY: t > T.annoy + .5 ? -1 : 0 });
  let mid = a.svg + (tp > .7 ? headphones(a.o) : '') + b.svg;
  mid += bigText(t, T.annoy + .6, b.o.x + 70, b.o.y - b.o.h * 1.15, 'ugh', { fs: 40, rot: -6, fill: '#ffd23f', t1: T.annoy + 2 });
  return { bg: busPersp(t, 1, busPas('b', [{ z: 5.4, x: -.85, st: Object.assign({}, HATMAN, { mood: 'frown' }) }])), mid, fg: backHead(fgX(1180, .7), 470, 200, 'bob', { hairC: '#3b2a20', shirt: '#8d99ae' }), f: { bF: 11, bM: 0, bB: 2.8 } };
});
// 3. reverse: you, shocked, look around (over the mom's shoulder)
const PAS_C = busPas('c', [
  { z: 3.7, x: .85, st: { shirt: '#8d99ae', shirt2: '#6c7a92', hair: 'neat', hairC: '#3b2a20', mood: 'frown', look: -.6 } },
  { z: 5.4, x: -.85, st: { shirt: '#ffb3c7', shirt2: '#f48fab', hair: 'curly', hairC: '#3b2a20', mood: 'squint', look: .5 } },
  { z: 7.1, x: .85, st: Object.assign({}, BOSS, { mood: 'frown' }) },
]);
function youReact(t, k, extra = {}) {
  DPC.x = lerp(.12, -.04, k); DPC.f = lerp(720, 780, k); DPC.y = Math.sin(t * 1.5) * .006;
  const pole = dpProj(-.6, 0, 2.25), ft = dpProj(-.22, FLR, 2.25), hy = 1.6 * DPC.f / 2.25;
  const q = t - at('a'), look = q < 0 ? .7 : Math.sin(q * 4.2) * 1;
  const y = youAt(t, -.22, 2.25, Object.assign({ mood: 'shock', look, hands: [[(pole[0] - ft[0]) / (hy / 100) + 2, -92], [19, -36]] }, extra));
  return { bg: busPersp(t, -1, PAS_C), mid: poleAt(-.6, 2.25) + y.svg, fg: backHead(fgX(1150), 450, 190, 'bob', { hairC: '#ff7fb0', shirt: '#ffd23f', strap: true }), f: { bF: 10, bM: 0, bB: 3 }, y };
}
const sh_react = DS((t, k) => { const r = youReact(t, k); r.ui = bigText(t, at('a') - .3, r.y.o.x + 150, r.y.o.y - r.y.o.h * 1.05, '?!', { fs: 64, rot: 8, fill: '#ffd23f', t1: at('a') + 1.4 }); return r; });
// 4. close on the baby in the carrier; your shoulder blurred at the left edge
function babyClose(t, k, X = .05, Z = .95) {
  DPC.x = lerp(X - .05, X + .02, k); DPC.f = lerp(700, 735, k); DPC.y = lerp(.63, .6, k);
  const m = momAt(t, X, Z, { look: -.6 }, null);
  return { m, bg: busPersp(t, 1, PAS_A), mid: m.svg, fg: backHead(fgX(60, .5), 560, 230, 'you') };
}
const sh_babyCU = DS((t, k) => {
  const r = babyClose(t, k);
  r.ui = bub(t, T.b2, T.b2e, r.m.head.x + 360, r.m.head.y - 125, 'Hungry. And my sock fell off.', 'cry', { to: [r.m.head.x + r.m.head.r * .9, r.m.head.y], seed: 7, size: 32 });
  return r;
});
// 5. low angle under the seats: the tiny sock; your shoes; your hand comes down for it
const sh_sock = DS((t, k) => {
  DPC.y = 1.12; DPC.f = lerp(700, 760, k); DPC.x = lerp(-.05, .05, k); DPC.cy = 330;
  const sk = dpProj(.15, FLR, 1.5), ss = 150 / 1.5 / 18;
  const grab = seg(t, at('c') - .5, at('c') - .1), lift = seg(t, at('c') - .1, at('c') + .3);
  let mid = '';
  for (const [x, z] of [[-.35, 1.25], [-.12, 1.3]]) { const p = dpProj(x, FLR, z), r = .09 * DPC.f / z; mid += `<path d="M${p[0]},${p[1] - r * .4} L${p[0] - r * .1},-40" stroke="${INK}" stroke-width="${r * .5}"/><ellipse cx="${p[0] + r * .3}" cy="${p[1] - r * .3}" rx="${r * 1.3}" ry="${r * .7}" fill="#f4f4f4" stroke="${INK}" stroke-width="2"/>`; }
  const sy = sk[1] - 8 * ss - lift * 260;
  mid += sockSVG(sk[0], sy, ss * 1.1, -15);
  if (grab > 0) { const hx = lerp(sk[0] + 300, sk[0] + 10, ioc(grab)), hyy = lerp(-60, sy - 10, ioc(grab)) - lift * 260; mid += `<path d="M${hx + 400},-80 Q${hx + 120},${hyy - 140} ${hx},${hyy}" stroke="${INK}" stroke-width="${13}" fill="none" stroke-linecap="round"/><circle cx="${hx}" cy="${hyy}" r="13" fill="${INK}"/>`; }
  const seat = `<rect x="-100" y="-60" width="1480" height="${190}" fill="#4f6db8"/><rect x="-100" y="100" width="1480" height="30" rx="10" fill="#6d8ad0"/>`;
  return { bg: busPersp(t, 1, PAS_A), mid, fg: seat, f: { bF: 9, bM: 0, bB: 3.5 }, haze: .1 };
});
// 6. you hand the sock over (over the mom's shoulder)
const sh_give = DS((t, k) => {
  const r = youReact(t, k, { mood: t < at('c') + DUR.c ? 'worried' : 'normal', look: .8, lookY: 0 });
  const o = r.y.o, s = o.h / 100;
  o.hands = [o.hands[0], [36, -62]]; const y2 = person(Object.assign({}, o), t);
  r.mid = poleAt(-.6, 2.25) + y2 + sockSVG(o.x + 40 * s, o.y - 66 * s, s * .9, -10);
  return r;
});
// 7. the mom takes it (over your shoulder), then says thanks
function momOTS(t, k, extra = {}) {
  DPC.x = lerp(-.08, .06, k); DPC.f = lerp(720, 770, k); DPC.y = Math.sin(t * 1.6) * .006;
  const m = momAt(t, .3, 2.3, Object.assign({ look: -.6, mood: 'normal' }, extra), .68);
  return { m, bg: busPersp(t, 1, PAS_A), mid: poleAt(.68, 2.3) + m.svg, fg: backHead(fgX(170), 520, 185, 'you'), f: { bF: 11, bM: 0, bB: 2.8 } };
}
const sh_take = DS((t, k) => {
  const q = seg(t, at('d') - .4, at('d') + .2), took = t > at('d') + .2;
  const r = momOTS(t, k, { mood: t > at('d') ? 'happy' : 'shock', hands: [took ? [-24, -62] : mixP([-19, -38], [-34, -64], q), [(dpProj(.68, 0, 2.3)[0] - dpProj(.3, FLR, 2.3)[0]) / (1.72 * DPC.f / 2.3 / 100) - 2, -96]] });
  const s = r.m.o.h / 100;
  if (!took) r.mid += sockSVG(r.m.o.x - 60 * s + q * 20 * s, r.m.o.y - 66 * s, s * .9, 10);
  else r.mid += sockSVG(r.m.o.x - 24 * s, r.m.o.y - 62 * s, s * .9, 10);
  return r;
});
// 8. close: sock goes on the foot, the bottle goes in, the crying stops ("Better.")
const sh_feed = DS((t, k) => {
  const r = babyClose(t, k, .05, .92);
  const hd = r.m.head, s = hd.r / 21;
  if (t < T.sock) { const q = seg(t, T.sock - .8, T.sock); r.mid += sockSVG(lerp(hd.x - 200, hd.x + 9 * s * 1.4, ioc(q)), lerp(hd.y + 120, hd.y + 50 * s * 1.6, ioc(q)), s * 1.4, 10); }
  r.ui = bub(t, T.b3, T.b3e, hd.x + 280, hd.y - 120, 'Better.', 'coo', { to: [hd.x + hd.r * .9, hd.y], seed: 3, size: 34 });
  return r;
});
// 9. mom suspicious
const sh_ask = DS((t, k) => { const r = momOTS(t, k, { mood: 'squint', look: -.8 }); return r; });
// 10. you, a lucky guess (sweat)
const sh_lucky = DS((t, k) => youReact(t, k, { mood: 'worried', look: .8, lookY: 0, sweat: true, mouth: talking('hero', t) ? undefined : 'smirk' }));
// 11. the bus relaxes: from the front, looking back down the aisle
const PAS_R = busPas('r', [
  { z: 3.7, x: .85, st: Object.assign({}, ROLLER, { mood: 'happy' }) },
  { z: 5.4, x: -.85, st: Object.assign({}, HATMAN, { mood: 'normal' }) },
  { z: 7.1, x: .85, st: Object.assign({}, KYLE, { mood: 'happy' }) },
  { z: 8.8, x: -.8, st: Object.assign({}, BOSS, { mood: 'normal' }) },
]);
const sh_relax = DS((t, k) => {
  DPC.x = lerp(.2, -.1, k); DPC.f = lerp(640, 700, k);
  const a = dpPerson(t, -.6, 2.6, 1.72, PHONES, { mood: 'happy', look: .4, hands: [[-21, -84], [19, -35]] });
  const m = momAt(t, .45, 3.1, { mood: 'happy', look: -.3 }, .72);
  return { bg: busPersp(t, -1, PAS_R), mid: poleAt(.72, 3.1) + m.svg + a.svg + headphones(a.o), fg: poleAt(-.95, .9) + backHead(fgX(1200, .6), 520, 180, 'bob', { hairC: '#3b2a20', shirt: '#2f3e66' }), f: { bF: 11, bM: 0, bB: 2.6 } };
});
const sh_relax2 = DS((t, k) => {
  DPC.x = lerp(-.1, .1, k); DPC.f = 760;
  const q = seg(t, at('g') + 3, at('g') + 3.8);
  const a = dpPerson(t, -.1, 1.9, 1.72, PHONES, { mood: 'happy', look: .3, hands: [mixP([-21, -84], [-34, -60], q), mixP([21, -84], [34, -60], q)] });
  const hp = headphones(Object.assign({}, a.o, { y: a.o.y + q * a.o.h * .32 }));
  return { bg: busPersp(t, 1, PAS_A), mid: a.svg + hp, fg: poleAt(.45, .8), f: { bF: 10, bM: 0, bB: 2.8 } };
});
// 12. you pinch your own arm
const sh_pinch = DS((t, k) => {
  DPC.x = lerp(-.05, .05, k); DPC.f = lerp(740, 790, k); DPC.y = .12;
  const pq = seg(t, at('h') + .2, at('h') + .6), ow = t > at('h') + .6 && t < at('h') + 1.4;
  const y = youAt(t, -.1, 2.1, { mood: ow ? 'shock' : 'squint', look: .3, hands: [mixP([-19, -35], [20, -56], pq), [26, -60]], rot: ow ? -3 : 0 });
  const ui = ow ? bigText(t, at('h') + .6, y.o.x + 120, y.o.y - y.o.h * 1.1, 'ow', { fs: 46, rot: 10, fill: '#ff7fb0', t1: at('h') + 1.3 }) : '';
  return { bg: busPersp(t, -1, PAS_C), mid: y.svg, fg: poleAt(.7, .8), f: { bF: 10, bM: 0, bB: 3.2 }, ui };
});
// 13. you, by the window, the city sliding past; slow push
const sh_think = DS((t, k) => {
  DPC.x = lerp(.15, -.05, k); DPC.f = lerp(700, 800, k);
  const pole = dpProj(.95, 0, 2.2), ft = dpProj(.55, FLR, 2.2), hy = 1.6 * DPC.f / 2.2;
  const y = youAt(t, .55, 2.2, { mood: 'normal', look: -.6, lookY: -.2, hands: [[19 - 38, -35], [(pole[0] - ft[0]) / (hy / 100) - 2, -92]] });
  return { bg: busPersp(t, 1, PAS_A), mid: poleAt(.95, 2.2) + y.svg, fg: backHead(fgX(150, .6), 560, 210, 'bob', { hairC: '#6b3b24', shirt: '#3fb68b' }), f: { bF: 11, bM: 0, bB: 2.4 } };
});
// 13b. every baby on the bus (pan): carrier, stroller, a toddler with dad
function babiesRow(t) {
  let mid = '';
  const st = dpProj(-.15, FLR, 3.2), ss = .9 * DPC.f / 3.2 / 100;
  mid += stroller(st[0], st[1], t, { s: ss * 1.0, col: '#ff7fb0' }); const se = strollerSeat(st[0], st[1], { s: ss });
  mid += baby(se.x, se.y + 14 * ss, t, { stage: 'infant', state: 'calm', onesie: '#9fd8ff', hair: 'tuft', s: 1.3 * ss, seed: 11 });
  const d = dpPerson(t, .75, 3.6, 1.75, DADST, { mood: 'normal', look: -.4 });
  mid += d.svg;
  return mid;
}
const sh_babies = DS((t, k) => {
  DPC.x = lerp(-.35, .35, k); DPC.f = 700;
  const m = momAt(t, -.75, 2.4, { mood: 'happy', look: .3 }, -1.05);
  return { bg: busPersp(t, 1, busPas('d', [{ z: 7.1, x: -.85, st: Object.assign({}, HATMAN) }])), mid: babiesRow(t) + poleAt(-1.05, 2.4) + m.svg, fg: poleAt(.2, .7), f: { bF: 11, bM: 0, bB: 2.6 } };
});
// 14. back of the bus: a toddler points at a giant fuzzy hat
function fuzzyHat(o) { const s = o.h / 100, hy = o.y - 83 * s; let g = `<g transform="translate(${o.x},${hy}) scale(${s})">`; for (let i = 0; i < 14; i++) { const a = Math.PI * (1.02 + i * .07); g += `<circle cx="${Math.cos(a) * 24}" cy="${-10 + Math.sin(a) * 26}" r="11" fill="${i % 2 ? '#ff9f43' : '#ffb347'}"/>`; } g += `<circle cx="0" cy="-46" r="12" fill="#ff6b6b"/><circle cx="0" cy="-20" r="22" fill="#ffb347"/></g>`; return g; }
const sh_hat = DS((t, k) => {
  DPC.x = lerp(.1, -.1, k); DPC.f = lerp(720, 780, k);
  const hm = dpPerson(t, .65, 2.5, 1.75, HATMAN, { mood: t > T.hatTouch ? 'worried' : 'normal', look: -.7, hands: t > T.hatTouch ? [[-19, -35], [12, -104]] : null });
  const hsvg = hm.svg + fuzzyHat(hm.o);
  const d = dpPerson(t, -.85, 2.5, 1.75, DADST, { mood: 'happy', look: .6 });
  const seatT = dpProj(-.15, .75, 2.4), seatB = dpProj(-.15, FLR, 2.4), sw = .62 * DPC.f / 2.4, ts = 1.9 * d.o.h / 290 * .8;
  const tb = { stage: 'toddler', state: t > T.b4 && t < T.b4e ? 'babble' : 'calm', onesie: '#ffe07a', hair: 'tuft', hairC: '#3b2a20', arms: 'point', s: ts, seed: 12 };
  const seat = `<rect x="${seatT[0] - sw / 2}" y="${seatT[1]}" width="${sw}" height="${seatB[1] - seatT[1]}" rx="14" fill="#4f6db8"/><rect x="${seatT[0] - sw / 2}" y="${seatT[1]}" width="${sw}" height="${sw * .12}" rx="10" fill="#6d8ad0"/>`;
  const mid = d.svg + seat + baby(seatT[0], seatT[1] + 4, t, tb) + hsvg;
  const th = babyHead(seatT[0], seatT[1] + 4, tb);
  const ui = bub(t, T.b4, T.b4e, th.x - 60, th.top - 80, 'Man. Funny hat.', 'babble', { to: [th.x, th.top + 10], seed: 5, size: 30 });
  return { bg: busPersp(t, -1, PAS_C), mid, fg: backHead(fgX(1220, .6), 560, 190, 'bob', { hairC: '#2b2030', shirt: '#b9a3e3' }), f: { bF: 11, bM: 0, bB: 2.8 }, ui };
});
// 15. the bump: everyone jolts; a baby in a stroller loves it
const sh_bump = DS((t, k) => {
  const j = t - T.bump, jy = j > 0 && j < .5 ? Math.sin(j * 30) * (1 - j / .5) * .06 : 0;
  DPC.x = lerp(-.1, .1, k); DPC.f = 760; DPC.y = jy;
  const st = dpProj(.05, FLR, 2.0), ss = .9 * DPC.f / 2.0 / 100, se = strollerSeat(st[0], st[1], { s: ss });
  const bb = { stage: 'infant', state: t > T.b5 ? 'giggle' : 'calm', onesie: '#b8e8a8', hair: 'bow', arms: 'up', s: 1.3 * ss, seed: 13 };
  let mid = stroller(st[0], st[1], t, { s: ss, col: '#4ecdc4' }) + baby(se.x, se.y + 14 * ss + (j > 0 && j < .4 ? -12 * Math.sin(j / .4 * Math.PI) : 0), t, bb);
  const hb = babyHead(se.x, se.y + 14 * ss, bb);
  const ui = bub(t, T.b5, T.b5e, hb.x + 170, hb.top - 40, 'Bumpy! Again!', 'coo', { to: [hb.x + 20, hb.top + 10], seed: 8, size: 32 });
  return { bg: busPersp(t, 1, PAS_A), mid, fg: backHead(fgX(170, .6), 560, 200, 'you'), f: { bF: 11, bM: 0, bB: 2.8 }, ui };
});
// 16. the doors open on a jackhammer; a baby by the door whimpers
const sh_door = DS((t, k) => {
  DPC.x = lerp(.1, -.05, k); DPC.f = lerp(740, 790, k);
  const op = seg(t, T.door, T.door + .5);
  const d = dpPerson(t, -.4, 2.1, 1.72, ROLLER, { mood: 'worried', look: .5, hands: [[-16, -30], [16, -30]] });
  const bo = { stage: 'infant', state: t > T.b6 ? 'whimper' : 'calm', onesie: '#9fd8ff', hair: 'fuzz', hairC: '#3b2a20', s: 1.9 * d.o.h / 290 * .72, seed: 14 };
  const bx = d.o.x, by = d.o.y - 27 * d.o.h / 100;
  // doorway light on the right wall
  const door = dpPoly([dpProj(1.25, -.6, 1.4), dpProj(1.25, -.6, 2.6), dpProj(1.25, FLR, 2.6), dpProj(1.25, FLR, 1.4)], '#fff6d6', `opacity="${.25 + op * .7}"`);
  const dust = op > 0 ? Array.from({ length: 14 }, (_, i) => { const p = dpProj(1.2 - ((t * 1.3 + rnd(i)) % 1) * 1.2, -.3 + rnd(i + 4) * 1.6, 1.5 + rnd(i + 8) * 1); return `<circle cx="${p[0]}" cy="${p[1]}" r="${2 + rnd(i) * 4}" fill="#e0d2b8" opacity=".7"/>`; }).join('') : '';
  const mid = door + dust + d.svg + baby(bx, by, t, bo);
  const hb = babyHead(bx, by, bo);
  const ui = bub(t, T.b6, T.b6e, hb.x - 190, hb.top - 50, 'Too loud.', 'whimper', { to: [hb.x - 10, hb.top + 10], seed: 9, size: 32 }) + (op > 0 ? bigText(t, T.door + .15, 1090, 210, 'BRRRR', { fs: 44, rot: -8, fill: '#ffd23f', t1: T.door + 2 }) : '');
  return { bg: busPersp(t, 1, PAS_A), mid, fg: poleAt(.35, .75), f: { bF: 11, bM: 0, bB: 2.6 }, ui };
});
// 17. you on the sidewalk, the bus pulls away; you walk toward us
const sh_street = DS((t, k) => {
  DPC.x = lerp(.4, -.35, k); DPC.f = lerp(660, 780, k); DPC.y = .05 + Math.sin(t * 2.3) * .02;
  const z = lerp(5.8, 3.0, k);
  const y = youAt(t, -.5, z, { mood: 'worried', look: .2, walk: t * 9 });
  const busZ = lerp(2.6, 24, ioc(k));
  return { bg: streetPersp(t, { busZ }), mid: y.svg, fg: `<rect x="${fgX(140, .6) - 30}" y="-20" width="60" height="760" fill="#3a3550"/><rect x="${fgX(140, .6) - 30}" y="-20" width="18" height="760" fill="#fff" opacity=".2"/>`, f: { bF: 12, bM: 0, bB: 2.4 }, haze: .1, hazeC: '#e8f6ff' };
});
// ---------- flash-forwards ----------
const sh_ffWed = DS((t, k) => {
  DPC.x = lerp(-.15, .15, k); DPC.f = lerp(700, 750, k);
  let mid = '', ui = '';
  const carts = [[-.95, 3.4, 'cry', 'Nap. NOW.', -1], [.95, 3.9, 'babble', 'Cookies!', 1], [-.9, 6.2, 'coo', 'Shiny!', -1], [.85, 7.4, 'whimper', 'Where Mama?', 1]];
  for (let i = carts.length - 1; i >= 0; i--) { const [X, Z, kind, txt, sd] = carts[i], p = dpProj(X, FLR, Z), cs = 1.1 * DPC.f / Z / 100, seat = cartSeat(p[0], p[1], cs, { flip: X > 0 });
    const bo = { stage: 'infant', state: kind, onesie: BB.onesie[i + 1], s: 1.25 * cs, seed: 20 + i, flip: X > 0 }; mid += cart(p[0], p[1], cs, t, { flip: X > 0 }) + baby(seat.x, seat.y + 10 * cs, t, bo);
    const hb = babyHead(seat.x, seat.y + 10 * cs, bo); ui += bub(t, T.ffWed + .2 + i * .25, T.ffWed + 9, hb.x + sd * (i < 2 ? 40 : 190), hb.top - (i < 2 ? 50 : 110), txt, kind, { to: [hb.x, hb.top + 6], seed: 30 + i, size: i < 2 ? 30 : 22 }); }
  const y = youAt(t, 0, 2.2, { mood: 'worried', hands: [[-24, -86], [24, -86]], look: Math.sin(t * 6) * .6 });
  return { bg: aislePersp(t), mid: mid + y.svg, fg: '', f: { bF: 12, bM: 0, bB: 2.6 }, ui: ui + flashTag(t, T.ffWed, 'WEDNESDAY') + flashFX(t, T.ffWed), hazeC: '#ffffff' };
});
const sh_ffThu = DS((t, k) => {
  DPC.x = lerp(.15, -.1, k); DPC.f = lerp(720, 790, k);
  const y = youAt(t, -.5, 2.5, { mood: 'happy', look: .9 });
  const hc = dpProj(.45, FLR, 2.6), cs = 1.0 * DPC.f / 2.6 / 100;
  const chair = `<rect x="${hc[0] - 34 * cs}" y="${hc[1] - 95 * cs}" width="${68 * cs}" height="${10 * cs}" rx="${4 * cs}" fill="#c48a5c" stroke="${INK}" stroke-width="2"/><path d="M${hc[0] - 30 * cs},${hc[1] - 85 * cs} L${hc[0] - 40 * cs},${hc[1]} M${hc[0] + 30 * cs},${hc[1] - 85 * cs} L${hc[0] + 40 * cs},${hc[1]}" stroke="#8a5a3c" stroke-width="${5 * cs}"/>`;
  const bo = { stage: 'infant', state: 'calm', onesie: '#ffc89a', hair: 'tuft', s: .8 * cs, seed: 40, look: -1 };
  const mid = cafeTable(0, 2.5, t) + y.svg + chair + baby(hc[0], hc[1] - 95 * cs, t, bo);
  const hb = babyHead(hc[0], hc[1] - 95 * cs, bo);
  const ui = bub(t, T.ffThu + .4, T.ffThu + 9, y.o.x + 40, y.o.y - y.o.h * 1.35, 'Yeah. Me too.', 'coo', { to: [y.o.x + 10, y.o.y - y.o.h * 1.05], seed: 41, size: 28 }) + bigText(t, T.ffThu + 1.1, hb.x + 30, hb.top - 20, '!', { fs: 60, fill: '#ffd23f' });
  return { bg: cafePersp(t), mid, fg: backHead(fgX(1200, .6), 540, 200, 'bob', { hairC: '#3b2a20', shirt: '#5fae6e' }), f: { bF: 12, bM: 0, bB: 2.6 }, ui: ui + flashTag(t, T.ffThu, 'THURSDAY') + flashFX(t, T.ffThu), hazeC: '#1f3b33', haze: .1 };
});
const sh_ffFri = DS((t, k) => {
  DPC.x = lerp(-.3, .2, k); DPC.f = lerp(640, 840, k);
  const raise = seg(t, T.ffFri + .8, T.ffFri + 1.6), knock = t > T.ffFri + 2.4 ? Math.abs(Math.sin((t - T.ffFri - 2.4) * 9)) * 4 : 0;
  const y = youAt(t, .45, 3.0, { mood: 'worried', look: .9, flip: false, hands: [[-19, -35], mixP([19, -35], [34, -82], raise).map((v, i) => v + (i === 0 ? knock : 0))] });
  const ui = bub(t, T.ffFri + .6, T.ffFri + 9, 1010, 250, 'HURTS.', 'cry', { rough: 1, seed: 51, size: 30, to: [1120, 330] }) + flashTag(t, T.ffFri, 'FRIDAY NIGHT') + flashFX(t, T.ffFri);
  return { bg: hallPersp(t, { night: true }) + motes(t, 50, 0, 0, 1280, 640, '#ffe8b0'), mid: y.svg, fg: backHead(fgX(150, .6), 600, 200, 'bob', { hairC: '#2b2030', shirt: '#4a4672' }), f: { bF: 12, bM: 0, bB: 2.2 }, ui, hazeC: '#1d2550', haze: .12 };
});

// Friday night, closer: the light under door 4B, the rough cry behind it, your knuckles
const sh_ffFri2 = DS((t, k) => {
  const z = 1 + .12 * k, cx = 640, ox = lerp(20, -20, k);
  const tr = s => `<g transform="translate(${cx + ox},360) scale(${z}) translate(${-cx},-360)">${s}</g>`;
  const kn = t - (at('n') + 2.1), hit = kn > 0 && kn < 1.2 ? Math.abs(Math.sin(kn * 9)) : 0, glow = .55 + .15 * Math.sin(t * 2.6);
  let wall = `<rect x="-200" y="-200" width="1680" height="1200" fill="#403d66"/>`;
  for (let x = -200; x < 1480; x += 64) wall += `<rect x="${x}" y="-200" width="30" height="1200" fill="#46436f"/>`;
  let door = `<rect x="430" y="-40" width="420" height="700" fill="#2f2c55"/><rect x="450" y="-20" width="380" height="660" fill="#7a5a42" stroke="${INK}" stroke-width="4"/>`;
  door += `<rect x="490" y="30" width="300" height="230" rx="10" fill="#6b4f3a"/><rect x="490" y="300" width="300" height="300" rx="10" fill="#6b4f3a"/>`;
  door += `<rect x="580" y="90" width="120" height="70" rx="10" fill="#c9b26a" stroke="${INK}" stroke-width="3"/>${label(640, 140, '4B', 44, 700, '#3a2a20')}<circle cx="790" cy="360" r="16" fill="#ffd23f" stroke="${INK}" stroke-width="3"/>`;
  door += `<rect x="450" y="634" width="380" height="10" fill="#ffd27a" opacity="${glow + .3}"/><ellipse cx="640" cy="690" rx="320" ry="60" fill="#ffd27a" opacity="${glow * .6}" filter="url(#blur6)"/>`;
  const fx = 820 + (1 - hit) * 40, fy = 250;
  const fist = `<path d="M1400,900 Q1150,520 ${fx},${fy}" stroke="${INK}" stroke-width="40" fill="none" stroke-linecap="round"/><circle cx="${fx}" cy="${fy}" r="42" fill="${INK}"/>` + (hit > .85 ? `<path d="M${fx - 60},${fy - 50} l-30,-20 M${fx - 70},${fy} l-36,0 M${fx - 60},${fy + 50} l-30,20" stroke="#ffd23f" stroke-width="6" stroke-linecap="round"/>` : '');
  const ui = bub(t, at('n') + .9, TL.end, 640 + ox, 470, 'HURTS.', 'cry', { rough: 1, seed: 52, size: 40 });
  return { bg: tr(wall + motes(t, 60, 0, 0, 1280, 720, '#ffe8b0')), mid: tr(door) + fist, fg: '', f: { bF: 0, bM: 0, bB: 2 }, ui, hazeC: '#1d2550', haze: .06 };
});

// ================= timeline =================
CH.fadeOut = .6;
MUS('soft', 'track:weekly_fair');
S(sh_open);
T.cry0 = TL.cur + .5; X('bb', .5, { name: '01_newborn_cry_a', amp: .75 }); X('bb', 2.6, { name: '01_newborn_cry_c', amp: .7 });
T.b1 = TL.cur + 1.8; T.b1e = TL.cur + 4.6;
Wt(3.3); T.annoy = TL.cur;
S(sh_annoyed); X('bb', .3, { name: '01_newborn_cry_b', amp: .55 }); X('whoosh', .5, { amp: .2 });
Wt(1.7);
S(sh_react); X('bb', 1.2, { name: '01_newborn_cry_d', amp: .35 });
L('a', .25);
TL.shots.push({ a: at('a') + 1.55, f: sh_babyCU });
T.b2 = TL.cur - .05; T.b2e = TL.cur + 2.5; X('bb', -.05, { name: '01_newborn_cry_a', amp: .7 }); X('bb', 1.5, { name: '01_newborn_cry_c', amp: .5 });
Wt(2.7);
S(sh_sock); MUS('groove', 'track:weekly_fair');
L('b', .3); X('bb', 0, { name: '01_newborn_cry_b', amp: .3 });
S(sh_give);
L('c', .2); X('pop', -.05, { amp: .2 });
S(sh_take);
L('d', .2); X('bb', .4, { name: '01_newborn_cry_d', amp: .35 });
S(sh_feed);
T.sock = TL.cur + .9; T.bottle = TL.cur + 1.5; T.fed = TL.cur + 1.8; T.b3 = TL.cur + 1.95; T.b3e = TL.cur + 3.5;
X('bb', 0, { name: '01_newborn_cry_c', amp: .55 }); X('pop', .9, { amp: .25 }); X('bb', 1.95, { name: '03_baby_coo_d', amp: .8 });
Wt(3.5);
S(sh_ask); L('e', .25);
S(sh_lucky); L('f', .35);
S(sh_relax); L('g', .3);
TL.shots.push({ a: at('g') + 2.7, f: sh_relax2 });
S(sh_pinch); L('h', .3); X('pop', at('h') + .6 - TL.cur, { amp: .15 });
S(sh_think); L('i', .3);
TL.shots.push({ a: at('i') + 3.6, f: sh_babies });
S(sh_hat); T.b4 = TL.cur + .2; T.b4e = TL.cur + 2.4; X('bb', .2, { name: '02_toddler_babble_c', amp: .8 });
Wt(1.6); L('j', .25); T.hatTouch = at('j') + .9;
S(sh_bump); T.bump = TL.cur + .5; T.b5 = TL.cur + .85; T.b5e = TL.cur + 2.6; X('thud', .5, { amp: .6 }); X('bb', .85, { name: '09_baby_giggle_a', amp: .8 });
Wt(2.6);
S(sh_door); T.door = TL.cur + .3; T.b6 = TL.cur + 1.0; T.b6e = TL.cur + 2.6; X('noiseburst', .3, { d: 1.8, a: 120, b: 1800, amp: .25, seed: 4 }); X('bb', 1.0, { name: '04_baby_whimper_c', amp: .8 });
Wt(2.6);
S(sh_street); MUS('soft', 'track:weekly_fair'); L('k', .35);
S(sh_ffWed); T.ffWed = TL.cur; MUS('busy', 'track:weekly_fair'); X('whoosh', 0, { amp: .35 }); X('bb', .2, { name: '11_chaos_food_court', amp: .45, dur: 3.2 }); Wt(.5); L('l', .6);
S(sh_ffThu); T.ffThu = TL.cur; MUS('soft', 'track:weekly_fair'); X('whoosh', 0, { amp: .35 }); X('bb', .4, { name: '10_adult_coo_b', amp: .8 }); Wt(.4); L('m', .5);
S(sh_ffFri); T.ffFri = TL.cur; MUS('break', 'track:weekly_fair'); X('whoosh', 0, { amp: .35 }); X('bb', .6, { name: '05_pain_cry_rough_a', amp: .4 }); X('thud', 2.4, { amp: .35 }); X('thud', 2.75, { amp: .35 }); Wt(.3); L('n', .9);
TL.shots.push({ a: at('n') + 1.7, f: sh_ffFri2 });
MUS('stop', 'track:weekly_fair');
TL.shots.sort((p, q) => p.a - q.a);
END(.3);
