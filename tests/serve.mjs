/** Serves dist/ the way GitHub Pages does: under /spring-ready/, gzipped, briefly cached. Usage: node tests/serve.mjs [port] [dir] */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { gzipSync } from 'node:zlib';

const port = Number(process.argv[2] ?? 4173), dir = process.argv[3] ?? 'dist', base = '/spring-ready/';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.zip': 'application/zip', '.py': 'text/plain' };
const cache = new Map();

createServer(async (req, res) => {
  let path = '';
  try { path = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { /* 404 below */ }
  if (!path.startsWith(base)) { res.writeHead(path === '/spring-ready' ? 301 : 404, { location: base }); res.end(); return; }
  const file = normalize(path.slice(base.length) || 'index.html');
  try {
    if (file.startsWith('..')) throw new Error('outside');
    let hit = cache.get(file);
    if (!hit) {
      const raw = await readFile(join(dir, file)), type = TYPES[extname(file)] ?? 'application/octet-stream', zip = /text|json|javascript|svg/.test(type);
      hit = { body: zip ? gzipSync(raw) : raw, head: { 'content-type': type, 'cache-control': 'max-age=600', ...(zip ? { 'content-encoding': 'gzip' } : {}) } };
      cache.set(file, hit);
    }
    res.writeHead(200, hit.head); res.end(hit.body);
  } catch { res.writeHead(404, { 'content-type': 'text/plain' }); res.end('Not found'); }
}).listen(port, () => console.log(`http://localhost:${port}${base}`));
