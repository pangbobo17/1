// EP8 ch03 — WEDNESDAY: open mic. First time holding a mic; the room watches, then claps along; $80 -> $200.
// At home, watching the video alone still makes you blush (FACT 2: 40 singers, Proc R Soc B 2024). Replay all night -> $1,260.
CH.overlay = t => pacer(t, .25, 'WEDNESDAY', 21, 0, 21, 1, 3.2) + pacer(t, AT8('k', -.3), 'WEDNESDAY', 23, 30, 23, 31, 3) + pacer(t, AT8('r', -.2), 'THURSDAY', 4, 0, 4, 1, 3.2);
BAL0 = 80;
const faceY = (hy, Z, sy = 250) => hy + (DPC.cy - sy) * Z / DPC.f;
const HEADS = .18, HEADSIT = .28;
const STAGEFL = .95;                                   // stage top (m)

// ---------- the bar ----------
function audienceFG(t, o = {}) {                       // dark heads along the bottom; some hold up phones
  let fg = '';
  for (let i = 0; i < 6; i++) { const x = fgX(80 + i * 230), y = 650 + (i % 2) * 30; fg += backHead8(x, y, 110 + (i % 3) * 14, { hairC: ['#1d1a24', '#3b2a20', '#2b2030'][i % 3], shirt: '#2a2540' });
    if (o.phones && i % 2) fg += `<rect x="${x + 40}" y="${y - 200}" width="44" height="78" rx="8" fill="#1b1a2a"/><rect x="${x + 44}" y="${y - 196}" width="36" height="66" rx="5" fill="#bfe6ff" opacity=".9"/><circle cx="${x + 62}" cy="${y - 170}" r="6" fill="#ff3b5c" opacity="${.5 + .5 * Math.sin(t * 6)}"/>`;
    if (o.clap) { const ph = i * 1.3; fg += `<circle cx="${x - 30 + Math.sin(t * 15 + ph) * 18}" cy="${y - 170}" r="26" fill="${INK}"/><circle cx="${x + 30 - Math.sin(t * 15 + ph) * 18}" cy="${y - 170}" r="26" fill="${INK}"/>`; } }
  return fg;
}
function onStage(t, X, Z, extra = {}) { return stand8(t, X, Z, HM, ME(t, Object.assign({ hands: MICH }, extra)), {}, STAGEFL); }
function sh_barWide(t, lt, sh) {                       // a: the open mic, over the crowd — push in
  cam8(sh, t, -.2, .05, 640, 760, 0);
  const bg = barStageEnd(t) + barCrowd(t, { tables: [[-2.2, 6.6], [2.2, 6.8]], id: 'w' }) + stand8(t, .3, 5.6, HM, Object.assign({}, STYLE8.raj, { mood: 'happy', arms: 'point', look: .5 }), {}, STAGEFL).svg + micStand8(P8(.9, STAGEFL, 5.6)[0], P8(.9, -.3, 5.6)[1], sc8(5.6) / 300);
  const mid = barCrowd(t, { tables: [[-1.4, 4.2], [1.4, 4.0]], id: 'w2' });
  const fg = audienceFG(t);
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus, { haze: .06, hazeC: '#2a1e44' }) };
}
function sh_signup(t, lt, sh) {                        // the list on the bar: your hand writes your line (a little beanie doodle)
  cam8(sh, t, .02, -.02, 700, 700, 0);
  const bg = barRoomEnd(t);
  const k = ioc(seg(t, sh.a, sh.b)), sc = lerp(1.2, 1.35, k);
  let mid = `<g transform="translate(640,360) scale(${sc}) rotate(-4)"><rect x="-190" y="-230" width="380" height="460" rx="14" fill="#c9a06b"/><rect x="-170" y="-200" width="340" height="420" fill="#fffdf6"/><rect x="-50" y="-250" width="100" height="40" rx="8" fill="#8b8ba3"/><text x="0" y="-160" ${F} font-weight="700" font-size="30" text-anchor="middle" fill="#ff4f8b">OPEN MIC</text>`;
  ['Dana ♪', 'Big Lou', 'Raj (again)', 'Pete & Ana'].forEach((n, i) => { mid += `<text x="-140" y="${-100 + i * 52}" ${F} font-weight="600" font-size="26" fill="#4a4560">${i + 1}. ${n}</text><path d="M-150,${-90 + i * 52} h300" stroke="#e6e1d6" stroke-width="2"/>`; });
  const w = ioc(seg(t, sh.a + .3, sh.a + 1.4)), y5 = 108;
  mid += `<text x="-140" y="${y5}" ${F} font-weight="600" font-size="26" fill="#4a4560">5.</text>`;
  mid += `<g opacity="${w}"><circle cx="-80" cy="${y5 - 8}" r="14" fill="#1b1a2a"/><path d="M-94,${y5 - 10} q14,-22 28,0z" fill="#ffc93c"/><circle cx="-80" cy="${y5 - 30}" r="4" fill="#ffdf73"/><text x="-56" y="${y5}" ${F} font-weight="700" font-size="26" fill="#1b1a2a">${'ME'.slice(0, Math.ceil(w * 2))}</text></g></g>`;
  const px = 640 + lerp(-100, 20, w) * sc, py = 360 + (y5 - 20) * sc;
  mid += `<g transform="translate(${px},${py}) rotate(30) scale(${sc})"><rect x="-7" y="0" width="14" height="110" rx="5" fill="#ff7a3d"/><path d="M-7,0 L0,-16 L7,0Z" fill="#1b1a2a"/></g><circle cx="${px + 70 * sc}" cy="${py + 110 * sc}" r="${42 * sc}" fill="${INK}"/>`;
  return { world: depthLayers({ bg, mid, fg: '' }, { bF: 0, bM: 0, bB: 9 }, { haze: .08, hazeC: '#2a1e44' }) };
}
// backstage: dark curtain, a slit of stage light
function backstage(t) {
  let s = `<rect x="-200" y="-200" width="1700" height="1200" fill="#1d1530"/>`;
  for (let i = 0; i < 14; i++) { const x = -100 + i * 110 + Math.sin(t * .6 + i) * 6; s += `<path d="M${x},-40 q30,400 0,820" stroke="${i % 2 ? '#4a2a6b' : '#5a3380'}" stroke-width="90" fill="none"/>`; }
  s += `<path d="M900,-40 L1000,-40 L1180,760 L860,760Z" fill="#fff3b0" opacity="${.18 + .06 * Math.sin(t * 3)}"/>`;
  return s;
}
function sweat8(o, t) { const s = o.h / 100; let r = ''; for (let i = 0; i < 2; i++) { const ph = (t * .8 + i * .5) % 1; r += `<path d="M${o.x + (i ? -24 : 26) * s},${o.top + (40 + ph * 30) * s} q${3 * s},${6 * s} 0,${9 * s} q${-3 * s},${-3 * s} 0,${-9 * s}z" fill="#7fc6f2" opacity="${1 - ph}"/>`; } return r; }
function sh_kyleBack(t, lt, sh) {                      // b: Kyle (over your shoulder)
  cam8(sh, t, .3, .36, 900, 960, faceY(HEADS, 2.4, 260));
  const bg = backstage(t);
  const ky = stand8(t, .45, 2.4, HM, WHO8('kyle', KYLE, t, { mood: 'worried', look: -.6, arms: 'phone', hold: `<rect x="-7" y="-12" width="14" height="22" rx="3" fill="#2b2b38"/>` }));
  const fg = backHead(fgX(230), 600, 200, 'you');
  return { world: depthLayers({ bg, mid: ky.svg, fg }, DOF.midFocus, { haze: .05, hazeC: '#1d1530' }) };
}
function sh_youBack(t, lt, sh) {                       // c/d: you, gripping the mic, sweating — slow push
  cam8(sh, t, -.15, -.1, 900, 1080, faceY(HEADS, 2.4, 270));
  const bg = backstage(t);
  const yo = stand8(t, -.15, 2.4, HM, ME(t, { mood: 'worried', mouth: talking('hero', t) ? undefined : 'wavy', look: .5, hands: [[-6, -48], [6, -50]] }));
  const s = yo.o.h / 100, mic = `<g transform="translate(${yo.o.x},${yo.o.y - 52 * s}) scale(${s}) rotate(${Math.sin(t * 30) * 4})"><rect x="-2.6" y="0" width="5.2" height="17" rx="2" fill="#2b2b38"/><circle cx="0" cy="-2" r="5.4" fill="#8b8ba3"/></g>`;
  const fg = backHead8(fgX(1100), 600, 210, { cap: '#e63946', shirt: '#3fb68b', collar: '#2f9572' });
  return { world: depthLayers({ bg, mid: yo.svg + mic + sweat8(yo.o, t), fg }, DOF.midFocus, { haze: .05, hazeC: '#1d1530' }) + pillOn(t, yo.o) };
}
function sh_stepIn(t, lt, sh) {                        // e: from the crowd, low: the spotlight swings onto you as you walk to the mic
  const k = cam8(sh, t, .4, 0, 720, 800, .25);
  const wk = ioc(seg(t, sh.a, sh.a + 2.6)), X = lerp(1.6, 0, wk);
  const bg = barStageEnd(t);
  const yo = onStage(t, X, 4.6, { mood: 'worried', look: lerp(-.6, 0, wk), walk: wk < 1 ? t * 8 : null, flip: true });
  const cx = lerp(200, yo.o.x, ioc(seg(t, sh.a + .3, sh.a + 1.6)));
  const mid = cone8(cx, -60, 460, 900, '#fff3b0', .26) + yo.svg + micIn(yo.o);
  const fg = audienceFG(t);
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus, { haze: .06, hazeC: '#2a1e44' }) + pillOn(t, yo.o) };
}
function sh_sing(t, lt, sh) {                          // f: you sing, badly; the crowd watches, phones up — slow push
  cam8(sh, t, -.35, .12, 740, 880, faceY(HEADS - 1.6 + STAGEFL, 4.6, 300));
  const bg = barStageEnd(t);
  const red = blushK(t) > .2;
  const yo = onStage(t, 0, 4.6, { mood: red ? 'closed' : 'worried', mouth: ['bigO', 'vA', 'O', 'laugh'][Math.floor(t * 4) % 4], look: 0, dy: -Math.abs(Math.sin(t * 4)) * 3 });
  const mid = cone8(yo.o.x, -60, 460, 900, '#fff3b0', .26) + yo.svg + micIn(yo.o) + sourNotes(t, yo.o.x + 60, yo.o.top + 40, .9, 5);
  const fg = audienceFG(t, { phones: 1 });
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus, { haze: .06, hazeC: '#2a1e44' }) + pillOn(t, yo.o) + kcOn(t, yo.o) };
}
function sh_crowdLook(t, lt, sh) {                     // reverse, from the stage: every face looking right at you, phones up
  cam8(sh, t, .15, -.15, 760, 820, .1);
  const bg = barRoomEnd(t) + barCrowd(t, { tables: [[-2.2, 6.8], [0, 7.2], [2.2, 6.8]], lookK: .3, phones: 1, id: 'r1' });
  const clap = sh.clap ? sh.clap(t) : null;
  const mid = barCrowd(t, { tables: [[-1.3, 4.0], [1.3, 3.8]], lookK: .3, phones: !clap, clap, id: 'r2' });
  const fg = backHead(fgX(300), 640, 200, 'you') + `<g transform="translate(${fgX(470)},430) rotate(25)"><rect x="-14" y="0" width="28" height="90" rx="10" fill="#2b2b38"/><circle cx="0" cy="-8" r="30" fill="#8b8ba3"/></g>`;
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus, { haze: .05, hazeC: '#2a1e44' }) };
}
function sh_kaCU(t, lt, sh) {                          // g: close on you, the pill ticking up fast
  cam8(sh, t, 0, 0, 950, 1030, faceY(HEADS - 1.6 + STAGEFL, 4.0, 340));
  const bg = barStageEnd(t, { fast: 1 });
  const yo = onStage(t, 0, 4.0, { mood: 'closed', mouth: ['bigO', 'laugh', 'vA'][Math.floor(t * 5) % 3], look: 0, dy: -Math.abs(Math.sin(t * 6)) * 4 });
  const mid = cone8(yo.o.x, -60, 560, 900, '#fff3b0', .26) + yo.svg + micIn(yo.o);
  return { world: depthLayers({ bg, mid, fg: '' }, DOF.midFocus, { haze: .06, hazeC: '#2a1e44' }) + pillOn(t, yo.o) + kcOn(t, yo.o) };
}
// clapping spreads: front-row man at h+0.6, next table at h+2.7, whole room at h+4.7
const clapK = t => t < AT8('h', .6) ? 0 : t < AT8('h', 2.7) ? .01 : t < AT8('h', 4.7) ? .45 : 1;
function sh_frontMan(t, lt, sh) {                      // h1: a man in the front row starts clapping along
  cam8(sh, t, -.45, -.35, 1000, 1080, faceY(HEADSIT, 3.0, 290));
  const bg = barRoomEnd(t) + barCrowd(t, { tables: [[0, 6.6], [2.2, 6.4]], lookK: .3, id: 'f1' });
  const c = t > AT8('h', .6), ph = 0;
  const man = seat8(t, -.4, 3.0, HM, Object.assign({}, STYLE8.ben, { mood: c ? 'happy' : 'normal', mouth: c ? 'grin' : undefined, look: .4, lookY: -.3, hands: c ? [[-7 + Math.sin(t * 15) * 6, -58], [7 - Math.sin(t * 15) * 6, -58]] : undefined }), {}, { id: 'man' });
  const mid = man.svg + box8(-.9, .1, .85, .9, 2.7, 3.3, { top: '#5a3f8a', front: '#3d2a63', side: '#4a3374' });
  const fg = backHead(fgX(1120), 650, 200, 'you');
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus, { haze: .05, hazeC: '#2a1e44' }) };
}
function sh_roomClaps(t, lt, sh) {                     // h3: from the back of the room: everyone claps, you small in the spotlight
  cam8(sh, t, .1, -.05, 560, 640, -.1);
  const bg = barStageEnd(t, { fast: 1 });
  const yo = onStage(t, 0, 6.2, { mood: 'happy', mouth: ['laugh', 'bigO', 'vA'][Math.floor(t * 5) % 3], arms: undefined, dy: -Math.abs(Math.sin(t * 6)) * 6 });
  const mid = cone8(yo.o.x, -60, 300, 700, '#fff3b0', .3) + yo.svg + micIn(yo.o) + barCrowd(t, { tables: [[-2.2, 4.4], [0, 4.0], [2.2, 4.4]], clap: clapK(t), lookK: .4, id: 'rc' });
  const fg = audienceFG(t, { clap: clapK(t) >= 1 });
  return { world: depthLayers({ bg, mid, fg }, { bF: 9, bM: 0, bB: 2 }, { haze: .05, hazeC: '#2a1e44' }) + pillOn(t, yo.o) + kcOn(t, yo.o) };
}
function sh_belt2(t, lt, sh) {                         // i: you, red and actually having fun — the camera rises with you
  const k = ioc(seg(t, sh.a, sh.b));
  DPC.x = .05; DPC.f = lerp(980, 1080, k); DPC.cy = 300; DPC.y = faceY(HEADS - 1.6 + STAGEFL, 3.6, 290) + lerp(.1, -.05, k);
  const bg = barStageEnd(t, { fast: 1 });
  const yo = onStage(t, 0, 3.6, { mood: 'happy', mouth: ['laugh', 'vA', 'grin'][Math.floor(t * 5) % 3], look: Math.sin(t * 2) * .3, lookY: -.3, hands: [[-27, -88 + Math.sin(t * 9) * 4], [9, -80]], dy: -Math.abs(Math.sin(t * 6)) * 5 });
  const mid = cone8(yo.o.x, -60, 560, 900, '#fff3b0', .28) + yo.svg + micIn(yo.o) + sourNotes(t, yo.o.x + 80, yo.o.top + 40, 1.1, 6);
  const fg = audienceFG(t, { clap: 1 });
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus, { haze: .06, hazeC: '#2a1e44' }) + pillOn(t, yo.o) + kcOn(t, yo.o) };
}
function sh_kyleVid(t, lt, sh) {                       // j: Kyle at the foot of the stage, waving his phone
  cam8(sh, t, .3, .2, 900, 960, faceY(HEADS, 2.6, 270));
  const bg = barStageEnd(t);
  const wave = Math.sin(t * 8) * 6;
  const ky = stand8(t, .25, 2.6, HM, WHO8('kyle', KYLE, t, { mood: 'happy', look: -.5, hands: [[-19, -35], [22 + wave, -84]], hold: '' }));
  const s = ky.o.h / 100, ph = `<g transform="translate(${ky.o.x + (22 + wave) * s},${ky.o.y - 84 * s}) scale(${s})"><rect x="-8" y="-14" width="16" height="26" rx="3" fill="#2b2b38"/><rect x="-6.5" y="-12" width="13" height="20" rx="2" fill="#ff6fa3"/><path d="M-2,-6 L3,-2 L-2,2Z" fill="#fff"/></g>`;
  const yo = onStage(t, -1.0, 3.6, { mood: 'happy', mouth: 'grin', look: .6, walk: t * 6 });
  const fg = backHead8(fgX(1150), 660, 180, { hairC: '#3b2a20', shirt: '#2a2540' });
  return { world: depthLayers({ bg, mid: yo.svg + ky.svg + ph, fg }, DOF.midFocus, { haze: .06, hazeC: '#2a1e44' }) + pillOn(t, yo.o) };
}
// ---------- bedroom, night ----------
function bedYou(t, X, Z, extra = {}) {               // sitting on the near edge of the bed, a blanket over your lap
  const p = seat8(t, X, Z, HM, ME(t, extra), {}, { cutY: P8(0, 1.05, Z)[1], id: 'by' });
  p.svg += box8(X - .42, X + .42, .98, 1.6, Z - .3, Z - .08, { top: '#7d9bff', front: '#5b7bb5', side: '#4a6aa0' });
  return p;
}
const phoneHold = `<rect x="-9" y="-16" width="18" height="28" rx="3" fill="#2b2b38"/><rect x="-7" y="-14" width="14" height="22" rx="2" fill="#7fc6f2"/>`;
function screenGlow(o, a = .22) { const s = o.h / 100; return `<path d="M${o.x - 14 * s},${o.y - 54 * s} L${o.x + 14 * s},${o.y - 54 * s} L${o.x + 30 * s},${o.y - 100 * s} L${o.x - 30 * s},${o.y - 100 * s}Z" fill="#bfe6ff" opacity="${a * .5}"/>`; }
function sh_bedOpen(t, lt, sh) {                       // k: from the doorway — push in on you on the bed, the phone lighting your face
  cam8(sh, t, .4, .2, 640, 820, .15);
  const bg = bedroom8(t, { clock: '11:30', moon: .2 });
  const yo = bedYou(t, -.5, 2.45, { mood: 'normal', mouth: 'flat', lookY: .6, look: .2, hands: [[-8, -48], [8, -48]], hold: phoneHold });
  const mid = bed8(t) + yo.svg + screenGlow(yo.o);
  const fg = `<rect x="${fgX(-40)}" y="-40" width="170" height="800" fill="#4a3d5a"/><rect x="${fgX(1150)}" y="-40" width="200" height="800" fill="#4a3d5a"/>`;
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus, { haze: .04, hazeC: '#141a36' }) + pillOn(t, yo.o) };
}
function vidK(t) { return clamp((t - at('k')) / 6, 0, 1); }
function sh_vidPhone(t, lt, sh) {                      // l: the video on your phone — and the notification lands
  cam8(sh, t, 0, 0, 700, 700, 0);
  const bg = bedroom8(t, { clock: '11:31', moon: .22 });
  const k = ioc(seg(t, sh.a, sh.b));
  const inner = videoScr(t, { k: vidK(t), id: 'l' }) + (t > AT8('l', -.35) ? `<g transform="translate(0,${lerp(-330, -170, ioc(seg(t, AT8('l', -.35), AT8('l', 0))))})"><rect x="-108" y="-46" width="216" height="92" rx="18" fill="#fff" opacity=".97"/><circle cx="-80" cy="-18" r="15" fill="#ff4f8b"/>${coin8(-80, -18, 9)}<text x="-58" y="-11" ${F} font-weight="700" font-size="17" fill="#1b1a2a">BLUSH BANK</text><text x="-92" y="22" ${F} font-weight="700" font-size="28" fill="#2ecc71">+$10.00</text></g>` : '');
  const mid = phoneMid(640, 380, lerp(1.0, 1.1, k), inner, -2);
  return { world: depthLayers({ bg, mid, fg: '' }, { bF: 0, bM: 0, bB: 9 }, { haze: .1, hazeC: '#141a36' }) };
}
function sh_alone(t, lt, sh) {                         // m: wide from the corner: the empty room; you look around. Slow pull-out.
  cam8(sh, t, -.1, .05, 760, 620, .2);
  const bg = bedroom8(t, { clock: '11:31', moon: .24 });
  const lk = Math.sin((t - at('m')) * 3) * .9;
  const yo = bedYou(t, -.5, 2.45, { mood: 'shock', look: t < AT8('m', 2.2) ? lk : 0, lookY: t < AT8('m', 2.2) ? 0 : .6, hands: [[-8, -48], [8, -48]], hold: phoneHold });
  const mid = bed8(t) + yo.svg + screenGlow(yo.o);
  const lp = P8(1.7, .75, 3.0);
  const fg = `<ellipse cx="${fgX(1120)}" cy="560" rx="200" ry="40" fill="#ffd23f"/><rect x="${fgX(1110)}" y="560" width="22" height="220" fill="#1b1a2a"/>`;
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus, { haze: .04, hazeC: '#141a36' }) + pillOn(t, yo.o) };
}
// FACT 2 — n1: over your shoulder at the video; n2: your face, cheeks heating; n3: self vs someone else
function sh_factPhone(t, lt, sh) {
  cam8(sh, t, -.1, .3, 800, 940, 0);
  const bg = bedroom8(t, { clock: '11:40', moon: .3 });
  const inner = videoScr(t, { k: vidK(t + 3), id: 'n' });
  const mid = phoneMid(760, 420, .95, inner, -6);
  const fg = backHead(fgX(300), 600, 230, 'you');
  return { world: depthLayers({ bg, mid, fg }, { bF: 9, bM: 0, bB: 7 }, { haze: .08, hazeC: '#141a36' }) + FT(t) };
}
const FT = t => fact8(t, AT8('n', 1.7), AT8('n', 6.4), '40', 'singers blushed more watching themselves than others', 'Nikolić et al., Proc. R. Soc. B (2024)');
function sh_factFace(t, lt, sh) {
  cam8(sh, t, -.75, -.35, 1000, 1250, faceY(HEADSIT, 2.45, 330));
  const bg = bedroom8(t, { clock: '11:41', moon: .32 });
  const yo = bedYou(t, -.5, 2.45, { mood: 'squint', mouth: 'wavy', lookY: .5, look: .1, hands: [[-8, -48], [8, -48]], hold: phoneHold });
  const hk = ioc(seg(t, sh.a + .6, sh.b - .4)), hx = yo.o.x, hy = yo.o.y - yo.o.h * .92, r = yo.o.h * .28;
  const mid = bed8(t) + yo.svg + screenGlow(yo.o, .3);
  return { world: depthLayers({ bg, mid, fg: '' }, DOF.midFocus, { haze: .04, hazeC: '#141a36' }) + heatCheeks(t, hx, hy, r, hk) + thermo8(hx + r * 2.4, hy + r * 1.2, 220, .25 + .7 * hk, '#ff3b5c') + pillOn(t, yo.o) + FT(t) };
}
function sh_factSplit(t, lt, sh) {                     // n3: a split card on the phone: watching YOU vs watching SOMEONE ELSE
  cam8(sh, t, 0, 0, 700, 700, 0);
  const bg = bedroom8(t, { clock: '11:42', moon: .34 });
  const k = ioc(seg(t, sh.a + .3, sh.b - .4)), z = ioc(seg(t, sh.a, sh.b));
  let inner = scrBG('#0d0b18');
  [[-56, HERO, 'YOU', .95], [56, STYLE8.lou, 'SOMEONE ELSE', .45]].forEach(([x, st, lab, top], i) => {
    inner += `<rect x="${x - 52}" y="-200" width="104" height="160" rx="10" fill="#2a1e44"/>` + person(Object.assign({}, st, { x, y: -60, h: 90, mood: 'closed', mouth: 'bigO', hands: MICH }), t) + micIn({ x, y: -60, h: 90 });
    inner += `<text x="${x}" y="-14" ${F} font-weight="700" font-size="13" text-anchor="middle" fill="#fff">${lab}</text>` + thermo8(x, 170, 140, .15 + top * k, i ? '#ffb347' : '#ff3b5c');
  });
  const mid = phoneMid(lerp(560, 720, z), 370, lerp(.95, 1.25, z), inner, 0);
  return { world: depthLayers({ bg, mid, fg: '' }, { bF: 0, bM: 0, bB: 9 }, { haze: .1, hazeC: '#141a36' }) };
}
function sh_rackSelf(t, lt, sh) {                      // o: focus slides from the video (you, singing) to your face watching it
  cam8(sh, t, -.15, -.55, 860, 1000, faceY(HEADSIT, 2.45, 300));
  const bg = bedroom8(t, { clock: '11:45', moon: .36 });
  const yo = bedYou(t, -.5, 2.45, { mood: 'worried', mouth: 'flat', lookY: .5, look: .4, hands: [[-8, -48], [8, -48]], hold: phoneHold });
  const mid = bed8(t) + yo.svg + screenGlow(yo.o, .3);
  const fg = phoneMid(fgX(1000), 520, 1.0, videoScr(t, { k: vidK(t + 5), id: 'o' }), 8);
  const f = rackFocus(t, AT8('o', .8), .8, { bF: 0, bM: 6, bB: 8 }, { bF: 11, bM: 0, bB: 3 });
  return { world: depthLayers({ bg, mid, fg }, f, { haze: .04, hazeC: '#141a36' }) + pillOn(t, yo.o) };
}
function sh_replay(t, lt, sh) {                        // p: the thumb hits replay
  cam8(sh, t, 0, 0, 700, 700, 0);
  const bg = bedroom8(t, { clock: '11:46', moon: .38 });
  const press = ioc(seg(t, AT8('p', .1), AT8('p', .35))) * (1 - ioc(seg(t, AT8('p', .5), AT8('p', .7))));
  const inner = videoScr(t, { k: t < AT8('p', .55) ? 1 : 0, over: t < AT8('p', .55) ? 'replay' : null, press, id: 'p' });
  const k = ioc(seg(t, sh.a, sh.b)), s = lerp(.98, 1.3, k);
  const mid = phoneMid(640, 380, s, inner, 0) + thumb8(640, 380 - 35 * s, seg(t, sh.a, AT8('p', .3)), s) ;
  return { world: depthLayers({ bg, mid, fg: '' }, { bF: 0, bM: 0, bB: 9 }, { haze: .1, hazeC: '#141a36' }) };
}
// q: the night goes by. Clock and moon move with global time.
const nightClock = t => { const k = clamp((t - at('q')) / (DUR.q + 3), 0, 1), m = 23 * 60 + 50 + k * 250; return `${Math.floor(m / 60) % 24}:${String(Math.floor(m % 60)).padStart(2, '0')}`; };
const nightMoon = t => .4 + .5 * clamp((t - at('q')) / (DUR.q + 3), 0, 1);
const shrink = t => 1 - .12 * clamp((t - at('p')) / (DUR.p + DUR.q + 2), 0, 1);
function sh_night1(t, lt, sh) {                        // q1: wide, the moon crosses the window, the pill keeps flashing
  cam8(sh, t, .35, -.25, 690, 780, .15);
  const bg = bedroom8(t, { clock: nightClock(t), moon: nightMoon(t) });
  const yo = bedYou(t, -.5, 2.45, { mood: 'worried', mouth: 'flat', lookY: .5, hands: [[-8, -48], [8, -48]], hold: phoneHold });
  const mid = bed8(t) + yo.svg + screenGlow(yo.o, .3);
  const fg = `<rect x="${fgX(1100)}" y="300" width="260" height="500" rx="20" fill="#4a3d5a"/>`;
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus, { haze: .04, hazeC: '#141a36' }) + pillOn(t, yo.o) };
}
function sh_clock(t, lt, sh) {                         // q2: the wall clock — 2 a.m., 3 a.m. — you a blur below
  DPC.x = 1.2; DPC.f = 2600; DPC.y = -.7 + (DPC.cy - 300) * 0; DPC.cy = 300;
  const k = ioc(seg(t, sh.a, sh.b)); DPC.y = lerp(-.55, -.8, k); DPC.x = lerp(1.0, 1.35, k);
  const m = 2 * 60 + k * 110, cl = `${Math.floor(m / 60)}:${String(Math.floor(m % 60)).padStart(2, '0')}`;
  const bg = bedroom8(t, { clock: cl, moon: nightMoon(t) });
  const fg = `<ellipse cx="${fgX(300, .9)}" cy="760" rx="380" ry="200" fill="#5b7bb5"/>`;
  return { world: depthLayers({ bg, mid: '', fg }, { bF: 10, bM: 0, bB: 0 }, { haze: 0 }) + bankPill(t, 1080, 120, 1.1) };
}
function sh_blanket(t, lt, sh) {                       // q3: under the blanket, only your eyes; each ka-ching, you sink a little
  cam8(sh, t, -.75, -.4, 1050, 1300, faceY(HEADSIT, 2.45, 310));
  const bg = bedroom8(t, { clock: nightClock(t), moon: nightMoon(t), dawn: 1 });
  const sink = (1 - shrink(t)) * 4;
  const yo = bedYou(t, -.5, 2.45 + sink * .1, { mood: 'worried', lookY: .5, hands: [[-8, -48], [8, -48]], hold: phoneHold });
  const top = yo.o.y - yo.o.h * .86 + sink * 6;
  const blanket = `<path d="M${yo.o.x - yo.o.h * .9},760 L${yo.o.x - yo.o.h * .8},${top} Q${yo.o.x},${top - 30} ${yo.o.x + yo.o.h * .8},${top} L${yo.o.x + yo.o.h * .9},760Z" fill="#5b7bb5"/><path d="M${yo.o.x - yo.o.h * .8},${top + 20} Q${yo.o.x},${top - 10} ${yo.o.x + yo.o.h * .8},${top + 20}" stroke="#7d9bff" stroke-width="10" fill="none"/>`;
  const mid = bed8(t) + yo.svg + screenGlow(yo.o, .35) + blanket;
  return { world: depthLayers({ bg, mid, fg: '' }, DOF.midFocus, { haze: .04, hazeC: '#141a36' }) + pillOn(t, yo.o, -10) };
}
function sh_faceDown(t, lt, sh) {                      // r: the phone face-down on the bed; you a curled blur behind. Push in.
  cam8(sh, t, -.25, .2, 780, 1050, .4);
  const bg = bedroom8(t, { clock: '4:00', moon: .95, dawn: 1, lampOff: 1 }) + bed8(t);
  const yo = bedYou(t, -.6, 3.2, { mood: 'sad', lookY: .4, look: .3, rot: -10 });
  const pz = P8(.1, .95, 2.2), ps = sc8(2.2) / 520;
  const mid = `<g transform="translate(${pz[0]},${pz[1]}) scale(${ps})"><ellipse cx="0" cy="40" rx="150" ry="22" fill="#2a2550" opacity=".4"/><path d="M-120,-10 L120,-10 L140,30 L-140,30Z" fill="#2b2b38"/><path d="M-110,-6 L110,-6 L126,24 L-126,24Z" fill="#3a3a4a"/><circle cx="60" cy="8" r="9" fill="#1b1a2a"/></g>`;
  return { world: depthLayers({ bg: bg + yo.svg, mid, fg: '' }, { bF: 0, bM: 0, bB: 6 }, { haze: .05, hazeC: '#141a36' }) + bankPill(t, 640, 150, 1.5) };
}

