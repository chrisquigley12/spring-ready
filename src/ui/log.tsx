/** Pieces used on more than one page: the error form, checklists, problem status, the block timer. */
import { useId, useState, type FormEvent } from 'react';
import type { ChecklistT, ProblemMetaT } from '../../scripts/schema.ts';
import { lastSolve } from '../lib/answers.ts';
import { clock } from '../lib/dates.ts';
import { errorCard, queueFor } from '../lib/scheduler.ts';
import type { CheckpointRun, ErrorEntry, ProblemLog } from '../lib/state.ts';
import { elapsed } from '../lib/timer.ts';
import { Icon, LinkRow, type IconName } from './bits.tsx';
import { checkpointOf, core, found, linkOf } from './data.ts';
import { checkpointEnds, getToday, newId, targetMinutes, toggleTimer, update, useApp, useNow } from './store.ts';

const PATTERNS = [...new Set(core.problems.map((p) => p.pattern))].sort();

export function ErrorForm({ entry, problem = '', problemId = null, pattern = '', onDone }: {
  entry?: ErrorEntry; problem?: string; problemId?: string | null; pattern?: string; onDone?: () => void;
}) {
  const id = useId(), s = useApp();
  const blank = { problem, mistake: '', rule: '', pattern };
  const [f, set] = useState(entry ? { problem: entry.problem, mistake: entry.mistake, rule: entry.rule, pattern: entry.pattern } : blank);
  const [review, setReview] = useState(entry ? !!s.cards[errorCard(entry.id)] : true);
  const [saved, setSaved] = useState(false);
  const field = (k: keyof typeof f) => ({ id: `${id}-${k}`, value: f[k], onChange: (e: { target: { value: string } }) => { setSaved(false); set({ ...f, [k]: e.target.value }); } });
  const patterns = [...new Set([...s.errors.map((e) => e.pattern).filter(Boolean), ...PATTERNS])];
  function submit(e: FormEvent) {
    e.preventDefault();
    if (!f.mistake.trim() && !f.rule.trim()) return;
    const row: ErrorEntry = { id: entry?.id ?? newId(), date: entry?.date ?? getToday(), problemId: entry?.problemId ?? problemId, ...f };
    update((st) => {
      const cards = { ...st.cards }, key = errorCard(row.id);
      if (review) cards[key] ??= queueFor(undefined, getToday()); else delete cards[key];
      return { ...st, cards, errors: entry ? st.errors.map((x) => x.id === row.id ? row : x) : [row, ...st.errors] };
    });
    if (!entry) set(blank);
    setSaved(true);
    onDone?.();
  }
  return (
    <form className="form" onSubmit={submit}>
      <label htmlFor={`${id}-problem`}>Problem</label><input {...field('problem')} autoComplete="off" />
      <label htmlFor={`${id}-mistake`}>What I got wrong</label><textarea {...field('mistake')} rows={2} />
      <label htmlFor={`${id}-rule`}>The rule to remember</label><textarea {...field('rule')} rows={2} />
      <label htmlFor={`${id}-pattern`}>Pattern</label><input {...field('pattern')} list={`${id}-list`} autoComplete="off" />
      <datalist id={`${id}-list`}>{patterns.map((p) => <option key={p} value={p} />)}</datalist>
      <label className="tick"><input type="checkbox" checked={review} onChange={(e) => setReview(e.target.checked)} /> Add to review</label>
      <div className="row">
        <button className="btn primary" disabled={!f.mistake.trim() && !f.rule.trim()}>{entry ? 'Save changes' : 'Save to error log'}</button>
        {entry && <button type="button" className="btn" onClick={onDone}>Cancel</button>}
        <span role="status" className="muted">{saved ? 'Saved.' : ''}</span>
      </div>
    </form>
  );
}

