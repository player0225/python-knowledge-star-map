import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const out = path.resolve('tmp');
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', msg => { if (msg.type() === 'error') errors.push('console: ' + msg.text()); });
page.on('pageerror', err => errors.push('pageerror: ' + err.message));

await page.goto('http://127.0.0.1:4173/?v=audit', { waitUntil: 'networkidle' });
await page.waitForTimeout(800);
await page.screenshot({ path: path.join(out, 'desktop-home.png') });

for (const mode of ['sphere', 'layers']) {
  await page.locator(`[data-mode="${mode}"]`).click();
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(out, `desktop-${mode}.png`) });
}
await page.locator('[data-mode="galaxy"]').click();
await page.waitForTimeout(500);

const homeMetrics = await page.evaluate(() => {
  const pick = sel => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const s = getComputedStyle(el);
    return { text: el.textContent.trim().slice(0, 30), fontSize: s.fontSize, lineHeight: s.lineHeight, color: s.color };
  };
  return {
    body: pick('body'),
    nav: pick('.nav'),
    cluster: pick('.cluster-btn'),
    source: pick('.source-item'),
    sourceSmall: pick('.source-item small'),
    headingP: pick('.heading p'),
    meta: pick('.meta'),
  };
});

await page.goto('http://127.0.0.1:4173/?v=audit#n=str&v=sphere', { waitUntil: 'networkidle' });
await page.waitForTimeout(700);
const detail = await page.evaluate(() => {
  const el = document.querySelector('#detail');
  const desc = document.querySelector('.detail-desc');
  return {
    open: !!el && el.classList.contains('open'),
    detailFont: desc ? getComputedStyle(desc).fontSize : null,
    detailLine: desc ? getComputedStyle(desc).lineHeight : null,
    hash: location.hash,
    mode: document.querySelector('[data-mode="sphere"]')?.getAttribute('aria-pressed'),
  };
});
await page.screenshot({ path: path.join(out, 'desktop-detail.png') });

await page.setViewportSize({ width: 390, height: 844 });
await page.goto('http://127.0.0.1:4173/?v=audit', { waitUntil: 'networkidle' });
await page.waitForTimeout(700);
await page.screenshot({ path: path.join(out, 'mobile-home.png') });
const mobile = await page.evaluate(() => {
  const desc = document.querySelector('.detail-desc');
  const source = document.querySelector('.source-item');
  return {
    body: getComputedStyle(document.body).fontSize,
    source: source ? getComputedStyle(source).fontSize : null,
    detail: desc ? getComputedStyle(desc).fontSize : null,
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  };
});

await page.goto('http://127.0.0.1:4173/?v=audit#n=str&v=sphere', { waitUntil: 'networkidle' });
await page.waitForTimeout(700);
await page.screenshot({ path: path.join(out, 'mobile-detail.png') });

await browser.close();
fs.writeFileSync(path.join(out, 'audit.json'), JSON.stringify({ homeMetrics, detail, mobile, errors }, null, 2), 'utf8');
console.log(JSON.stringify({ homeMetrics, detail, mobile, errors }, null, 2));
