import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { clock } from './lib/dates.ts';
import { buildQueue } from './lib/scheduler.ts';
import { contentDayOn } from './lib/plan.ts';
import { DAMAGED_KEY } from './lib/state.ts';
import { elapsed } from './lib/timer.ts';
import { ConfirmHost, Dialog, Icon, NotFound, type IconName } from './ui/bits.tsx';
import { AREAS, blockOf, plan } from './ui/data.ts';
import { go, useRoute } from './ui/router.ts';
import { activeCheckpoint, checkpointEnds, currentBlock, deck, getState, isPretend, pickBlock, targetMinutes, toggleTimer, update, useApp, useNow, useSaveProblem, useToday, wasDamaged } from './ui/store.ts';
import { dismissToast, useToast } from './ui/toast.ts';
import { applyUpdate, dismissUpdate, useUpdate } from './ui/update.ts';
import { DayPage, Today } from './views/today.tsx';

const Plan = lazy(() => import('./views/plan.tsx'));
const Weekly = lazy(() => import('./views/weekly.tsx'));
const Course = lazy(() => import('./views/course.tsx'));
const Read = lazy(() => import('./views/read.tsx'));
const Practice = lazy(() => import('./views/practice.tsx'));
const Problem = lazy(() => import('./views/problem.tsx'));
const Checkpoint = lazy(() => import('./views/checkpoint.tsx'));
const Review = lazy(() => import('./views/review.tsx'));
const Errors = lazy(() => import('./views/errors.tsx'));
const Progress = lazy(() => import('./views/progress.tsx'));
const Settings = lazy(() => import('./views/settings.tsx'));

function View({ path }: { path: string[] }) {
  const [a, b] = path;
  if (!a) return <Today />;
  if (a === 'day') return <DayPage n={Number(b)} />;
  if (a === 'plan') return <Plan />;
  if (a === 'weekly' && b) return <Weekly day={Number(b)} />;
  if (a === 'course' && b) return <Course area={b} />;
  if ((a === 'lesson' || a === 'reference') && b) return <Read kind={a} id={b} />;
  if (a === 'practice') return b ? <Problem id={b} /> : <Practice />;
  if (a === 'checkpoint' && b) return <Checkpoint id={b} />;
  if (a === 'review') return <Review />;
  if (a === 'errors') return <Errors />;
  if (a === 'progress') return <Progress />;
  if (a === 'settings') return <Settings />;
  return <NotFound what="page" />;
}

const MAIN: [string, string, IconName][] = [['', 'Today', 'today'], ['plan', 'Plan', 'plan'], ['practice', 'Practice', 'practice'], ['review', 'Review', 'review']];
const REST: [string, string][] = [['errors', 'Error log'], ['progress', 'Progress']];
const COURSES = (['cs61b', 'data8', 'interview', 'ethics', 'logistics'] as const).map((a): [string, string] => [`course/${a}`, AREAS[a]]);

const SHORTCUTS: [string, string][] = [
  ['t', 'Today'], ['p', 'Plan'], ['r', 'Review'], ['Space', 'Start or pause the timer'], ['j  k', 'Next or previous block'], ['?', 'This list'],
  ['Space, then 1 to 4', 'In review: flip, then grade'], ['Esc, then Tab', 'Leave a code box'],
];

const TYPING = 'input, textarea, select, [contenteditable]';
function useShortcuts(help: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented || el.closest?.(TYPING) || document.querySelector('dialog[open]')) return;
      const page = location.hash.replace(/^#\/?/, '').split(/[/?]/)[0];
      if (e.key === '?') help();
      else if (e.key === 't') go('#/');
      else if (e.key === 'p') go('#/plan');
      else if (e.key === 'r') go('#/review');
      else if (e.key === ' ') {
        // Review uses Space to flip. A focused button keeps its own Space.
        if (page === 'review' || el.closest?.('button, summary') || e.repeat) return;
        const id = currentBlock(document.querySelector<HTMLElement>('.block.now')?.dataset.block);
        if (id) toggleTimer(id);
      } else if (e.key === 'j' || e.key === 'k') {
        const all = [...document.querySelectorAll<HTMLElement>('[data-block]')];
        if (!all.length) return;
        const at = all.findIndex((b) => b.contains(document.activeElement)), start = all.findIndex((b) => b.classList.contains('now'));
        const next = at < 0 ? all[Math.max(0, start)] : all[Math.min(all.length - 1, Math.max(0, at + (e.key === 'j' ? 1 : -1)))];
        pickBlock(next.dataset.block!);
        next.focus();
        next.scrollIntoView({ block: 'nearest' });
      } else return;
      e.preventDefault();
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [help]);
}

/** The running block, always in reach. */
function Running() {
  const s = useApp(), now = useNow(!!s.timer), block = s.timer && blockOf(s.timer.block);
  if (!s.timer || !block) return null;
  const left = targetMinutes(block.id) * 60 - elapsed(s, block.id, now);
  return (
    <div className="running">
      <a href="#/"><span className="num">{left >= 0 ? clock(left) : `+${clock(-left)}`}</span><span className="running-title">{block.title}</span></a>
      <button className="icon-btn" onClick={() => toggleTimer(block.id)} aria-label="Pause timer"><Icon name="pause" /></button>
    </div>
  );
}
function CheckpointBar({ here }: { here: string }) {
  const s = useApp(), now = useNow(Object.keys(s.checkpoints).length > 0), cp = activeCheckpoint(s, now);
  if (!cp || here === `checkpoint/${cp.id}`) return null;
  return (
    <div className="bar" role="status"><Icon name="flag" /><span><strong className="num">{clock((checkpointEnds(s.checkpoints[cp.id], cp.minutes) - now) / 1000)}</strong> left in {cp.title}</span>
      <a href={`#/checkpoint/${cp.id}`}>Back to the checkpoint</a></div>
  );
}

