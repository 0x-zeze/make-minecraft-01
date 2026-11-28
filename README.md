# Skyfall Isles

A small isometric voxel sandbox that runs in one HTML file. Two islands float in
the same sky — one right side up, one mirrored on its underside — and you can mine,
build and walk across both by flipping gravity.

Open `game/index.html` in a desktop browser. No build step, no network requests, no
dependencies.

## The twist

Gravity is a button. Press **G** and the world's pull reverses: you fall upward, land
on the mirrored island hanging above you, and the camera rolls over with the new
floor. Press **G** again to fall back. The two islands share one world, so the ore
that grows on the underside (**deepore**) can only be reached by flipping, and the
ore on top (**sunore**) only from the right way up.

Bring 12 shards home — 6 sunore from the topside, 6 deepore from the underside. Fall
off an edge and the sky catches you and returns you to the island, adding one to your
fall tally.

## Controls

| Input | Action |
| --- | --- |
| `W A S D` / arrow keys | Walk (screen-aligned) |
| `Space` | Jump |
| `G` | Flip gravity |
| Left mouse | Mine the highlighted block |
| Right mouse | Place the selected block |
| `1`–`5` | Pick a hotbar block (loam, cloudstone, cloudwood, mistleaf, skyrock) |
| Mouse wheel | Zoom |
| `H` | Toggle the controls card |
| `R` | Regenerate the world and restart |
| `Esc` | Close the controls card |

## Blocks

Loam, skyrock, cloudstone, cloudwood and mistleaf are building blocks; sunore and
deepore are the glowing ores that drop shards; mistwater pools on the island surface.
The day/night cycle shifts the sky, the light and the ore glow.

## Screenshots

`1-wide.jpg` is the cover: both islands at dusk. `2-flip.jpg` catches the gravity
flip mid-fall, `3-mine.jpg` a sunore seam in a dug crater, and `4-hud.jpg` the
underside isle with the HUD. They are real renders of the staged scenes listed in
`shots.json`, produced by `scripts/shoot.mjs`:

```bash
npm install        # playwright-core only
npx playwright-core install chromium   # if no browser is cached
npm run shots
```

The game stages each scene from `?shot=wide|flip|mine|hud&seed=7`.

## Layout

```
game/index.html      the whole game: world generator, renderer, physics, HUD
screenshots/         four rendered JPEGs (the first by name is the cover)
shots.json           the scene each screenshot came from
scripts/shoot.mjs    headless-Chromium screenshot script
```

## Licence

MIT — see `LICENSE`.
