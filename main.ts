// Skyfall Isles — hand-in for make-minecraft-01 (Node 22+, standard library only).
// The game is game/, plain static files: one index.html with its own canvas renderer,
// world generator, physics and HUD, no library and no network request. This copies
// game/ and screenshots/ beside this file to the output directory and writes
// dossier.json, the summary the judge reads, with the vendored make.fun library.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const gameDir = join(here, 'game');
const shotDir = join(here, 'screenshots');
if (!existsSync(join(gameDir, 'index.html'))) {
  throw new Error('game/index.html is missing: the entry has nothing to run');
}
if (!existsSync(shotDir) || readdirSync(shotDir).length === 0) {
  throw new Error('screenshots/ is empty: the judge needs at least the cover render');
}

mkdirSync(out, { recursive: true });
cpSync(gameDir, join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(shotDir, join(out, 'screenshots'), { recursive: true });

// The scorer's caps: at most 4 screenshots of 256 KiB each, at most 993 game files
// and 48 MiB of game files, and no path under game/ over 1000 bytes. Refuse here
// rather than at the grader, where the entry is already submitted.
for (const name of readdirSync(shotDir)) {
  const bytes = statSync(join(shotDir, name)).size;
  if (bytes > 262144) throw new Error(`screenshot ${name} is ${bytes} bytes, over 256 KiB`);
}
if (readdirSync(shotDir).length > 4) throw new Error('more than 4 screenshots');

writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  }),
);
console.log(`handed in ${readdirSync(join(out, 'game')).length} game files and ${readdirSync(join(out, 'screenshots')).length} screenshots to ${out}`);
