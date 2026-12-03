// ch08 — The upside (storyboard 7.1–7.5)  counter holds 1'0"
// wide day pacer (lib pacer pill is 330px, too narrow for WEDNESDAY)
function cPacer(t, t0, day, h0, m0, h1, m1, dur = 3.2) {
  const g = pacer(t, t0, day, h0, m0, h1, m1, dur); if (!g) return '';
  return g.replace('<rect width="330"', '<rect width="400"').replace('text-anchor="end" fill="#fff">', 'text-anchor="end" fill="#fff" dx="70">');
}
const P8 = 16;                 // px per inch: 12" hero ≈ 192 px
const CTOP = 600 - 36 * P8;    // counter top (36" counter) = 24
function c08_wall(t) {
  let s = `<rect x="-1400" y="-1200" width="4200" height="1900" fill="#ffe7cc"/>`;
  for (let x = -1400; x < 2800; x += 180) s += `<rect x="${x}" y="-1200" width="78" height="1900" fill="#ffdcb8" opacity=".5"/>`;
  s += `<rect x="900" y="-700" width="900" height="690" rx="20" fill="#7dc7f2"/><rect x="900" y="-700" width="900" height="690" rx="20" fill="none" stroke="#fff" stroke-width="40"/><path d="M1350,-700 v690 M900,-355 h900" stroke="#fff" stroke-width="30"/>`;
  s += `<circle cx="1600" cy="-560" r="90" fill="#fff2b3"/>`;
  for (let i = 0; i < 3; i++) { const cx = 950 + ((t * 25 + i * 300) % 820); s += `<ellipse cx="${cx}" cy="${-500 + i * 110}" rx="80" ry="26" fill="#fff" opacity=".85"/>`; }
  s += `<rect x="-1400" y="600" width="4200" height="600" fill="#d9a77a"/>`;
  for (let y = 600; y < 1200; y += 60) s += `<path d="M-1400,${y} H2800" stroke="#c48f62" stroke-width="4"/>`;
  return s;
}
function c08_counter() {
  let s = `<rect x="-1400" y="${CTOP + 30}" width="2160" height="${600 - CTOP - 30}" fill="#4fb5a5"/>`;
  for (let x = -1200; x < 760; x += 400) s += `<rect x="${x}" y="${CTOP + 70}" width="360" height="${600 - CTOP - 110}" rx="10" fill="none" stroke="#3f9a8b" stroke-width="8"/><circle cx="${x + 320}" cy="${CTOP + 120}" r="12" fill="#2f7d70"/>`;
  s += `<rect x="-1420" y="${CTOP}" width="2200" height="34" rx="10" fill="#f7f3ec"/>`;
  // mug + fruit bowl on the counter (huge at this scale)
  s += `<rect x="60" y="${CTOP - 64 * 1.6}" width="${64 * 1.4}" height="${64 * 1.6}" rx="16" fill="#ff7a3d"/><path d="M${60 + 90},${CTOP - 75} q50,0 50,35 q0,35 -50,35" stroke="#ff7a3d" stroke-width="16" fill="none"/>`;
  s += `<path d="M-520,${CTOP} q120,-90 240,0z" fill="#ffd23f"/>`;
  return s;
}
function c08_dust(t, t0, x, y) {
  const k = t - t0; if (k < 0 || k > .8) return '';
  let s = ''; for (let i = 0; i < 7; i++) { const a = Math.PI * (1 + i / 6); s += `<circle cx="${x + Math.cos(a) * (20 + k * 90)}" cy="${y + Math.sin(a) * (8 + k * 30)}" r="${12 * (1 - k / .8)}" fill="#efe2d0" opacity="${1 - k / .8}"/>`; }
  return s;
}
// 7.1 fall off the counter, land, dust off
function sh_fall(t, lt) {
  const tw = 1.1, tf = 1.35, tl = 2.25;
  let x, y, o = {};
  if (lt < tw) { x = lerp(560, 735, lt / tw); y = CTOP; o = { walk: lt * 9, look: -.6 }; }
  else if (lt < tf) { x = 735 + (lt - tw) * 40; y = CTOP; o = { mood: 'shock', arms: 'up', rot: Math.sin(lt * 30) * 8 }; }
  else if (lt < tl) { const k = (lt - tf) / (tl - tf); x = 745 + k * 80; y = lerp(CTOP, 600, k * k); o = { mood: 'shock', arms: 'up', rot: k * 40 }; }
  else { x = 825; y = 600; const k = lt - tl; o = { sq: k < .4 ? [1 + .25 * Math.sin(k * 20) * (1 - k / .4), 1 - .3 * Math.sin(k * 20) * (1 - k / .4)] : [1, 1], mood: k > .8 ? 'happy' : 'normal', arms: k > .8 && k < 2.2 ? (Math.floor(k * 6) % 2 ? 'hips' : 'down') : (k >= 2.2 ? 'thumb' : 'down'), hands: k > .8 && k < 2.2 ? [[-10 + Math.sin(k * 25) * 6, -45], [12 + Math.sin(k * 25 + 1) * 6, -40]] : undefined }; }
  const h = hero(t, x, Object.assign({ y, ppi: P8 }, o));
  const cy = clamp(y - 140, CTOP - 120, 470);
  return { world: c08_wall(t) + c08_counter() + person(h, t) + c08_dust(t, sh_fall.a + tl, 825, 600), hero: h, cam: C(1.05 + .55 * ioc(seg(lt, 2.3, 4.2)), 700 + (x - 700) * (.4 + .6 * ioc(seg(lt, 2.3, 4.2))), cy - 40 * ioc(seg(lt, 2.3, 4.2))), screen: cPacer(t, 0, 'WEDNESDAY', 9, 40, 9, 44, 3.4) };
}
// 7.2 Haldane quote card over the blurred kitchen; a tiny mouse keeps dropping down a shaft
function c08_mouse(x, y, s) { return `<g transform="translate(${x},${y}) scale(${s})"><path d="M10,-6 q18,-4 22,-16" stroke="#c9b8c7" stroke-width="2.5" fill="none"/><ellipse cx="0" cy="-8" rx="13" ry="9" fill="#b8b4c4"/><circle cx="-9" cy="-16" r="5" fill="#b8b4c4"/><circle cx="-9" cy="-16" r="2.6" fill="#ffb3c7"/><circle cx="-12" cy="-9" r="1.6" fill="#17151f"/></g>`; }
function sh_quote(t, lt, sh) {
  const h = hero(t, 825, { ppi: P8, mood: 'happy' });
  const t0 = sh.a + .15, k = pop(t, t0, .45);
  let scr = quoteBig(t, t0, { head: 'ON BEING THE RIGHT SIZE', big: '1,000 YARDS', per: 1.45, src: 'J.B.S. Haldane, 1926',
    lines: ['"You can drop a mouse down a', 'thousand-yard mine shaft; and, on', 'arriving at the bottom, it gets a', 'slight shock and walks away."'] });
  if (k) {
    const bob = Math.sin((t - t0) * 1.6) * 6, cyc = ((t - t0) % 1.8) / 1.8;
    const my = cyc < .7 ? -70 + (cyc / .7) * (cyc / .7) * 210 : 140, walk = cyc >= .7 ? (cyc - .7) * 60 : 0;
    scr += `<g transform="translate(640,${360 + bob}) scale(${k})"><rect x="350" y="-80" width="70" height="236" fill="#2c2840"/><path d="M350,-80 V156 M420,-80 V156" stroke="#6d6880" stroke-width="4"/>${c08_mouse(385 + walk, my, 1.2)}${cyc >= .7 && cyc < .8 ? label(400, 120, '!', 26, 700, '#ffd23f') : ''}</g>`;
  }
  return { world: c08_wall(t) + c08_counter() + person(h, t), hero: h, blur: true, screen: scr, cam: C(1.1, 760 + lt * 8, 420) };
}
// 7.3 slow parachute drift with air lines streaming up
function sh_drift(t, lt, sh) {
  const D = sh.b - sh.a, k = lt / D, y = lerp(CTOP - 40, 600, k);
  const h = hero(t, 820, { y, ppi: P8, arms: 'up', mood: 'happy', rot: Math.sin(lt * 2.2) * 6 });
  let air = '';
  for (let i = 0; i < 9; i++) { const ax = 700 + i * 30, ph = (lt * 1.8 + i * .37) % 1; air += `<path d="M${ax},${y - 40 + 260 - ph * 520} v-70" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="${.8 * Math.sin(ph * Math.PI)}"/>`; }
  return { world: c08_wall(t) + c08_counter() + air + person(h, t), hero: h, cam: C(1.6, 820, y - 120) };
}
// 7.4 grape trophy, low angle on the countertop (countertop = GROUND here)
function c08_top(t) {
  let s = c08_wall(t).replace('#d9a77a', '#f7f3ec');
  s += `<rect x="-1400" y="600" width="4200" height="40" fill="#efe9df"/><ellipse cx="1150" cy="600" rx="260" ry="60" fill="#ffffff"/><path d="M890,600 q260,140 520,0" fill="#e8eef2"/>`;
  for (let i = 0; i < 6; i++) s += `<circle cx="${1050 + i * 40}" cy="${560 - (i % 2) * 30}" r="34" fill="#7c4dbe"/>`;
  return s;
}
function sh_grape(t, lt, sh) {
  const lift = ioc(seg(t, at('d') + 2.3, at('d') + 3.3));
  const hy = lerp(-38, -112, lift);
  const strain = lift < .95 && t > at('d') + 1.2 ? Math.sin(lt * 40) * 2.5 : 0;
  const h = hero(t, 600, { ppi: P8 * 1.6, mood: lift > .5 ? 'happy' : 'squint', sweat: lift < .9, hands: [[-9, hy], [9, hy]], hold: `<g transform="translate(-9,-4) scale(1.3)">${GRAPE}</g>`, dy: lift > .9 ? Math.sin(lt * 10) * 3 : 0, rot: strain });
  let fx = '';
  if (lift > .9) for (let i = 0; i < 30; i++) { const a = i * 2.4 + lt * .9, r = 120 + ((lt * 160 + i * 37) % 260); fx += `<path transform="translate(${600 + Math.cos(a) * r},${h.top + 40 + Math.sin(a) * r * .6}) rotate(${lt * 200 + i * 40})" d="M-6,-6 h12 v12 h-12z" fill="${['#ffd23f', '#ff7fb0', '#4ecdc4', '#ff7a3d'][i % 4]}"/>`; }
  let spot = `<path d="M600,-500 L380,600 L820,600Z" fill="#fff6c9" opacity="${.35 * lift}"/>`;
  for (const [sx, ph] of [[-200, 0], [1400, 2]]) { const a = Math.sin(lt * 2.1 + ph) * .6; spot += `<path transform="translate(${sx},-400) rotate(${a * 57})" d="M0,0 L-160,1100 L160,1100Z" fill="#fff" opacity=".22"/>`; }
  return { world: c08_top(t) + spot + person(h, t) + fx, hero: Object.assign({}, h, { top: h.y - h.h * lerp(1.16, 1.47, lift) }), cam0: [C(1.1, 720, 500), C(2.05, 580, 380)] };
}
function sh_happy(t, lt) {
  const h = hero(t, 600, { ppi: P8 * 1.6, mood: 'happy', hands: [[-9, -112], [9, -112]], hold: `<g transform="translate(-9,-4) scale(1.3)">${GRAPE}</g>`, dy: -Math.abs(Math.sin(lt * 5)) * 12 });
  let sp = ''; for (let i = 0; i < 6; i++) { const a = lt * 1.5 + i; sp += `<path transform="translate(${600 + Math.cos(a) * 170},${330 + Math.sin(a) * 90}) scale(${.8 + .4 * Math.sin(lt * 6 + i)})" d="M0,-14 Q2,-2 14,0 Q2,2 0,14 Q-2,2 -14,0 Q-2,-2 0,-14Z" fill="#fff6a8"/>`; }
  for (let i = 0; i < 18; i++) { const cx = 300 + rnd(i) * 620, cy = ((lt * 140 + rnd(i + 7) * 700) % 760) - 120; sp += `<path transform="translate(${cx},${cy}) rotate(${lt * 260 + i * 33})" d="M-6,-6 h12 v12 h-12z" fill="${['#ffd23f', '#ff7fb0', '#4ecdc4', '#ff7a3d'][i % 4]}"/>`; }
  return { world: c08_top(t) + person(h, t) + sp, hero: Object.assign({}, h, { top: h.y - h.h * 1.47 }) };
}
// --- timeline ---
MUS('groove');
S(sh_fall, {}); sh_fall.a = TL.cur; X('whistlefall', 1.35); X('pat', 2.25); X('whoosh', 2.3, { dur: .3, amp: .25 }); Wt(.2); L('a', .6);
S(sh_quote, {}); X('cardpop', .15); L('b', 1.0);
S(sh_drift, {}); X('wind', 0, { amp: .25 }); L('c', .5);
S(sh_grape, {}); L('d', .2); X('cheer', 2.3 - DUR.d - .2, { amp: .4 }); Wt(.6);
S(sh_happy, { cam: [C(1.3, 600, 380), C(1.9, 600, 340)] }); L('e', 1.6);
END(.2);
