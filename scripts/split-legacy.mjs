import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const source = fs.readFileSync(path.join(root, 'archive', 'Python知识星图-v2.1.html'), 'utf8');

const styleStart = source.indexOf('<style>');
const styleEnd = source.indexOf('</style>', styleStart);
if (styleStart < 0 || styleEnd < 0) throw new Error('style block not found');
const css = source.slice(styleStart + '<style>'.length, styleEnd).trimStart();

const scriptStart = source.indexOf('<script>', styleEnd);
const scriptEnd = source.indexOf('</script>', scriptStart);
if (scriptStart < 0 || scriptEnd < 0) throw new Error('script block not found');
const js = source.slice(scriptStart + '<script>'.length, scriptEnd).trimStart();

const head = source.slice(0, styleStart);
const tail = source.slice(styleEnd + '</style>'.length);

const shell = `${head}<link rel="stylesheet" href="/src/styles.css">
${tail.slice(0, tail.indexOf('<script>'))}<script type="module" src="/src/main.ts"></script>
${tail.slice(tail.indexOf('</script>') + '</script>'.length)}`;

fs.writeFileSync(path.join(root, 'index.html'), shell, 'utf8');
fs.writeFileSync(path.join(root, 'src', 'styles.css'), css, 'utf8');
fs.writeFileSync(path.join(root, 'src', 'legacy.ts'), `// @ts-nocheck\n${js}`, 'utf8');

console.log(JSON.stringify({
  shell: shell.length,
  css: css.length,
  js: js.length,
  styleStart,
  scriptStart,
  scriptEnd
}, null, 2));
