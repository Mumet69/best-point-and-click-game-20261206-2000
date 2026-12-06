# best-point-and-click-game-20261206-2000

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Mumet69/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Mumet69/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

# The Keeper's Last Light

An original point-and-click adventure game, built for the make.fun
"Make the best point and click game" bounty. It plays offline in a desktop
browser from the static files under `game/` — no network requests, no build step.

## The story

Night is falling on a rocky coast and the great lighthouse lamp has gone dark.
A ship is coming in with the tide. You are **Mara**, the keeper's young
apprentice. Old **Bram** the keeper is counting on you — but he will not hand
over the brass key to the lamp room until you prove you can make light.

## How to play

- **Click** a glowing hotspot and Mara walks there at once, then uses it.
- **Tab** cycles the hotspots, **Enter** uses the focused one.
- **Click an object** in the satchel strip, then click where to use it.
  **1–4** select satchel objects from the keyboard. **Esc** closes dialogue.
- Solve the story's three puzzles in order:
  1. Search the desk drawer for a spark.
  2. Strike the flint on the desk lantern — Bram remembers, and trusts you.
  3. Unlock the lamp-room door with the brass key and light the great lamp.

Bram's dialogue changes with what you have already done — he remembers.

## The files

- `game/index.html` — the page; `game/src/style.css` — presentation.
- `game/src/main.js` — input, wiring, screenshot states (`?shot=talk|lit|win`).
- `game/src/scene.js` — the painted cottage, sea, lighthouse, and characters.
- `game/src/state.js` — story flags, inventory, and Bram's memory.
- `game/src/hotspots.js` — the clickable things in the room.
- `game/src/puzzles.js` — the three story puzzles.
- `game/src/dialogue.js` — the spoken lines at the bottom of the screen.
- `game/src/inventory.js` — the satchel strip and its hand-drawn icons.
- `game/src/render.js` — the animation loop, walking, cursor and tooltip.
- `game/src/audio.js` — sounds synthesized with WebAudio (no audio files).
- `main.ts` — the entry program: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` with `buildDossier`.

## Run it

```sh
python3 -m http.server 8080 --directory game
# then open http://localhost:8080 in desktop Chrome
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=x8txzvb2&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
