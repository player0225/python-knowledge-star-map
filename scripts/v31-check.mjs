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

await page.goto(base + '?v=v31-progress#n=str&v=galaxy', { waitUntil: 'networkidle' });
await page.evaluate(() => localStorage.removeItem('python-atlas-progress-v1'));
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(700);
const baseState = await page.evaluate(() => ({
  nodes: document.querySelector('#statNodes')?.textContent,
  edges: document.querySelector('#statEdges')?.textContent,
  clusters: document.querySelector('#clusterCount')?.textContent,
  libs: document.querySelector('#navLibCount')?.textContent,
  route: document.querySelector('#navRouteCount')?.textContent,
  clusterButtons: document.querySelectorAll('#clusterList [data-cluster]').length,
  progress: document.querySelector('#learnedCount')?.textContent,
}));
assert.equal(baseState.nodes, '117');
assert.equal(baseState.clusters, '12');
assert.equal(baseState.libs, '31');
assert.equal(baseState.route, '12 站');
assert.equal(baseState.clusterButtons, 12);
assert.equal(baseState.progress, '0');

const detailOpen = await page.evaluate(() => ({
  open: document.querySelector('#detail')?.classList.contains('open'),
  title: document.querySelector('#detail h2')?.textContent.trim(),
  learn: !!document.querySelector('[data-learn]'),
}));
assert.equal(detailOpen.open, true);
assert.equal(detailOpen.title, '字符串');
assert.equal(detailOpen.learn, true);

await page.locator('[data-learn]').click();
await page.waitForTimeout(250);
const marked = await page.evaluate(() => ({
  on: document.querySelector('[data-learn]')?.classList.contains('on'),
  count: document.querySelector('#learnedCount')?.textContent,
  total: document.querySelector('#learnedTotal')?.textContent,
  stored: JSON.parse(localStorage.getItem('python-atlas-progress-v1') || '[]'),
}));
assert.equal(marked.on, true);
assert.equal(marked.count, '1');
assert.equal(marked.total, '117');
assert.ok(marked.stored.includes('str'));

await page.locator('#routeBtn').click();
await page.waitForTimeout(350);
const route = await page.evaluate(() => ({
  stages: document.querySelectorAll('#routeStages .route-stage').length,
  progressBars: document.querySelectorAll('#routeStages .route-progress i').length,
  hasDone: !!document.querySelector('#routeStages .route-title small b'),
  startButtons: document.querySelectorAll('#routeStages [data-route-start]').length,
}));
assert.equal(route.stages, 12);
assert.equal(route.progressBars, 12);
assert.equal(route.hasDone, true);
assert.equal(route.startButtons, 12);
await page.locator('#routeDialog [data-close]').click();
await page.waitForTimeout(200);

await page.keyboard.press('Control+K');
const searchFocused = await page.evaluate(() => document.activeElement?.id === 'searchInput');
assert.equal(searchFocused, true);
await page.keyboard.press('Escape');

await page.locator('#randomBtn').click();
await page.waitForTimeout(300);
const roam = await page.evaluate(() => ({
  open: document.querySelector('#detail')?.classList.contains('open'),
  title: document.querySelector('#detail h2')?.textContent.trim(),
  hash: location.hash,
}));
assert.equal(roam.open, true);
assert.match(roam.hash, /n=/);

await page.locator('#routeBtn').click();
await page.waitForTimeout(200);
await page.locator('#routeDialog [data-close]').click();
await page.evaluate(() => { location.hash = '#v=galaxy&c=typesys'; });
await page.waitForTimeout(500);
const typesys = await page.evaluate(() => ({
  hash: location.hash,
  pressed: document.querySelector('[data-cluster="typesys"]')?.getAttribute('aria-pressed'),
  activeCount: document.querySelectorAll('#clusterList .cluster-btn.on').length,
}));
assert.match(typesys.hash, /c=typesys/);
assert.equal(typesys.pressed, 'true');
assert.equal(typesys.activeCount, 1);

const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
const mobile = await mobileContext.newPage();
await mobile.goto(base + '?v=v31-mobile', { waitUntil: 'networkidle' });
await mobile.waitForTimeout(500);
const mobileState = await mobile.evaluate(() => ({
  body: getComputedStyle(document.body).fontSize,
  scrollWidth: document.documentElement.scrollWidth,
  clientWidth: document.documentElement.clientWidth,
  progress: !!document.querySelector('#progressCard'),
  clusters: document.querySelectorAll('#clusterList [data-cluster]').length,
}));
assert.equal(mobileState.body, '15px');
assert.ok(mobileState.scrollWidth <= mobileState.clientWidth, 'mobile overflow');
assert.equal(mobileState.progress, true);
assert.equal(mobileState.clusters, 12);
assert.deepEqual(errors, []);

await browser.close();
console.log(JSON.stringify({ baseState, detailOpen, marked, route, roam, typesys, mobileState, errors }, null, 2));
