# YOU — the fixed lead character

Every "What If You…" episode uses this character as **you**. Do not redesign him per episode.

Source of truth: `docs/characters/you/base.js` → `person(Object.assign({x, y, h, mood, arms}, HERO), t)`.

## Look (locked)
| Part | Value |
|---|---|
| Head | Round, dark glossy navy-black (`#headG` gradient), small white highlight top-left |
| Eyes | Two white vertical ovals, no mouth, no nose |
| Hat | Yellow beanie `#ffc93c`, cuff `#f2a200`, pom-pom `#ffdf73` |
| Top | Orange hoodie `#ff7a3d`, trim/pocket `#e05a22`, two white drawstrings |
| Limbs | Thin black ink lines, round black dot hands |
| Shoes | White |

## Expressions (`mood`)
`normal`, `happy` (∩∩ eyes), `squint`, `worried`, `shock`, `hearts`.

## Poses (`arms`)
default, `up`, `hips`, `phone`, `point`, `thumb`, `heart`; `hands` / `hold` for custom props.

## Avatar
`you/you_avatar_1.png` (orange, thumbs up), `_2` (blue, happy), `_3` (green). 2048×2048.
Re-render: open `you/avatar.html#0|1|2` in Chromium at 2048×2048.

## Thumbnails
When prompting an image model, describe him exactly: "round glossy black head, two white oval eyes, no mouth, yellow knit beanie with pom-pom, orange hoodie with white drawstrings, thin black stick limbs".
