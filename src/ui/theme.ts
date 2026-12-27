import type { Theme } from '../lib/state.ts';
/** index.html reads this key before the first paint. */
const KEY = 'spring-ready:theme';
const dark = matchMedia('(prefers-color-scheme: dark)');
let choice: Theme = 'system';
export function applyTheme(t: Theme) {
  choice = t;
  try { localStorage.setItem(KEY, t); } catch { /* it still applies to this visit */ }
  const on = t === 'dark' || (t === 'system' && dark.matches);
  document.documentElement.dataset.theme = on ? 'dark' : 'light';
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', on ? '#111315' : '#ffffff');
}
dark.addEventListener('change', () => applyTheme(choice));
