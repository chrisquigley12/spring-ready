import { useSyncExternalStore } from 'react';

/** Registers the service worker. A new version waits until the reader asks for it, in this tab only. */
let waiting: ServiceWorker | null = null;
const listeners = new Set<() => void>();
const offer = (w: ServiceWorker | null) => { waiting = w; listeners.forEach((f) => f()); };
export const useUpdate = () => useSyncExternalStore((f) => { listeners.add(f); return () => { listeners.delete(f); }; }, () => waiting);
export const dismissUpdate = () => offer(null);
export function applyUpdate() {
  navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true });
  waiting?.postMessage({ type: 'SKIP_WAITING' });
}
export function watchForUpdates() {
  if (!('serviceWorker' in navigator) || !import.meta.env.PROD) return;
  navigator.serviceWorker.register(new URL('sw.js', document.baseURI)).then((reg?: ServiceWorkerRegistration) => {
    if (!reg) return;
    if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting);
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      w?.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) offer(w); });
    });
    // The site may stay open for days. Look for a new version when it comes back into view, at most hourly.
    let last = Date.now();
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && Date.now() - last > 3_600_000) { last = Date.now(); reg.update().catch(() => {}); }
    });
  }, () => { /* private windows may refuse; the site still works online */ });
}
