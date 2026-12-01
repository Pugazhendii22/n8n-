// Scans content/reels/*.md → public/data.json  (one file per reel; no shared index to conflict on)
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { marked } from 'marked';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const reelsDir = join(root, 'content', 'reels');
const outDir = join(root, 'public');

const files = (await readdir(reelsDir).catch(() => [])).filter(f => f.endsWith('.md'));
const reels = [];
for (const f of files) {
  const raw = await readFile(join(reelsDir, f), 'utf8');
  const { data, content } = matter(raw);
  reels.push({
    slug: f.replace(/\.md$/, ''),
    title: data.title || 'Untitled',
    category: data.category || 'other',
    date: data.date || '',
    author: data.author || '',
    source_url: data.source_url || '',
    short_code: data.short_code || '',
    duration: data.duration ?? null,
    language: data.language || '',
    tags: Array.isArray(data.tags) ? data.tags : [],
    tools: Array.isArray(data.tools) ? data.tools : [],
    repos: Array.isArray(data.repos) ? data.repos : [],
    tip: data.tip || '',
    confidence: data.confidence ?? null,
    summary: data.summary || '',
    html: marked.parse(content || '')
  });
}
reels.sort((a, b) => String(b.date).localeCompare(String(a.date)));
await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, 'data.json'), JSON.stringify({ generated_at: new Date().toISOString(), count: reels.length, reels }, null, 0));
console.log(`build: ${reels.length} reel(s) → public/data.json`);
