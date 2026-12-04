// EP8 ch06 — SUNDAY: the week's log, the karaoke invite (you sing first), the call to Dad (he doesn't say a word), +$10 -> $1,320.
// The point, out loud once. Then the hook: BLUSH BANK · NEW RULE · Starts Monday: Hide a blush — lose $100.
CH.overlay = t => pacer(t, .25, 'SUNDAY', 10, 0, 10, 1, 3.2);
BAL0 = 1310;
const faceY = (hy, Z, sy = 250) => hy + (DPC.cy - sy) * Z / DPC.f;
const HEADS = .18, HEADSIT = .28;
const KTBL = { top: '#e8d5b0', front: '#c9a87a', side: '#b8976a' };
function kitchenYou(t, extra = {}, X = 0, Z = 2.7) {
  const edge = P8(0, .85, Z - .4)[1];
  const yo = seat8(t, X, Z, HM, ME(t, Object.assign({ mood: 'happy', mouth: 'smile', arms: 'phone', lookY: .3 }, extra)), {}, { cutY: edge, chair: '#8a6544', id: 'k' });
  const mp = P8(X - .45, .85, Z - .7);
  return { svg: yo.svg + box8(X - 1.1, X + 1.1, .85, .93, Z - 1.3, Z - .4, KTBL) + mug8(mp[0], mp[1] - 14 * sc8(Z - .7) / 300, sc8(Z - .7) / 130, '#ff7a3d') + steam8(mp[0], mp[1] - 40 * sc8(Z - .7) / 300, t, sc8(Z - .7) / 300), o: yo.o };
}
function sh_kitchen(t, lt, sh) {                      // a1: Sunday light — push in on you at the kitchen table
  cam8(sh, t, -.4, .15, 680, 900, SEATY);
  const bg = kitchen8(t);
  const K = kitchenYou(t);
  const fg = `<ellipse cx="${fgX(1150)}" cy="560" rx="150" ry="230" fill="#3fb68b"/><ellipse cx="${fgX(1060)}" cy="470" rx="90" ry="200" fill="#2f9572" transform="rotate(-20 ${fgX(1060)} 470)"/><rect x="${fgX(1050)}" y="620" width="200" height="160" rx="20" fill="#e07a5f"/>`;
  return { world: depthLayers({ bg, mid: K.svg, fg }, DOF.midFocus, { hazeC: '#fff6e0' }) + pillOn(t, K.o) };
}
// the week, read off the log (rows land as they're spoken)
const ROWS = [['Mon · Meeting', '+$10', 'meeting'], ['Tue · Birthday', '+$10', 'birthday'], ['Wed · Karaoke', '+$120', 'Karaoke.'], ['Wed · Karaoke (replay) ×106', '+$1,060', 'replay'], ['Thu · Coffee', '+$10', 'coffee'], ['Sat · Wedding', '+$40', 'wedding']];
const wordT = w => { const s = LINES.a, i = s.indexOf(w); return at('a') + DUR.a * (i < 0 ? 0 : i / s.length); };
function sh_statement(t, lt, sh) {
  cam8(sh, t, 0, 0, 700, 700, 0);
  const k = ioc(seg(t, sh.a, sh.b));
  const rows = ROWS.map(([l, a, w]) => [l, a, wordT(w) - at('a') - .15]);
  const hi = t > wordT('replay') - .1 && t < wordT('coffee') - .2 ? 3 : -1;
  const inner = statementScr(t, at('a'), rows, { hi, scroll: lerp(0, 40, k) });
  const mid = phoneMid(lerp(560, 720, k), 370, lerp(.95, 1.3, k), inner, lerp(-6, 4, k));
  return { world: depthLayers({ bg: kitchen8(t), mid, fg: '' }, { bF: 0, bM: 0, bB: 9 }, { hazeC: '#fff6e0' }) };
}
function sh_kitchenClose(t, lt, sh) {                 // you, close — a smile at the week (side angle, slow arc)
  cam8(sh, t, .7, .15, 980, 1180, faceY(HEADSIT, 2.7, 290));
  const bg = kitchen8(t);
  const K = kitchenYou(t, sh.me || {});
  return { world: depthLayers({ bg, mid: K.svg, fg: `<rect x="${fgX(-80)}" y="-40" width="160" height="800" fill="#f6e6c6"/>` }, DOF.midFocus, { hazeC: '#fff6e0' }) + pillOn(t, K.o) };
}
const CHAT = () => [['YOU', "Karaoke next Friday? I'm singing first.", END8('b', -2.6) - at('b')], ['KYLE', "Let's gooo!", 3.4], ['RAJ', 'Finally.', 3.9], ['BOSS', "I'm in.", 4.5]];
function sh_chat(t, lt, sh) {                         // b: typing the invite, sending it; replies pop in
  cam8(sh, t, 0, 0, 700, 700, 0);
  const k = ioc(seg(t, sh.a, sh.b));
  const msg = "Karaoke next Friday? I'm singing first.", tt = clamp((t - at('b')) / 2.2, 0, 1);
  const sent = t > at('b') + 2.4;
  const inner = chatScr(t, at('b'), sent ? CHAT().map(([w, s, d]) => [w, s, Math.max(d, 2.4)]) : [], sent ? '' : msg.slice(0, Math.round(tt * msg.length)));
  const mid = phoneMid(lerp(720, 580, k), 370, lerp(.98, 1.3, k), inner, lerp(5, -3, k));
  return { world: depthLayers({ bg: kitchen8(t), mid, fg: '' }, { bF: 0, bM: 0, bB: 9 }, { hazeC: '#fff6e0' }) };
}
function sh_contacts(t, lt, sh) {                     // c: DAD — the thumb hovers... and presses
  cam8(sh, t, 0, 0, 700, 700, 0);
  const press = ioc(seg(t, END8('c', -.3), END8('c', -.05)));
  const k = ioc(seg(t, sh.a, sh.b)), s = lerp(.98, 1.32, k);
  const cf = ioc(seg(t, END8('c', .05), END8('c', .35))), inner = (cf < 1 ? `<g opacity="${1 - cf}">${contactsScr(t, { press })}</g>` : '') + (cf > 0 ? `<g opacity="${cf}">${callScr(t, END8('c', .2))}</g>` : '');
  const tx = 640 + 82 * s, ty = 370 + (-150 + 2 * 46 - 1) * s;
  const hover = t < END8('c', -.3) ? .75 + .04 * Math.sin(t * 5) : lerp(.79, 1, press);
  const mid = phoneMid(640, 370, s, inner, 0) + thumb8(tx, ty, hover, s);
  return { world: depthLayers({ bg: kitchen8(t), mid, fg: '' }, { bF: 0, bM: 0, bB: 9 }, { hazeC: '#fff6e0' }) };
}
function sh_call(t, lt, sh) {                         // d: on the phone at the window, the light on your face; Dad doesn't say a word
  cam8(sh, t, -1.0, -.3, 900, 1220, faceY(HEADS, 2.5, 280));
  const bg = kitchen8(t);
  const red = blushK(t) > .3;
  const yo = stand8(t, -.55, 2.5, HM, ME(t, { mood: red ? 'closed' : 'normal', mouth: talking('hero', t) ? undefined : (red ? 'smileW' : 'smile'), look: -.4, hands: [[-19, -35], [-12, -92]], hold: `<rect x="-6" y="-14" width="12" height="24" rx="3" fill="#2b2b38"/>` }));
  const fg = mug8(fgX(1080), 640, 3.6, '#ff7a3d') + steam8(fgX(1080), 540, t, 2.6, .35) + `<rect x="-100" y="680" width="1500" height="100" fill="#c9a87a"/>`;
  const sun = `<path d="M${P8(-1.2, -.9, KT.ZB)[0]},${P8(-1.2, -.9, KT.ZB)[1]} L${yo.o.x + 40},${yo.o.top} L${yo.o.x + 120},${yo.o.top + 200} L${P8(-.4, .3, KT.ZB)[0]},${P8(-.4, .3, KT.ZB)[1]}Z" fill="#fff6c8" opacity=".12"/>`;
  return { world: depthLayers({ bg: bg + sun, mid: yo.svg, fg }, DOF.midFocus, { hazeC: '#fff6e0' }) + pillOn(t, yo.o) + kcOn(t, yo.o) };
}
// ---------- outside: the building, the street, other people ----------
function facade8(t, o = {}) {                          // a sunny apartment front on the back plane (z = Zf); your window at (0, -2.2)
  const Zf = o.Zf || 9;
  let s = `<defs><linearGradient id="msk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd3ff"/><stop offset="1" stop-color="#e6f5ff"/></linearGradient></defs><rect x="-200" y="-200" width="1700" height="1200" fill="url(#msk)"/>`;
  for (let i = 0; i < 6; i++) { const x = ((i * 300 + t * 10) % 1800) - 200; s += `<ellipse cx="${x}" cy="${60 + rnd(i) * 80}" rx="${80 + rnd(i + 3) * 50}" ry="24" fill="#fff" opacity=".75"/>`; }
  s += back8(-5, 5, -9, 1.6, Zf, '#f2c6a0') + back8(-5, 5, 1.0, 1.6, Zf - .01, '#d9a67a');
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) { const x = -4.2 + c * 1.9, y = -8 + r * 1.85, me = r === 3 && c === 2;
    s += back8(x, x + 1.0, y, y + 1.2, Zf - .01, me ? '#fff2d6' : '#bfe6ff') + back8(x - .1, x + 1.1, y + 1.2, y + 1.32, Zf - .02, '#fff');
    if (me && o.me) s += o.me; }
  for (const [c, r] of [[0, 3], [4, 3]]) { const x = -4.2 + c * 1.9, y = -8 + r * 1.85; s += back8(x - .2, x + 1.2, y + .9, y + 1.25, Zf - .03, 'none', `stroke="#6b5a6b" stroke-width="3"`); }
  return s;
}
function sh_pullOut(t, lt, sh) {                      // e: from your kitchen window out to the street — pull back
  const k = ioc(seg(t, sh.a, sh.b));
  DPC.x = .1; DPC.y = lerp(-1.9, -1.0, k); DPC.f = lerp(2600, 900, k); DPC.cy = 300;
  const w = P8(.1, -1.25, 8.99), sc = sc8(8.99);
  const me = person(Object.assign({}, HERO, { x: w[0], y: w[1] + .25 * sc, h: .9 * sc, mood: 'closed', mouth: 'smileW', blushK: blushK(t), hands: [[-19, -35], [-12, -92]] }), t);
  const bg = facade8(t, { me });
  let fg = ''; for (let i = 0; i < 6; i++) { const ph = (t * .25 + i / 6) % 1; fg += `<ellipse cx="${fgX(100 + i * 220, .9)}" cy="${720 - ph * 40}" rx="70" ry="40" fill="#3fb68b" opacity=".9"/>`; }
  return { world: depthLayers({ bg, mid: me, fg: k > .3 ? fg : '' }, { bF: 8, bM: 0, bB: 0 }, { haze: .05, hazeC: '#e6f5ff' }) };
}
function sh_street(t, lt, sh) {                       // f / g: people out there — a neighbour waves from a balcony, someone sings at an open window
  const v = sh.v || 0;
  cam8(sh, t, v ? .6 : -.4, v ? .2 : .1, v ? 820 : 700, v ? 880 : 760, v ? -1.2 : -.8);
  const bg = facade8(t, { Zf: 7 });
  let mid = '';
  const wv = Math.sin(t * 9) * 8;
  const n1 = stand8(t, -3.7, 6.8, HM * .9, Object.assign({}, STYLE8.lou, { mood: 'happy', mouth: 'grin', look: .4, hands: [[-19, -35], [24 + wv, -86]] }), {}, -8 + 3 * 1.85 + 1.2 + .1);
  const n2 = stand8(t, 3.9, 6.8, HM * .9, Object.assign({}, STYLE8.raj, { mood: 'closed', mouth: ['laugh', 'bigO', 'vA'][Math.floor(t * 4) % 3], look: -.3, arms: 'up' }), {}, -8 + 3 * 1.85 + 1.2 + .1);
  mid += n1.svg + n2.svg + sourNotes(t, n2.o.x + 30, n2.o.top + 20, .6, 4);
  const FL = 1.6;
  mid += Q8([P8(-6, FL, 2), P8(6, FL, 2), P8(6, FL, 6.9), P8(-6, FL, 6.9)], '#d8cbb6');
  for (const [x, z, st, d] of [[-1.4, 4.4, STYLE8.dana, 0], [1.2, 3.6, STYLE8.ben, 1], [.0, 5.4, KYLE, 2]]) { const p = stand8(t, x + Math.sin(t * .5 + d) * .3, z, HM, Object.assign({}, st, { mood: 'happy', mouth: 'smileW', walk: t * 7 + d, look: d === 1 ? -.5 : .5, arms: d === 2 ? 'up' : undefined })); mid += p.svg; }
  const fg = `<g transform="translate(${-(t - sh.a) * 40},0)"><rect x="${fgX(1100)}" y="-40" width="40" height="800" fill="#4a3a4a"/><circle cx="${fgX(1120)}" cy="60" r="60" fill="#fff1a8" opacity=".5"/></g>`;
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus, { haze: .06, hazeC: '#e6f5ff' }) };
}
function sh_windowYou(t, lt, sh) {                    // g2: back to you at the window, phone down, still a little red
  cam8(sh, t, -.9, -.35, 1050, 1300, faceY(HEADS, 2.5, 290));
  const bg = kitchen8(t);
  const yo = stand8(t, -.55, 2.5, HM, ME(t, { mood: 'happy', mouth: 'smile', look: -.6, lookY: -.1, blushK: Math.max(blushK(t), .4) }));
  return { world: depthLayers({ bg, mid: yo.svg, fg: mug8(fgX(1080), 660, 3.6, '#ff7a3d') }, DOF.midFocus, { hazeC: '#fff6e0' }) + pillOn(t, yo.o) };
}
function sh_rule(t, lt, sh) {                         // h: one more buzz — the red one
  cam8(sh, t, 0, 0, 700, 700, 0);
  const k = ioc(seg(t, sh.a, sh.b));
  const inner = notifScr(t, at('h') + .3, { clock: '10:12', day: 'Sunday', red: 1, tall: 1, lines: ['NEW RULE', 'Starts Monday:', 'Hide a blush —', 'lose $100.'] });
  const mid = phoneMid(lerp(600, 680, k), 380, lerp(1.0, 1.4, k), inner, lerp(-4, 3, k));
  const sh8 = t > at('h') + .25 && t < at('h') + .75 ? Math.sin(t * 90) * 4 : 0;
  return { world: depthLayers({ bg: kitchen8(t), mid: `<g transform="translate(${sh8},0)">${mid}</g>`, fg: '' }, { bF: 0, bM: 0, bB: 9 }, { hazeC: '#fff6e0' }) };
}
function sh_lastFace(t, lt, sh) {                     // push in on your face — still red
  cam8(sh, t, -.55, -.55, 1100, 1500, faceY(HEADS, 2.5, 300));
  const bg = kitchen8(t);
  const yo = stand8(t, -.55, 2.5, HM, ME(t, { mood: 'shock', look: 0, lookY: .3, blushK: 1, hands: [[-10, -46], [10, -46]] }));
  const fade = ioc(seg(t, sh.b - .5, sh.b));
  return { world: depthLayers({ bg, mid: yo.svg, fg: '' }, DOF.midFocus, { hazeC: '#fff6e0' }) + `<rect width="1280" height="720" fill="#000" opacity="${fade}"/>` };
}

