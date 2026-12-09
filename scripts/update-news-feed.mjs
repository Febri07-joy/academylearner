import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(root, 'data/news-feed.json');
const learningOutput = resolve(root, 'data/learning-feed.json');
const LIMIT = 280;
const SOCIAL_POST_LIMIT = 120;
const SOCIAL_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
const socialQueries = [
  { query: 'UTBK', category: 'Pendidikan' },
  { query: 'SNBT', category: 'Pendidikan' },
  { query: 'SNBP', category: 'Pendidikan' },
  { query: 'pendidikan Indonesia', category: 'Pendidikan' },
  { query: 'politik Indonesia', category: 'Politik' },
  { query: 'lingkungan Indonesia', category: 'Lingkungan' },
  { query: 'sosial budaya Indonesia', category: 'Sosial & Budaya' },
  { query: 'teknologi Indonesia', category: 'Teknologi' },
];
const feeds = [
  { name: 'ANTARA', url: 'https://www.antaranews.com/rss/terkini.xml' },
  { name: 'ANTARA Pendidikan', url: 'https://www.antaranews.com/rss/humaniora.xml', category: 'Pendidikan' },
  { name: 'ANTARA Teknologi', url: 'https://www.antaranews.com/rss/tekno.xml', category: 'Teknologi' },
  { name: 'ANTARA Olahraga', url: 'https://www.antaranews.com/rss/olahraga.xml', category: 'Olahraga' },
  { name: 'ANTARA Hiburan', url: 'https://www.antaranews.com/rss/hiburan.xml', category: 'Hiburan' },
  { name: 'ANTARA Dunia', url: 'https://www.antaranews.com/rss/dunia.xml', category: 'Dunia' },
  { name: 'ANTARA Ekonomi', url: 'https://www.antaranews.com/rss/ekonomi.xml', category: 'Nasional' },
  { name: 'CNN Indonesia', url: 'https://www.cnnindonesia.com/rss' },
  { name: 'BBC News Indonesia', url: 'https://feeds.bbci.co.uk/indonesia/rss.xml' },
  { name: 'Tribunnews', url: 'https://www.tribunnews.com/rss' },
  { name: 'CNBC Indonesia', url: 'https://www.cnbcindonesia.com/news/rss', category: 'Nasional' },
  { name: 'Bisnis.com', url: 'https://www.bisnis.com/index.php?format=feed&type=rss', category: 'Ekonomi' },
  { name: 'Detik.com', url: 'https://news.detik.com/rss', category: 'Nasional' },
  { name: 'Republika', url: 'https://www.republika.co.id/rss', category: 'Nasional' },
  { name: 'Tempo', url: 'https://www.tempo.co/rss', category: 'Nasional' },
  { name: 'Suara.com', url: 'https://www.suara.com/rss' },
  { name: 'Merdeka.com', url: 'https://www.merdeka.com/feed/' },
  { name: 'Kontan.co.id', url: 'https://rss.kontan.co.id/news/all', category: 'Ekonomi' },
  { name: 'ScienceDaily', url: 'https://www.sciencedaily.com/rss/all.xml', category: 'Sains' },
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
function extractImage(block) {
  const match = block.match(/<(?:media:content|media:thumbnail|enclosure)\b[^>]*\burl=["']([^"']+)["']/i)
    || block.match(/<img\b[^>]*\bsrc=["']([^"']+)["']/i)
    || block.match(/&lt;img\b[\s\S]*?\bsrc=(?:&quot;|["'])([^&"']+)/i);
  if (!match) return '';
  const value = match[1].replace(/&amp;/g, '&').trim();
  try { const u = new URL(value); return ['http:', 'https:'].includes(u.protocol) ? u.href : ''; } catch { return ''; }
}
function category(text, fallback = 'Nasional') {
  const s = text.toLowerCase();
  if (/sains|ilmiah|riset|penelitian|astronomi|planet|fisika|kimia|biologi|science|space|research/.test(s)) return 'Sains';
  if (/pemilu|politik|pemerintah|presiden|dpr|menteri|kebijakan|parlemen/.test(s)) return 'Politik';
  if (/lingkungan|iklim|cuaca ekstrem|hutan|polusi|sampah|energi terbarukan|konservasi/.test(s)) return 'Lingkungan';
  if (/budaya|sosial|masyarakat|komunitas|kesenian|tradisi/.test(s)) return 'Sosial & Budaya';
  if (/sekolah|siswa|kampus|universitas|pendidikan|belajar|ujian|snbp|snbt/.test(s)) return 'Pendidikan';
  if (/teknologi|digital|internet|kecerdasan buatan|\bai\b|gadget/.test(s)) return 'Teknologi';
  if (/sepak bola|olahraga|liga|timnas|atlet/.test(s)) return 'Olahraga';
  if (/film|musik|artis|hiburan|seleb/.test(s)) return 'Hiburan';
  if (/dunia|global|internasional|amerika|eropa|asia|timur tengah/.test(s)) return 'Dunia';
  return fallback;
}
function parse(xml, source, feedCategory) {
  const blocks = [...xml.matchAll(/<(item|entry)\b[^>]*>[\s\S]*?<\/\1\s*>/gi)].map(m => m[0]);
  return blocks.map(block => {
    const title = tag(block, ['title']);
    const summary = tag(block, ['description', 'summary', 'content:encoded', 'content']);
    const imageUrl = extractImage(block);
    const url = articleLink(block);
    const publishedAt = tag(block, ['pubDate', 'published', 'updated', 'dc:date']);
    if (!title || !url) return null;
    const id = createHash('sha256').update(url).digest('hex').slice(0, 24);
    return { id, source, title: title.slice(0, 240), summary: summary.slice(0, 700), url, imageUrl, publishedAt: Number.isNaN(Date.parse(publishedAt)) ? '' : new Date(publishedAt).toISOString(), category: feedCategory || category(`${title} ${summary}`) };
  }).filter(Boolean);
}
async function fetchFeed(feed) {
  const response = await fetch(feed.url, { headers: { 'user-agent': 'ConnectedNewsFeed/1.0 (+https://academylearner.vercel.app)', accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml, */*' }, signal: AbortSignal.timeout(18000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const xml = await response.text();
  const items = parse(xml, feed.name, feed.category);
  if (!items.length) throw new Error('RSS tidak berisi artikel yang dapat dibaca');
  return items;
}
function safeHttpUrl(value) {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
  } catch { return ''; }
}
function normalizeSocialPost({ platform, id, text, authorName, authorHandle, url, publishedAt, fallbackCategory, metrics, imageUrl, avatarUrl, videoUrl }) {
  const cleanText = String(text || '').trim().slice(0, 5000);
  const safeUrl = safeHttpUrl(url);
  const time = Date.parse(publishedAt || '');
  if (!id || !cleanText || !safeUrl || !Number.isFinite(time)) return null;
  if (time > Date.now() + 5 * 60 * 1000 || Date.now() - time > SOCIAL_MAX_AGE_MS) return null;
  const displayName = String(authorName || authorHandle || platform).trim().slice(0, 120);
  const handle = String(authorHandle || '').replace(/^@/, '').trim().slice(0, 120);
  const normalizedMetrics = metrics && Object.values(metrics).some(value => Number.isFinite(Number(value)))
    ? Object.fromEntries(Object.entries(metrics).map(([key, value]) => [key, Math.max(0, Number(value) || 0)]))
    : undefined;
  return {
    id: createHash('sha256').update(platform + ':' + id).digest('hex').slice(0, 24),
    kind: 'social',
    platform,
    source: platform,
    authorName: displayName,
    authorHandle: handle,
    title: handle ? displayName + ' · @' + handle : displayName,
    summary: cleanText,
    url: safeUrl,
    imageUrl: safeHttpUrl(imageUrl),
    ...(safeHttpUrl(avatarUrl) ? { avatarUrl: safeHttpUrl(avatarUrl) } : {}),
    ...(safeHttpUrl(videoUrl) ? { videoUrl: safeHttpUrl(videoUrl) } : {}),
    publishedAt: new Date(time).toISOString(),
    category: category(cleanText, fallbackCategory || 'Nasional'),
    ...(normalizedMetrics ? { externalMetrics: normalizedMetrics } : {}),
  };
}
async function requestJson(url, options = {}, label = 'API') {
  const response = await fetch(url, {
    ...options,
    headers: { accept: 'application/json', ...(options.headers || {}) },
    signal: AbortSignal.timeout(18000),
  });
  if (!response.ok) throw new Error(label + ' HTTP ' + response.status);
  return response.json();
}
async function fetchBlueskyPosts() {
  const byUri = new Map();
  const failures = [];
  let successfulQueries = 0;
  for (const topic of socialQueries) {
    try {
      const url = new URL('https://public.api.bsky.app/xrpc/app.bsky.feed.searchPosts');
      url.searchParams.set('q', topic.query);
      url.searchParams.set('limit', '50');
      url.searchParams.set('sort', 'latest');
      const data = await requestJson(url, {}, 'Bluesky');
      successfulQueries++;
      for (const post of data.posts || []) {
        const record = post.record || {};
        const uri = String(post.uri || '');
        const rkey = uri.split('/').pop();
        const handle = post.author && post.author.handle;
        if (!uri || !rkey || !handle) continue;
        const urlPost = 'https://bsky.app/profile/' + encodeURIComponent(handle) + '/post/' + encodeURIComponent(rkey);
        const images = post.embed && (post.embed.images || (post.embed.media && post.embed.media.images));
        const imageUrl = images && images[0] && (images[0].thumb || images[0].fullsize);
        const item = normalizeSocialPost({
          platform: 'Bluesky',
          id: uri,
          text: record.text,
          authorName: post.author.displayName || handle,
          authorHandle: handle,
          avatarUrl: post.author.avatar,
          url: urlPost,
          publishedAt: record.createdAt || post.indexedAt,
          fallbackCategory: topic.category,
          imageUrl,
          metrics: { likes: post.likeCount, replies: post.replyCount, reposts: post.repostCount },
        });
        if (item) byUri.set(uri, item);
      }
    } catch (error) {
      failures.push(topic.query + ': ' + error.message);
    }
  }
  return {
    platform: 'Bluesky', endpoint: 'https://public.api.bsky.app',
    configured: true, ok: successfulQueries > 0,
    items: [...byUri.values()], error: successfulQueries ? '' : failures[0] || 'Tidak ada kueri Bluesky yang berhasil.',
    partialFailures: failures.length,
  };
}
async function fetchMastodonPosts() {
  const instance = 'https://mastodon.social';
  const topics = [
    { tag: 'pendidikan', category: 'Pendidikan' },
    { tag: 'snbt', category: 'Pendidikan' },
    { tag: 'snbp', category: 'Pendidikan' },
    { tag: 'utbk', category: 'Pendidikan' },
    { tag: 'beasiswa', category: 'Pendidikan' },
    { tag: 'teknologi', category: 'Teknologi' },
  ];
  const byUrl = new Map();
  const failures = [];
  let successfulQueries = 0;
  for (const topic of topics) {
    try {
      const url = new URL('/api/v1/timelines/tag/' + encodeURIComponent(topic.tag), instance);
      url.searchParams.set('limit', '30');
      const statuses = await requestJson(url, { headers: { 'user-agent': 'ConnectedPublicFeed/1.0' } }, 'Mastodon');
      successfulQueries++;
      for (const status of Array.isArray(statuses) ? statuses : []) {
        if (status.visibility && status.visibility !== 'public') continue;
        const account = status.account || {};
        const handle = account.acct || account.username || '';
        const attachments = status.media_attachments || [];
        const image = attachments.find(media => media.type === 'image');
        const video = attachments.find(media => media.type === 'video' || media.type === 'gifv');
        const item = normalizeSocialPost({
          platform: 'Mastodon',
          id: status.id,
          text: decode(status.content || status.spoiler_text || ''),
          authorName: account.display_name || handle || 'Mastodon user',
          authorHandle: handle,
          avatarUrl: account.avatar_static || account.avatar,
          url: status.url,
          publishedAt: status.created_at,
          fallbackCategory: topic.category,
          imageUrl: image && (image.preview_url || image.url),
          videoUrl: video && video.url,
          metrics: { likes: status.favourites_count, replies: status.replies_count, reposts: status.reblogs_count },
        });
        if (item) byUrl.set(item.url, item);
      }
    } catch (error) {
      failures.push('#' + topic.tag + ': ' + error.message);
    }
  }
  return {
    platform: 'Mastodon', endpoint: instance + '/api/v1/timelines/tag/:tag',
    configured: true, ok: successfulQueries > 0,
    items: [...byUrl.values()], error: successfulQueries ? '' : failures[0] || 'Timeline publik Mastodon tidak tersedia.',
    partialFailures: failures.length,
  };
}
async function fetchHackerNewsPosts() {
  const base = 'https://hacker-news.firebaseio.com/v0/';
  const failures = [];
  try {
    const [topIds, newIds] = await Promise.all([
      requestJson(base + 'topstories.json', {}, 'Hacker News'),
      requestJson(base + 'newstories.json', {}, 'Hacker News'),
    ]);
    const ids = [...new Set([...(topIds || []).slice(0, 15), ...(newIds || []).slice(0, 10)])];
    const rows = await Promise.all(ids.map(async id => {
      try { return await requestJson(base + 'item/' + encodeURIComponent(id) + '.json', {}, 'Hacker News'); }
      catch (error) { failures.push(String(id) + ': ' + error.message); return null; }
    }));
    const items = rows.filter(row => row && ['story', 'poll'].includes(row.type) && row.title && row.time).map(row => {
      const permalink = 'https://news.ycombinator.com/item?id=' + encodeURIComponent(row.id);
      const item = normalizeSocialPost({
        platform: 'Hacker News',
        id: row.id,
        text: [row.title, decode(row.text || '')].filter(Boolean).join('\n\n'),
        authorName: row.by || 'Hacker News',
        authorHandle: row.by || '',
        url: permalink,
        publishedAt: new Date(Number(row.time) * 1000).toISOString(),
        fallbackCategory: 'Teknologi',
        metrics: { points: row.score, replies: row.descendants },
      });
      return item;
    }).filter(Boolean);
    return {
      platform: 'Hacker News', endpoint: base + 'topstories.json + newstories.json',
      configured: true, ok: true, items,
      partialFailures: failures.length,
    };
  } catch (error) {
    return {
      platform: 'Hacker News', endpoint: base + 'topstories.json',
      configured: true, ok: false, items: [], error: error.message,
    };
  }
}
async function fetchXPosts() {
  const token = process.env.X_BEARER_TOKEN && process.env.X_BEARER_TOKEN.trim();
  if (!token) return { platform: 'X', endpoint: 'https://api.x.com/2/tweets/search/recent', configured: false, ok: false, items: [] };
  const topics = [
    { query: '(UTBK OR SNBT OR SNBP) lang:id -is:retweet', category: 'Pendidikan' },
    { query: '(pendidikan OR kampus OR siswa) lang:id -is:retweet', category: 'Pendidikan' },
    { query: '(politik OR pemerintah OR kebijakan) lang:id -is:retweet', category: 'Politik' },
    { query: '(lingkungan OR iklim OR polusi) lang:id -is:retweet', category: 'Lingkungan' },
    { query: '(sosial OR budaya) lang:id -is:retweet', category: 'Sosial & Budaya' },
  ];
  const byId = new Map();
  const failures = [];
  let successfulQueries = 0;
  for (const topic of topics) {
    try {
      const url = new URL('https://api.x.com/2/tweets/search/recent');
      url.searchParams.set('query', topic.query);
      url.searchParams.set('max_results', '100');
      url.searchParams.set('tweet.fields', 'created_at,author_id,public_metrics,lang,attachments');
      url.searchParams.set('expansions', 'author_id,attachments.media_keys');
      url.searchParams.set('user.fields', 'name,username,profile_image_url');
      url.searchParams.set('media.fields', 'media_key,type,url,preview_image_url,variants,alt_text');
      const data = await requestJson(url, { headers: { authorization: 'Bearer ' + token } }, 'X');
      successfulQueries++;
      const users = new Map((data.includes && data.includes.users || []).map(user => [user.id, user]));
      const mediaRows = new Map((data.includes && data.includes.media || []).map(media => [media.media_key, media]));
      for (const post of data.data || []) {
        const author = users.get(post.author_id) || {};
        if (!author.username) continue;
        const m = post.public_metrics || {};
        const media = ((post.attachments && post.attachments.media_keys) || []).map(key => mediaRows.get(key)).find(Boolean);
        const variants = media && Array.isArray(media.variants) ? media.variants.filter(variant => variant.content_type === 'video/mp4' && safeHttpUrl(variant.url)).sort((a,b) => (Number(b.bit_rate)||0) - (Number(a.bit_rate)||0)) : [];
        const item = normalizeSocialPost({
          platform: 'X',
          id: post.id,
          text: post.text,
          authorName: author.name || author.username,
          authorHandle: author.username,
          avatarUrl: author.profile_image_url,
          url: 'https://x.com/' + encodeURIComponent(author.username) + '/status/' + encodeURIComponent(post.id),
          publishedAt: post.created_at,
          fallbackCategory: topic.category,
          imageUrl: media && (media.url || media.preview_image_url),
          videoUrl: variants.length ? variants[0].url : undefined,
          metrics: { likes: m.like_count, replies: m.reply_count, reposts: m.retweet_count, quotes: m.quote_count },
        });
        if (item) byId.set(post.id, item);
      }
    } catch (error) {
      failures.push(error.message);
    }
  }
  return {
    platform: 'X', endpoint: 'https://api.x.com/2/tweets/search/recent',
    configured: true, ok: successfulQueries > 0,
    items: [...byId.values()], error: successfulQueries ? '' : failures[0] || 'Tidak ada kueri X yang berhasil.',
    partialFailures: failures.length,
  };
}
async function fetchThreadsPosts() {
  const token = process.env.THREADS_ACCESS_TOKEN && process.env.THREADS_ACCESS_TOKEN.trim();
  if (!token) return { platform: 'Threads', endpoint: 'https://graph.threads.com/v1.0/keyword_search', configured: false, ok: false, items: [] };
  const topics = socialQueries.filter(topic => topic.category !== 'Teknologi').slice(0, 7);
  const byId = new Map();
  const failures = [];
  let successfulQueries = 0;
  for (const topic of topics) {
    try {
      const url = new URL('https://graph.threads.com/v1.0/keyword_search');
      url.searchParams.set('q', topic.query);
      url.searchParams.set('search_type', 'RECENT');
      url.searchParams.set('search_mode', 'KEYWORD');
      url.searchParams.set('fields', 'id,text,media_type,permalink,timestamp,username');
      url.searchParams.set('access_token', token);
      const data = await requestJson(url, {}, 'Threads');
      successfulQueries++;
      for (const post of data.data || []) {
        const item = normalizeSocialPost({
          platform: 'Threads',
          id: post.id,
          text: post.text,
          authorName: post.username,
          authorHandle: post.username,
          url: post.permalink,
          publishedAt: post.timestamp,
          fallbackCategory: topic.category,
        });
        if (item) byId.set(post.id, item);
      }
    } catch (error) {
      failures.push(error.message);
    }
  }
  return {
    platform: 'Threads', endpoint: 'https://graph.threads.com/v1.0/keyword_search',
    configured: true, ok: successfulQueries > 0,
    items: [...byId.values()], error: successfulQueries ? '' : failures[0] || 'Tidak ada kueri Threads yang berhasil.',
    partialFailures: failures.length,
  };
}
let old = { items: [] };
try { old = JSON.parse(await readFile(output, 'utf8')); } catch {}
const successful = [], failed = [];
for (const feed of feeds) {
  try { const items = await fetchFeed(feed); successful.push({ source: feed.name, url: feed.url, count: items.length }); old.items = [...items, ...(old.items || []).filter(item => item.source !== feed.name)]; console.log(`${feed.name}: ${items.length} berita`); }
  catch (error) { failed.push({ source: feed.name, error: error.message }); console.warn(`${feed.name}: ${error.message}`); }
}
for (const provider of await Promise.all([fetchBlueskyPosts(), fetchMastodonPosts(), fetchHackerNewsPosts(), fetchXPosts(), fetchThreadsPosts()])) {
  if (!provider.configured) continue;
  if (!provider.ok) {
    failed.push({ source: provider.platform, error: provider.error || 'Pencarian publik tidak berhasil.' });
    continue;
  }
  successful.push({ source: provider.platform, url: provider.endpoint, count: provider.items.length });
  old.items = [...provider.items, ...(old.items || []).filter(item => item.platform !== provider.platform)];
  if (provider.partialFailures) console.warn(provider.platform + ': ' + provider.partialFailures + ' kueri gagal; hasil yang berhasil tetap dipakai.');
}
if (!successful.length && !(old.items || []).length) throw new Error('Semua sumber gagal dan belum ada feed lama untuk dipertahankan.');
const deduped = new Map();
for (const item of old.items || []) {
  if (!item?.url || !item?.title) continue;
  const id = item.id || createHash('sha256').update(item.url).digest('hex').slice(0, 24);
  if (!deduped.has(id)) deduped.set(id, { ...item, id });
}
const cutoff = Date.now() - SOCIAL_MAX_AGE_MS;
const byNewest = [...deduped.values()]
  .filter(item => item.kind !== 'social' || Date.parse(item.publishedAt || 0) >= cutoff)
  .sort((a, b) => Date.parse(b.publishedAt || 0) - Date.parse(a.publishedAt || 0));
const recentSocial = byNewest.filter(item => item.kind === 'social').slice(0, SOCIAL_POST_LIMIT);
const recentNews = byNewest.filter(item => item.kind !== 'social');
const publishable = [...recentSocial, ...recentNews].sort((a, b) => Date.parse(b.publishedAt || 0) - Date.parse(a.publishedAt || 0));
const categoryOrder = ['Pendidikan', 'Politik', 'Lingkungan', 'Sosial & Budaya', 'Nasional', 'Teknologi', 'Dunia', 'Olahraga', 'Hiburan'];
const selected = new Map();
for (const group of categoryOrder) {
  for (const item of publishable.filter(entry => entry.category === group).slice(0, 30)) selected.set(item.id, item);
}
for (const item of publishable) {
  if (selected.size >= LIMIT) break;
  if (!selected.has(item.id)) selected.set(item.id, item);
}
const items = [...selected.values()].sort((a, b) => Date.parse(b.publishedAt || 0) - Date.parse(a.publishedAt || 0)).slice(0, LIMIT);
const document = { generatedAt: new Date().toISOString(), sources: successful, sourceErrors: failed, items };
await mkdir(dirname(output), { recursive: true });
const serialized = JSON.stringify(document, null, 2) + '\n';
let previous = '';
try { previous = await readFile(output, 'utf8'); } catch {}
if (previous !== serialized) await writeFile(output, serialized);

// Keep curated lessons, and also publish fresh, attributed science/education
// articles as learning posts. Every generated post links back to its source.
let learningDocument = { items: [], publishers: [] };
try { learningDocument = JSON.parse(await readFile(learningOutput, 'utf8')); } catch {}
const publisherRows = Array.isArray(learningDocument.publishers) ? learningDocument.publishers : [];
const publisherMap = new Map(publisherRows.map(publisher => [publisher.id, publisher]));
const accountForCategory = category => {
  if (category === 'Sains') return ['sains-terbuka', 'ruang-riset', 'jendela-ilmu', 'kisah-penemu'];
  if (category === 'Teknologi') return ['ai-secara-jelas', 'data-dan-algoritma', 'teknologi-untuk-semua'];
  return ['belajar-bertahap', 'peta-pengetahuan', 'akademi-connected'];
};
const freshLearning = items
  .filter(item => item.kind !== 'social'
    && ['Sains', 'Pendidikan', 'Teknologi'].includes(item.category)
    && String(item.summary || '').trim().length >= 90
    && safeHttpUrl(item.imageUrl)
    && Date.parse(item.publishedAt || '') >= Date.now() - 30 * 24 * 60 * 60 * 1000)
  .slice(0, 36)
  .map(item => {
    const candidates = accountForCategory(item.category);
    const publisherId = candidates[parseInt(createHash('sha256').update(item.id).digest('hex').slice(0, 6), 16) % candidates.length];
    const publisher = publisherMap.get(publisherId);
    if (!publisher) return null;
    return {
      id: 'source-' + item.id,
      generatedFromFeed: true,
      publishedAt: item.publishedAt,
      category: item.category + ' · Pembaruan',
      title: item.title,
      sourceName: item.source,
      url: item.url,
      text: item.summary,
      article: item.summary,
      sections: [],
      publisherId,
      publisherName: publisher.name,
      publisherUsername: publisher.username,
      ...(publisher.avatarUrl ? { avatarUrl: publisher.avatarUrl } : {}),
      ...(item.imageUrl ? {
        imageUrl: item.imageUrl,
        imageAlt: 'Foto dari artikel ' + item.source + ': ' + item.title,
        imageCredit: item.source,
        imageSourceUrl: item.url,
        imageFit: 'cover',
      } : {}),
    };
  })
  .filter(Boolean);
const curatedLearning = (Array.isArray(learningDocument.items) ? learningDocument.items : [])
  .filter(item => !item.generatedFromFeed);
const dynamicLearning = new Map();
for (const item of [...freshLearning, ...(learningDocument.items || []).filter(item => item.generatedFromFeed)]) {
  if (!item?.id || !item?.url || !item?.title) continue;
  const published = Date.parse(item.publishedAt || '');
  if (Number.isFinite(published) && published < Date.now() - 30 * 24 * 60 * 60 * 1000) continue;
  if (!dynamicLearning.has(item.id)) dynamicLearning.set(item.id, item);
}
const learningItems = [...dynamicLearning.values()]
  .sort((a, b) => Date.parse(b.publishedAt || 0) - Date.parse(a.publishedAt || 0))
  .slice(0, 36);
const learningMerged = [...learningItems, ...curatedLearning].slice(0, 100);
const learningSerialized = JSON.stringify({
  ...learningDocument,
  generatedAt: new Date().toISOString(),
  rotationHours: 1,
  publishers: publisherRows,
  items: learningMerged,
}, null, 2) + '\n';
let previousLearning = '';
try { previousLearning = await readFile(learningOutput, 'utf8'); } catch {}
if (previousLearning !== learningSerialized) await writeFile(learningOutput, learningSerialized);
console.log(`Feed berisi ${items.length} artikel; ${successful.length}/${feeds.length} sumber berhasil.`);
console.log(`Feed materi berisi ${learningMerged.length} post (${learningItems.length} artikel sains/pendidikan terbaru).`);
