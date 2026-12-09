import fs from 'node:fs';
import path from 'node:path';

const src = path.resolve('dist', 'app.html');
if (!fs.existsSync(src)) throw new Error('dist/app.html not found; run vite build first');

const targets = [
  path.resolve('dist', 'index.html'),
  path.resolve('docs', 'index.html'),
  path.resolve('index.html'),
  path.resolve('Python知识星图.html'),
];
fs.mkdirSync(path.resolve('docs'), { recursive: true });
for (const target of targets) {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(src, target);
}
fs.writeFileSync(path.resolve('docs', '.nojekyll'), '\n');
console.log('Copied dist/app.html -> dist/index.html, docs/index.html, index.html, Python知识星图.html');
