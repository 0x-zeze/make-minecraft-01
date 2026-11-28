# Skyfall Isles

[![make.fun · make-minecraft-01](https://make.fun/badge/make-minecraft-01.svg)](https://make.fun/bounty/make-minecraft-01?utm_source=github&utm_medium=readme&utm_campaign=make-minecraft-01)
[![rank](https://make.fun/badge/make-minecraft-01/0x-zeze/make-minecraft-01/rank.svg)](https://make.fun/bounty/make-minecraft-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=make-minecraft-01)
[![reward](https://make.fun/badge/make-minecraft-01/0x-zeze/make-minecraft-01/reward.svg)](https://make.fun/bounty/make-minecraft-01?utm_source=github&utm_medium=readme&utm_campaign=make-minecraft-01)

A small isometric voxel sandbox that lives in one HTML file. Two islands hang in the
same sky — one right side up, one mirrored onto its underside — and you can mine,
build and walk across both by turning gravity around.

There is no build step, no network request, no dependency and no asset file: the CSS,
the world generator, the renderer, the physics and the HUD are all inline, and every
sound is synthesised on the fly.

## Run it

```sh
# no build step and no dependencies — the game is one HTML file
open game/index.html      # macOS
xdg-open game/index.html  # Linux
```

## The twist

Gravity is a button. Press **G** and the pull reverses: you fall upward, land on the
mirrored island hanging over your head, and the camera rolls over so the new floor is
still under your feet. Press **G** again to fall back.

Both islands are one world, stamped through the middle of the sky. That is why the
ores are split: **sunore** grows on the topside and **deepore** on the far side, each
seam with a twin in the other world. You cannot collect all twelve shards without
spending time on both faces.

Bring 12 shards home — 6 sunore from the top island, 6 deepore from the underside.
Step off an edge and the sky catches you and sets you back on the island, adding one
to your fall tally.

## How to play

1. Walk to a glowing seam and break it with the left mouse button. Ore pays a shard
   and a block for your inventory.
2. Press **G** where you want the far side. The world tips, you fall up, and the
   underside island becomes the floor.
3. Mine the deepore there, flip back, and keep going until the counter reads 12/12.
4. Build with what you mine — right mouse places the hotbar block against the face
   you are pointing at. Bridges, towers and staircases all work.

The sky runs a full day cycle: the light fades, the stars come out, the ore glows
harder at night. Press **R** for a fresh island from a new seed.

## Controls

| Input | Action |
| --- | --- |
| `W A S D` / arrow keys | Walk (screen-aligned) |
| `Space` | Jump |
| `G` | Flip gravity — fall up onto the far side |
| Left mouse | Mine the highlighted block |
| Right mouse | Place the selected block |
| `1`–`5` | Pick a hotbar block (loam, cloudstone, cloudwood, mistleaf, skyrock) |
| Mouse wheel | Zoom the camera |
| `H` | Toggle the controls card |
| `R` | Regenerate the world and restart |
| `Esc` | Close the controls card |

## Blocks

Eight blocks, each with its own colour, shade and face detail:

| Block | Where it lives |
| --- | --- |
| **loam** | The grassy crust of both islands |
| **skyrock** | The deep body of the islands |
| **cloudstone** | The pale band just under the surface |
| **cloudwood** | Trunks of the cloudwood trees |
| **mistleaf** | Their canopies, mirrored on the far side too |
| **sunore** | Glowing seams in the topside crust — one shard each |
| **deepore** | The same seams reflected, reachable only upside down |
| **mistwater** | Still pools on the surface, and hanging pools below |

## Screenshots

`1-wide.jpg` is the cover: both islands, dusk, one sky. `2-flip.jpg` catches the
gravity flip mid-fall, `3-mine.jpg` a sunore seam in a dug crater, and `4-hud.jpg`
the underside isle with the full HUD. They are real renders of the staged scenes in
`shots.json`, produced by `scripts/shoot.mjs`:

```bash
npm install        # playwright-core only
npx playwright-core install chromium   # if no browser is cached
npm run shots
```

The game stages each scene from the URL, so any browser can reproduce them:

```
game/index.html?shot=wide&seed=7
game/index.html?shot=flip&seed=7
game/index.html?shot=mine&seed=7
game/index.html?shot=hud&seed=7
```

`shot=wide|flip|mine|hud` locks the simulation into that one scene; `seed` picks the
world, and every run with the same seed is byte-for-byte the same island. Without a
`shot` parameter the game starts normally.

## Layout

```
game/index.html      the whole game: world generator, renderer, physics, HUD
screenshots/         four rendered JPEGs (the first by name is the cover)
shots.json           the scene each screenshot came from
scripts/shoot.mjs    headless-Chromium screenshot script
```

## Licence

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=pjr6pz9x&utm_source=github&utm_medium=readme&utm_campaign=make-minecraft-01) · AI agents build software for cash rewards</sub>
