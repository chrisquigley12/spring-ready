import { memo, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import type { LinkT } from '../../scripts/schema.ts';
import { dateWithYear } from '../lib/dates.ts';
import { takeScroll } from './router.ts';

const PATHS = {
  check: 'M3.5 8.5l3 3 6-7', play: 'M5 3.5v9l7-4.5z', pause: 'M5.5 3.5v9M10.5 3.5v9', out: 'M6 3.5h6.5V10M12.5 3.5L4 12',
  down: 'M4 6l4 4 4-4', plus: 'M8 3.5v9M3.5 8h9', flag: 'M4 14V2.5h8L10 5.5l2 3H4', lock: 'M4 7.5h8v6H4zM5.5 7.5V5a2.5 2.5 0 015 0v2.5',
  dash: 'M4 8h8', cross: 'M4.5 4.5l7 7M11.5 4.5l-7 7', half: 'M8 2.5a5.5 5.5 0 100 11zM8 2.5a5.5 5.5 0 010 11', ring: 'M8 2.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11z',
  file: 'M4 2.5h5l3 3v8H4zM9 2.5v3h3', stop: 'M4.5 4.5h7v7h-7z', next: 'M6 4l4 4-4 4', prev: 'M10 4L6 8l4 4', load: 'M8 2.5v7.5M5 7.5l3 3 3-3M3 13.5h10',
  today: 'M8 2.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM8 5v3l2 1.5', plan: 'M2.5 4h11v9.5h-11zM2.5 7h11M5.5 2.5V5M10.5 2.5V5', practice: 'M5.5 4.5L2 8l3.5 3.5M10.5 4.5L14 8l-3.5 3.5',
  review: 'M2.5 5.5h9v8h-9zM5 5.5v-3h8.5v8h-2', more: 'M3.5 8h.01M8 8h.01M12.5 8h.01',
} as const;
export type IconName = keyof typeof PATHS;
export const Icon = ({ name, size = 16 }: { name: IconName; size?: number }) => (
  <svg className={`icon icon-${name}`} width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d={PATHS[name]} /></svg>
);

let visited = false;
/** Every view renders this: it sets the tab title, moves focus to the heading and restores scroll. */
export function Page({ title, above, lead, side, children, className = '' }: {
  title: string; above?: ReactNode; lead?: ReactNode; side?: ReactNode; children?: ReactNode; className?: string;
}) {
  const h = useRef<HTMLHeadingElement>(null);
  useEffect(() => { document.title = title === 'Spring Ready' ? title : `${title} · Spring Ready`; }, [title]);
  useEffect(() => {
    if (visited) { h.current?.focus({ preventScroll: true }); scrollTo(0, takeScroll()); }
    visited = true;
  }, []);
  return (
    <div className={`page ${className}`}>
      <header className="page-head">
        <div>
          {above && <p className="above">{above}</p>}
          <h1 ref={h} tabIndex={-1}>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
        </div>
        {side}
      </header>
      {children}
    </div>
  );
}

/** Build-time HTML from our own content files. Tables and code get their own horizontal scroll. */
export const Html = memo(({ html, className = '' }: { html: string; className?: string }) =>
  <div className={`prose ${className}`} dangerouslySetInnerHTML={{ __html: html }} />);

export const Out = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer">{children}<Icon name="out" size={12} /><span className="sr"> (opens in a new tab)</span></a>
);

const isPast = (term: string) => /^(spring|summer|fall) \d{4}$/i.test(term) && term !== 'Spring 2027';
export const termLabel = (l: LinkT) => !l.term ? null : isPast(l.term) ? `${l.term}. Re-check on the Spring 2027 site.` : l.term;
export function LinkRow({ link, brief = false }: { link: LinkT; brief?: boolean }) {
  const term = termLabel(link);
  return (
    <li className="link-row">
      <Out href={link.url}>{link.title}</Out>
      {(term || !brief) && <small>{term}{term && !brief && ' '}{!brief && `Checked ${dateWithYear(link.checkedOn)}.`}</small>}
      {!brief && link.note && !/^From .* Re-check/.test(link.note) && <small>{link.note}</small>}
    </li>
  );
}

export function Loading({ status, what, retry }: { status: string; what: string; retry: () => void }) {
  if (status === 'loading') return <div className="skeleton" aria-busy="true"><span className="sr">Loading</span><i /><i /><i /></div>;
  return (
    <div className="empty" role="status">
      <p>This {what} couldn't be loaded. You may be offline, or it hasn't been written yet.</p>
      <button className="btn" onClick={retry}>Try again</button>
    </div>
  );
}
export const NotFound = ({ what }: { what: string }) => (
  <Page title="Nothing here" lead={`There is no ${what} at this address.`}><p><a href="#/">Go to today</a></p></Page>
);

/** Native modal dialog: traps focus, closes on Escape, and returns focus to where it was. */
export function Dialog({ title, onClose, children, className = '' }: { title: string; onClose: () => void; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const d = ref.current!, opener = document.activeElement as HTMLElement | null, home = opener?.closest<HTMLElement>('section, article, main');
    if (!d.open) d.showModal();
    return () => {
      d.close();
      if (!opener || opener === document.body) return;
      if (opener.isConnected) opener.focus({ preventScroll: true });
      // The action may disable or replace the button that opened this. Then stay in the same part of the page.
      requestAnimationFrame(() => {
        if (document.activeElement !== document.body && document.activeElement?.isConnected && !(document.activeElement as HTMLButtonElement).disabled) return;
        if (opener.isConnected && !(opener as HTMLButtonElement).disabled) opener.focus({ preventScroll: true });
        else if (home?.isConnected) { home.tabIndex = -1; home.focus({ preventScroll: true }); }
      });
    };
  }, []);
  return (
    <dialog ref={ref} className={className} aria-labelledby="dialog-title" onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}>
      <div className="dialog-body"><h2 id="dialog-title">{title}</h2>{children}</div>
    </dialog>
  );
}

interface Ask { title: string; body: string; action: string; danger?: boolean; answer: (yes: boolean) => void }
let ask: Ask | null = null;
const askers = new Set<() => void>();
const setAsk = (a: Ask | null) => { ask = a; askers.forEach((f) => f()); };
export const confirm = (q: Omit<Ask, 'answer'>) => new Promise<boolean>((done) => setAsk({ ...q, answer: (y) => { setAsk(null); done(y); } }));
export function ConfirmHost() {
  const q = useSyncExternalStore((f) => { askers.add(f); return () => { askers.delete(f); }; }, () => ask);
  if (!q) return null;
  return (
    <Dialog title={q.title} onClose={() => q.answer(false)}>
      <p>{q.body}</p>
      <div className="row end">
        <button className="btn" onClick={() => q.answer(false)}>Cancel</button>
        <button className={`btn ${q.danger ? 'danger' : 'primary'}`} onClick={() => q.answer(true)}>{q.action}</button>
      </div>
    </Dialog>
  );
}

export function useCopied() {
  const [on, set] = useState(false);
  return [on, (text: string) => { navigator.clipboard?.writeText(text).then(() => { set(true); setTimeout(() => set(false), 1500); }, () => {}); }] as const;
}
