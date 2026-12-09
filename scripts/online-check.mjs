import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';

const base = 'https://player0225.github.io/python-knowledge-star-map/';
const browser = await chromium.launch({
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  headless: true,
});
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
const errors = [];
page.on('console', msg => { if (msg.type() === 'error') errors.push('console: ' + msg.text()); });
page.on('pageerror', err => errors.push('pageerror: ' + err.message));

await page.goto(base + '?v=online-audit', { waitUntil: 'networkidle' });
await page.waitForTimeout(1200);
const home = await page.evaluate(() => ({
  title: document.title,
  version: document.querySelector('.corner span:last-child')?.textContent.trim(),
  kicker: document.querySelector('#kickerText')?.textContent.trim(),
  canvas: !!document.querySelector('#graph'),
  body: getComputedStyle(document.body).fontSize,
}));
assert.match(home.title, /Python 知识星图/);
assert.equal(home.kicker, '示例星系 · 编程语言 / PYTHON 3.15.3');
assert.equal(home.version, 'PY-3.15.3');
assert.equal(home.body, '15.5px');

await page.evaluate(() => { location.hash = '#n=str&v=sphere'; });
await page.waitForTimeout(700);
const detail = await page.evaluate(() => ({
  open: document.querySelector('#detail')?.classList.contains('open'),
  title: document.querySelector('#detail h2')?.textContent.trim(),
  mode: document.querySelector('[data-mode="sphere"]')?.getAttribute('aria-pressed'),
  hash: location.hash,
}));
assert.equal(detail.open, true);
assert.equal(detail.title, '字符串');
assert.equal(detail.mode, 'true');

await page.setViewportSize({ width: 390, height: 844 });
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(900);
const mobile = await page.evaluate(() => ({
  body: getComputedStyle(document.body).fontSize,
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
}));
assert.equal(mobile.body, '15px');
assert.ok(mobile.scrollWidth <= mobile.clientWidth, 'mobile should not overflow horizontally');
assert.deepEqual(errors, []);

await browser.close();
console.log(JSON.stringify({ home, detail, mobile, errors }, null, 2));
