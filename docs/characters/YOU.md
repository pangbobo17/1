# YOU — the fixed lead character

Every "What If You…" episode uses this character as **you**. Do not redesign him per episode.

Source of truth: `docs/characters/you/base.js` + `mouth.js` (load `mouth.js` last; in episodes it is `whatif/lib/mouth.js`) → `person(Object.assign({x, y, h, mood, arms}, HERO), t)`.

## Look (locked)
| Part | Value |
|---|---|
| Head | Round, dark glossy navy-black (`#headG` gradient), small white highlight top-left |
| Eyes | Two white vertical ovals, no nose |
| Mouth | **Since 2026-12-04 you always has a mouth** (user's choice). White line; open mouths filled red `#c7365a` with white outline and pink tongue. Silent = a closed mouth that matches the mood (user 2026-12-04: only open the mouth when speaking; all characters have mouths); while talking it opens/closes with the voice loudness and closes between syllables |
| Hat | Yellow beanie `#ffc93c`, cuff `#f2a200`, pom-pom `#ffdf73` |
| Top | Orange hoodie `#ff7a3d`, trim/pocket `#e05a22`, two white drawstrings |
| Limbs | Thin black ink lines, round black dot hands |
| Shoes | White |

## Expressions (`mood`)
`normal`, `happy` (∩∩ eyes), `squint`, `worried`, `shock`, `hearts`; with `mouth.js` also `sad` (tear), `angry`, `wink`. `blush: true` adds pink cheeks.

## Mouth (`mouth`)
Unset → silent: a closed mouth shaped by the mood (normal `smile`, happy `smileW`, squint `smirk`, worried `wavy`, sad/frown `frown`, angry `teeth`, shock small `O`) — never a plain line, never hanging open; talking: lip-sync closed/`vE`/`vA` from the voice envelope. Since 2026-12-04 every character (not only you) gets a mouth this way.
Default: `slit` when silent, lip-sync when talking. Set it to override only when the story needs it: `slit smile flat frown wavy smirk grin laugh O bigO teeth tongue`, or a viseme `vM vA vE vO vU vF vL`. `mouth: false` = no mouth.
Talking (`talk: true`, set by the engine) → `vM` / `vE` / `vA` from `VOENV` (made by `whatif/tools/vo_env.py`), falling back to a fixed flap.
Sheets: `you/you_mouth_expr.png`, `you/you_mouth_vis.png`, `you/you_mouth_scene.png`. Episodes made before 2026-12-04 stay mouthless.

## Poses (`arms`)
default, `up`, `hips`, `phone`, `point`, `thumb`, `heart`; `hands` / `hold` for custom props.

## Avatar
`you/you_avatar_1.png` (orange, thumbs up), `_2` (blue, happy), `_3` (green). 2048×2048.
Re-render: open `you/avatar.html#0|1|2` in Chromium at 2048×2048.

## Thumbnails
When prompting an image model, describe him exactly: "round glossy black head, two white oval eyes, a simple white cartoon mouth, yellow knit beanie with pom-pom, orange hoodie with white drawstrings, thin black stick limbs".
