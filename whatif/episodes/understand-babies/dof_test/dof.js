// EP7 depth test: same cold-open moment, A = current flat line-up, B = 3 depth layers (blurred foreground,
// sharp midground, soft background) inside a one-point-perspective bus, with parallax and a rack focus.
const ZHF = 'font-family="Noto Sans CJK SC, sans-serif"';
const T_A = 4.6, T_B1 = 4.8, T_B2 = 4.2, T_ALL = T_A + T_B1 + T_B2;
const POP = 2.0, FLOOR = 1.6, CEIL = -.78;                               // "I'm hungry." pops (same moment in A and B)

// ---------- B1: over the shoulder of "you", looking at the mom + crying baby ----------
const PAS1 = { id: 'a', list: [
  { z: 3.7, x: -.85, st: { shirt: '#8d99ae', shirt2: '#6c7a92', hair: 'neat', hairC: '#3b2a20', mood: 'squint', look: .6 } },
  { z: 5.4, x: .85, st: Object.assign({}, KYLE, { mood: 'frown', look: -.6 }) },
  { z: 7.1, x: -.85, st: { shirt: '#b9a3e3', shirt2: '#9c86c9', hair: 'bun', hairC: '#2b2030', mood: 'frown', look: .4 } },
  { z: 8.8, x: .8, st: { shirt: '#4ecdc4', shirt2: '#36b0a7', hair: 'cap', hairC: '#2f3e66', mood: 'squint' } },
] };
function shotB1(t) {
  const k = ioc(seg(t, 0, T_B1));
  DPC.x = lerp(-.1, .1, k); DPC.f = lerp(700, 745, k); DPC.y = Math.sin(t * 1.7) * .006;            // slow dolly + push
  const f = rackFocus(t, 1.2, .7, DOF.fgFocus, { bF: 11, bM: 0, bB: 2.6 });
  // background
  let bg = busPersp(t, 1, PAS1);
  // midground: mom + crying baby + the pole she holds
  const zm = 2.55, hm = 1.72 * DPC.f / zm, ft = dpProj(.3, FLOOR, zm), bob = Math.sin(t * 5.2) * 4;
  const pole = dpProj(.68, CEIL, zm), pw = .05 * DPC.f / zm;
  let mid = `<rect x="${pole[0] - pw / 2}" y="-20" width="${pw}" height="760" fill="#ffd23f"/><rect x="${pole[0] - pw / 2}" y="-20" width="${pw * .35}" height="760" fill="#fff" opacity=".4"/>`;
  const mom = Object.assign({ x: ft[0], y: ft[1] + bob, h: hm, mood: 'worried', look: -.3, hands: [[-19, -38], [(pole[0] - ft[0]) / (hm / 100) - 2, -96]] }, { hair: 'bob', hairC: '#ff7fb0', shirt: '#ffd23f', shirt2: '#f2b705', shoe: '#fff' });
  mid += person(mom, t) + carrierStraps(mom);
  const cb = carrierBaby(mom), bo = { stage: 'newborn', state: 'cry', blank: '#fff4e8', hat: '#ffd6df', s: cb.s, seed: 2 };
  mid += baby(cb.x, cb.y, t, bo) + carrierPouch(mom);
  const hd = babyHead(cb.x, cb.y, bo);
  mid += babyBubble(t, ft[0] + 300, hd.top - 150, "I'm hungry.", 'cry', { to: [cb.x + 40, hd.top + 6], seed: 4, size: 34, k: pop(t, POP, .35) });
  // foreground: back of you's head, moves 3x faster than the midground (parallax)
  return depthLayers({ bg, mid, fg: backHead(fgX(190), 515, 185, 'you') }, f);
}

