/**
 * Opens every URL in content/links/. Fails on links that are gone (404, 410, dead host).
 * Sites that refuse scripts (403, 429, timeouts) are listed for a check in a real browser.
 * Usage: npm run links
 */
import { readFileSync, readdirSync } from 'node:fs';

type Link = { id: string; url: string; checkMethod: string };
const links: Link[] = readdirSync('content/links').filter((f) => f.endsWith('.json'))
  .flatMap((f) => JSON.parse(readFileSync(`content/links/${f}`, 'utf8')));

const headers = { 'user-agent': 'Mozilla/5.0 (compatible; link-check)', accept: 'text/html,application/pdf,*/*' };
async function status(url: string): Promise<number | string> {
  let last: number | string = 'no answer';
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const r = await fetch(url, { headers, redirect: 'follow', signal: AbortSignal.timeout(12_000) });
      await r.body?.cancel();
      if (r.ok) return r.status;
      last = r.status;
      if (r.status === 404 || r.status === 410) return last;
    } catch (e) {
      const cause = (e as { cause?: { code?: string } }).cause?.code;
      last = cause ?? (e as Error).name;
    }
  }
  return last;
}

const dead: string[] = [], unsure: string[] = [];
const queue = [...links];
await Promise.all(Array.from({ length: 16 }, async () => {
  for (let l = queue.shift(); l; l = queue.shift()) {
    const s = await status(l.url);
    if (typeof s === 'number' && s < 400) continue;
    const line = `${s}  ${l.id}  ${l.url}`;
    if (s === 404 || s === 410 || s === 'ENOTFOUND') dead.push(line);
    else unsure.push(line + (l.checkMethod === 'browser' ? '  (last checked in a browser)' : ''));
  }
}));
if (unsure.length) console.log(`Could not confirm by script, check in a browser:\n${unsure.sort().join('\n')}\n`);
if (dead.length) console.error(`Dead links:\n${dead.sort().join('\n')}\n`);
console.log(`${links.length} links: ${links.length - dead.length - unsure.length} fine, ${unsure.length} unconfirmed, ${dead.length} dead`);
process.exit(dead.length ? 1 : 0);
