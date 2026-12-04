// mouth add-on (2026-12-04: you always has a mouth; later the same day the user asked for mouths on EVERY character)
// Load LAST, after base.js / engine.js / episode libs (so it wraps their eyes(), e.g. ep3 sleepy lids). person() then draws a mouth on HERO automatically:
//   o.mouth = 'smile'|'flat'|'frown'|'wavy'|'smirk'|'grin'|'laugh'|'O'|'bigO'|'teeth'|'tongue'
//             visemes: 'vM'|'vA'|'vE'|'vO'|'vU'|'vF'|'vL'
//   o.mouth unset -> silent: a CLOSED mouth shaped by the mood (calm smile, frown, wavy...; never a plain line, never hanging open);
//                    talking: lip-sync from the voice envelope (closed / half / open). o.mouth = false -> no mouth
//   extra moods: 'sad' (with tear), 'angry', 'wink'; o.blush = true adds pink cheeks
const MOOD_MOUTH = { normal:'smile', happy:'smileW', squint:'smirk', worried:'wavy', shock:'O', hearts:'smile', sad:'frown', angry:'teeth', wink:'smile', closed:'smile', winkL:'smile', winkR:'smile', frown:'frown' };   // silent mouths: all closed except a small O for shock
const MW = '#fff', MIN = '#c7365a', TNG = '#ff8fab';
function mouthSVG(k, x, my){
  const o = (d, extra='') => `<path d="${d}" fill="${MIN}" stroke="${MW}" stroke-width="1.5" stroke-linejoin="round"/>${extra}`;
  const ln = (d, w=2.2) => `<path d="${d}" stroke="${MW}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const tongue = (cy, rx, ry, clip) => `<clipPath id="${clip}"><path d="${CL}"/></clipPath><ellipse cx="${x}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${TNG}" clip-path="url(#${clip})"/>`;
  let CL='';
  switch(k){
    case 'slit':  return ln(`M${x-3.4},${my+1} L${x+3.4},${my+1}`, 1.8);
    case 'smileW': return ln(`M${x-5.4},${my-.4} Q${x},${my+5} ${x+5.4},${my-.4}`, 2.4);
    case 'smile': return ln(`M${x-4},${my} Q${x},${my+3.6} ${x+4},${my}`);
    case 'flat':  return ln(`M${x-3.2},${my+.8} L${x+3.2},${my+.8}`);
    case 'frown': return ln(`M${x-4},${my+2.6} Q${x},${my-1.4} ${x+4},${my+2.6}`);
    case 'wavy':  return ln(`M${x-5},${my+1} Q${x-2.5},${my-1.2} ${x},${my+1} Q${x+2.5},${my+3.2} ${x+5},${my+1}`, 1.9);
    case 'smirk': return ln(`M${x-3.5},${my+1.2} Q${x+1},${my+2.6} ${x+4.6},${my-1.6}`);
    case 'grin': { CL=`M${x-6},${my-1} Q${x},${my} ${x+6},${my-1} Q${x+5.4},${my+6} ${x},${my+6.4} Q${x-5.4},${my+6} ${x-6},${my-1}Z`; return o(CL)+tongue(my+6.2,3.8,2.4,'cg'+Math.round(x*10))+`<path d="${CL}" fill="none" stroke="${MW}" stroke-width="1.5"/>`; }
    case 'laugh': { CL=`M${x-7},${my-2} Q${x},${my-1} ${x+7},${my-2} Q${x+6.5},${my+7.4} ${x},${my+7.8} Q${x-6.5},${my+7.4} ${x-7},${my-2}Z`; return o(CL)+tongue(my+7.6,4.4,2.8,'cl'+Math.round(x*10))+`<path d="${CL}" fill="none" stroke="${MW}" stroke-width="1.5"/>`; }
    case 'O':  return `<ellipse cx="${x}" cy="${my+2.6}" rx="3.2" ry="4.2" fill="${MIN}" stroke="${MW}" stroke-width="1.5"/>`;
    case 'bigO': return `<ellipse cx="${x}" cy="${my+2.8}" rx="3.8" ry="4.8" fill="${MIN}" stroke="${MW}" stroke-width="1.5"/>`;
    case 'teeth': return `<rect x="${x-6}" y="${my-1}" width="12" height="5.2" rx="2" fill="#fff"/><path d="M${x-2},${my-1} v5.2 M${x+2},${my-1} v5.2 M${x-6},${my+1.6} h12" stroke="#c9c4d6" stroke-width=".7"/>`;
    case 'tongue': return ln(`M${x-4.5},${my} Q${x},${my+3.4} ${x+4.5},${my}`)+`<path d="M${x-.8},${my+2.4} Q${x-.8},${my+6.6} ${x+1.6},${my+6.6} Q${x+4},${my+6.6} ${x+4},${my+2.1}Z" fill="${TNG}" stroke="${MW}" stroke-width="1"/>`;
    // visemes
    case 'vA': { CL=`M${x-4.6},${my-1} Q${x},${my-1.6} ${x+4.6},${my-1} Q${x+4.2},${my+6.6} ${x},${my+7} Q${x-4.2},${my+6.6} ${x-4.6},${my-1}Z`; return o(CL)+tongue(my+6.8,3.2,2.2,'va')+`<path d="${CL}" fill="none" stroke="${MW}" stroke-width="1.5"/>`; }
    case 'vE': return `<path d="M${x-6},${my} Q${x},${my-.6} ${x+6},${my} Q${x+5},${my+3.6} ${x},${my+3.8} Q${x-5},${my+3.6} ${x-6},${my}Z" fill="${MIN}" stroke="${MW}" stroke-width="1.5"/><rect x="${x-4.4}" y="${my-.2}" width="8.8" height="1.6" rx=".8" fill="#fff"/>`;
    case 'vO': return `<ellipse cx="${x}" cy="${my+2.8}" rx="3.6" ry="4.6" fill="${MIN}" stroke="${MW}" stroke-width="1.5"/>`;
    case 'vU': return `<ellipse cx="${x}" cy="${my+1.8}" rx="2.2" ry="2.6" fill="${MIN}" stroke="${MW}" stroke-width="1.5"/>`;
    case 'vM': return ln(`M${x-3.6},${my+1.4} Q${x},${my+.6} ${x+3.6},${my+1.4}`, 2.4);
    case 'vF': return `<path d="M${x-4.6},${my+.4} Q${x},${my-.4} ${x+4.6},${my+.4} Q${x+4},${my+3.6} ${x},${my+3.8} Q${x-4},${my+3.6} ${x-4.6},${my+.4}Z" fill="${MIN}" stroke="${MW}" stroke-width="1.3"/><rect x="${x-3.4}" y="${my-.1}" width="6.8" height="2" rx=".8" fill="#fff"/>`;
    case 'vL': { CL=`M${x-4.4},${my-.6} Q${x},${my-1} ${x+4.4},${my-.6} Q${x+4},${my+6} ${x},${my+6.4} Q${x-4},${my+6} ${x-4.4},${my-.6}Z`; return o(CL)+`<path d="M${x-2.4},${my+5.6} Q${x},${my+.4} ${x+2.4},${my+5.6}Z" fill="${TNG}"/>`+`<path d="${CL}" fill="none" stroke="${MW}" stroke-width="1.5"/>`; }
  }
  return '';
}
// lip-sync by loudness (user chose this 2026-12-04): VOENV = {lineKey: [0|1|2 per 1/30 s]} from tools/vo_env.py
function talkLevel(who, t){
  if (typeof TL === 'undefined' || !TL.vo) return null;
  const v = TL.vo.find(v => (who ? v.who === who : (v.who !== 'hero' && v.who !== 'narr')) && t >= v.t && t <= v.t + v.d);   // no who: whichever other character is speaking
  if (!v) return null;
  const env = (typeof VOENV !== 'undefined') && VOENV[v.k];
  if (env && env.length) return env[Math.min(env.length - 1, Math.max(0, Math.floor((t - v.t) * 30)))];
  return [0, 1, 2, 1, 2, 0, 1][Math.floor((t - v.t) * 10) % 7]; // fallback flap when no envelope
}
const TALK_MOUTH = [null, 'vE', 'vA'];   // null = closed: the mood's silent mouth
const EYES_NO_MOUTH = eyes; const OPEN = new Set(['grin','laugh','bigO','vA','vO','vL']);
eyes = function(o, t, hy){
  const m = o.mood || 'normal', lk = (o.look||0)*3;
  if (o.mouth === undefined) {
    const who = o._who || (o.hair === 'beanie' ? 'hero' : null);
    const lv = o.talk ? talkLevel(who, t) : null;
    const rest = o.lid > .6 ? 'smile' : (MOOD_MOUTH[m] || 'smile');
    o = Object.assign({}, o, { mouth: (lv != null && TALK_MOUTH[lv]) || rest });
  }
  let s = '';
  if (m === 'sad' || m === 'angry' || m === 'wink') {
    for (const side of [-1, 1]) {
      const ex = side*6.8 + lk, ey = hy + 1;
      if (m === 'sad') s += `<path d="M${ex-3.8},${ey-side*1.6} L${ex+3.8},${ey+side*1.6} Q${ex+4.2},${ey+5.2} ${ex},${ey+5.6} Q${ex-4.2},${ey+5.2} ${ex-3.8},${ey-side*1.6}Z" fill="#fff"/>`;
      if (m === 'angry') s += `<path d="M${ex-4.2},${ey-3+side*2.4} L${ex+4.2},${ey-3-side*2.4} Q${ex+4.4},${ey+5.6} ${ex},${ey+6} Q${ex-4.4},${ey+5.6} ${ex-4.2},${ey-3+side*2.4}Z" fill="#fff" transform="scale(1,1)"/>`;
      if (m === 'wink') s += side < 0 ? `<path d="M${ex-4},${ey+1} Q${ex},${ey-4} ${ex+4},${ey+1}" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round"/>` : `<ellipse cx="${ex}" cy="${ey}" rx="4.2" ry="6.4" fill="#fff"/>`;
    }
  } else s = EYES_NO_MOUTH(o, t, OPEN.has(o.mouth) ? hy - 1.6 : hy);
  if (m === 'sad') s += `<path d="M${10+lk},${hy+7} Q${12.6+lk},${hy+11.5} ${10+lk},${hy+13} Q${7.4+lk},${hy+11.5} ${10+lk},${hy+7}Z" fill="#7fd0ff" stroke="#fff" stroke-width=".7"/>`;
  if (o.blush) s += `<ellipse cx="${-12.5+lk}" cy="${hy+8}" rx="3.6" ry="2" fill="#ff6f9a" opacity=".75"/><ellipse cx="${12.5+lk}" cy="${hy+8}" rx="3.6" ry="2" fill="#ff6f9a" opacity=".75"/>`;
  if (o.mouth) s += mouthSVG(o.mouth, lk, hy + 9.6);
  return s;
};

// tell each character's mouth who it is, so it lip-syncs to its own lines
if (typeof char === 'function') { const CHAR_NO_WHO = char; char = function(who, t, x, inch, extra = {}) { return CHAR_NO_WHO(who, t, x, inch, Object.assign({ _who: who }, extra)); }; }
