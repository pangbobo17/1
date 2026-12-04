// EP8 ch04 — THURSDAY: no sleep, the biggest meeting of the year. Coffee over the client's contract; every eye on you; you don't hide.
// Ms. Reyes: "I trust people who blush." (Feinberg, Willer & Keltner 2012 — narration only.) $1,260 -> $1,270. You delete the video.
CH.overlay = t => pacer(t, .25, 'THURSDAY', 10, 0, 10, 1, 3.2) + pacer(t, AT8('l', -.2), 'THURSDAY', 11, 30, 11, 31, 3);
BAL0 = 1260;
const faceY = (hy, Z, sy = 250) => hy + (DPC.cy - sy) * Z / DPC.f;
const HEADS = .18, HEADSIT = .28;
const GLASS = { top: '#f4f1ea', front: '#cfd6e2', side: '#dfe4ec' };
// table: z 1.6..3.0, you at (-.45, 3.4), boss at (.55, 3.45); Reyes's back in the FG. Reverse: Reyes at (.1, 3.2), assistant standing (-1.1, 3.8)
const tired = o => Object.assign({ mood: 'closed', mouth: 'flat' }, o);
function bags(o) { const s = o.h / 100, hy = o.y - 95 * s; return `<path d="M${o.x - 18 * s},${hy + 2 * s} q6,${4 * s} 12,0 M${o.x + 6 * s},${hy + 2 * s} q6,${4 * s} 12,0" stroke="#8b6bb8" stroke-width="${1.6 * s}" fill="none" opacity=".7"/>`; }
function meetFar(t, o = {}) {                         // you + boss behind the table (looking from Reyes's side)
  const edge = P8(0, .85, 3.0)[1];
  const yo = seat8(t, -.45, 3.4, HM, ME(t, o.me || tired({ look: .1 })), {}, { cutY: edge, chair: '#2f3e66', id: 'y' });
  const bs = seat8(t, .55, 3.45, HM, WHO8('boss', BOSS, t, Object.assign({ mood: 'happy', look: .1 }, o.boss || {})), {}, { cutY: edge, chair: '#2f3e66', id: 'b' });
  let mid = yo.svg + bs.svg + box8(-1.3, 1.3, .85, .95, 1.6, 3.0, GLASS);
  if (o.mug !== false) { const mp = P8(-.35, .85, 2.7); mid += mug8(mp[0], mp[1] - 14, sc8(2.7) / 120, '#fff'); }
  return { mid, yo: yo.o, bs: bs.o };
}
const reyesFG = (x = 1080, y = 560, r = 190) => backHead8(fgX(x), y, r, { hairC: '#c9c4d6', shirt: '#3d4a6b', collar: '#fff' });
function sh_glassWide(t, lt, sh) {                    // a1: over Ms. Reyes's shoulder — push in on you and the boss
  cam8(sh, t, -.1, -.2, 640, 760, SEATY);
  const bg = glassRoom(t);
  const M = meetFar(t);
  return { world: depthLayers({ bg, mid: M.mid + bags(M.yo), fg: reyesFG() }, DOF.midFocus) + pillOn(t, M.yo) };
}
function sh_tired(t, lt, sh) {                        // a2: close on you — red eyes, shaky hands on the contract
  cam8(sh, t, -.45, -.45, 1100, 1220, faceY(HEADSIT, 3.4, 290));
  const bg = glassRoom(t);
  const shake = Math.sin(t * 40) * 1.5;
  const M = meetFar(t, { me: tired({ look: .1, lookY: .4, hands: [[-14 + shake, -40], [14 + shake, -40]], rot: Math.sin(t * 1.3) * 3 }) });
  return { world: depthLayers({ bg, mid: M.mid + bags(M.yo), fg: reyesFG(1150, 640, 220) }, DOF.midFocus) + pillOn(t, M.yo) };
}
function sh_bossTalk(t, lt, sh) {                     // b: the boss to Ms. Reyes, you nodding off beside him (side angle)
  cam8(sh, t, .55, .45, 1000, 1080, faceY(HEADSIT, 3.45, 280));
  const bg = glassRoom(t);
  const nod = Math.max(0, Math.sin((t - sh.a) * 1.6)) * .5;
  const M = meetFar(t, { me: tired({ look: .2, lookY: nod, rot: -nod * 10 }), boss: { look: -.2, arms: 'point' } });
  return { world: depthLayers({ bg, mid: M.mid, fg: reyesFG(1150, 640, 220) }, DOF.midFocus) };
}
// the table insert: your sleeve reaches, the mug goes over, coffee runs across the contract (timed off line c)
function sh_reach(t, lt, sh) {
  const k = cam8(sh, t, 0, 0, 760, 760, -.3);
  const bg = glassRoom(t) + `<rect x="-100" y="380" width="1500" height="500" fill="#f4f1ea"/>`;
  const slide = ioc(seg(t, AT8('c', .2), AT8('c', 1.8))), tip = ioc(seg(t, END8('c', -.5), END8('c', .3))), stain = ioc(seg(t, END8('c', .1), END8('c', 1.4)));
  const s = lerp(.95, 1.3, k), cx = lerp(560, 760, slide);
  let mid = `<g transform="translate(${lerp(560, 700, k)},500) scale(${s}) translate(-640,-500)">`;
  mid += contract8(cx, 520, 4.2, { stain });
  mid += `<path d="M${cx - 600},${430 + slide * 10} L${cx - 220},${470} L${cx - 220},${560} L${cx - 600},${600}Z" fill="#ff7a3d"/><path d="M${cx - 250},${470} L${cx - 220},${470} L${cx - 220},${560} L${cx - 250},${560}Z" fill="#e05a22"/><circle cx="${cx - 190}" cy="${515}" r="40" fill="${INK}"/>`;
  const mx = 610, my = 455;
  mid += `<g transform="translate(${mx},${my}) rotate(${-95 * tip})">${mug8(0, 0, 3.2, '#fff')}</g>`;
  if (tip > .3) for (let i = 0; i < 6; i++) { const ph = clamp((t - END8('c', -.1)) * 2 - i * .1, 0, 1); mid += `<circle cx="${mx - 60 - ph * (80 + i * 30)}" cy="${my + 20 + ph * ph * 60 + i * 6}" r="${10 - i}" fill="#7a4a2a" opacity="${1 - ph * .5}"/>`; }
  mid += '</g>';
  return { world: depthLayers({ bg, mid, fg: '' }, { bF: 0, bM: 0, bB: 7 }) };
}
function sh_eyes(t, lt, sh) {                         // d: over your shoulder — Ms. Reyes, the assistant, the boss: every eye turns to you
  cam8(sh, t, .1, .02, 860, 960, SEATY);
  const bg = glassRoom(t);
  const turn = ioc(seg(t, sh.a, sh.a + .5));
  const edge = P8(0, .85, 2.9)[1];
  const ry = seat8(t, .15, 3.3, HM, WHO8('reyes', REYES, t, { mood: 'shock', look: lerp(.6, -.2, turn), lookY: .2 }), {}, { cutY: edge, chair: '#2f3e66', id: 'r' });
  const as = stand8(t, -1.2, 4.0, HM, Object.assign({}, STY_ASSIST, { mood: 'shock', look: lerp(.8, .3, turn), arms: 'phone' }));
  const mid = as.svg + ry.svg + box8(-1.4, 1.4, .85, .95, 1.4, 2.9, GLASS) + contract8(P8(0, .85, 2.2)[0], P8(0, .85, 2.2)[1] - 4, sc8(2.2) / 200, { stain: 1 });
  const fg = backHead(fgX(250), 620, 210, 'you') + backHead8(fgX(1150), 600, 190, { hairC: '#9aa0ad', shirt: '#2f3e66', collar: '#fff' });
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus) + sightLines(t, sh.a + .4, [[ry.o.x, ry.o.top + ry.o.h * .35], [as.o.x, as.o.top + as.o.h * .35], [1150, 470]], [fgX(250), 540]) };
}
function sh_redFace(t, lt, sh) {                      // e: your face lights up — push in
  cam8(sh, t, -.45, -.45, 1000, 1250, faceY(HEADSIT, 3.4, 300));
  const bg = glassRoom(t);
  const M = meetFar(t, { me: { mood: 'shock', look: .1, lookY: .1 }, mug: false });
  return { world: depthLayers({ bg, mid: M.mid + bags(M.yo), fg: reyesFG(1150, 640, 220) }, DOF.midFocus) + pillOn(t, M.yo) + kcOn(t, M.yo) };
}
// f: the old excuses — cup, table, air conditioning — each struck out
const EXC = [['cup', 0], ['table', 1.35], ['ac', 2.55]];
function excIcon(t, kind, t0) {
  let g = '';
  if (kind === 'cup') g = mug8(0, 0, 2.2, '#fff');
  if (kind === 'table') g = `<path d="M-60,-10 h120 l-10,10 h-100z" fill="#c99d6b"/><path d="M-44,0 v40 M44,0 v40" stroke="#a97f52" stroke-width="8"/>`;
  if (kind === 'ac') g = `<rect x="-60" y="-24" width="120" height="40" rx="8" fill="#dfe4ec" stroke="#8b96aa" stroke-width="3"/><path d="M-44,4 h88" stroke="#8b96aa" stroke-width="3"/>` + [0, 1, 2].map(i => `<path d="M${-30 + i * 30},${24 + ((t * 40 + i * 8) % 20)} q4,6 0,12" stroke="#7fc6f2" stroke-width="3" fill="none"/>`).join('');
  const x = ioc(seg(t, t0 + .6, t0 + .9));
  return g + (x > 0 ? `<path d="M-50,-40 L${-50 + 100 * x},${-40 + 90 * x}" stroke="#ff3b5c" stroke-width="10" stroke-linecap="round"/>` : '');
}
function sh_excuses(t, lt, sh) {
  cam8(sh, t, -.55, -.35, 1000, 1080, faceY(HEADSIT, 3.4, 330));
  const bg = glassRoom(t);
  const M = meetFar(t, { me: { mood: 'worried', look: .3, lookY: -.3 }, mug: false });
  const t0 = at('f') + .1; let cur = EXC[0]; for (const e of EXC) if (t >= t0 + e[1]) cur = e;
  const sc = clamp(M.yo.h / 300, .55, 1.4);
  const inner = `<g transform="scale(${pop(t, t0 + cur[1], .3)})">${excIcon(t, cur[0], t0 + cur[1])}</g>`;
  return { world: depthLayers({ bg, mid: M.mid, fg: reyesFG(1150, 640, 220) }, DOF.midFocus) + thought(t, t0, END8('f', -.1), M.yo.x + 260 * sc, M.yo.top + 20 * sc, 220 * sc, 170 * sc, `<g transform="scale(${sc})">${inner}</g>`, { tailTo: [-130 * sc, 90 * sc] }) + pillOn(t, M.yo) };
}
function sh_standUp(t, lt, sh) {                      // g: low angle — you stand, look her in the eye (also used as a memory in m)
  const mem = sh.mem, tt = mem ? at('g') + 1.2 + (t - sh.a) * .5 : t;
  const k = ioc(seg(tt, at('g') - .3, at('g') + .5));
  DPC.x = -.45; DPC.f = 900; DPC.cy = 300; DPC.y = lerp(.35, .15, ioc(seg(t, sh.a, sh.b)));
  const bg = glassRoom(t);
  const edge = P8(0, .85, 2.6)[1];
  const yo = stand8(tt, -.45, 3.0, HM, ME(tt, { mood: 'normal', mouth: talking('hero', tt) ? undefined : 'flat', look: .1, lookY: lerp(.2, -.1, k), dy: (1 - k) * 60 * sc8(3.0) / 300, blushK: 1, hands: [[-15, -40], [15, -40]] }));
  const mid = yo.svg + box8(-1.3, 1.3, .85, .95, 1.2, 2.6, GLASS);
  const fg = reyesFG(1100, 560, 200);
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus) + (mem ? memFrame(t, sh.a) : pillOn(t, yo.o)) };
}
function sh_reyes(t, lt, sh) {                        // h: over your shoulder — she looks at your red face, then smiles
  cam8(sh, t, .12, .2, 1000, 1080, faceY(HEADSIT, 3.3, 280));
  const bg = glassRoom(t);
  const sm = t > AT8('h', -.6);
  const edge = P8(0, .85, 2.9)[1];
  const ry = seat8(t, .15, 3.3, HM, WHO8('reyes', REYES, t, { mood: sm ? 'happy' : 'normal', mouth: talking('reyes', t) ? undefined : (sm ? 'smileW' : 'flat'), look: -.4, lookY: -.3 }), {}, { cutY: edge, chair: '#2f3e66', id: 'r2' });
  const mid = ry.svg + box8(-1.4, 1.4, .85, .95, 1.4, 2.9, GLASS);
  const fg = backHead(fgX(220), 560, 220, 'you');
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus) };
}
function sh_signed(t, lt, sh) {                       // i: the new contract, signed; the boss slumps into his chair
  cam8(sh, t, .2, .35, 880, 940, SEATY);
  const bg = glassRoom(t);
  const slump = ioc(seg(t, AT8('i', -.3), AT8('i', .8)));
  const M = meetFar(t, { me: { mood: 'happy', mouth: 'smile', look: -.3, blushK: .6 }, boss: { mood: 'closed', look: 0, lookY: -.4, rot: 8 * slump, dy: 10 * slump, arms: 'hips' }, mug: false });
  const sg = ioc(seg(t, sh.a + .2, sh.a + 1.6)), cp = P8(.2, .85, 2.0);
  const mid = M.mid + contract8(cp[0], cp[1] - 4, sc8(2.0) / 170, { sign: sg });
  const pen = P8(lerp(.05, .45, sg), .8, 1.9);
  const fg = reyesFG(1120, 600, 200) + `<g transform="translate(${pen[0]},${pen[1] - 40}) rotate(30)"><rect x="-7" y="0" width="14" height="90" rx="5" fill="#2b3a8f"/></g><circle cx="${pen[0] + 40}" cy="${pen[1] + 30}" r="40" fill="${INK}"/>`;
  return { world: depthLayers({ bg, mid, fg }, { bF: 6, bM: 0, bB: 2.8 }) };
}
// j: the handshake / the room / "phase 2"
function sh_handshake(t, lt, sh) {
  cam8(sh, t, 0, .1, 1000, 1080, faceY(HEADS, 2.8, 270));
  const bg = glassRoom(t);
  const pump = Math.sin((t - sh.a) * 7) * 4;
  const yo = stand8(t, -.55, 2.8, HM, ME(t, { mood: 'happy', mouth: 'grin', look: .6, hands: [[-19, -35], [32, -48 + pump]], blushK: .7 }));
  const ry = stand8(t, .55, 2.8, HM, WHO8('reyes', REYES, t, { mood: 'happy', mouth: 'smileW', look: -.6, hands: [[-32, -48 + pump], [19, -35]] }));
  const hx = (yo.o.x + ry.o.x) / 2, hy = yo.o.y - 48 * yo.o.h / 100 + pump * yo.o.h / 100;
  const mid = yo.svg + ry.svg + `<circle cx="${hx}" cy="${hy}" r="${7 * yo.o.h / 100}" fill="${INK}"/>`;
  const fg = box8(-2, 2, .85, 1.6, .7, 1.1, GLASS);
  return { world: depthLayers({ bg, mid, fg }, DOF.midFocus) + pillOn(t, yo.o) };
}
function sh_roomSide(t, lt, sh) {                     // side view of the room: the assistant nods, the boss gives a thumbs up — track along
  cam8(sh, t, 1.0, .4, 760, 800, faceY(HEADS, 3.6, 250));
  const bg = glassRoom(t);
  const as = stand8(t, 1.5, 3.9, HM, Object.assign({}, STY_ASSIST, { mood: 'happy', look: -.6, lookY: Math.abs(Math.sin(t * 4)) * .3, arms: 'phone' }));
  const bs = stand8(t, -.9, 3.6, HM, WHO8('boss', BOSS, t, { mood: 'happy', mouth: 'grin', look: .5, arms: 'thumb' }));
  const yo = stand8(t, 0, 3.4, HM, ME(t, { mood: 'happy', mouth: 'smile', look: .5, blushK: .6 }));
  const ry = stand8(t, .75, 3.2, HM, WHO8('reyes', REYES, t, { mood: 'happy', look: -.6 }));
  const fg = `<rect x="${fgX(300, .6)}" y="-40" width="40" height="800" fill="#e8eef5" opacity=".9"/><rect x="${fgX(940, .6)}" y="-40" width="40" height="800" fill="#e8eef5" opacity=".9"/>`;
  return { world: depthLayers({ bg, mid: as.svg + bs.svg + yo.svg + ry.svg, fg }, DOF.midFocus) + pillOn(t, yo.o) };
}
function sh_phase2(t, lt, sh) {                       // "and to give them more": she slides a second folder across — PHASE 2
  const k = cam8(sh, t, 0, 0, 760, 760, -.3);
  const bg = glassRoom(t) + `<rect x="-100" y="380" width="1500" height="500" fill="#f4f1ea"/>`;
  const sl = ioc(seg(t, sh.a + .2, sh.a + 1.6)), s = lerp(.95, 1.35, k), x = lerp(1000, 640, sl);
  const mid = `<g transform="translate(${lerp(600, 700, k)},500) scale(${s}) translate(-640,-500)">${contract8(400, 560, 3.2, { sign: 1 })}<g transform="translate(${x},500) rotate(${lerp(10, -3, sl)})"><rect x="-170" y="-110" width="340" height="230" rx="16" fill="#4ecdc4"/><rect x="-170" y="-110" width="340" height="50" rx="16" fill="#36b0a7"/>${label(0, -74, 'PROJECT', 22, 700, '#fff')}${label(0, 30, 'PHASE 2', 54, 700, '#fff')}</g><circle cx="${x + 190}" cy="560" r="44" fill="${INK}"/></g>`;
  return { world: depthLayers({ bg, mid, fg: '' }, { bF: 0, bM: 0, bB: 7 }) };
}
function sh_glassFace(t, lt, sh) {                    // k: you at the glass wall, the city behind, still a little red — slow push
  cam8(sh, t, -.2, -.25, 1000, 1150, faceY(HEADS, 2.6, 290));
  const bg = glassRoom(t);
  const yo = stand8(t, -.25, 2.6, HM, ME(t, { mood: 'happy', mouth: 'smile', look: -.2, lookY: -.1, blushK: Math.max(blushK(t), .5) }));
  const fg = `<rect x="${fgX(980)}" y="-40" width="300" height="800" fill="#a9cdef" opacity=".35"/><rect x="${fgX(970)}" y="-40" width="24" height="800" fill="#e8eef5"/>`;
  return { world: depthLayers({ bg, mid: yo.svg, fg }, DOF.midFocus) + pillOn(t, yo.o) };
}
// ---------- back at your desk ----------
function deskYou(t, extra = {}) {
  const tZ1 = 2.5, edge = P8(0, .85, tZ1)[1];
  const yo = seat8(t, 0, tZ1 + .35, HM, ME(t, Object.assign({ arms: 'phone', mood: 'happy', lookY: .3, look: .2 }, extra)), {}, { cutY: edge, chair: '#3a4366' });
  return { mid: yo.svg + box8(-1.1, 1.1, .85, .93, 1.9, tZ1, WHT), o: yo.o };
}
function sh_desk(t, lt, sh) {                         // l: at your desk, phone — push in
  cam8(sh, t, -.1, .05, 800, 900, SEATY);
  const bg = office8(t, { workers: 1, id: 'd' });
  const D = deskYou(t);
  const fg = `<rect x="${fgX(1000)}" y="330" width="420" height="300" rx="18" fill="#2b2b38"/><rect x="${fgX(1180)}" y="620" width="60" height="140" fill="#3a3a4a"/>`;
  return { world: depthLayers({ bg, mid: D.mid, fg }, DOF.midFocus) + pillOn(t, D.o) };
}
function sh_notif(t, lt, sh) {
  cam8(sh, t, 0, 0, 700, 700, 0);
  const k = ioc(seg(t, sh.a, sh.b));
  const mid = phoneMid(640, 380, lerp(1.02, 1.12, k), notifScr(t, sh.a - .2, { clock: '10:07', day: 'Thursday', reason: 'blush' }), -2);
  return { world: depthLayers({ bg: office8(t, { id: 'n' }), mid, fg: '' }, { bF: 0, bM: 0, bB: 9 }) };
}
function sh_split(t, lt, sh) {                        // m1: the blush log — the phone tilts from LAST NIGHT down to TODAY
  const k = ioc(seg(t, sh.a, sh.b)), hi = t > AT8('m', 4.1) ? 1 : 0;
  DPC.x = 0; DPC.f = 700; DPC.y = 0; DPC.cy = 300;
  const s = 1.22, y = lerp(470, 230, k);
  const mid = phoneMid(640, y, s, splitScr(t, { hi }), 0);
  return { world: depthLayers({ bg: office8(t, { id: 'm' }), mid, fg: '' }, { bF: 0, bM: 0, bB: 9 }) };
}
function sh_bothFaces(t, lt, sh) {                    // n: the whole log — same red face, two blushes
  cam8(sh, t, 0, 0, 700, 700, 0);
  const k = ioc(seg(t, sh.a, sh.b));
  const mid = phoneMid(lerp(560, 720, k), 370, lerp(1.15, .85, k), splitScr(t, { hi: Math.floor(t * 2.5) % 2 }), lerp(-6, 6, k));
  return { world: depthLayers({ bg: office8(t, { id: 'b' }), mid, fg: '' }, { bF: 0, bM: 0, bB: 9 }) };
}
function sh_delete(t, lt, sh) {                       // o / p: long-press the video -> DELETE VIDEO? -> gone
  cam8(sh, t, 0, 0, 700, 700, 0);
  const k = ioc(seg(t, sh.a, sh.b));
  const sheet = seg(t, AT8('o', .6), AT8('o', 1.1)), press = ioc(seg(t, AT8('p', .1), AT8('p', .35))), gone = ioc(seg(t, AT8('p', .4), AT8('p', 1.0)));
  const mid = phoneMid(640, 380, lerp(1.05, 1.15, k), deleteScr(t, { k: sheet, press, gone }), 0) + (gone < .6 ? thumb8(640, 380 + 150 * lerp(1.05, 1.15, k), sh.v ? seg(t, sh.a, AT8('p', .3)) : .55 + .05 * Math.sin(t * 3), lerp(1.05, 1.15, k)) : '');
  let poof = '';
  if (gone > 0 && gone < 1) for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; poof += `<circle cx="${640 + Math.cos(a) * gone * 260}" cy="${320 + Math.sin(a) * gone * 260}" r="${18 * (1 - gone)}" fill="#ff6fa3" opacity="${1 - gone}"/>`; }
  return { world: depthLayers({ bg: office8(t, { id: 'x' }), mid: mid + poof, fg: '' }, { bF: 0, bM: 0, bB: 9 }) };
}
function sh_decide(t, lt, sh) {                       // o: your face over the phone — focus slides from the DELETE button to you
  cam8(sh, t, 0, 0, 1000, 1080, faceY(HEADSIT, 2.85, 290));
  const bg = office8(t, { workers: 1, id: 'c' });
  const D = deskYou(t, { mood: 'normal', mouth: 'flat', lookY: .5, look: 0, arms: undefined, hands: [[-10, -46], [10, -46]] });
  const fg = phoneMid(fgX(900), 560, 1.0, deleteScr(t, { k: 1 }), 6);
  const f = rackFocus(t, AT8('o', 4.0), .8, { bF: 0, bM: 6, bB: 8 }, { bF: 11, bM: 0, bB: 3 });
  return { world: depthLayers({ bg, mid: D.mid, fg }, f) + pillOn(t, D.o) };
}
function sh_after(t, lt, sh) {                        // after: you lean back, light — pull out
  cam8(sh, t, 0, -.05, 960, 820, SEATY);
  const bg = office8(t, { workers: 1, id: 'z' });
  const D = deskYou(t, { mood: 'happy', mouth: 'smileW', lookY: -.2, look: -.2, arms: 'hips', rot: -4 });
  return { world: depthLayers({ bg, mid: D.mid, fg: `<rect x="${fgX(1000)}" y="330" width="420" height="300" rx="18" fill="#2b2b38"/>` }, DOF.midFocus) + pillOn(t, D.o) };
}