// ================= timeline =================
MUS('groove', 'track:skate~');
S(sh_barWide, { name: 'bar' }); X('ef8', 0, { name: 'barcrowd', amp: .35, dur: 6 }); Wt(.3); L('a', .3);
TL.shots.push({ a: AT8('a', 2.3), f: sh_signup, name: 'signup' });
S(sh_kyleBack, { name: 'kyle backstage' }); L('b', .25);
S(sh_youBack, { name: 'you backstage' }); L('c', .3); L('d', .2);
MUS('soft', 'track:skate~');
S(sh_stepIn, { name: 'step in' }); X('spotlight', .3, { gain: .6 }); L('e', .35);
MUS('stop', 'track:skate~');
S(sh_sing, { name: 'sing' }); X('ef8', 0, { name: 'hum1', amp: .75, dur: 5 }); L('f', .2);
TL.shots.push({ a: AT8('f', 3.4), f: sh_crowdLook, name: 'crowd looks' });
S(sh_kaCU, { name: 'ka-ching cu' }); X('ef8', 0, { name: 'hum2', amp: .55, dur: 6 }); L('g', .2);
MUS('busy', 'track:skate~');
S(sh_frontMan, { name: 'front man' }); X('ef8', .5, { name: 'clapalong', amp: .7, dur: 6 }); L('h', .2);
TL.shots.push({ a: AT8('h', 2.6), f: sh_crowdLook, clap: t => t < AT8('h', 2.7) ? .01 : .45, name: 'tables clap' });
TL.shots.push({ a: AT8('h', 4.6), f: sh_roomClaps, name: 'room claps' });
S(sh_belt2, { name: 'belt' }); X('ef8', 0, { name: 'clapalong', amp: .6, dur: 6 }); X('cheer', 3.5, { gain: .4 }); L('i', .3);
TL.shots.push({ a: AT8('i', 3.7), f: sh_roomClaps, name: 'room claps 2' });
X('applause', .1, { amp: .35 });
S(sh_kyleVid, { name: 'kyle video' }); Wt(.2); L('j', .5);
MUS('soft', 'track:home~');
S(sh_bedOpen, { name: 'bed' }); L('k', .3);
S(sh_vidPhone, { name: 'video phone' }); Wt(.3); X('phonebuzz', 0); L('l', .4);
S(sh_alone, { name: 'alone' }); L('m', .5);
S(sh_factPhone, { name: 'fact phone' }); L('n', .4);
TL.shots.push({ a: AT8('n', 4.6), f: sh_factFace, name: 'fact face' });
TL.shots.push({ a: AT8('n', 9.2), f: sh_factSplit, name: 'fact split' });
S(sh_rackSelf, { name: 'rack self' }); L('o', .3);
S(sh_replay, { name: 'replay' }); X('tap', .2); L('p', .2);
S(sh_night1, { name: 'night' }); L('q', .3);
TL.shots.push({ a: AT8('q', 3.0), f: sh_clock, name: 'clock' });
TL.shots.push({ a: AT8('q', 6.1), f: sh_blanket, name: 'blanket' });
S(sh_faceDown, { name: 'face down' }); Wt(.3); L('r', 1.0);
MUS('stop', 'track:home~');
TL.shots.sort((p, q) => p.a - q.a);
// money: 12 on stage ($80 -> $200), 1 watching once ($210), 105 replays through the night ($1,260)
KC8 = [];
{ const a = END8('f', -1.6), b = END8('i', -.4); for (let i = 0; i < 12; i++) KC8.push(a + (b - a) * Math.pow(i / 11, 1.15)); }
KC8.push(AT8('l', -.25));
{ const a = AT8('p', .7), b = AT8('r', -.6); for (let i = 0; i < 105; i++) KC8.push(a + (b - a) * Math.pow(i / 104, .85)); }
BLUSH8 = [[END8('f', -2.0), END8('j', .6)], [AT8('l', -.7), END8('r', 1)]];
END(.3);
KC8.forEach((k, i) => { if (i < 13) { TL.sfx.push(['kaching', k, { amp: i < 12 ? .26 : .32 }]); } else if (i % 6 === 0) TL.sfx.push(['kaching', k, { amp: .13 }]); else if (i % 2) TL.sfx.push(['coin', k, { gain: .15 }]); });
TL.sfx.push(['blushwarm', END8('f', -2.0), {}], ['blushwarm', AT8('l', -.7), {}]);
window.CUES.sfx = TL.sfx;
