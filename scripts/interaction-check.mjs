import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';

const base = 'http://127.0.0.1:4173/';
const browser = await chromium.launch({
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  headless: true,
});
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: base });
const page = await context.newPage();
const errors = [];
page.on('console', msg => { if (msg.type() === 'error') errors.push('console: ' + msg.text()); });
page.on('pageerror', err => errors.push('pageerror: ' + err.message));

await page.goto(base + '?v=interaction', { waitUntil: 'networkidle' });
await page.evaluate(() => { location.hash = '#n=str&v=sphere'; });
await page.waitForTimeout(500);

const deepLink = await page.evaluate(() => ({
  open: document.querySelector('#detail')?.classList.contains('open'),
  hash: location.hash,
  mode: document.querySelector('[data-mode="sphere"]')?.getAttribute('aria-pressed'),
  title: document.querySelector('#detail h2')?.textContent.trim(),
}));
assert.equal(deepLink.open, true);
assert.equal(deepLink.mode, 'true');
assert.match(deepLink.hash, /n=str/);

await page.locator('[data-share]').click();
await page.waitForTimeout(300);
const share = await page.evaluate(async () => ({
  clipboard: await navigator.clipboard.readText(),
  toast: document.querySelector('#toast')?.textContent.trim(),
  toastShown: document.querySelector('#toast')?.classList.contains('on'),
}));
assert.match(share.clipboard, /#n=str/);
assert.match(share.clipboard, /v=sphere/);
assert.equal(share.toastShown, true);

await page.locator('[data-close-detail]').first().click();
await page.waitForTimeout(250);
const afterClose = await page.evaluate(() => ({
  open: document.querySelector('#detail')?.classList.contains('open'),
  hash: location.hash,
}));
assert.equal(afterClose.open, false);
assert.doesNotMatch(afterClose.hash, /n=str/);

await page.locator('[data-cluster="libs"]').click();
await page.waitForTimeout(250);
const cluster = await page.evaluate(() => ({
  hash: location.hash,
  pressed: document.querySelector('[data-cluster="libs"]')?.getAttribute('aria-pressed'),
}));
assert.match(cluster.hash, /c=libs/);
assert.equal(cluster.pressed, 'true');
assert.deepEqual(errors, []);

await browser.close();
console.log(JSON.stringify({ deepLink, share, afterClose, cluster, errors }, null, 2));