// ================= timeline =================
MUS('soft', 'track:school~');
S(sh_glassWide, { name: 'glass wide' }); Wt(.3); L('a', .2);
TL.shots.push({ a: AT8('a', 2.6), f: sh_tired, name: 'tired' });
S(sh_bossTalk, { name: 'boss talk' }); L('b', .3);
S(sh_reach, { name: 'reach' }); L('c', .1); X('ef8', -.5, { name: 'mugspill', amp: .9, dur: 2 }); Wt(1.0);
MUS('stop', 'track:school~');
S(sh_eyes, { name: 'eyes' }); L('d', .3);
S(sh_redFace, { name: 'red face' }); L('e', .3);
S(sh_excuses, { name: 'excuses' }); L('f', .4);
S(sh_standUp, { name: 'stand up' }); L('g', .3); X('ef8', 0, { name: 'crickets', amp: .35, dur: 1.4 }); Wt(1.2);
S(sh_reyes, { name: 'reyes' }); L('h', .3);
MUS('groove', 'track:school~');
S(sh_signed, { name: 'signed' }); X('ef8', -.2, { name: 'printer', amp: .4, dur: 1.5 }); Wt(.6); L('i', .4);
S(sh_handshake, { name: 'handshake' }); L('j', .3);
TL.shots.push({ a: AT8('j', 4.0), f: sh_roomSide, name: 'room side' });
TL.shots.push({ a: AT8('j', 8.0), f: sh_phase2, name: 'phase 2' });
S(sh_glassFace, { name: 'glass face' }); L('k', .4);
MUS('soft', 'track:home~');
S(sh_desk, { name: 'desk' }); L('l', .2);
TL.shots.push({ a: AT8('l', 2.0), f: sh_notif, name: 'notif' });
S(sh_split, { name: 'blush log' }); L('m', .3);
TL.shots.push({ a: AT8('m', 6.0), f: sh_standUp, mem: 1, name: 'memory' });
S(sh_bothFaces, { name: 'both' }); L('n', .5);
S(sh_delete, { name: 'delete?' }); L('o', .2);
TL.shots.push({ a: AT8('o', 3.0), f: sh_decide, name: 'decide' });
S(sh_delete, { name: 'delete', v: 1 }); L('p', .3); X('whoosh', -.6, { gain: .5 });
S(sh_after, { name: 'after' }); Wt(1.6);
MUS('stop', 'track:home~');
TL.shots.sort((p, q) => p.a - q.a);
KC8 = [END8('d', .3)];
BLUSH8 = [[END8('d', -.1), END8('k', .5)]];
END(.3);
TL.sfx.push(['kaching', KC8[0], {}], ['blushwarm', KC8[0] - .4, {}]);
window.CUES.sfx = TL.sfx;
