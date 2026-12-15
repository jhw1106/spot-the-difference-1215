# DOUBLETAKE — scenes that almost agree

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jhw1106/spot-the-difference-1215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jhw1106/spot-the-difference-1215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Six scenes, each painted twice — almost.

**DOUBLETAKE** is a complete, original spot-the-difference game that plays
offline in a desktop browser from static files. Every scene is drawn twice,
side by side: the original and its twin, which hides a set of small changes.
Click a difference in either picture and gold rings mark it on both, while
the counter at the top keeps score of how many remain.

The hunt climbs six hand-painted scenes of rising difficulty:

1. **Harbour Dawn** — 5 differences: a sunk sun, a repainted lighthouse band
2. **The Bookshop Cat** — 6: a clock an hour late, a cat in a bow
3. **Mountain Camp** — 7: a full moon, an owl that has flown
4. **Garden Tea** — 8: a violet parasol stripe, a fourth cupcake
5. **Rooftops at Dusk** — 9: one more lit window, a third pigeon
6. **The Quiet Reef** — 10: a tang that lost its stripe, a pearl in the clam

## Play

```sh
node serve.ts        # then open http://localhost:8080
```

Or serve `game/` with any static file server and open `game/index.html`.
No build step, no network requests, no dependencies. All art is canvas
vector painting and every sound is synthesised with WebAudio, including a quiet ambient pad under the hunt.

- **Click / tap** either picture to claim a difference
- **H** — hint: a shimmering halo around one remaining difference (3 per
  scene, −150 points each); **B** — blink: the twin flickers over the
  original so changed spots jump (2 per scene)
- **P** pause · **R** restart · **M** mute · **Esc** scene select
- Wrong clicks cost 75 points and 5 seconds; fast, precise finds and
  streaks earn bonuses, and leftover time, careful eyes and unused hints
  add up at the end for up to three stars per scene
- Progress, best scores and stars persist in `localStorage`

## Layout

- `game/js/scenes-a.js`, `game/js/scenes-b.js` — the six scene painters and
  their difference sets; each painter draws both panels, with difference
  switches changing exactly one spot
- `game/js/engine.js` — state, scoring, timer, hints, saved progress
- `game/js/render.js` — every screen: title, scene select, the twin panels
  with markers and counter, complete/failed cards, help
- `game/js/audio.js` — WebAudio synth: find chimes climb a pentatonic
  ladder with your streak
- `game/js/paint.js` — shared canvas painting helpers
- `game/js/main.js` — input wiring and the frame loop
- `main.ts` — hands the game in (copies `game/` + `screenshots/`, writes
  the dossier); `serve.ts` — local static server

MIT licensed.