// ================= timeline =================
MUS('soft', 'track:mall~');
X('ef8', 0, { name: 'birds', amp: .35, dur: 6 });
S(sh_kitchen, { name: 'kitchen' }); Wt(.3); L('a', .3);
TL.shots.push({ a: AT8('a', 2.9), f: sh_statement, name: 'statement' });
TL.shots.push({ a: AT8('a', 7.4), f: sh_kitchenClose, name: 'kitchen close' });
S(sh_chat, { name: 'chat' }); X('typing', .2, { gain: .4 }); L('b', .3);
TL.shots.push({ a: AT8('b', 3.1), f: sh_kitchenClose, me: { mood: 'happy', mouth: 'grin', lookY: .4 }, name: 'replies' });
X('notif', -2.3, { gain: .3 }); X('notif', -1.8, { gain: .3 }); X('notif', -1.2, { gain: .3 });
S(sh_contacts, { name: 'dad' }); L('c', .5); X('tap', -.6);
S(sh_call, { name: 'call' }); L('d', 1.3);
MUS('groove', 'track:mall~');
S(sh_pullOut, { name: 'pull out' }); L('e', .3);
S(sh_street, { name: 'street' }); L('f', .3);
S(sh_street, { name: 'street 2', v: 1 }); L('g', .2);
TL.shots.push({ a: AT8('g', 3.9), f: sh_windowYou, name: 'window you' });
MUS('stop', 'track:mall~');
S(sh_rule, { name: 'rule' }); X('phonebuzz', .1, { amp: .45 }); L('h', 2.4);
S(sh_lastFace, { name: 'last face' }); X('ef8', 0, { name: 'heartbeat', amp: .6, dur: 2.2 }); Wt(2.2);
TL.shots.sort((p, q) => p.a - q.a);
KC8 = [END8('d', .3)];
BLUSH8 = [[END8('d', -.2), END8('h', 6)]];
END(.1);
TL.sfx.push(['kaching', KC8[0], {}], ['blushwarm', KC8[0] - .4, {}]);
window.CUES.sfx = TL.sfx;
