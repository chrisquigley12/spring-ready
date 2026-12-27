import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app.tsx';
import { getState } from './ui/store.ts';
import { applyTheme } from './ui/theme.ts';
import { watchForUpdates } from './ui/update.ts';
import './styles.css';

applyTheme(getState().theme);
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
// After the page has settled, so caching for offline use doesn't slow the first view.
if (document.readyState === 'complete') watchForUpdates(); else addEventListener('load', () => watchForUpdates());
