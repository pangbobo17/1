// EP7 design sheet: ?p=1 babies, 2 bubbles, 3 Benji nights, 4 cold-open frame
const PAGE = +(new URLSearchParams(location.search).get('p') || 1);
const ZH = 'font-family="Noto Sans CJK SC, sans-serif"';
const cap = (x, y, txt, size = 17, fill = '#3a3550', w = 700) => `<text x="${x}" y="${y}" ${ZH} font-weight="${w}" font-size="${size}" text-anchor="middle" fill="${fill}">${txt}</text>`;
const title = txt => `<rect x="0" y="0" width="1280" height="54" fill="#1b1a2a" opacity=".88"/>${cap(640, 36, txt, 22, '#fff')}`;
function page1(t) {
  let s = `<rect width="1280" height="720" fill="#f7efe4"/><rect y="560" width="1280" height="160" fill="#ecdfcc"/>`;
  const Y = 560;
  const row = [
    [70, { stage: 'newborn', state: 'calm', blank: '#fff4e8', hat: '#ffd6df', seed: 1 }, '新生儿·安静'],
    [180, { stage: 'newborn', state: 'cry', blank: '#e8f4ff', hat: '#cfe9ff', seed: 2 }, '新生儿·哭'],
    [300, { stage: 'infant', state: 'babble', onesie: '#ffe07a', hair: 'tuft', seed: 3, arms: 'reach' }, '婴儿·咿呀'],
    [420, { stage: 'infant', state: 'coo', onesie: '#b8e8a8', hair: 'bow', seed: 4, arms: 'up' }, '婴儿·咕哝'],
    [540, { stage: 'infant', state: 'whimper', onesie: '#d7c4ff', hair: 'fuzz', hairC: '#3b2a20', seed: 5 }, '婴儿·呜咽'],
    [660, { stage: 'infant', state: 'giggle', onesie: '#ffc89a', seed: 6, arms: 'up' }, '婴儿·笑'],
    [775, { stage: 'toddler', state: 'babble', onesie: '#ffb3c7', hair: 'tuft', hairC: '#3b2a20', seed: 7, arms: 'point' }, '幼儿·咿呀'],
    [900, Object.assign({ state: 'calm', seed: 8 }, BENJI), 'Benji·平时'],
    [1025, Object.assign({ state: 'cry', seed: 9, arms: 'ear' }, BENJI), 'Benji·疼（拽左耳）'],
  ];
  for (const [x, o, c] of row) { s += baby(x, Y, t, o); s += cap(x, Y + 40, c, 15); }
  s += `<rect x="842" y="${Y + 58}" width="250" height="4" rx="2" fill="#5fb2ea"/>` + cap(967, Y + 84, '隔壁婴儿 Benji：浅蓝连体衣 + 头顶一撮卷毛', 13, '#5a6a80', 500);
  s += person(Object.assign({ x: 1180, y: Y, h: 290, mood: 'normal' }, HERO), t) + cap(1180, Y + 40, 'you（比例）', 15);
  return s + title('EP7 婴儿角色：新生儿（襁褓）/ 婴儿（坐）/ 幼儿（站），和 you 同款黑色圆头 + 白眼睛 + 腮红');
}
function page2(t) {
  let s = `<rect width="1280" height="720" fill="#e9f1f7"/><rect y="590" width="1280" height="130" fill="#d6e2ec"/>`;
  const Y = 590;
  const items = [
    [150, { stage: 'newborn', state: 'cry', blank: '#fff4e8', hat: '#ffd6df', seed: 2 }, "I'm hungry.", 'cry'],
    [440, { stage: 'toddler', state: 'babble', onesie: '#ffe07a', hair: 'tuft', seed: 3, arms: 'point' }, 'Dog! Big dog! Want!', 'babble'],
    [740, { stage: 'infant', state: 'coo', onesie: '#b8e8a8', hair: 'bow', seed: 4 }, 'Bumpy! Again!', 'coo'],
    [1010, { stage: 'infant', state: 'whimper', onesie: '#d7c4ff', seed: 5 }, 'Too loud.', 'whimper'],
  ];
  for (const [x, o, txt, kind] of items) {
    s += baby(x, Y, t, o); const hd = babyHead(x, Y, o);
    s += babyBubble(t, x + 10, hd.top - 70, txt, kind, { to: [x, hd.top + 10], seed: x });
  }
  s += person(Object.assign({ x: 1190, y: Y, h: 290, mood: 'normal', look: -1 }, HERO), t);
  s += babyBubble(t, 1130, 170, 'Where does it hurt?', 'coo', { to: [1186, 330], seed: 9, size: 24 });
  s += cap(640, 690, 'CRY 粉 · BABBLE 黄 · COO 绿 · WHIMPER 紫；右下角小标签写原本是什么声音；you 的咕哝用同款绿泡泡（右边）', 17);
  return s + title('翻译泡泡：每句 ≤ 6 个词；哭的泡泡会抖，咿呀一跳一跳，咕哝慢慢浮，呜咽发颤');
}
function page3(t) {
  let s = `<rect width="1280" height="720" fill="#24224a"/>`;
  const cols = [
    [170, 'WEDNESDAY 第 1 夜', 'Mama.', 'cry', .3],
    [490, 'THURSDAY 第 2 夜', 'Ow. Ow.', 'cry', .65],
    [810, 'FRIDAY 第 3 夜', 'HURTS.', 'cry', 1],
    [1120, 'SATURDAY 病好了', 'better.', 'coo', 0],
  ];
  for (const [x, lab, txt, kind, r] of cols) {
    s += `<rect x="${x - 140}" y="90" width="280" height="460" rx="18" fill="#3a3672"/>`;
    for (let i = 0; i < 6; i++) s += `<rect x="${x - 140}" y="${100 + i * 76}" width="280" height="3" fill="#2f2c60"/>`;
    s += babyBubble(t, x, 300, txt, kind, { rough: r, seed: Math.round(x), size: 30 });
    s += cap(x, 600, lab, 18, '#fff');
    s += cap(x, 632, kind === 'coo' ? '外框圆润' : `毛糙 ${Math.round(r * 100)}%`, 15, '#bdb7e6', 500);
  }
  return s + title('Benji 隔着墙的泡泡：一夜比一夜毛糙（疼得越厉害，哭声越"粗糙"），病好后变圆润');
}
function page4(t) {
  let s = busInside(t, t * 120);
  // passengers
  const pas = [[150, { shirt: '#8d99ae', shirt2: '#6c7a92', hair: 'neat', hairC: '#3b2a20', mood: 'squint' }], [1150, { shirt: '#3fb68b', shirt2: '#2f9572', hair: 'cap', hairC: '#e63946', hairC2: '#b52a35', mood: 'frown' }]];
  for (const [x, st] of pas) s += person(Object.assign({ x, y: GROUND, h: 285 }, st), t);
  s += headphones ? '' : '';
  const mom = Object.assign({ x: 560, y: GROUND, h: 285, mood: 'worried', hair: 'bob', hairC: '#ff7fb0', shirt: '#ffd23f', shirt2: '#f2b705', shoe: '#fff' });
  s += person(mom, t) + carrierStraps(mom);
  const cb = carrierBaby(mom), bo = { stage: 'newborn', state: 'cry', blank: '#fff4e8', hat: '#ffd6df', s: cb.s, seed: 2 };
  s += baby(cb.x, cb.y, t, bo) + carrierPouch(mom);
  const hd = babyHead(cb.x, cb.y, bo);
  s += babyBubble(t, 640, hd.top - 150, "I'm hungry.", 'cry', { to: [cb.x + 8, hd.top + 6], seed: 4, size: 30 });
  s += person(Object.assign({ x: 860, y: GROUND, h: 290, mood: 'shock', look: -1 }, HERO), t);
  return s + title('冷开场构图示意（第 5 秒）：全车人嫌吵，只有 you 听见了"I\'m hungry."');
}
function draw(t) { document.getElementById('s').innerHTML = DEFS + [0, page1, page2, page3, page4][PAGE](t); }
draw(0.4);
