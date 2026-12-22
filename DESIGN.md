# Next Level: design language

Read this before building or restyling any screen.

## Genre: Quiet
Next Level is a teacher's tool, opened to get something done between and during classes. So it follows the
Quiet-genre rules: a neutral paper background, **one** accent, type that does the work, no decoration, big numbers with
small labels, and plenty of space. Calm everywhere, plus **one signature moment**.

## Signature moment: Live class (`#/live/<code>/<groupId>`)
The 120-minute cheat card becomes a full-screen timeline. Each step is a block as tall as its minutes, in the unit's
colour, with a "now" line moving down it. One hero number (minutes left in this step) and the step in big type. Tap a
step to tick it. It keeps the screen awake. Finishing the class is the **win**: it marks the lesson taught and shows
what to prepare next.

## Owned object: the step
Three rising bars = "next level". It appears in the logo, the score level next to each student (1 to 3 steps), and the
win screen. Don't add other mascots or decorative objects.

## Colour
| token | day | night | use |
|---|---|---|---|
| `--bg` | `#ffffff` white (v1.46: the user found the paper beige sleepy) | `#12110f` ink | page |
| `--card` / `--card2` | `#f6f6f8` / `#ececef` (cool greys on white) | `#1b1a17` / `#25231f` | surfaces |
| `--accent` | `#d6452b` red pen | `#ff7051` | the one accent: primary actions, current tab, "now" |
| `--green` | `#1f9d55` | `#34c77b` | good / taught / 2 points |
| `--amber` | `#c98306` | `#f0a63a` | prepare / 1 point / late |
| unit hue | `hue(n)` | | the colourful layer: units, lesson heroes, the live timeline |

Colour always means something. Never use the accent for decoration. Never use purple or indigo gradients.

## Type
One family: the system UI font (SF Pro on iPhone). Numbers are heavy and large (`.num`); labels are 11–12px,
uppercase, spaced. The handwriting fonts (Patrick Hand, Roboto Slab, Quicksand) are only for the printed paper planner.

## Icons
One set: 24px line icons, 2px stroke, round caps (`NL.ic(name)` in common.js, the same style as the tab bar). No emoji
in the app's chrome. Emoji are allowed only as content (activity covers in the Bank).

## Spacing and shape
A 4px scale (4 · 8 · 12 · 16 · 24). Card radius 14, sheet radius 20, pills 999.

## Motion
Things settle like objects: short spring-outs (`cubic-bezier(.2,.8,.2,1)`), no endless loops except the live dot.
Respect `prefers-reduced-motion`.

## Voice
Short, specific and human, like a colleague in the staffroom.
- Empty: "No groups yet. Add your first group in Scores and it shows up here, ready for class."
- Error: "Couldn't save. Your phone may be out of storage."
- Win: "That's 1.3 done with F1. Here's what to get ready for 1.4."
- Numbers come with meaning: "7.8 / 10. Solid class. Give Jasur and Malika a nudge next time."
