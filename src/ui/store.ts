/** The one place state lives and is saved. */
import { useEffect, useState, useSyncExternalStore } from 'react';
import { addDays, clock, isIso, isoOf, minutesText, type Iso } from '../lib/dates.ts';
import { dayNumber, effectivePlan, minimumOf } from '../lib/plan.ts';
import { problemCard, queueFor } from '../lib/scheduler.ts';
import { blankProblem, KEY, load, migrate, save, type Outcome, type ProblemLog, type SaveProblem, type State } from '../lib/state.ts';
import * as T from '../lib/timer.ts';
import { core, plan, plannedMinutes } from './data.ts';
import { toast } from './toast.ts';

const storage = (() => { try { return window.localStorage; } catch { return null; } })();
const first = load(storage);
let state = first.state;
let problem: SaveProblem = first.blocked ? 'blocked' : null;
export const wasDamaged = first.damaged;

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((f) => f());
const subscribe = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f); }; };

export const getState = () => state;
export function update(fn: (s: State) => State) {
  const next = fn(state);
  if (next === state) return;
  state = next;
  problem = save(storage, state);
  emit();
}
export const useApp = () => useSyncExternalStore(subscribe, getState);
export const useSaveProblem = () => useSyncExternalStore(subscribe, () => problem);
// Another tab saved: take its version, so two tabs never overwrite each other.
addEventListener('storage', (e) => {
  if (e.key !== KEY || !e.newValue) return;
  try { state = migrate(JSON.parse(e.newValue)); emit(); } catch { /* ignore a broken write */ }
});

/* ---------- today ---------- */
/** ?date=YYYY-MM-DD, before or after the #, pretends it is another day. It sticks until a reload without it. */
const asked = () => {
  const d = new URLSearchParams(location.hash.split('?')[1] ?? '').get('date') ?? new URLSearchParams(location.search).get('date');
  return isIso(d) ? d : null;
};
let override = asked();
let today: Iso = override ?? isoOf(new Date());
export const isPretend = () => override !== null;

export const checkpointEnds = (run: { startedAt: number; finishedAt: number | null }, minutes: number) => run.finishedAt ?? run.startedAt + minutes * 60_000;
/** The checkpoint being taken right now, if any. */
export const activeCheckpoint = (s: State, now: number) => plan.days.find((d) => {
  const run = d.checkpoint && s.checkpoints[d.checkpoint.id];
  return run && now < checkpointEnds(run, d.checkpoint!.minutes);
})?.checkpoint;

function refreshDay() {
  override = asked() ?? override;
  const now = new Date(), real = isoOf(now);
  // Working past midnight still belongs to the evening it started in.
  const late = !override && real === addDays(today, 1) && now.getHours() < 4 && (state.timer !== null || !!activeCheckpoint(state, now.getTime()));
  const next = override ?? (late ? today : real);
  if (next !== today) { today = next; emit(); }
}
setInterval(refreshDay, 20_000);
document.addEventListener('visibilitychange', refreshDay);
addEventListener('hashchange', refreshDay);
export const getToday = () => today;
export const useToday = () => useSyncExternalStore(subscribe, getToday);

/** Re-renders on a beat while `on`. */
export function useNow(on: boolean, every = 1000) {
  const [now, set] = useState(Date.now);
  useEffect(() => {
    set(Date.now());
    if (!on) return;
    const t = setInterval(() => set(Date.now()), every);
    return () => clearInterval(t);
  }, [on, every]);
  return now;
}

/**
 * How long the timer runs for a block. On a minimum day that is the block's share of the 45 minutes,
 * up to and including its first open item, since a block can appear twice.
 */
export function targetMinutes(id: string): number {
  const n = dayNumber(plan, today), day = n >= 1 && n <= plan.days.length ? effectivePlan(plan, state, today).days[n - 1] : null;
  if (!day?.content || !state.minimumOn[day.content.day]) return plannedMinutes(id);
  let sum = 0;
  for (const m of minimumOf(plan, state, day.content, day.date)) if (m.block === id) {
    sum += m.minutes;
    if (!state.minimum[m.key]) break;
  }
  return sum || plannedMinutes(id);
}

/* ---------- actions ---------- */
export function toggleTimer(block: string) {
  const now = Date.now();
  if (state.timer?.block !== block) { update((s) => T.start(s, block, now, targetMinutes)); return; }
  const r = T.pause(state, now, targetMinutes);
  update(() => r.state);
  if (r.trimmed) toast(`The timer was left running. Counted the planned ${minutesText(targetMinutes(block))} and left out ${minutesText(r.trimmed / 60)}.`, {
    label: 'Count all of it',
    run: () => update((s) => ({ ...s, blocks: { ...s.blocks, [block]: { ...s.blocks[block], seconds: s.blocks[block].seconds + r.trimmed } } })),
  });
}
export const setBlockDone = (block: string, done: boolean) => update((s) => T.setDone(s, block, done, today, Date.now(), targetMinutes));

/** The block Space acts on: the running one, else the one picked with j/k, else the one the page marks as next, else today's first open block. */
let picked: string | null = null;
export const pickBlock = (id: string | null) => { picked = id; };
export function currentBlock(shown?: string): string | null {
  if (state.timer) return state.timer.block;
  if (picked && !state.blocks[picked]?.done) return picked;
  if (shown) return shown;
  const n = dayNumber(plan, today);
  const day = n >= 1 && n <= plan.days.length ? effectivePlan(plan, state, today).days[n - 1] : null;
  return day?.blocks.find((b) => !state.blocks[b.id]?.done)?.id ?? null;
}

export const patchProblem = (id: string, patch: Partial<ProblemLog>) =>
  update((s) => ({ ...s, problems: { ...s.problems, [id]: { ...(s.problems[id] ?? blankProblem()), ...patch } } }));

/** Records a result once per round. Anything that needed help comes back in review tomorrow. */
export function recordSolve(id: string, outcome: Outcome) {
  update((s) => {
    const log = s.problems[id] ?? blankProblem();
    if (log.recorded) return s;
    const cards = outcome === 'alone' ? s.cards : { ...s.cards, [problemCard(id)]: queueFor(s.cards[problemCard(id)], today) };
    return { ...s, cards, problems: { ...s.problems, [id]: { ...log, recorded: true, stuckAt: null, solves: [...log.solves, { date: today, outcome, seconds: Math.round(log.seconds) }] } } };
  });
}
export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

/* Time left in the tab title, and one gentle notice when the running block reaches its planned time. */
let told = '';
setInterval(() => {
  const base = document.title.replace(/^\(.*?\) /, ''), t = state.timer;
  if (!t) { if (document.title !== base) document.title = base; return; }
  const planned = targetMinutes(t.block) * 60, spent = T.elapsed(state, t.block, Date.now());
  document.title = `(${spent < planned ? clock(planned - spent) : 'time is up'}) ${base}`;
  const key = `${t.block}@${t.startedAt}`;
  // Only when time runs out in front of the reader, not when work resumes in overtime.
  if (spent >= planned && spent - planned < 60 && told !== key) {
    told = key;
    toast(`Time's up for this block (${minutesText(planned / 60)}). Finish the line you're on, then move on.`);
  }
}, 1000);

export const deck = { cards: core.cards, lessons: core.lessons, problems: core.problems };