export function Checklist({ list, level = 2 }: { list: ChecklistT; level?: 2 | 3 }) {
  const s = useApp(), H = `h${level}` as 'h2', G = `h${level + 1}` as 'h3';
  const all = list.groups.flatMap((g) => g.items), done = all.filter((i) => s.checklist[i.id]).length;
  const toggle = (id: string, on: boolean) => update((st) => {
    const { [id]: _, ...rest } = st.checklist;
    return { ...st, checklist: on ? { ...rest, [id]: getToday() } : rest };
  });
  return (
    <section className="section checklist">
      <div className="section-head"><H>{list.title}</H><span className="muted num">{done} of {all.length}</span></div>
      <p className="muted">{list.intro}</p>
      {list.groups.map((g) => (
        <div key={g.title}><G>{g.title}</G>
          <ul className="plain">{g.items.map((i) => (
            <li key={i.id}>
              <label className="tick"><input type="checkbox" checked={!!s.checklist[i.id]} onChange={(e) => toggle(i.id, e.target.checked)} /><span>{i.text}</span></label>
              {i.detail && <p className="detail">{i.detail}</p>}
              {i.links.length > 0 && <ul className="plain links">{found(i.links, linkOf).map((l) => <LinkRow key={l.id} link={l} brief />)}</ul>}
            </li>))}</ul>
        </div>))}
    </section>
  );
}

export type ProblemStatus = 'new' | 'started' | 'alone' | 'hints' | 'read' | 'checkpoint';
export const STATUS: Record<ProblemStatus, { text: string; icon: IconName }> = {
  new: { text: 'Not started', icon: 'ring' }, started: { text: 'In progress', icon: 'half' }, alone: { text: 'Solved alone', icon: 'check' },
  hints: { text: 'Solved with hints', icon: 'check' }, read: { text: 'Read the solution', icon: 'dash' }, checkpoint: { text: 'In a checkpoint', icon: 'lock' },
};
/** Checkpoint problems stay sealed until it is taken. During a short one, so do the problems it leaves out. */
export function sealed(id: string, runs: Record<string, CheckpointRun>): boolean {
  const cp = checkpointOf(id), run = cp && runs[cp.id];
  return !!cp && (!run || (!!run.short && !run.short.problems.includes(id) && Date.now() < checkpointEnds(run, cp.minutes)));
}
export function problemStatus(p: ProblemMetaT, log: ProblemLog | undefined, runs: Record<string, CheckpointRun>): ProblemStatus {
  if (sealed(p.id, runs)) return 'checkpoint';
  const last = lastSolve(log);
  if (last && log!.recorded) return last.outcome;
  return log && (log.attempt || log.answers.some(Boolean) || log.hints || last) ? 'started' : 'new';
}
export const Status = ({ of }: { of: ProblemStatus }) => <span className={`status is-${of}`}><Icon name={STATUS[of].icon} />{STATUS[of].text}</span>;

/** Time left for a block, with start and pause. */
export function BlockTimer({ block, big = false }: { block: string; big?: boolean }) {
  const s = useApp(), on = s.timer?.block === block, now = useNow(on);
  const planned = targetMinutes(block) * 60, spent = elapsed(s, block, now), over = spent - planned;
  const other = s.timer && !on;
  return (
    <div className={`timer ${big ? 'big' : ''} ${on ? 'on' : ''}`}>
      <button className={`btn ${big && !s.blocks[block]?.done ? 'primary' : ''}`} onClick={() => toggleTimer(block)}>
        <Icon name={on ? 'pause' : 'play'} />{on ? 'Pause' : other ? 'Switch to this' : spent > 1 ? 'Resume' : 'Start'}
      </button>
      <span className="num time" role="timer" aria-label={over < 0 ? `${clock(-over)} left` : `${clock(over)} over`}>{over < 0 ? clock(-over) : `+${clock(over)}`}</span>
      <span className="muted">{over < 0 ? 'left' : 'over the plan'}</span>
    </div>
  );
}
