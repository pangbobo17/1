// EP8 ch05 — FRIDAY -> SATURDAY: Maya is afraid of blushing; you won't give her speech, but you'll go up first.
// Diner rehearsal (nobody is looking), the wedding bathroom mirror (callback to Monday), your joke flops -> you blush -> the room laughs
// with you. Maya's toast. "That's why they believed you." $1,270 -> $1,280 (stage) -> $1,310 (walking home).
CH.overlay = t => pacer(t, .25, 'FRIDAY', 19, 0, 19, 1, 3.2) + pacer(t, AT8('j', -.2), 'SATURDAY', 18, 0, 18, 1, 3) + pacer(t, AT8('t', -.5), 'SATURDAY', 23, 0, 23, 1, 3);
BAL0 = 1270;
const faceY = (hy, Z, sy = 250) => hy + (DPC.cy - sy) * Z / DPC.f;
const HEADS = .18, HEADSIT = .28;
const MAYA = (t, o = {}) => WHO8('friend', FRIEND, t, o);
const mayaFG = (x, y, r) => backHead8(fgX(x), y, r, { hairC: '#ff7fb0', long: true, shirt: '#ffd23f' });
const pages = (x, y, s, rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><rect x="-40" y="-52" width="80" height="104" rx="4" fill="#fff" stroke="#d9d5ea" stroke-width="2"/><rect x="-36" y="-56" width="80" height="104" rx="4" fill="#fff" stroke="#d9d5ea" stroke-width="2"/>${[0, 1, 2, 3, 4].map(i => `<path d="M-26,${-36 + i * 16} h56" stroke="#c9c4d6" stroke-width="3"/>`).join('')}</g>`;

// ---------- the diner booth: Maya at (-.1, 2.6) facing camera; reverse: you at (.1, 2.6) ----------
function booth(t, X, Z, st, flip) {                  // red booth back behind a seated person + the table in front
  const edge = P8(0, .85, Z - .45)[1];
  const p = seat8(t, X, Z, HM, st, {}, { cutY: edge, id: 'bo' + X });
  const back = box8(X - .75, X + .75, -.05, 1.6, Z + .2, Z + .45, BOOTH);
  return { svg: back + p.svg + box8(X - 1.0, X + 1.0, .85, .93, Z - 1.3, Z - .45, { top: '#e8e2d6', front: '#c94f4f', side: '#b84444' }), o: p.o };
}
function sh_maya(t, lt, sh) {                        // over your shoulder: Maya across the table
  const v = sh.v || 0;
  cam8(sh, t, v ? .05 : -.15, v ? .02 : -.05, v ? 1000 : 820, v ? 1100 : 880, faceY(HEADSIT, 2.6, v ? 280 : 260));
  const bg = diner8(t);
  const push = ioc(seg(t, AT8('a', .2), AT8('a', 1.4)));
  const m = booth(t, -.1, 2.6, MAYA(t, Object.assign({ mood: 'worried', look: .2, lookY: .1, hands: [[-14, -42], [lerp(14, 30, push), -42]] }, sh.me || {})), 0);
  const pp = P8(lerp(-.05, .25, push), .85, 1.7);
  const mid = m.svg + pages(pp[0], pp[1] - 8, sc8(1.7) / 260, -8);
  const fg = backHead(fgX(1080), 620, 210, 'you');
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus, { hazeC: '#fff3dc' }) };
}
function sh_youDiner(t, lt, sh) {                    // reverse over Maya's shoulder: you
  cam8(sh, t, .2, .1, 900, 980, faceY(HEADSIT, 2.6, 270));
  const bg = diner8(t);
  const back = ioc(seg(t, AT8('f', .3), AT8('f', 1.2)));
  const y = booth(t, .1, 2.6, ME(t, Object.assign({ mood: 'normal', look: -.2, hands: [[-14, -42], [lerp(14, 30, back), -42]] }, sh.me || {})));
  const pp = P8(lerp(-.1, .35, sh.push ? back : 0), .85, 1.7);
  const mid = y.svg + pages(pp[0], pp[1] - 8, sc8(1.7) / 260, 6);
  const fg = mayaFG(200, 600, 200);
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus, { hazeC: '#fff3dc' }) + pillOn(t, y.o) };
}
function sh_freeze(t, lt, sh) {                      // c2: what she pictures — Maya frozen at a mic, a wall of staring eyes. Slow push.
  cam8(sh, t, 0, 0, 760, 880, faceY(HEADS, 2.8, 260));
  let bg = `<rect x="-200" y="-200" width="1700" height="1200" fill="#2a2550"/>`;
  for (let i = 0; i < 30; i++) { const x = 60 + (i % 10) * 128 + (Math.floor(i / 10) % 2) * 60, y = 120 + Math.floor(i / 10) * 140, k = pop(t, sh.a + .1 + i * .04, .25); bg += `<g transform="translate(${x},${y}) scale(${k})"><ellipse rx="34" ry="22" fill="#fff"/><circle cx="${Math.sin(t + i) * 3}" r="11" fill="#1b1a2a"/></g>`; }
  const my = stand8(t, 0, 2.8, HM, MAYA(t, { mood: 'shock', look: 0, blushK: 1, hands: [[-19, -35], [9, -80]], dy: Math.sin(t * 40) * 1.2 }));
  const mid = cone8(my.o.x, -60, 420, 900, '#fff3b0', .22) + my.svg + micIn(my.o);
  return { world: depthLayers({ bg, mid, fg: '' }, { bF: 0, bM: 0, bB: 4 }, { haze: 0 }) };
}
function sh_youKnow(t, lt, sh) {                     // d: you know how she feels — a memory of mouthing at a birthday
  cam8(sh, t, .1, .1, 980, 1060, faceY(HEADSIT, 2.6, 300));
  const bg = diner8(t);
  const y = booth(t, .1, 2.6, ME(t, { mood: 'worried', mouth: 'smile', look: -.4, lookY: .2 }));
  const sc = clamp(y.o.h / 300, .55, 1.4);
  const inner = `<g transform="scale(${sc})"><rect x="-90" y="-60" width="180" height="110" rx="10" fill="#fff1d6"/>` + person(Object.assign({}, HERO, { x: -10, y: 40, h: 70, mood: 'worried', mouth: Math.floor(t * 3) % 2 ? 'O' : 'smile' }), t) + `<text x="42" y="-14" ${F} font-weight="700" font-size="22" fill="#8b86a3">. . .</text>${cake8(40, 34, .25, t)}</g>`;
  return { world: depthLayers({ bg, mid: y.svg, fg: mayaFG(160, 640, 220) }, DOF.midFocus, { hazeC: '#fff3dc' }) + thought(t, AT8('d', .2), END8('d', .1), y.o.x - 240 * sc, y.o.top + 40 * sc, 230 * sc, 160 * sc, inner, { tailTo: [140 * sc, 80 * sc] }) + pillOn(t, y.o) };
}
// e: WHAT SHE THINKS (a tomato, steaming) -> WHAT PEOPLE SEE (a little pink)
const tagPill = (x, y, txt, col) => `<g transform="translate(${x},${y})" filter="url(#ds)"><rect x="${-txt.length * 8.5 - 20}" y="-22" width="${txt.length * 17 + 40}" height="44" rx="22" fill="${col}"/>${label(0, 9, txt, 24, 700, '#fff')}</g>`;
function sh_tomato(t, lt, sh) {
  const real = !!sh.v;
  cam8(sh, t, real ? .15 : -.3, real ? -.15 : .1, real ? 1050 : 1350, real ? 1300 : 1080, faceY(HEADSIT, 2.6, 300));
  const bg = diner8(t);
  const k = real ? .28 : 1;
  const m = booth(t, -.1, 2.6, MAYA(t, { mood: real ? 'worried' : 'shock', look: 0, blushK: k, mouth: real ? 'smile' : 'wavy' }));
  let extra = '';
  if (!real) { const o = m.o, s8 = o.h / 100; extra = `<circle cx="${o.x}" cy="${o.y - 95 * s8}" r="${21 * s8}" fill="#ff3b30" opacity=".55"/>`; for (let i = 0; i < 4; i++) { const ph = (t * 1.2 + i / 4) % 1; extra += `<path d="M${o.x + (i - 1.5) * 12 * s8},${o.top - ph * 40 * s8} q${4 * s8},${-6 * s8} 0,${-12 * s8} q${-4 * s8},${-6 * s8} 0,${-12 * s8}" stroke="#fff" stroke-width="${3 * s8}" fill="none" opacity="${Math.sin(ph * Math.PI)}"/>`; } }
  const tag = real ? tagPill(640, 640 - 520, 'WHAT PEOPLE SEE', '#2ecc71') : tagPill(640, 120, 'WHAT SHE THINKS', '#ff3b5c');
  return { world: depthLayers({ bg, mid: m.svg + extra, fg: backHead(fgX(1150), 680, 240, 'you') }, DOF.midFocus, { hazeC: '#fff3dc' }) + (real ? tagPill(640, 120, 'WHAT PEOPLE SEE', '#2ecc71') : tag) };
}
function sh_stand(t, lt, sh) {                       // Maya stands, reads one line, goes red, sits back down and hides
  cam8(sh, t, -.1, -.1, 820, 880, faceY(HEADS, 2.6, 250));
  const bg = diner8(t);
  const up = ioc(seg(t, sh.a + .1, sh.a + .5)) * (1 - ioc(seg(t, AT8('g', -.5), AT8('g', -.1))));
  const red = ioc(seg(t, sh.a + .9, sh.a + 1.3));
  const hide = t > AT8('g', -.2);
  const edge = P8(0, .85, 2.15)[1];
  const m = seat8(t, -.1, 2.6, HM, MAYA(t, { mood: hide ? 'closed' : (red > .5 ? 'shock' : 'normal'), blushK: red, look: 0, lookY: hide ? 0 : .4, hands: hide ? [[-10, -86], [10, -86]] : [[-12, -50], [12, -50]], dy: -up * sc8(2.6) * .5 }), {}, { cutY: edge, id: 'ms' });
  const pp = [m.o.x, m.o.y - 50 * m.o.h / 100 - up * sc8(2.6) * .5];
  const mid = box8(-.85, .65, -.05, 1.6, 2.8, 3.05, BOOTH) + m.svg + (hide ? '' : pages(pp[0], pp[1], m.o.h / 240, 0)) + box8(-1.1, .9, .85, .93, 1.3, 2.15, { top: '#e8e2d6', front: '#c94f4f', side: '#b84444' });
  return { world: depthLayers({ bg, mid, fg: backHead(fgX(1100), 640, 220, 'you') }, DOF.midFocus, { hazeC: '#fff3dc' }) };
}
const WAITER = { shirt: '#fff', shirt2: '#e6e1d6', hair: 'neat', hairC: '#3b2a20', apron: true, shoe: '#2b2b2b' };
function sh_lookAround(t, lt, sh) {                  // h1: over Maya's shoulder: the waiter walks by, smiles; the next booth just keeps eating
  cam8(sh, t, .3, .1, 820, 860, faceY(HEADS, 3.4, 250));
  let bg = diner8(t);
  for (const [X, Z, st] of [[1.4, 4.6, STYLE8.ben], [2.0, 4.8, STYLE8.lou]]) bg += seat8(t, X, Z, HM, Object.assign({}, st, { mood: 'happy', mouth: Math.floor(t * 3 + X) % 2 ? 'smile' : 'O', look: X > 1.7 ? -.8 : .8 }), {}, { id: 'nb' + X }).svg;
  const wx = lerp(-1.6, 1.4, seg(t, sh.a, sh.a + 3.4));
  const w = stand8(t, wx, 3.2, HM, Object.assign({}, WAITER, { mood: 'happy', mouth: 'smileW', walk: t * 8, look: -.6, hands: [[-19, -35], [22, -62]] }));
  const tray = `<ellipse cx="${w.o.x + 22 * w.o.h / 100}" cy="${w.o.y - 64 * w.o.h / 100}" rx="${20 * w.o.h / 100}" ry="${4 * w.o.h / 100}" fill="#c9c4d6"/>`;
  const y = booth(t, .1, 2.4, ME(t, { mood: 'happy', look: .4 }));
  const mid = w.svg + tray + y.svg;
  return { world: depthLayers({ bg, mid, fg: mayaFG(220, 600, 210) }, DOF.midFocus, { hazeC: '#fff3dc' }) + pillOn(t, y.o) };
}
function sh_dinerWide(t, lt, sh) {                   // h2: wide — the whole diner just eats; nobody looks. Track along the booths.
  cam8(sh, t, -.6, .3, 640, 660, .1);
  let bg = diner8(t);
  let mid = '';
  for (const [X, Z, st, me] of [[-1.6, 3.4, FRIEND, 0], [-.8, 3.4, HERO, 1], [1.4, 4.8, STYLE8.ben, 0], [2.1, 4.6, STYLE8.lou, 0], [-1.2, 5.6, STYLE8.raj, 0], [-.4, 5.6, STYLE8.dana, 0]]) {
    const st2 = me ? ME(t, { mood: 'happy', look: -.6 }) : Object.assign({}, st, X === -1.6 ? MAYA(t, { mood: 'worried', blushK: .4, look: .6 }) : { mood: 'happy', mouth: Math.floor(t * 3 + Z) % 2 ? 'smile' : 'O', look: Math.sin(X) });
    mid += seat8(t, X, Z, HM, st2, {}, { id: 'dw' + X + Z }).svg;
  }
  mid += box8(-2.2, -.2, .85, .93, 2.6, 3.1, { top: '#e8e2d6', front: '#c94f4f', side: '#b84444' });
  return { world: depthLayers({ bg, mid, fg: `<rect x="${fgX(1100)}" y="-40" width="40" height="800" fill="#c0c6d0"/>` }, DOF.midFocus, { hazeC: '#fff3dc' }) };
}
function sh_reading(t, lt, sh) {                     // i: she reads it again and again — the count goes up — then all the way to the end
  cam8(sh, t, -.15, -.05, 900, 980, faceY(HEADS, 2.6, 260));
  const bg = diner8(t);
  const n = 2 + Math.min(3, Math.floor((t - at('i')) / 1.1)), done = t > END8('i', -.5);
  const flip = ((t - at('i')) % 1.1) / 1.1;
  const m = stand8(t, -.1, 2.6, HM, MAYA(t, { mood: done ? 'happy' : 'worried', mouth: done ? 'grin' : (Math.floor(t * 6) % 2 ? 'O' : 'smile'), blushK: .35, look: 0, lookY: done ? -.2 : .4, arms: done ? 'up' : undefined, hands: done ? undefined : [[-12, -50], [12, -50]] }));
  const mid = box8(-.85, .65, -.05, 1.6, 2.8, 3.05, BOOTH) + m.svg + (() => { const fly = ioc(seg(t, END8('i', -.5), END8('i', -.1))); return fly >= 1 ? '' : `<g opacity="${1 - fly}">${pages(m.o.x + fly * 160, m.o.y - 50 * m.o.h / 100 - fly * 220, m.o.h / 240, Math.sin(flip * Math.PI) * 8 + fly * 60)}</g>`; })();
  const sc = clamp(m.o.h / 300, .6, 1.4);
  const cnt = `<g transform="translate(${m.o.x + 160 * sc},${m.o.top + 20 * sc}) scale(${sc * pop(t, at('i') + (n - 2) * 1.1, .25)})"><rect x="-48" y="-24" width="96" height="48" rx="24" fill="${done ? '#2ecc71' : '#1b1a2a'}"/>${label(0, 10, done ? 'DONE!' : '×' + n, 26, 700, '#fff')}</g>`;
  return { world: depthLayers({ bg, mid, fg: backHead(fgX(1100), 640, 220, 'you') }, DOF.midFocus, { hazeC: '#fff3dc' }) + cnt };
}
// ---------- the wedding ----------
const brideI = 2;
function sh_hallWide(t, lt, sh) {                    // j: the wedding hall, a hundred guests, one mic — crane down
  const k = ioc(seg(t, sh.a, sh.b));
  DPC.x = 0; DPC.f = 640; DPC.cy = 300; DPC.y = lerp(-.6, -.1, k);
  const bg = weddingHall(t);
  const rows = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) rows.push([-2.7 + c * .9 + (r % 2) * .45, 2.6 + r * .9]);
  const mid = backCrowd8(t, rows) + box8(-1.6, 1.6, 1.35, 1.6, 6.0, 7.4, { top: '#d9b99a', front: '#b8977a', side: '#c9a98a' }) + micStand8(P8(0, 1.35, 6.6)[0], P8(0, -.1, 6.6)[1], sc8(6.6) / 300);
  return { world: depthLayers({ bg, mid, fg: '' }, { bF: 0, bM: 0, bB: 2 }) };
}
function bathMirror(t, sh, o) {                      // pink bathroom, mirror; who: list of reflections [{st, X}]
  cam8(sh, t, o.x0, o.x1, o.f0, o.f1, -.05, o.cy || 300);
  let bg = room8(WB) + tilesW(-1.6, 1.6, -1.3, 1.6, WB.ZB - .005) + sweep8(t, 0, 1280, 0, 720, 420, '#ffffff', .35);
  bg += box8(-1.0, 1.0, .65, .8, WB.ZB - .55, WB.ZB - .01, { top: '#fff', front: '#f6e7ee', side: '#efd9e2' });
  const mp = [P8(-.75, -.95, WB.ZB - .01), P8(.75, .45, WB.ZB - .01)];
  let refl = `<rect x="-200" y="-200" width="1700" height="1200" fill="#f3dbe4"/>`;
  const Zv = 2 * WB.ZB - 1.15;
  for (const r of o.who) refl += stand8(t, r.X, Zv + (r.dz || 0), HM, r.st).svg;
  let mid = `<clipPath id="mirW${o.id}"><rect x="${mp[0][0]}" y="${mp[0][1]}" width="${mp[1][0] - mp[0][0]}" height="${mp[1][1] - mp[0][1]}" rx="18"/></clipPath><g clip-path="url(#mirW${o.id})">${refl}<rect x="-200" y="-200" width="1700" height="1200" fill="#fff" opacity=".1"/>`;
  const gx = mp[0][0] + ((t * 380) % (mp[1][0] - mp[0][0] + 500)) - 250;
  mid += `<path d="M${gx},${mp[0][1] - 20} l90,0 l-160,${mp[1][1] - mp[0][1] + 40} l-90,0z" fill="#fff" opacity=".3"/></g><rect x="${mp[0][0]}" y="${mp[0][1]}" width="${mp[1][0] - mp[0][0]}" height="${mp[1][1] - mp[0][1]}" rx="18" fill="none" stroke="#e8d9b0" stroke-width="10"/>`;
  return { bg, mid };
}
function sh_mayaMirror(t, lt, sh) {                  // k1: over Maya's shoulder at the mirror — eyes squeezed, trying not to blush (push in)
  const sq = Math.abs(Math.sin((t - at('k')) * 3));
  const B = bathMirror(t, sh, { x0: -.4, x1: .1, f0: 720, f1: 980, id: 'a', who: [{ X: .35, st: MAYA(t, { mood: sq > .5 ? 'closed' : 'worried', mouth: 'wavy', blushK: .5 * (1 - sq), look: 0 }) }] });
  return { world: depthLayers({ bg: B.bg, mid: B.mid, fg: mayaFG(400, 640, 180) }, DOF.midFocus) };
}
function sh_mayaRefl(t, lt, sh) {                    // k2: the reflection, close — she breathes, holds her cheeks
  const kk = ioc(seg(t, sh.a, sh.b)); DPC.cy = lerp(150, 250, kk);
  const B = bathMirror(t, sh, { x0: .05, x1: .6, f0: 1250, f1: 1450, cy: lerp(150, 250, kk), id: 'b', who: [{ X: .35, st: MAYA(t, { mood: 'closed', mouth: 'wavy', blushK: .35, hands: [[-14, -88], [14, -88]] }) }] });
  DPC.cy = 300;
  return { world: depthLayers({ bg: B.bg, mid: B.mid, fg: '' }, DOF.midFocus) };
}
function sh_monday(t, lt, sh) {                      // l1: memory — Monday, the green bathroom, you trying hard to blush
  const sq = Math.abs(Math.sin((t - sh.a) * 4));
  cam8(sh, t, .3, .45, 1000, 1080, -.05);
  let bg = room8(Object.assign({}, WB, { wall: '#d6ecec', sideL: '#cbe4e4', sideR: '#c3dede', floor: '#9fb3c4', ceil: '#eef6f6' })) + tilesW(-1.6, 1.6, -1.3, 1.6, WB.ZB - .005, '#b4d3d3');
  const mp = [P8(-.75, -.95, WB.ZB - .01), P8(.75, .45, WB.ZB - .01)];
  const me = stand8(t, .42, 2 * WB.ZB - 1.15, HM, ME(t, { mood: sq > .5 ? 'closed' : 'squint', mouth: sq > .5 ? 'bigO' : 'flat', blushK: 0, dy: -sq * 3 }));
  const mid = `<clipPath id="mirM"><rect x="${mp[0][0]}" y="${mp[0][1]}" width="${mp[1][0] - mp[0][0]}" height="${mp[1][1] - mp[0][1]}" rx="18"/></clipPath><g clip-path="url(#mirM)"><rect x="-200" y="-200" width="1700" height="1200" fill="#c9e2e6"/>${me.svg}</g><rect x="${mp[0][0]}" y="${mp[0][1]}" width="${mp[1][0] - mp[0][0]}" height="${mp[1][1] - mp[0][1]}" rx="18" fill="none" stroke="#e8e2d6" stroke-width="10"/>`;
  return { world: depthLayers({ bg, mid, fg: backHead(fgX(420), 640, 170, 'you') }, DOF.midFocus) + memFrame(t, sh.a), screen: flashFrame(t, sh.a + .05, 'MONDAY', '#4ecdc4') };
}
function sh_bothMirror(t, lt, sh) {                  // l2: the mirror holds both of you now — pull back
  const B = bathMirror(t, sh, { x0: .3, x1: -.35, f0: 950, f1: 760, id: 'c', who: [{ X: .4, st: MAYA(t, { mood: 'worried', blushK: .3, look: -.3 }) }, { X: -.35, dz: .5, st: ME(t, { mood: 'happy', mouth: 'smile', look: .5 }) }] });
  return { world: depthLayers({ bg: B.bg, mid: B.mid, fg: mayaFG(380, 650, 170) + backHead(fgX(980), 690, 160, 'you') }, DOF.midFocus) };
}
function sh_handOut(t, lt, sh) {                     // m: in the bathroom, you hold out your hand
  cam8(sh, t, -.1, .05, 900, 980, faceY(HEADS, 2.3, 250));
  let bg = room8(Object.assign({}, WB, { ZB: 3.6 })) + tilesW(-1.6, 1.6, -1.3, 1.6, 3.595) + sweep8(t, 0, 1280, 0, 720, 420, '#ffffff', .3);
  const reach = ioc(seg(t, AT8('m', .2), AT8('m', .8)));
  const yo = stand8(t, -.5, 2.3, HM, ME(t, { mood: 'happy', look: .7, hands: [[-19, -35], [lerp(19, 38, reach), lerp(-35, -48, reach)]] }));
  const my = stand8(t, .55, 2.4, HM, MAYA(t, { mood: 'worried', mouth: 'smile', blushK: .3, look: -.7, hands: [[lerp(-19, -30, reach), lerp(-35, -46, reach)], [19, -35]] }));
  return { world: depthLayers({ bg, mid: yo.svg + my.svg, fg: `<rect x="${fgX(1150)}" y="-40" width="180" height="800" fill="#e9cad5"/>` }, DOF.midFocus) + pillOn(t, yo.o) };
}
// the stage at the front of the hall (z 2.9..4.2, top 1.35); guests' heads in the FG
const STG = 1.35;
function onStage(t, X, Z, st) { return stand8(t, X, Z, HM, st, {}, STG); }
function guestHeadsFG(t, o = {}) { let fg = ''; [[150, '#2b2030', 1], [420, '#3b2a20', 0], [860, '#1d1a24', 0], [1120, '#ff7fb0', 1]].forEach(([x, h, bun], i) => { const lift = o.laugh ? -Math.abs(Math.sin(t * 9 + i)) * 10 : 0; fg += backHead8(fgX(x), 660 + (i % 2) * 20 + lift, 150, { hairC: h, bun, shirt: ['#7d9bff', '#2f3e66', '#b9a3e3', '#ffd23f'][i], collar: i === 1 ? '#fff' : undefined }); }); return fg; }
function stageBox() { return box8(-1.6, 1.6, STG, 1.6, 2.9, 4.2, { top: '#d9b99a', front: '#b8977a', side: '#c9a98a' }); }
function sh_toast(t, lt, sh) {                       // n / p: you at the mic over the guests
  const close = sh.v === 1;
  cam8(sh, t, close ? .05 : -.15, close ? -.05 : .05, close ? 1100 : 760, close ? 1200 : 840, faceY(HEADS - 1.6 + STG, 3.4, close ? 300 : 270));
  const bg = weddingHall(t);
  const red = blushK(t) > .3;
  const yo = onStage(t, 0, 3.4, ME(t, { mood: red ? 'happy' : 'normal', mouth: talking('hero', t) ? undefined : (red ? (t > AT8('p', 2.6) ? 'laugh' : 'wavy') : 'flat'), look: 0, hands: MICH }));
  const mid = stageBox() + yo.svg + micIn(yo.o);
  return { world: depthLayers({ bg, mid, fg: close ? '' : guestHeadsFG(t) }, DOF.midFocus) + pillOn(t, yo.o) + kcOn(t, yo.o) };
}
function sh_guests(t, lt, sh) {                      // reverse from the stage: the guests — deadpan (o), then laughing (p), bride crying (q/r)
  const mode = sh.mode;
  cam8(sh, t, mode === 'bride' ? -.6 : .15, mode === 'bride' ? -.5 : -.15, mode === 'bride' ? 1100 : 800, mode === 'bride' ? 1180 : 860, SEATY);
  const bg = weddingHall(t, { back: 1, tables: false });
  const laughing = mode === 'laugh' || (mode === 'laugh2');
  const mid = weddingGuests(t, { bride: brideI, lookX: 0, id: 'g', laugh: laughing ? (i => true) : null, mood: mode === 'dead' ? (i => 'normal') : null, hands: mode === 'bride' ? (i => i === brideI ? [[-6, -78], [6, -78]] : undefined) : null });
  let tear = '';
  if (mode === 'bride' || mode === 'laugh2') { const p = P8(-.6, .2, 3.1), s8 = sc8(3.1) * 1.5 / 100; for (const sd of [-1, 1]) { const ph = (t * .9 + (sd > 0 ? .5 : 0)) % 1; tear += `<path d="M${p[0] + sd * 10 * s8},${p[1] - 86 * s8 + ph * 16 * s8} q${2 * s8},${3 * s8} 0,${5 * s8} q${-2 * s8},${-1 * s8} 0,${-5 * s8}z" fill="#7fc6f2" opacity="${1 - ph}"/>`; } }
  const fg = backHead(fgX(mode === 'bride' ? 1200 : 1120), 620, 190, mode === 'q' ? 'maya' : 'you', { hairC: '#ff7fb0' });
  return { world: depthLayers({ bg, mid: mid + tear, fg: mode === 'bride' ? '' : backHead(fgX(1130), 640, 180, 'you') }, DOF.midFocus) };
}
function sh_handover(t, lt, sh) {                    // you pass the mic to Maya; her hand shakes
  cam8(sh, t, -.05, .05, 860, 940, faceY(HEADS - 1.6 + STG, 3.3, 260));
  const bg = weddingHall(t);
  const k = ioc(seg(t, sh.a + .2, sh.a + 1.0)), sh8 = Math.sin(t * 38) * 2;
  const yo = onStage(t, -.45, 3.3, ME(t, { mood: 'happy', mouth: 'smile', look: .6, hands: [[-19, -35], [lerp(9, 30, k), lerp(-80, -60, k)]] }));
  const my = onStage(t, .5, 3.3, MAYA(t, { mood: 'worried', blushK: .6, look: -.6, hands: [[lerp(-19, -28, k), lerp(-35, -60, k) + sh8], [19, -35]] }));
  const s = yo.o.h / 100, mx = lerp(yo.o.x + 9 * s, my.o.x - 28 * s, k), my_ = lerp(yo.o.y - 80 * s, my.o.y - 60 * s, k);
  const mic = `<g transform="translate(${mx},${my_ + sh8 * k}) scale(${s}) rotate(-25)"><rect x="-2.6" y="0" width="5.2" height="17" rx="2" fill="#2b2b38"/><circle cx="0" cy="-2" r="5.4" fill="#8b8ba3"/></g>`;
  return { world: depthLayers({ bg, mid: stageBox() + yo.svg + my.svg + mic, fg: guestHeadsFG(t) }, DOF.midFocus) + pillOn(t, yo.o) };
}
function sh_mayaSpeech(t, lt, sh) {                  // q / r / s: Maya at the mic, red, shaky at first, then steady; each pass a little closer
  const v = sh.v || 0;
  cam8(sh, t, [.25, -.3, -.2][v], [-.1, .25, .15][v], [820, 1000, 1150][v], [900, 1080, 1300][v], faceY(HEADS - 1.6 + STG, 3.3, [260, 280, 300][v]));
  const bg = weddingHall(t);
  const shake = v ? 0 : Math.sin(t * 36) * 1.3;
  const my = onStage(t, .1, 3.3, MAYA(t, { mood: v === 2 ? 'happy' : 'worried', blushK: .8, look: 0, hands: MICH, dy: shake }));
  const mid = stageBox() + my.svg + micIn(my.o) + (v ? '' : onStage(t, -1.0, 3.6, ME(t, { mood: 'happy', mouth: 'smile', look: .7, blushK: .4 })).svg);
  return { world: depthLayers({ bg, mid, fg: v === 2 ? '' : guestHeadsFG(t) }, DOF.midFocus) };
}
function sh_ovation(t, lt, sh) {                     // everyone stands and claps; the bride runs up and hugs Maya
  cam8(sh, t, .2, -.1, 700, 760, faceY(HEADS, 4.0, 240));
  const bg = weddingHall(t);
  let mid = stageBox();
  const hug = ioc(seg(t, sh.a + .8, sh.a + 1.6));
  const my = onStage(t, .2, 3.4, MAYA(t, { mood: 'happy', mouth: 'grin', blushK: .7, look: -.5, hands: hug > .5 ? [[-26, -60], [10, -60]] : MICH }));
  const br = stand8(t, lerp(-1.6, -.2, hug), 3.4, HM, Object.assign({}, BRIDE, { mood: 'closed', mouth: 'grin', look: .6, walk: hug < 1 ? t * 9 : null, hands: hug > .5 ? [[-10, -60], [26, -60]] : undefined }), {}, lerp(1.6, STG, hug));
  mid += my.svg + br.svg;
  let crowd = '';
  [-2.8, -2.1, -1.4, 1.4, 2.1, 2.8].forEach((x, i) => { const z = 2.3 + (i % 2) * .3, up = Math.abs(Math.sin(t * 8 + i)) * .05; crowd += backBody8(x, z, { FL: 1.45 - up, hairC: ['#2b2030', '#3b2a20', '#1d1a24', '#ff7fb0', '#9a6a3c', '#c9c4d6'][i], bun: i % 3 === 0, shirt: ['#7d9bff', '#2f3e66', '#b9a3e3', '#ffd23f', '#4ecdc4', '#ffb3c7'][i] }); });
  return { world: depthLayers({ bg, mid, fg: crowd }, { bF: 5, bM: 0, bB: 2.8 }) };
}
// ---------- night steps ----------
function sh_steps(t, lt, sh) {                       // t / u: outside, on the steps; Maya hides her face; you
  const close = sh.v === 1;
  cam8(sh, t, close ? -.35 : .2, close ? -.4 : .05, close ? 1050 : 820, close ? 1130 : 880, faceY(HEADSIT, 2.4, close ? 280 : 260));
  const bg = nightOut(t, { hall: 1 });
  const my = seat8(t, .45, 2.4, HM, MAYA(t, { mood: 'closed', mouth: talking('friend', t) ? undefined : 'grin', blushK: .5, look: -.3, hands: t < END8('t', .2) ? [[-10, -86], [10, -86]] : [[-19, -35], [19, -35]] }), {}, { id: 'stm' });
  const yo = seat8(t, -.4, 2.4, HM, ME(t, { mood: 'happy', look: .6, blushK: .25 }), {}, { id: 'sty' });
  const mid = box8(-1.6, 1.6, 1.08, 1.6, 2.2, 2.9, { top: '#cfc6b6', front: '#b8ad9a', side: '#a89d8a' }) + my.svg + yo.svg;
  return { world: depthLayers({ bg, mid, fg: '' }, DOF.midFocus, { haze: .05, hazeC: '#141a3a' }) + pillOn(t, yo.o) };
}
function sh_walkHome(t, lt, sh) {                    // v / w: walking home; people from the wedding wave; your pocket keeps buzzing
  const close = sh.v === 1, k = ioc(seg(t, sh.a, sh.b));
  DPC.x = close ? .2 : .3; DPC.f = close ? 1050 : 760; DPC.cy = 300;
  const Z = close ? 2.3 : lerp(3.6, 2.8, k);
  DPC.y = faceY(HEADS, Z, close ? 290 : 260);
  const bg = `<g transform="translate(${close ? -(t - sh.a) * 50 : 0},0)">${nightOut(t)}</g>`;
  const yo = stand8(t, .2, Z, HM, ME(t, { mood: 'happy', mouth: 'smileW', walk: t * 8, look: close ? -.4 : .1 }));
  let mid = yo.svg;
  if (!close) for (const [x, z, st, d] of [[-1.2, 5.2, STYLE8.ben, 0], [1.4, 6.0, STYLE8.dana, 1]]) { const w = stand8(t, x, z, HM, Object.assign({}, st, { mood: 'happy', mouth: 'grin', look: -x * .5, arms: Math.floor(t * 2 + d) % 2 ? 'up' : undefined, hands: [[-19, -35], [24 + Math.sin(t * 9 + d) * 6, -84]] })); mid = w.svg + mid; }
  const buzz = KC8.some(x => t > x && t < x + .4) ? `<g transform="translate(${yo.o.x + 14 * yo.o.h / 100},${yo.o.y - 40 * yo.o.h / 100})">${[0, 1].map(i => `<path d="M${-8 - i * 6},-6 q-4,6 0,12 M${8 + i * 6},-6 q4,6 0,12" stroke="#ffd23f" stroke-width="3" fill="none"/>`).join('')}</g>` : '';
  const fg = close ? `<g transform="translate(${-(t - sh.a) * 260},0)">${[0, 1, 2].map(i => `<rect x="${300 + i * 700}" y="-40" width="60" height="800" fill="#1b1a2a"/>`).join('')}</g>` : '';
  return { world: depthLayers({ bg, mid: mid + buzz, fg }, DOF.midFocus, { haze: .05, hazeC: '#141a3a' }) + pillOn(t, yo.o) };
}

// ================= timeline =================
MUS('soft', 'track:mushrooms~');
X('ef8', 0, { name: 'chatter', amp: .3, dur: 6 });
S(sh_maya, { name: 'maya asks' }); Wt(.3); L('a', .2);
S(sh_youDiner, { name: 'you diner' }); L('b', .2);
S(sh_maya, { name: 'maya 2', v: 1, me: { mood: 'worried', look: 0 } }); L('c', .3);
TL.shots.push({ a: AT8('c', 2.7), f: sh_freeze, name: 'freeze' });
S(sh_youKnow, { name: 'you know' }); L('d', .3);
S(sh_tomato, { name: 'tomato' }); L('e', .3);
TL.shots.push({ a: AT8('e', 3.1), f: sh_tomato, v: 1, name: 'real' });
S(sh_youDiner, { name: 'you push back', push: 1 }); L('f', .2);
S(sh_stand, { name: 'maya stands' }); Wt(1.7); L('g', .3);
S(sh_lookAround, { name: 'look around' }); X('ef8', 0, { name: 'chatter', amp: .3, dur: 6 }); L('h', .2);
TL.shots.push({ a: AT8('h', 2.4), f: sh_dinerWide, name: 'diner wide' });
S(sh_reading, { name: 'reading' }); X('ef8', .2, { name: 'paper', amp: .35, dur: 2 }); L('i', .5);
MUS('stop', 'track:mushrooms~');
MUS('groove', 'track:glouglou~');
S(sh_hallWide, { name: 'hall' }); X('ef8', 0, { name: 'chatter', amp: .35, dur: 4 }); L('j', .3);
MUS('soft', 'track:glouglou~');
S(sh_mayaMirror, { name: 'maya mirror' }); L('k', .2);
TL.shots.push({ a: AT8('k', 3.0), f: sh_mayaRefl, name: 'maya refl' });
S(sh_monday, { name: 'monday' }); X('chime', .1, { gain: .35 }); L('l', .2);
TL.shots.push({ a: AT8('l', 3.5), f: sh_bothMirror, name: 'both mirror' });
S(sh_handOut, { name: 'hand out' }); L('m', .4);
MUS('stop', 'track:glouglou~');
S(sh_toast, { name: 'toast' }); L('n', .2);
TL.shots.push({ a: AT8('n', 2.5), f: sh_toast, v: 1, name: 'toast close' });
S(sh_guests, { name: 'deadpan', mode: 'dead' }); X('ef8', .1, { name: 'crickets', amp: .4, dur: 1.6 }); Wt(.7); L('o', .2);
S(sh_toast, { name: 'red', v: 1 }); L('p', .2);
TL.shots.push({ a: AT8('p', 2.4), f: sh_guests, mode: 'laugh', name: 'laugh' });
X('ef8', -2.2, { name: 'laugh', amp: .7, dur: 4 });
MUS('soft', 'track:glouglou~');
S(sh_handover, { name: 'handover' }); Wt(1.5);
S(sh_mayaSpeech, { name: 'maya speech' }); L('q', .3);
TL.shots.push({ a: AT8('q', 3.6), f: sh_guests, mode: 'bride', name: 'bride' });
S(sh_mayaSpeech, { name: 'maya 2', v: 1 }); L('r', .3);
TL.shots.push({ a: AT8('r', 4.4), f: sh_guests, mode: 'laugh2', name: 'laugh 2' });
X('ef8', -1.9, { name: 'laugh', amp: .6, dur: 3 });
S(sh_mayaSpeech, { name: 'maya 3', v: 2 }); L('s', .3);
MUS('groove', 'track:glouglou~');
S(sh_ovation, { name: 'ovation' }); X('ef8', 0, { name: 'ovation', amp: .7, dur: 4.5 }); Wt(2.8);
MUS('soft', 'track:glouglou~');
S(sh_steps, { name: 'steps' }); Wt(.5); L('t', .3);
TL.shots.push({ a: AT8('t', 1.5), f: sh_steps, v: 1, name: 'steps you' });
L('u', .5);
S(sh_walkHome, { name: 'walk home' }); L('v', .3);
TL.shots.push({ a: AT8('v', 2.1), f: sh_walkHome, v: 1, name: 'walk close' });
L('w', 1.2);
MUS('stop', 'track:glouglou~');
TL.shots.sort((p, q) => p.a - q.a);
KC8 = [END8('o', .35), AT8('v', .6), AT8('v', 2.3), AT8('w', .4)];
BLUSH8 = [[END8('o', 0), AT8('q', 1.0)], [AT8('v', .3), END8('w', 1)]];
END(.3);
KC8.forEach((k, i) => { TL.sfx.push(['kaching', k, { amp: i ? .16 : .32 }]); if (i) TL.sfx.push(['phonebuzz', k - .05, { amp: .2 }]); else TL.sfx.push(['blushwarm', k - .4, {}]); });
window.CUES.sfx = TL.sfx;
