import { chromium } from 'playwright-core';

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  headless: true,
});

async function countDraws({ reducedMotion = 'no-preference', hash = '' } = {}) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.emulateMedia({ reducedMotion });
  await page.addInitScript(() => {
    window.__clears = 0;
    const original = CanvasRenderingContext2D.prototype.clearRect;
    CanvasRenderingContext2D.prototype.clearRect = function (...args) {
      window.__clears += 1;
      return original.apply(this, args);
    };
  });
  await page.goto('http://127.0.0.1:4173/?v=perf' + hash, { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  const start = await page.evaluate(() => window.__clears);
  await page.waitForTimeout(2000);
  const end = await page.evaluate(() => window.__clears);
  await page.close();
  return { reducedMotion, hash, drawsIn2s: end - start, fps: (end - start) / 2 };
}

const ambient = await countDraws({});
const selected = await countDraws({ hash: '#n=str&v=galaxy' });
const reduced = await countDraws({ reducedMotion: 'reduce' });
await browser.close();
console.log(JSON.stringify({ ambient, selected, reduced }, null, 2));
