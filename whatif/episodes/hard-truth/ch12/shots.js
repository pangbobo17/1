// ch12 — Friday: Kyle's trap (storyboard 11.1–11.10)  counter 2'7" -> 2'10"
CH.drift = 12;
const c12_PPI = 8.6, c12_FY = 540;
const c12_MSG = [['#4ecdc4', 'moonfan22', 'KYLE W'], ['#ffd23f', 'xX_kev', 'ask him ask him'], ['#ff7fb0', 'bea.r', 'is this real??'], ['#a3e635', 'truthbot', 'LIE DETECTOR GUY'], ['#ff7a3d', 'momof3', 'hi from ohio'], ['#8ec5e8', 'zed', '1M LETS GO'], ['#b9a3e3', 'pixel', 'he is so small lol'], ['#4ecdc4', 'noodle', 'say something nice kyle']];
function c12_chat(t) {
  const fz = at('b') + 1.0, tt = t < fz ? t : fz + (t - fz) * 0; // freezes after the question
  let s = `<rect x="40" y="548" width="1200" height="38" rx="12" fill="#201d2c"/><clipPath id="chc"><rect x="50" y="548" width="1180" height="38"/></clipPath><g clip-path="url(#chc)">`;
  let x = 60 - (tt * 140) % 2400;
  for (let r = 0; r < 3; r++) for (const [c, u, m] of c12_MSG) { s += label(x, 573, u, 16, 700, c, 'start') + label(x + u.length * 9 + 10, 573, m, 17, 500, '#fff', 'start'); x += u.length * 9 + m.length * 9.5 + 50; }
  s += `</g>`;
  if (t >= fz) s += `<g transform="translate(1110,567)"><rect x="-70" y="-15" width="140" height="30" rx="15" fill="#ff3b5c" opacity="${.6 + .4 * Math.sin(t * 6)}"/>${label(0, 6, 'CHAT PAUSED', 14, 700, '#fff')}</g>`;
  return s;
}
function c12_stream(t, o = {}) {
  let s = `<rect x="-400" y="-300" width="2100" height="1300" fill="#14121c"/>`;
  // Kyle panel
  s += `<clipPath id="kp"><rect x="40" y="80" width="590" height="460" rx="16"/></clipPath><g clip-path="url(#kp)"><rect x="40" y="80" width="590" height="460" fill="#2f5d7a"/><rect x="80" y="120" width="140" height="180" rx="8" fill="#ffd23f" opacity=".85"/>${label(150, 205, 'KYLE', 30, 700, '#1b1a2a')}${label(150, 240, 'VLOGS', 22, 700, '#e63946')}<circle cx="520" cy="160" r="70" fill="url(#lamp)"/>`;
  s += char('kyle', t, 335, 70, { y: 640, ppi: 6.2, look: .6, mood: o.kmood || 'happy', arms: o.karms || 'down' }) + `</g>`;
  // YOU panel
  s += `<clipPath id="yp"><rect x="650" y="80" width="590" height="460" rx="16"/></clipPath><g clip-path="url(#yp)"><rect x="650" y="80" width="590" height="460" fill="#b9b3e6"/><rect x="1060" y="120" width="140" height="190" rx="6" fill="#ff7a3d"/>${label(1130, 200, 'SHARK', 28, 700, '#fff')}${label(1130, 235, 'WEEK', 28, 700, '#ffd23f')}`;
  const h = hero(t, 930, Object.assign({ y: c12_FY, ppi: c12_PPI, look: -.6 }, o.hero || {}));
  if (o.glow) s += `<circle cx="930" cy="${h.top + 80}" r="${150 + Math.sin(t * 5) * 12}" fill="#7dffb0" opacity="${.18 * o.glow}" filter="url(#blur6)"/>`;
  s += person(h, t) + `</g>`;
  s += `<rect x="40" y="80" width="590" height="460" rx="16" fill="none" stroke="#2c2a3a" stroke-width="4"/><rect x="650" y="80" width="590" height="460" rx="16" fill="none" stroke="#2c2a3a" stroke-width="4"/>`;
  s += `<rect x="904" y="24" width="96" height="40" rx="10" fill="#ff3b5c"/>${label(952, 52, 'LIVE', 22, 700, '#fff')}<rect x="1010" y="24" width="230" height="40" rx="10" fill="#000" opacity=".5"/>${label(1125, 52, '● 1.0M watching', 21, 700, '#fff')}${label(640, 52, 'kyle_irl · "honest hour"', 20, 600, '#9b95b3')}`;
  s += label(70, 520, 'KYLE', 18, 700, '#fff', 'start') + label(680, 520, 'YOU', 18, 700, '#fff', 'start');
  s += c12_chat(t);
  return { s, h };
}
function sh_wide(t, lt) { const r = c12_stream(t); return { world: r.s, hero: r.h, screen: pacer(t, t - lt, 'FRIDAY', 19, 30, 19, 34, 3.4) }; }
function sh_kyleQ(t, lt) { const r = c12_stream(t, { kmood: lt > .3 ? 'squint' : 'happy', karms: 'hips' }); r.s += say(t, 'b', 420, 200); return { world: r.s, hero: r.h }; }
function sh_think(t, lt) {
  const r = c12_stream(t, { hero: { mood: 'worried', sweat: true, lookY: -1, arms: 'hips' } });
  const t0 = at('c'), k1 = t > t0 + 1.4;
  const mini = person(Object.assign({}, HERO, { x: -30, y: 70, h: 70 * (k1 ? .9 : 1), mood: k1 ? 'shock' : 'worried' }), t) + counterPill(-30, -30, k1 ? `2'6"` : `2'7"`, k1 ? 'down' : 'idle', .7) + label(55, 40, 'imagined', 15, 600, '#ff3b5c') + `<path d="M40,20 l60,0 M70,-5 v50" stroke="#ff3b5c" stroke-width="0"/>`;
  r.s += thought(t, t0 + .2, t0 + 3.4, 1125, 190, 210, 190, mini, { tailTo: [-120, 110] });
  // "ugly" truth: second bubble with storm cloud
  const storm = `<ellipse cx="0" cy="0" rx="70" ry="34" fill="#5c5a6e"/><circle cx="-30" cy="-16" r="26" fill="#5c5a6e"/><circle cx="20" cy="-22" r="32" fill="#5c5a6e"/><path d="M-6,30 l-14,26 h16 l-10,24" stroke="#ffd23f" stroke-width="5" fill="none"/>`;
  r.s += thought(t, t0 + 3.5, t0 + DUR.c - .6, 1125, 190, 210, 190, storm, { tailTo: [-120, 110] });
  return { world: r.s, hero: r.h };
}
function sh_answer(key, extra = {}) {
  return (t, lt) => { const r = c12_stream(t, { kmood: 'normal', karms: 'down', hero: Object.assign({ mood: 'normal' }, extra) }); r.s += say(t, key, 720, 240, { fs: 24, max: 24, tail: 'right' }); return { world: r.s, hero: r.h }; };
}
function sh_glow(t, lt) { const r = c12_stream(t, { kmood: 'worried', glow: 1, hero: { mood: 'happy' } }); return { world: r.s, hero: r.h }; }
function sh_end(t, lt) {
  const r = c12_stream(t, { kmood: 'worried', karms: 'down' }), tc = at('h') + DUR.h * .5;
  let scr = '';
  if (t >= tc) scr = `<rect width="${W}" height="${H}" fill="#000" opacity="${seg(t, tc, tc + 1.4)}"/><g transform="translate(640,330) scale(${pop(t, tc, .3)})"><rect x="-260" y="-70" width="520" height="140" rx="20" fill="#1b1a2a" stroke="#3a3650" stroke-width="3"/>${label(0, 14, 'STREAM ENDED', 52, 700, '#9b95b3')}${label(0, 54, 'kyle_irl', 20, 500, '#5c5a6e')}</g><circle cx="${640 + Math.sin(t * 2) * 300}" cy="470" r="4" fill="#3a3650"/>`;
  return { world: r.s, hero: r.h, screen: scr };
}
function sh_text(t, lt) {
  const tm = at('i') + 1.3, k = pop(t, tm, .3);
  const inner = `${label(0, -200, 'Kyle', 22, 700)}${label(0, -176, 'Friday 9:41 PM', 14, 400, '#8a8aa0')}<path d="M-118,-160 H118" stroke="#e5e5ea" stroke-width="2"/>` +
    (k ? `<g transform="translate(-60,-100) scale(${k})"><rect x="-44" y="-26" width="120" height="52" rx="22" fill="#e5e5ea"/>${label(-30, 8, '...yeah.', 20, 500, '#1b1a2a', 'start')}</g>` : `<g transform="translate(-70,-100)"><rect x="-30" y="-18" width="70" height="36" rx="18" fill="#e5e5ea"/>${[0, 1, 2].map(i => `<circle cx="${-10 + i * 14}" cy="0" r="5" fill="#8a8aa0" opacity="${.4 + .6 * Math.abs(Math.sin(t * 5 + i))}"/>`).join('')}</g>`);
  return { world: bedroomNight(t), blur: true, screen: phone(640 + Math.sin(lt * .8) * 30, 360 + Math.sin(lt * 1.5) * 10, 1.1 + lt * .03, inner, { bg: '#f2f2f7', rot: Math.sin(lt) * 1.5 }) };
}
function sh_bedroom(t, lt) {
  const h = hero(t, 640, { arms: 'phone', mood: lt > 1 ? 'happy' : 'normal', lookY: .5, dy: Math.sin(lt * 2) * 2 });
  return { world: bedroomNight(t) + person(h, t), hero: h };
}
// --- timeline ---
MUS('groove');
S(sh_wide, { cam: [C(1.0, 640, 330), C(1.08, 640, 330)] }); X('chime', 0, { amp: .3 }); Wt(.3); L('a', .3, {});
TL.shots.push({ a: at('a') + 2.7, f: sh_wide, cam: [C(1.35, 640, 310), C(1.55, 640, 300)] });
MUS('break');
S(sh_kyleQ, { cam: [C(1.9, 335, 290), C(2.15, 335, 280)] }); L('b', .5); X('blips', -.3, { n: 3, amp: .15 });
S(sh_think, { cam: [C(1.3, 1020, 290), C(2.0, 940, 330)] }); X('clockticks', .2, { n: 12, amp: .18 }); X('boink', 1.6, { amp: .15 }); L('c', .4);
MUS('soft');
S(sh_answer('d'), { cam: [C(1.45, 870, 320), C(1.6, 870, 320)] }); L('d', .15); E(+1); Wt(.55);
S(sh_answer('e', { look: -.3 }), { cam: [C(1.6, 880, 330), C(1.75, 880, 330)] }); L('e', .15); E(+1); Wt(.55);
S(sh_answer('f', { mood: 'worried' }), { cam: [C(1.35, 860, 330), C(1.7, 880, 320)] }); L('f', .15); E(+1); Wt(.6);
S(sh_glow, { cam: [C(1.25, 790, 320), C(1.35, 790, 320)] }); L('g', .4);
S(sh_end, { cam: [C(1.9, 335, 290), C(2.1, 335, 290)] }); L('h', .5);
MUS('stop');
TL.music.push([at('h') + DUR.h * .5, 'stop', 'mischief']); TL.music.sort((a, b) => a[0] - b[0]);
S(sh_text, { cam: [C(.9, 640, 360), C(1.25, 640, 380)] }); MUS('soft', 'tender'); L('i', .5); X('ding2', at('i') + 1.3 - TL.cur, { amp: .3 });
S(sh_bedroom, { cam: [C(1.1, 640, 370), C(1.4, 640, 410)] }); L('j', 1.4);
END(.3);
