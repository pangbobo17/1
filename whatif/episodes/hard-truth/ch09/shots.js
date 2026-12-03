// ch09 — One inch (storyboard 8.1–8.12)  counter 1'0" -> 2" (questionnaire x10) -> 1" ("Right.")
function cPacer(t, t0, day, h0, m0, h1, m1, dur = 3.2) {
  const g = pacer(t, t0, day, h0, m0, h1, m1, dur); if (!g) return '';
  return g.replace('<rect width="330"', '<rect width="400"').replace('text-anchor="end" fill="#fff">', 'text-anchor="end" fill="#fff" dx="70">');
}
window.CH.drift = 18;
const P9 = 16;
// ---------- table-top world (GROUND = table surface) ----------
function c09_table(t) {
  let s = `<rect x="-1400" y="-1200" width="4200" height="1900" fill="#ffe7cc"/>`;
  for (let x = -1400; x < 2800; x += 180) s += `<rect x="${x}" y="-1200" width="78" height="1900" fill="#ffdcb8" opacity=".5"/>`;
  s += `<circle cx="1000" cy="-200" r="520" fill="url(#lamp)"/>`;
  s += `<rect x="-1400" y="600" width="4200" height="600" fill="#f08a5d"/><rect x="-1400" y="600" width="4200" height="22" fill="#f7a57d"/>`;
  return s;
}
const QS = [['Floss daily?', 1], ['Exercise every day?', 1], ['Eat all your vegetables?', 1], ['Read the terms and conditions?', 1], ['Sleep eight hours?', 1], ['Never late?', 1], ['Return every shopping cart?', 1], ['Ever cheated at Monopoly?', 0], ['Love your job?', 1], ['Ever lied on a questionnaire?', 0]];
const c09_ticks = () => TL.ev.filter(e => e.d < 0).slice(0, 10).map(e => e.t);
const QX = 140, QY = 70; // clipboard origin
const rowY = i => QY + 132 + i * 37;
const boxX = a => QX + (a ? 330 : 395);
function c09_clipboard(t, slide = 0) {
  const tk = c09_ticks();
  let s = `<g transform="translate(${slide},0)" filter="url(#ds)"><rect x="${QX}" y="${QY}" width="470" height="530" rx="22" fill="#c49a6c"/><rect x="${QX + 20}" y="${QY + 30}" width="430" height="485" rx="6" fill="#fffdf6"/>`;
  s += `<rect x="${QX + 20}" y="${QY + 30}" width="430" height="56" fill="#4a90e2"/>${label(QX + 235, QY + 67, 'SUBJECT SURVEY', 24, 700, '#fff')}<rect x="${QX + 175}" y="${QY - 6}" width="120" height="42" rx="10" fill="#b8c4cc"/>`;
  s += label(QX + 341, QY + 112, 'Yes', 15, 700, '#6d6880') + label(QX + 406, QY + 112, 'No', 15, 700, '#6d6880');
  QS.forEach(([q, a], i) => {
    const y = rowY(i);
    s += label(QX + 34, y + 6, q, 16, 600, '#1b1a2a', 'start');
    for (const b of [1, 0]) s += `<rect x="${boxX(b) - 9}" y="${y - 12}" width="20" height="20" rx="4" fill="none" stroke="#1b1a2a" stroke-width="2"/>`;
    if (tk[i] != null && t >= tk[i]) { const k = clamp((t - tk[i]) / .12); const bx = boxX(a); s += `<path d="M${bx - 6},${y - 2} l6,7 l${12 * k},${-14 * k}" stroke="#ff3b5c" stroke-width="4" fill="none" stroke-linecap="round"/>`; }
  });
  return s + `</g>`;
}
function c09_pencilHand(t, x, y) { // lab-coat sleeve from the top-left + hand holding a pencil, tip at (x,y)
  return `<g><path d="M${x - 420},-500 L${x - 40},${y - 110} L${x + 20},${y - 70} L${x - 330},-500Z" fill="#fff" stroke="#d6dbe4" stroke-width="4"/><circle cx="${x - 6}" cy="${y - 80}" r="26" fill="#e9b88f"/><g transform="translate(${x},${y}) rotate(-35)"><rect x="-8" y="-150" width="16" height="140" fill="#ffd23f" stroke="#c9a400" stroke-width="2"/><path d="M-8,-10 L0,8 L8,-10Z" fill="#f1d3a8"/><path d="M-3,0 L0,8 L3,0Z" fill="#1b1a2a"/><rect x="-8" y="-170" width="16" height="22" rx="4" fill="#ff8fab"/></g></g>`;
}
function c09_pencilPos(t) {
  const tk = c09_ticks(); if (!tk.length) return [boxX(1), rowY(0)];
  let i = tk.findIndex(v => v > t - .1); if (i < 0) i = 9;
  const prev = i > 0 ? tk[i - 1] : tk[0] - 1, k = ioc(seg(t, prev + .05, tk[i] - .02));
  const p0 = i > 0 ? [boxX(QS[i - 1][1]), rowY(i - 1)] : [boxX(1) + 60, rowY(0) - 60];
  const p1 = [boxX(QS[i][1]), rowY(i)];
  const tap = t >= tk[i] - .02 && t < tk[i] + .1 ? 4 : 0;
  return [lerp(p0[0], p1[0], k) + tap, lerp(p0[1], p1[1], k) + tap];
}
// 8.1 clipboard slides in, held by a sleeve
function sh_hand(t, lt) {
  const slide = 700 * (1 - ioc(seg(lt, 0, 1.0)));
  const h = hero(t, 870, { ppi: P9, look: -1, mood: lt > 1 ? 'worried' : 'normal' });
  const [px, py] = [boxX(1) + 60 + slide, rowY(0) - 60];
  return { world: c09_table(t) + c09_clipboard(t, slide) + person(h, t) + c09_pencilHand(t, px, py), hero: h, screen: cPacer(t, 0, 'WEDNESDAY', 13, 15, 13, 19, 3.2) };
}
// 8.2 questionnaire montage — each tick is a BOINK
function sh_quiz(t, lt) {
  const [px, py] = c09_pencilPos(t);
  const h = hero(t, 870, { ppi: P9, look: -1, arms: 'point' });
  return { world: c09_table(t) + c09_clipboard(t) + person(h, t) + c09_pencilHand(t, px, py), hero: h };
}
// ---------- phone (8.3) & split screen (8.4) ----------
const P9b = 60;
function c09_callUI(t) {
  let s = `<rect x="-118" y="-246" width="236" height="492" rx="28" fill="#1f2a44"/>`;
  s += `<clipPath id="kav"><circle cx="0" cy="-90" r="62"/></clipPath><circle cx="0" cy="-90" r="66" fill="#3fb68b" opacity="${.5 + .3 * Math.sin(t * 8)}"/><g clip-path="url(#kav)"><rect x="-70" y="-160" width="140" height="140" fill="#dfe8f3"/>${person(Object.assign({}, KYLE, { x: 0, y: 30, h: 150, mood: 'happy' }), t)}</g>`;
  s += label(0, 10, 'Kyle', 34, 700, '#fff') + label(0, 42, 'incoming video call…', 15, 500, '#c9c4d8');
  s += `<circle cx="-60" cy="170" r="30" fill="#ff3b5c"/><circle cx="60" cy="170" r="30" fill="#2ecc71"/><path d="M48,170 h24 M60,158 v24" stroke="#fff" stroke-width="5" transform="rotate(45 60 170)"/>`;
  return s;
}
function sh_ring(t, lt) {
  const bz = Math.sin(lt * 60) * 3 * (Math.sin(lt * 5) > 0 ? 1 : 0);
  const h = hero(t, 900, { ppi: P9b, look: -1, mood: 'worried' });
  return { world: c09_table(t) + phone(480 + bz, 420, .72, c09_callUI(t)) + person(h, t), hero: h };
}
function c09_tile(id, x, y, w, h, inner, name) {
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22"/></clipPath><g clip-path="url(#${id})">${inner}</g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="none" stroke="#1b1a2a" stroke-width="6"/><rect x="${x + 16}" y="${y + h - 50}" width="${name.length * 14 + 30}" height="34" rx="17" fill="#000" opacity=".55"/>${label(x + 31 + name.length * 7, y + h - 26, name, 18, 700, '#fff')}`;
}
function sh_split(t, lt) {
  const kyleW = `<rect x="0" y="0" width="1280" height="720" fill="#dfe8f3"/><rect x="40" y="90" width="230" height="200" rx="8" fill="#9fd5f7"/><rect x="460" y="420" width="200" height="200" fill="#8fa2bb"/>` + person(Object.assign({}, KYLE, { x: 330 + Math.sin(lt * 1.4) * 6, y: 1060, h: 1000, mood: 'happy', talk: talking('kyle', t), arms: 'thumb' }), t);
  const h = hero(t, 950, { ppi: P9b, y: 560, look: -.5, mood: 'worried' });
  const youW = c09_table(t);
  const w = `<rect x="-200" y="-200" width="1700" height="1100" fill="#14121c"/>` + c09_tile('tk', 30, 40, 600, 560, kyleW, 'Kyle') + c09_tile('ty', 650, 40, 600, 560, youW + person(h, t), 'You') + say(t, 'd', 360, 170, { max: 24, fs: 23 });
  return { world: w, hero: h, drift: 4 };
}
function sh_right(t, lt) {
  const h = hero(t, 640, { ppi: 110, look: -.3 });
  return { world: c09_table(t) + person(h, t) + say(t, 'e', 760, 330, { tail: 'left', hold: .5 }), hero: h };
}
// ---------- sink (8.6–8.9), ppi 150 ----------
const P9s = 150, NZ = [760, -200];
function c09_sink(t) {
  let s = `<rect x="-1600" y="-1600" width="4400" height="2300" fill="#cdeaf2"/>`;
  for (let x = -1600; x < 2800; x += 300) for (let y = -1600; y < 600; y += 300) s += `<rect x="${x + 8}" y="${y + 8}" width="284" height="284" rx="16" fill="#e3f4f8"/>`;
  s += `<rect x="-1600" y="600" width="4400" height="60" rx="20" fill="#fff"/><path d="M-1600,660 H2800 V1400 H-1600Z" fill="#dfe8ee"/><path d="M-1600,660 Q600,1100 2800,660" fill="#cfdbe3"/>`;
  s += `<rect x="1080" y="-460" width="170" height="1060" rx="30" fill="#b8c4cc"/><rect x="1110" y="-460" width="30" height="1060" fill="#fff" opacity=".35"/>`;
  s += `<path d="M1165,-380 Q1165,-560 980,-560 L${NZ[0] + 60},-560 Q${NZ[0]},-560 ${NZ[0]},-480 L${NZ[0]},${NZ[1]}" stroke="#b8c4cc" stroke-width="130" fill="none" stroke-linejoin="round"/><path d="M1130,-400 Q1130,-520 980,-520 L${NZ[0] + 60},-520" stroke="#fff" stroke-width="18" opacity=".35" fill="none"/>`;
  s += `<rect x="${NZ[0] - 70}" y="${NZ[1] - 30}" width="140" height="40" rx="10" fill="#9aa6b0"/>`;
  return s;
}
function c09_drop(cx, cy, r, stretch = 1) { return `<ellipse cx="${cx}" cy="${cy}" rx="${r / Math.sqrt(stretch)}" ry="${r * stretch}" fill="#7fd0ff" opacity=".55" stroke="#bfe9ff" stroke-width="5"/><ellipse cx="${cx - r * .35}" cy="${cy - r * .4}" rx="${r * .18}" ry="${r * .28}" fill="#fff" opacity=".7"/>`; }
function c09_blob(t, x, k = 1) {
  const r = 150 * k; let s = `<ellipse cx="${x}" cy="${600 - r * .72}" rx="${r * (1 + .05 * Math.sin(t * 7))}" ry="${r * .8 * (1 - .05 * Math.sin(t * 7))}" fill="#7fd0ff" opacity=".5" stroke="#bfe9ff" stroke-width="6"/>`;
  for (let i = 0; i < 5; i++) { const ph = (t * .7 + i * .21) % 1; s += `<circle cx="${x - 60 + i * 30 + Math.sin(t * 3 + i) * 8}" cy="${600 - 20 - ph * r * 1.3}" r="${6 + i % 3 * 3}" fill="none" stroke="#fff" stroke-width="3" opacity="${1 - ph}"/>`; }
  return s;
}
function sh_sinkWide(t, lt) {
  const h = hero(t, NZ[0], { ppi: P9s, mood: 'worried', look: .3, lookY: -1 });
  return { world: c09_sink(t) + person(h, t), hero: h, cam0: [C(.5, 900, 60), C(.85, 780, 360)] };
}
function sh_dropFall(t, lt, sh) {
  const tg = 1.8, tl = 4.0; let w = c09_sink(t), camY, zz = 1.05, cxo = 0;
  let h;
  if (lt < tl) {
    h = hero(t, NZ[0], { ppi: P9s, mood: lt > 2.6 ? 'shock' : 'worried', lookY: -1.2, arms: lt > 3.2 ? 'up' : 'down' });
    w += person(h, t);
    if (lt < tg) { const r = 20 + 90 * ioc(lt / tg); w += c09_drop(NZ[0], NZ[1] + 10 + r * .9, r, 1 + .25 * (lt / tg)); camY = NZ[1] + 140; zz = 1.05 + .5 * (lt / tg); }
    else { const k = (lt - tg) / (tl - tg), y = lerp(NZ[1] + 110, 600 - 140, k * k); w += c09_drop(NZ[0], y, 110, 1.15 - .15 * k); camY = lerp(NZ[1] + 140, 430, ioc(k)); zz = lerp(1.55, 1.05, ioc(k)); }
  } else {
    h = hero(t, NZ[0] + Math.sin(lt * 9) * 6, { ppi: P9s, mood: 'shock', arms: 'up', rot: Math.sin(lt * 7) * 10, dy: -20 - Math.sin(lt * 4) * 12 });
    w += person(h, t) + c09_blob(t, NZ[0]); camY = 430; zz = 1.05 + .35 * ioc(seg(lt, tl, tl + 2.5)); cxo = Math.sin((lt - tl) * 1.3) * 60;
  }
  return { world: w, hero: h, cam: C(zz, NZ[0] + cxo, camY) };
}
function sh_fact1(t, lt, sh) {
  const h = hero(t, NZ[0] + Math.sin(lt * 9) * 6, { ppi: P9s, mood: 'shock', arms: 'up', rot: Math.sin(lt * 7) * 10, dy: -20 - Math.sin(lt * 4) * 12 });
  const sc = 1 + .12 * ioc(seg(lt, 0, sh.b - sh.a));
  const card = factBig(t, sh.a + .15, { big: '1 DROP', lines: ['for an insect, a drink is as', 'risky as a cliff edge'], src: 'J.B.S. Haldane, 1926' });
  return { world: c09_sink(t) + person(h, t) + c09_blob(t, NZ[0]), hero: h, blur: true, cam: C(1.0 + lt * .08, NZ[0] + lt * 30, 380), screen: `<g transform="translate(640,360) scale(${sc}) translate(-640,-360)">${card}</g>` };
}
function sh_clawOut(t, lt, sh) {
  const D = sh.b - sh.a, k = ioc(seg(lt, .2, D * .7));
  const x = lerp(NZ[0] + 40, NZ[0] + 330, k);
  const h = hero(t, x + Math.sin(lt * 50) * 2.5, { ppi: P9s, mood: 'worried', sweat: true, rot: lerp(-25, 0, k) + Math.sin(lt * 40) * 2, walk: k < 1 ? lt * 6 : null, hands: k < .6 ? [[-26, -70 + Math.sin(lt * 10) * 8], [28, -60 - Math.sin(lt * 10) * 8]] : undefined, shirt: '#e86a33' });
  let drips = ''; for (let i = 0; i < 6; i++) { const ph = (lt * 1.6 + i * .17) % 1; drips += `<ellipse cx="${x - 40 + i * 16}" cy="${h.top + 60 + ph * (600 - h.top - 60)}" rx="5" ry="8" fill="#7fd0ff" opacity="${1 - ph}"/>`; }
  return { world: c09_sink(t) + c09_blob(t, NZ[0], lerp(1, .55, k)) + person(h, t) + drips, hero: h, cam0: [C(1.1, NZ[0] + 120, 420), C(1.2, NZ[0] + 260, 400)] };
}
// ---------- floor level: Roomba (8.10–8.11), ppi 90 ----------
const P9r = 90;
function c09_room(t) {
  let s = `<rect x="-2000" y="-1400" width="5200" height="2100" fill="#efe3cf"/>`;
  for (let x = -2000; x < 3200; x += 260) s += `<rect x="${x}" y="-1400" width="120" height="1900" fill="#e6d7bf" opacity=".6"/>`;
  s += `<rect x="-2000" y="420" width="5200" height="180" fill="#fff7ea"/><rect x="-2000" y="420" width="5200" height="16" fill="#e2d4bd"/>`;
  s += `<rect x="-2000" y="600" width="5200" height="800" fill="#b98a5e"/>`;
  for (let x = -2000; x < 3200; x += 300) s += `<path d="M${x},600 l-120,800" stroke="#a5774d" stroke-width="5"/>`;
  return s;
}
function c09_couch(x) {
  let s = `<rect x="${x}" y="-1400" width="2400" height="1640" fill="#5b3f7a"/>`;
  for (let fx = x; fx < x + 2400; fx += 60) s += `<path d="M${fx},240 q30,44 60,0" fill="#5b3f7a"/>`;
  s += `<rect x="${x + 40}" y="270" width="40" height="330" rx="10" fill="#8a5a3c"/><rect x="${x}" y="280" width="2400" height="320" fill="#1a1428" opacity=".75"/>`;
  return s;
}
function c09_roomba(fx, t, on, lurch = 0) { // fx = front edge x
  const x0 = fx - 1170, top = 600 - 324;
  let s = `<g transform="translate(${lurch},0)"><rect x="${x0}" y="${top}" width="1170" height="300" rx="60" fill="#3a3d4a"/><rect x="${x0 + 20}" y="${top}" width="1130" height="70" rx="35" fill="#4c5060"/><rect x="${fx - 70}" y="${top + 40}" width="70" height="250" rx="30" fill="#2b2d38"/>`;
  s += `<rect x="${x0 + 60}" y="${576}" width="1060" height="24" rx="12" fill="#1b1a2a"/>`;
  for (let i = 0; i < 8; i++) { const a = t * 30 + i * Math.PI / 4; s += `<path d="M${fx - 40},${585} l${Math.cos(a) * 50},${Math.sin(a) * 14}" stroke="#8a8f9e" stroke-width="5"/>`; }
  const blink = on ? (Math.sin(t * 9) > -.2 ? 1 : .35) : 0;
  s += `<circle cx="${fx - 150}" cy="${top + 22}" r="22" fill="${on ? '#3dff8a' : '#556'}" opacity="${on ? blink : 1}"/>`;
  if (on) s += `<circle cx="${fx - 150}" cy="${top + 22}" r="60" fill="#3dff8a" opacity="${.25 * blink}"/>`;
  s += label(x0 + 520, top + 170, 'R O O M B A', 40, 700, '#5b6070') + `</g>`;
  return s;
}
function sh_roombaOn(t, lt) {
  const on = lt > .5, lurch = on ? Math.sin(Math.min(lt - .5, 1.2) * 12) * 10 * Math.max(0, 1 - (lt - .5) / 1.2) + (lt > .8 ? 30 * ioc(seg(lt, .8, 1.6)) : 0) : 0;
  const h = hero(t, 600, { ppi: P9r, mood: on ? 'shock' : 'worried', look: -1, sweat: true });
  return { world: c09_room(t) + c09_couch(1150) + c09_roomba(250, t, on, lurch) + person(h, t), hero: h, cam0: [C(.82, 420, 360), C(.9, 450, 380)] };
}
function sh_chase(t, lt, sh) {
  const D = sh.b - sh.a, k = lt / D;
  const fx = lerp(280, 1080, ioc(k));
  const hx = lerp(620, 1300, Math.min(1, k * 1.1)), dive = seg(k, .72, .95);
  const h = hero(t, hx, { ppi: P9r, mood: 'shock', walk: lt * 16, rot: -70 * dive, dy: -30 * Math.sin(dive * Math.PI), sweat: true, arms: dive > 0 ? 'up' : undefined });
  const shade = `<rect x="1150" y="280" width="2400" height="320" fill="#1a1428" opacity="${.75}"/>`;
  const cx = lerp(560, 1000, ioc(k));
  return { world: c09_room(t) + c09_roomba(fx, t, true) + c09_couch(1150).replace(/<rect x="1150" y="280"[^>]*>/, '') + person(h, t) + shade, hero: dive > .9 ? null : h, cam: C(.88, cx, 360) };
}
// ---------- under the couch (8.12) ----------
function sh_under(t, lt) {
  const pant = Math.abs(Math.sin(lt * 7));
  const h = hero(t, 640, { ppi: 150, mood: lt < 2 ? 'worried' : 'normal', sweat: true, dy: -pant * 5, sq: [1 + pant * .03, 1 - pant * .03], look: lt < 1.5 ? -1 : 0 });
  const sweep = lt < 1.6 ? `<rect x="${-400 + lt * 900}" y="60" width="300" height="540" fill="#3dff8a" opacity="${.12 * (1 - lt / 1.6)}"/>` : '';
  let motes = ''; for (let i = 0; i < 26; i++) { const mx = (rnd(i) * 1400 + lt * (20 + rnd(i + 3) * 40)) % 1400 - 60, my = 120 + rnd(i + 5) * 420 + Math.sin(lt * 1.5 + i) * 20; motes += `<circle cx="${mx}" cy="${my}" r="${3 + rnd(i + 8) * 5}" fill="#ffe9c0" opacity="${.35 + .3 * Math.sin(lt * 2 + i)}"/>`; }
  return { world: underCouch() + sweep + person(h, t) + motes, hero: h, cam0: [C(.95, 600, 340), C(1.45, 640, 400)] };
}
// ---------- timeline ----------
MUS('groove');
S(sh_hand, { cam: [C(1.0, 640, 360), C(1.08, 620, 360)] }); X('scrape', .1); Wt(.3); L('a', .4);
S(sh_quiz, { cam: [C(1.0, 560, 360), C(1.3, 540, 380)] });
L('b1', 0); Wt(-.5); EB(-1, 3, 4); Wt(.25);
S(sh_quiz, { cam: [C(1.7, 700, 400), C(2.0, 760, 430)] });
L('b2', 0); Wt(-.4); EB(-1, 3, 4); Wt(.25);
S(sh_quiz, { cam: [C(1.4, 520, 340), C(1.1, 600, 380)] });
L('b3', 0); Wt(-.85); EB(-1, 4, 4); Wt(.6);
S(sh_ring, { cam: [C(1.0, 640, 380), C(1.5, 560, 400)] }); X('ring', 0); X('buzz', .1); L('c', .7);
S(sh_split, { cam: [C(1, 640, 360), C(1.12, 600, 350)] }); L('d', .35);
S(sh_right, { cam: [C(1.25, 660, 420), C(1.45, 660, 430)] }); Wt(.2); L('e', .35); E(-1); Wt(1.1);
S(sh_sinkWide, {}); MUS('soft', 'tense'); X('drone', 0, { amp: .2, d: 4 }); L('f', .6);
S(sh_dropFall, {}); MUS('break', 'tense'); X('drip', 1.8, { amp: .4 }); X('splash', 4.0); X('underwater', 4.0, { amp: .15 }); Wt(.2); L('g', .6);
S(sh_fact1, {}); X('cardpop', .15); X('underwater', 0, { amp: .1 }); L('h', .7);
S(sh_clawOut, {}); X('squelch', .2); X('chatter', .8); L('i', .9);
S(sh_roombaOn, {}); MUS('busy', 'tense'); X('ding', .5, { amp: .2, f: 880 }); X('vacuum', .6, { amp: .3, d: 6.5 }); L('j', 1.0);
S(sh_chase, {}); X('whoosh', 1.6, { dur: .5, amp: .45 }); L('k', 1.8);
S(sh_under, {}); MUS('soft', 'tense'); X('vacuum', 0, { amp: .12, d: 2.5 }); Wt(.5); L('l', 1.4);
END(.2);
