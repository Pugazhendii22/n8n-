// Builds a single-file preview.html (CSS + JS + data inlined) so the library can be
// opened with no server. Run after `npm run build`.
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
let html = await readFile(join(dist, 'index.html'), 'utf8');
const assets = await readdir(join(dist, 'assets'));
let css = '', js = '';
for (const a of assets) {
  const txt = await readFile(join(dist, 'assets', a), 'utf8');
  if (a.endsWith('.css')) css += txt;
  if (a.endsWith('.js') && a.startsWith('main')) js += txt;
}
const data = await readFile(join(root, 'public', 'data.json'), 'utf8');
let meta = '{"repos":{}}';
try { meta = await readFile(join(root, 'public', 'repo-meta.json'), 'utf8'); } catch {}
html = html
  .replace(/<link[^>]+rel="modulepreload"[^>]*>/g, '')
  .replace(/<link[^>]+rel="stylesheet"[^>]*>/g, `<style>${css}</style>`)
  .replace(/<script type="module"[^>]*><\/script>/g, '')
  .replace('</body>', `<script>window.__DATA__=${data};window.__REPO_META__=${meta};</script><script type="module">${js}</script></body>`);
await writeFile(join(root, 'preview.html'), html);
console.log('preview.html written');
