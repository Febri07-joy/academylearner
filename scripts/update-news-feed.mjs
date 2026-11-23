import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(root, 'data/news-feed.json');
const LIMIT = 60;
const feeds = [
  { name: 'ANTARA', url: 'https://www.antaranews.com/rss/terkini.xml' },
  { name: 'CNN Indonesia', url: 'https://www.cnnindonesia.com/rss' },
  { name: 'BBC News Indonesia', url: 'https://feeds.bbci.co.uk/indonesia/rss.xml' },
  { name: 'Tribunnews', url: 'https://www.tribunnews.com/rss' },
];

function decode(value = '') {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/\s+/g, ' ').trim();
}
function tag(block, names) {
  for (const name of names) {
    const re = new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${name}\\s*>`, 'i');
    const match = block.match(re);
    if (match) return decode(match[1]);
  }
  return '';
}
function articleLink(block) {
  const linked = block.match(/<link\b[^>]*\bhref=["']([^"']+)["'][^>]*\/?\s*>/i);
  const plain = tag(block, ['link']);
  const value = linked?.[1] || plain;
  try { const u = new URL(value); return ['http:', 'https:'].includes(u.protocol) ? u.href : ''; } catch { return ''; }
}
function category(text) {
  const s = text.toLowerCase();
  if (/sekolah|siswa|kampus|universitas|pendidikan|belajar|ujian|snbp|snbt/.test(s)) return 'Pendidikan';
  if (/teknologi|digital|internet|kecerdasan buatan|\bai\b|gadget/.test(s)) return 'Teknologi';
  if (/sepak bola|olahraga|liga|timnas|atlet/.test(s)) return 'Olahraga';
  if (/film|musik|artis|hiburan|seleb/.test(s)) return 'Hiburan';
  if (/dunia|global|internasional|amerika|eropa|asia|timur tengah/.test(s)) return 'Dunia';
  return 'Nasional';
}
function parse(xml, source) {
  const blocks = [...xml.matchAll(/<(item|entry)\b[^>]*>[\s\S]*?<\/\1\s*>/gi)].map(m => m[0]);
  return blocks.map(block => {
    const title = tag(block, ['title']);
    const summary = tag(block, ['description', 'summary', 'content:encoded', 'content']);
    const url = articleLink(block);
    const publishedAt = tag(block, ['pubDate', 'published', 'updated', 'dc:date']);
    if (!title || !url) return null;
    const id = createHash('sha256').update(url).digest('hex').slice(0, 24);
    return { id, source, title: title.slice(0, 240), summary: summary.slice(0, 700), url, publishedAt: Number.isNaN(Date.parse(publishedAt)) ? '' : new Date(publishedAt).toISOString(), category: category(`${title} ${summary}`) };
  }).filter(Boolean);
}
async function fetchFeed(feed) {
  const response = await fetch(feed.url, { headers: { 'user-agent': 'ConnectedNewsFeed/1.0 (+https://academylearner.vercel.app)', accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml, */*' }, signal: AbortSignal.timeout(18000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const xml = await response.text();
  const items = parse(xml, feed.name);
  if (!items.length) throw new Error('RSS tidak berisi artikel yang dapat dibaca');
  return items;
}
let old = { items: [] };
try { old = JSON.parse(await readFile(output, 'utf8')); } catch {}
const successful = [], failed = [];
for (const feed of feeds) {
  try { const items = await fetchFeed(feed); successful.push({ source: feed.name, url: feed.url, count: items.length }); old.items = [...items, ...(old.items || []).filter(item => item.source !== feed.name)]; console.log(`${feed.name}: ${items.length} berita`); }
  catch (error) { failed.push({ source: feed.name, error: error.message }); console.warn(`${feed.name}: ${error.message}`); }
}
if (!successful.length && !(old.items || []).length) throw new Error('Semua RSS gagal dan belum ada feed lama untuk dipertahankan.');
const deduped = new Map();
for (const item of old.items || []) {
  if (!item?.url || !item?.title) continue;
  const id = item.id || createHash('sha256').update(item.url).digest('hex').slice(0, 24);
  if (!deduped.has(id)) deduped.set(id, { ...item, id });
}
const items = [...deduped.values()].sort((a, b) => Date.parse(b.publishedAt || 0) - Date.parse(a.publishedAt || 0)).slice(0, LIMIT);
const document = { generatedAt: new Date().toISOString(), sources: successful, sourceErrors: failed, items };
await mkdir(dirname(output), { recursive: true });
const serialized = JSON.stringify(document, null, 2) + '\n';
let previous = '';
try { previous = await readFile(output, 'utf8'); } catch {}
if (previous !== serialized) await writeFile(output, serialized);
console.log(`Feed berisi ${items.length} artikel; ${successful.length}/${feeds.length} sumber berhasil.`);