// ---------- B2: reverse, over the mom's shoulder, "you" reacts ----------
const PAS2 = { id: 'b', list: [
  { z: 3.7, x: .85, st: { shirt: '#8d99ae', shirt2: '#6c7a92', hair: 'neat', hairC: '#3b2a20', mood: 'frown', look: -.6 } },
  { z: 5.4, x: -.85, st: { shirt: '#ffb3c7', shirt2: '#f48fab', hair: 'curly', hairC: '#3b2a20', mood: 'squint', look: .5, hands: [[-20, -84], [20, -84]] } },
  { z: 7.1, x: .85, st: { shirt: '#2f3e66', shirt2: '#24304f', hair: 'neat', hairC: '#9aa0ad', glasses: true, mood: 'frown' } },
] };
function shotB2(t) {
  const k = ioc(seg(t, 0, T_B2));
  DPC.x = lerp(.12, -.06, k); DPC.f = lerp(720, 790, k); DPC.y = Math.sin(t * 1.5) * .006;
  let bg = busPersp(t, -1, PAS2);
  const zy = 2.25, hy = 1.6 * DPC.f / zy, ft = dpProj(-.22, FLOOR, zy);
  const pole = dpProj(-.6, CEIL, zy), pw = .05 * DPC.f / zy;
  let mid = `<rect x="${pole[0] - pw / 2}" y="-20" width="${pw}" height="760" fill="#ffd23f"/><rect x="${pole[0] - pw / 2}" y="-20" width="${pw * .35}" height="760" fill="#fff" opacity=".4"/>`;
  const lt = t;
  mid += person(Object.assign({ x: ft[0], y: ft[1], h: hy, mood: 'shock', look: .7, lookY: -.2, hands: [[(pole[0] - ft[0]) / (hy / 100) + 2, -92], [19, -36]] }, HERO), t);
  mid += bigText(t, 1.0, ft[0] + 150, ft[1] - hy * 1.02, '?!', { fs: 64, rot: 8, fill: '#ffd23f' });
  return depthLayers({ bg, mid, fg: backHead(fgX(1150), 450, 190, 'bob', { hairC: '#ff7fb0', shirt: '#ffd23f', strap: true }) }, { bF: 10, bM: 0, bB: 3 });
}

// ---------- A: the current flat line-up (design page 4) ----------
function shotA(t) {
  const z = 1 + .1 * seg(t, 0, T_A);
  let s = busInside(t, t * 120);
  const pas = [[150, { shirt: '#8d99ae', shirt2: '#6c7a92', hair: 'neat', hairC: '#3b2a20', mood: 'squint' }], [1150, Object.assign({}, KYLE, { mood: 'frown' })]];
  for (const [x, st] of pas) s += person(Object.assign({ x, y: GROUND, h: 285 }, st), t);
  const mom = Object.assign({ x: 560, y: GROUND, h: 285, mood: 'worried', hair: 'bob', hairC: '#ff7fb0', shirt: '#ffd23f', shirt2: '#f2b705', shoe: '#fff' });
  s += person(mom, t) + carrierStraps(mom);
  const cb = carrierBaby(mom), bo = { stage: 'newborn', state: 'cry', blank: '#fff4e8', hat: '#ffd6df', s: cb.s, seed: 2 };
  s += baby(cb.x, cb.y, t, bo) + carrierPouch(mom);
  const hd = babyHead(cb.x, cb.y, bo);
  s += babyBubble(t, 640, hd.top - 150, "I'm hungry.", 'cry', { to: [cb.x + 8, hd.top + 6], seed: 4, size: 30, k: pop(t, POP, .35) });
  s += person(Object.assign({ x: 860, y: GROUND, h: 290, mood: t > POP + .3 ? 'shock' : 'normal', look: -1 }, HERO), t);
  return `<g transform="translate(640,380) scale(${z}) translate(-640,-380)">${s}</g>`;
}

function tagLabel(txt, sub) {
  return `<g transform="translate(28,26)"><rect width="${txt.length * 30 + 40}" height="56" rx="14" fill="#1b1a2a" opacity=".85"/><text x="20" y="38" ${ZHF} font-weight="700" font-size="28" fill="#ffd23f">${txt}</text></g>` +
    (sub ? `<g transform="translate(28,90)"><rect width="${sub.length * 19 + 32}" height="38" rx="11" fill="#1b1a2a" opacity=".7"/><text x="16" y="26" ${ZHF} font-weight="500" font-size="19" fill="#fff">${sub}</text></g>` : '');
}

window.DURATION = T_ALL;
window.draw = function (t) {
  let body, lab;
  if (t < T_A) { body = shotA(t); lab = tagLabel('A  现在：平铺排排站', ''); }
  else if (t < T_A + T_B1) { body = shotB1(t - T_A); lab = tagLabel('B  前景虚化 + 透视 + 视差', '先对焦在 you 的后脑勺，再转焦到婴儿'); }
  else { body = shotB2(t - T_A - T_B1); lab = tagLabel('B  反打镜头', '前景是妈妈的肩膀（虚），you 清楚，后排乘客略虚'); }
  const grade = `<rect width="1280" height="720" fill="url(#warm)"/><rect width="1280" height="720" fill="url(#vig)"/>`;
  document.getElementById('s').innerHTML = DEFS + body + grade + (window.NOLABEL ? '' : lab);
};
draw(0);
