import { useSyncExternalStore } from 'react';

export interface Route { path: string[]; query: URLSearchParams }
const parse = (hash: string): Route => {
  const [p, q = ''] = hash.replace(/^#\/?/, '').split('?');
  const path = p.split('/').filter(Boolean).map((x) => { try { return decodeURIComponent(x); } catch { return x; } });
  return { path, query: new URLSearchParams(q) };
};
let raw = location.hash, route = parse(raw);
const current = () => { if (location.hash !== raw) { raw = location.hash; route = parse(raw); } return route; };
export const useRoute = () => useSyncExternalStore((f) => { addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, current);
export const go = (hash: string) => { location.hash = hash; };
/** Changes the query without adding history or moving focus. */
export function setQuery(q: Record<string, string>) {
  const { path } = current(), s = new URLSearchParams(Object.entries(q).filter(([, v]) => v)).toString();
  history.replaceState(history.state, '', `#/${path.join('/')}${s ? `?${s}` : ''}`);
  dispatchEvent(new HashChangeEvent('hashchange'));
}

/* Back and forward return to the old scroll position; new pages start at the top. */
let restore = 0, timer = 0;
addEventListener('popstate', (e) => { restore = (e.state as { y?: number } | null)?.y ?? 0; });
addEventListener('scroll', () => {
  clearTimeout(timer);
  const at = location.hash;
  timer = window.setTimeout(() => { if (location.hash === at) history.replaceState({ ...history.state, y: scrollY }, ''); }, 150);
}, { passive: true });
export const takeScroll = () => { const y = restore; restore = 0; return y; };
