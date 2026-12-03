// ===== scenes.js: shared locations & props (same flat style as approved sheets) =====
// Bedroom by day: approved bedroom layout with a morning window and a doorframe at the right.
function bedroomDay(t) {
  let s = bedroom();
  s = s.replace('fill="#b9b3e6"', 'fill="#c9e3f5"').replace('fill="#2b2f6b"', 'fill="#8fd0ff"').replace('fill="#8f86c9"', 'fill="#a99a86"');
  s += `<circle cx="300" cy="185" r="34" fill="#fff3b0"/>`;
  for (let i = 0; i < 3; i++) { const cx = 150 + ((t * 10 + i * 90) % 240); s += `<ellipse cx="${cx}" cy="${250 + i * 25}" rx="34" ry="12" fill="#fff" opacity=".9"/>`; }
  s += doorframe(1180);
  return s;
}
function bedroomNight(t) { return bedroom() + doorframe(1180) + `<rect x="-400" y="-300" width="2100" height="1300" fill="#1a1840" opacity=".35"/>`; }
function doorframe(x) {
  return `<rect x="${x}" y="215" width="150" height="385" fill="#f6efe2"/><rect x="${x + 14}" y="229" width="122" height="371" fill="#d9a77a"/><rect x="${x + 26}" y="245" width="98" height="140" rx="6" fill="#c48f62"/><rect x="${x + 26}" y="400" width="98" height="180" rx="6" fill="#c48f62"/><circle cx="${x + 118}" cy="410" r="7" fill="#ffd23f"/>`;
}
// Bathroom with a tall wall mirror on the right; reflection drawn by caller via mirrorClip
function bathroomSide(t) {
  let s = `<rect x="-400" y="-300" width="2100" height="900" fill="#cdeaf2"/>`;
  for (let x = -400; x < 1700; x += 46) for (let y = -300; y < 600; y += 46) s += `<rect x="${x + 2}" y="${y + 2}" width="42" height="42" rx="4" fill="#e3f4f8"/>`;
  s += `<rect x="150" y="250" width="24" height="200" rx="6" fill="#b8c4cc"/><rect x="130" y="270" width="90" height="170" rx="10" fill="#ff8fab"/><rect x="130" y="400" width="90" height="10" fill="#fff" opacity=".6"/>`;
  s += `<rect x="-400" y="600" width="2100" height="400" fill="#9fc6d4"/>`;
  return s;
}
const MIR = { x: 720, y: 120, w: 330, h: 480 };
function mirrorBack() { return `<rect x="${MIR.x - 14}" y="${MIR.y - 14}" width="${MIR.w + 28}" height="${MIR.h + 14}" rx="22" fill="#e9eef2"/><rect x="${MIR.x}" y="${MIR.y}" width="${MIR.w}" height="${MIR.h}" rx="12" fill="#bfe3f0"/>`; }
function mirrorFront(inner) {
  return `<clipPath id="mclip"><rect x="${MIR.x}" y="${MIR.y}" width="${MIR.w}" height="${MIR.h}" rx="12"/></clipPath><g clip-path="url(#mclip)"><rect x="${MIR.x}" y="${MIR.y}" width="${MIR.w}" height="${MIR.h}" fill="#a9d6e6"/>${inner}<path d="M${MIR.x + 30},${MIR.y + 20} l70,0 l-70,70Z M${MIR.x + 40},${MIR.y + 110} l120,-110 h30 l-150,140Z" fill="#fff" opacity=".35"/></g>`;
}
function stickyNote(x, y, lines, k = 1, rot = -4) {
  if (k <= 0) return '';
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${k})" filter="url(#ds)"><rect x="-70" y="-60" width="140" height="120" fill="#fff27a"/><rect x="-70" y="-60" width="140" height="18" fill="#f2e05a"/>${lines.map((l, i) => label(0, -12 + i * 34, l, 26, 700, '#1b1a2a')).join('')}</g>`;
}
// held props (body units; drawn at right hand)
const SNEAKER = (r = 0) => `<g transform="rotate(${r}) scale(.9)"><path d="M-14,-2 Q-14,-12 -6,-12 L2,-10 Q6,-4 14,-3 Q18,-2 18,3 L-14,3Z" fill="#fff" stroke="${INK}" stroke-width="1.3"/><path d="M-14,1 H18" stroke="#ff3b5c" stroke-width="2.2"/><path d="M-4,-10 l4,4 M0,-9 l4,4" stroke="${INK}" stroke-width=".9"/></g>`;
const FORK = `<path d="M0,0 L0,-16 M-3,-16 v-6 M0,-16 v-6 M3,-16 v-6 M-3,-16 h6" stroke="#c9ced8" stroke-width="1.6" stroke-linecap="round"/>`;
const PHONE_H = `<rect x="-5" y="-16" width="10" height="17" rx="2" fill="#2b2f45" stroke="#9fd3ff" stroke-width=".9"/>`;
const MIC = `<g transform="rotate(-20)"><rect x="-2" y="-4" width="4" height="16" rx="2" fill="#2b2b2b"/><circle cx="0" cy="-8" r="5" fill="#8a8f9e"/></g>`;
const GRAPE = `<g><circle cx="0" cy="-10" r="9" fill="#7c4dbe"/><circle cx="-3" cy="-13" r="2.5" fill="#fff" opacity=".4"/><path d="M0,-19 v-4" stroke="#5a8f3a" stroke-width="2"/></g>`;
// tape measure standing on floor at x, from y=GROUND up to `toInch`
function tapeMeasure(x, toInch, ppi = PX_PER_IN, marks = []) {
  const top = GROUND - toInch * ppi;
  let s = `<rect x="${x - 26}" y="${GROUND - 44}" width="52" height="44" rx="10" fill="#ffd23f" stroke="${INK}" stroke-width="2"/><circle cx="${x}" cy="${GROUND - 22}" r="10" fill="#1b1a2a"/>`;
  s += `<rect x="${x - 8}" y="${top}" width="16" height="${GROUND - 44 - top}" fill="#ffe680" stroke="#c9a400" stroke-width="1"/>`;
  for (let i = 0; i <= toInch; i++) { const y = GROUND - i * ppi; if (y > GROUND - 44) continue; s += `<path d="M${x - 8},${y} h${i % 12 ? 6 : 14}" stroke="#1b1a2a" stroke-width="${i % 12 ? 1 : 2}"/>`; if (i % 12 === 0 && i) s += label(x + 24, y + 6, `${i / 12} ft`, 14, 700, '#1b1a2a', 'start'); }
  for (const [inch, txt, col] of marks) { const y = GROUND - inch * ppi; s += `<path d="M${x - 70},${y} H${x + 70}" stroke="${col}" stroke-width="4" stroke-dasharray="10 6"/>` + `<g filter="url(#ds)"><rect x="${x + 78}" y="${y - 20}" width="${txt.length * 13 + 24}" height="40" rx="20" fill="${col}"/>${label(x + 90 + txt.length * 6.5, y + 8, txt, 22, 700, '#fff')}</g>`; }
  return s;
}
function hamster(x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="-18" rx="26" ry="18" fill="#e8a868"/><ellipse cx="4" cy="-12" rx="14" ry="9" fill="#fff1dc"/><circle cx="-18" cy="-30" r="6" fill="#e8a868"/><circle cx="10" cy="-34" r="6" fill="#e8a868"/><circle cx="-10" cy="-22" r="3" fill="#17151f"/><circle cx="8" cy="-22" r="3" fill="#17151f"/><ellipse cx="-1" cy="-16" rx="3" ry="2" fill="#ff8fab"/></g>`;
}
function sinkEdge(x, y, w) { return `<rect x="${x}" y="${y}" width="${w}" height="40" rx="18" fill="#fff"/><rect x="${x + 30}" y="${y + 24}" width="${w - 60}" height="120" rx="40" fill="#e6eef2"/><rect x="${x + w * .45}" y="${y - 90}" width="26" height="90" rx="8" fill="#b8c4cc"/><path d="M${x + w * .45 + 13},${y - 90} q0,-30 50,-30 h10 v20" stroke="#b8c4cc" stroke-width="22" fill="none"/>`; }