function Notices() {
  const problem = useSaveProblem(), update_ = useUpdate();
  const [damaged, setDamaged] = useState(wasDamaged);
  const download = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([localStorage.getItem(DAMAGED_KEY) ?? '']));
    a.download = 'spring-ready-damaged.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  return (
    <>
      {problem && <div className="bar warn" role="alert"><span>{problem === 'full'
        ? "This browser's storage is full, so new progress isn't being saved." : "This browser is blocking storage, so progress won't be saved after you close the tab."}</span>
        <a href="#/settings">Export your progress</a></div>}
      {damaged && <div className="bar warn" role="alert"><span>Your saved progress couldn't be read, so this is a fresh start. A copy of the old data was kept.</span>
        <button className="link" onClick={download}>Download the copy</button><button className="link" onClick={() => setDamaged(false)}>Dismiss</button></div>}
      {update_ && <div className="bar" role="status"><span>Update available.</span>
        <button className="link" onClick={applyUpdate}>Reload now</button><button className="link" onClick={dismissUpdate}>Later</button></div>}
    </>
  );
}

function ToastHost() {
  const t = useToast();
  return (
    <div className="toasts" role="status" aria-live="polite">
      {t && <div className="toast" key={t.id}><span>{t.text}</span>
        {t.action && <button className="link" onClick={() => { const run = t.action!.run; dismissToast(); run(); }}>{t.action.label}</button>}
        <button className="icon-btn" onClick={dismissToast} aria-label="Dismiss"><Icon name="cross" /></button></div>}
    </div>
  );
}

/** One broken view must not take the timer and the rest of the site with it. */
class Guard extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (!this.state.error) return this.props.children;
    return <div className="page"><h1>This page didn't load</h1><p className="lead">Your progress is safe. If you're offline, this part may not have been saved for offline use yet.</p>
      <div className="row"><button className="btn primary" onClick={() => location.reload()}>Reload</button><a className="btn" href="#/settings">Export progress</a></div></div>;
  }
}

export function App() {
  const { path } = useRoute(), here = path.join('/');
  const s = useApp(), today = useToday();
  const [help, setHelp] = useState(false), [more, setMore] = useState(false);
  const [openHelp] = useState(() => () => setHelp(true));
  useShortcuts(openHelp);
  useEffect(() => { if (!getState().firstUse) update((st) => ({ ...st, firstUse: today })); }, [today]);
  useEffect(() => { setMore(false); }, [here]);

  const due = buildQueue(deck, s, today, contentDayOn(plan, s, today)).length;
  const active = (p: string) => p === '' ? here === '' || here.startsWith('day/') : here === p || here.startsWith(p + '/') || (p === 'practice' && here.startsWith('checkpoint/')) || (p === 'plan' && here.startsWith('weekly/'));
  const item = ([p, label]: readonly [string, string, IconName?]) => (
    <a key={p} href={`#/${p}`} aria-current={active(p) ? 'page' : undefined}>{label}{p === 'review' && due > 0 && <span className="count num" aria-label={`, ${due} due`}>{due}</span>}</a>
  );
  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.querySelector<HTMLElement>('main h1')?.focus(); }}>Skip to content</a>
      <aside className="side">
        <a className="brand" href="#/"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><rect x="1" y="4" width="18" height="3" rx="1.5" /><rect x="1" y="9" width="12" height="3" rx="1.5" /><rect x="1" y="14" width="6" height="3" rx="1.5" /></svg>Spring Ready</a>
        <nav aria-label="Main">
          <div>{MAIN.map(item)}{REST.map(item)}</div>
          <div role="group" aria-labelledby="nav-courses"><p id="nav-courses">Courses</p>{COURSES.map(item)}</div>
          <div className="side-end">{item(['settings', 'Settings'])}<button onClick={openHelp}>Shortcuts<kbd>?</kbd></button></div>
        </nav>
        <Running />
      </aside>
      <main id="main">
        <Notices /><CheckpointBar here={here} />
        {isPretend() && <div className="bar"><span>Showing the site as of {today}. Remove <code>?date=</code> from the address and reload to go back.</span></div>}
        <Guard key={here}><Suspense fallback={<div className="page"><div className="skeleton"><i /><i /><i /></div></div>}><View path={path} /></Suspense></Guard>
      </main>
      <div className="phone-bar">
        <Running />
        <nav aria-label="Main, small screen">
          {MAIN.map(([p, label, icon]) => <a key={p} href={`#/${p}`} aria-current={active(p) ? 'page' : undefined}><Icon name={icon} size={20} />{label}{p === 'review' && due > 0 && <span className="count num">{due}</span>}</a>)}
          <button onClick={() => setMore(true)} aria-haspopup="dialog"><Icon name="more" size={20} />More</button>
        </nav>
      </div>
      {more && <Dialog title="More" onClose={() => setMore(false)} className="sheet"><nav aria-label="More" className="more">{[...REST, ...COURSES, ['settings', 'Settings'] as [string, string]].map(item)}</nav>
        <button className="btn" onClick={() => setMore(false)}>Close</button></Dialog>}
      {help && <Dialog title="Shortcuts" onClose={() => setHelp(false)}>
        <dl className="keys">{SHORTCUTS.map(([k, what]) => <div key={k}><dt>{what}</dt><dd>{k.split('  ').map((x) => <kbd key={x}>{x}</kbd>)}</dd></div>)}</dl>
        <div className="row end"><button className="btn" onClick={() => setHelp(false)}>Close</button></div></Dialog>}
      <ConfirmHost /><ToastHost />
    </>
  );
}
