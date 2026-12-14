import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const output = process.argv[2];
if (!output) throw new Error('Pass a fresh HTML file path outside dist.');
const dist = new URL('../dist/', import.meta.url);
const at = path => new URL(path.replace(/^\//, ''), dist);
let html = await readFile(at('index.html'), 'utf8');
const script = html.match(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/);
const css = html.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/);
if (!script || !css) throw new Error('Build assets were not found.');
let js = await readFile(at(script[1]), 'utf8');
const styles = await readFile(at(css[1]), 'utf8');
const embedded = new Map([
  ['/images/calvin.jpg', 'image/jpeg'],
  ['/images/analyzer-review.jpg', 'image/jpeg'],
  ['/images/dupr-notebook.png', 'image/png'],
  ['/images/dupr-results.svg', 'image/svg+xml'],
  ['/Calvin-Huynh-Resume.pdf', 'application/pdf'],
  ['/favicon.svg', 'image/svg+xml'],
]);
for (const [path, type] of embedded) {
  const url = `data:${type};base64,${(await readFile(at(path))).toString('base64')}`;
  js = js.replaceAll(JSON.stringify(path), JSON.stringify(url));
  html = html.replaceAll(`"${path}"`, JSON.stringify(url));
}
html = html.replace(script[0], () => `<script type="module">${js.replace(/<\/script/gi, '<\\/script')}</script>`);
html = html.replace(css[0], () => `<style>${styles}</style>`);
html = html.replace(/\s*<(?:meta (?:property="og:|name="twitter:)|link rel="canonical")[^>]*>/gi, '');
html = html.replace('<head>', '<head>\n    <meta name="robots" content="noindex, nofollow" />');
await writeFile(pathToFileURL(resolve(output)), html, { flag: 'wx' });
console.log(`Wrote a standalone ${Buffer.byteLength(html)}-byte review copy.`);
