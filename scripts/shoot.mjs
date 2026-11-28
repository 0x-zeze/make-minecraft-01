// Renders the game's staged scenes to screenshots/ with a headless Chromium.
// Each scene is a URL query the game understands: ?shot=wide|flip|mine|hud&seed=7
// Run: npm run shots
import { chromium } from 'playwright-core';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const gameFile = join(root, 'game', 'index.html');
const shotDir = join(root, 'screenshots');
const shots = JSON.parse(readFileSync(join(root, 'shots.json'), 'utf8'));

function findChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const cache = join(process.env.HOME ?? '', '.cache', 'ms-playwright');
  if (existsSync(cache)) {
    const dirs = readdirSync(cache).filter((d) => d.startsWith('chromium-')).sort().reverse();
    for (const dir of dirs) {
      const candidate = join(cache, dir, 'chrome-linux64', 'chrome');
      if (existsSync(candidate)) return candidate;
    }
  }
  return undefined;
}

mkdirSync(shotDir, { recursive: true });

const browser = await chromium.launch({
  executablePath: findChrome(),
  args: ['--no-sandbox', '--disable-gpu', '--force-color-profile=srgb'],
});

try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1,
  });

  for (const shot of shots) {
    const url = pathToFileURL(gameFile).href + shot.query;
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 15000 });
    await page.waitForTimeout(250);
    const out = join(shotDir, shot.name);
    await page.screenshot({ path: out, type: 'jpeg', quality: 90 });
    console.log('wrote', shot.name, 'from', shot.query);
  }
} finally {
  await browser.close();
}
