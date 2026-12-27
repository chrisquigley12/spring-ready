/** The one place state lives and is saved. */
import { useEffect, useState, useSyncExternalStore } from 'react';
import { addDays, clock, isIso, isoOf, minutesText, type Iso } from '../lib/dates.ts';
import { contentDayOn, dayNumber, effectivePlan, type EffDay } from '../lib/plan.ts';
import { buildQueue, problemCard, queueFor } from '../lib/scheduler.ts';
import { blankProblem, KEY, load, migrate, replaceSaved, save, type CheckpointRun, type Outcome, type ProblemLog, type Replaced, type SaveProblem, type State } from '../lib/state.ts';
import * as T from '../lib/timer.ts';
import { blockOf, core, plan, plannedMinutes } from './data.ts';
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
const stored = () => { try { return storage?.getItem(KEY) ?? null; } catch { return null; } };
/** The saved text this tab last wrote or read. Anything else in storage came from another tab. */
let known = stored();
/** Takes another tab's version first, so a change here is added to it instead of replacing it. */
function sync() {
  const text = stored();
  if (text === null || text === known) return false;
  known = text;
  try { state = migrate(JSON.parse(text)); return true; } catch { return false; /* a broken write: keep ours */ }
}
export function update(fn: (s: State) => State) {
  const changed = sync(), next = fn(state);
  if (next === state) { if (changed) emit(); return; }
  state = next;
  problem = save(storage, state);
  if (!problem) known = stored();
  emit();
}
/** Replaces everything (import, undo, reset), or changes nothing and says why. */
export function replaceState(next: State): Replaced {
  sync();
  const r = replaceSaved(storage, next, state, today);
  known = stored();
  if (r.ok) { state = next; problem = null; }
  emit();
  return r;
}
export const useApp = () => useSyncExternalStore(subscribe, getState);
export const useSaveProblem = () => useSyncExternalStore(subscribe, () => problem);
// Another tab saved: show its version right away.
addEventListener('storage', (e) => { if (e.key === KEY && sync()) emit(); });

/* ---------- today ---------- */
/** ?date=YYYY-MM-DD, before or after the #, pretends it is another day. It sticks until a reload without it. */
const asked = () => {
  const d = new URLSearchParams(location.hash.split('?')[1] ?? '').get('date') ?? new URLSearchParams(location.search).get('date');
  return isIso(d) ? d : null;
};
let override = asked();
let today: Iso = override ?? isoOf(new Date());
export const isPretend = () => override !== null;

/** `minutes` is the full length. A run on a minimum day has its own. */
export const checkpointEnds = (run: CheckpointRun, minutes: number) => run.finishedAt ?? run.startedAt + (run.short?.minutes ?? minutes) * 60_000;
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

/** Today as planned, or null outside the 24 days. */
export function todayPlan(): EffDay | null {
  const n = dayNumber(plan, today);
  return n >= 1 && n <= plan.days.length ? effectivePlan(plan, state, today).days[n - 1] : null;
}
/** Today's minimum item for this checkpoint, when today is set to the minimum version. */
export function shortCheckpoint(id: string) {
  const day = todayPlan(), block = plan.days.find((d) => d.checkpoint?.id === id)?.blocks.find((b) => b.action === 'checkpoint')?.id;
  const item = day?.content && state.minimumOn[day.content.day] ? day.minimum.find((m) => m.block === block && m.problems.length) : undefined;
  return item ? { key: item.key, problems: item.problems, minutes: item.minutes } : null;
}
/** Switches a day between full and minimum. A checkpoint being taken today changes with it, answers and all. */
export function setMinimumDay(day: number, on: boolean) {
  update((s) => ({ ...s, minimumOn: { ...s.minimumOn, [day]: on } }));
  const now = Date.now(), cp = activeCheckpoint(state, now), run = cp && state.checkpoints[cp.id];
  if (!cp || !run || on === !!run.short || todayPlan()?.content?.day !== day) return;
  const part = on ? shortCheckpoint(cp.id) : null;
  if (on && !part) return;
  // The short version's own time starts at the switch, and never runs past the full checkpoint.
  const short = part && { problems: part.problems, minutes: Math.min(cp.minutes, Math.ceil((now - run.startedAt) / 60_000) + part.minutes) };
  update((s) => ({ ...s, checkpoints: { ...s.checkpoints, [cp.id]: { ...run, short } } }));
  const left = minutesText(Math.ceil((checkpointEnds({ ...run, short }, cp.minutes) - now) / 60_000));
  toast(short ? `Your checkpoint is now the short version: only ${short.problems.length === 1 ? '1 problem counts' : `${short.problems.length} problems count`}, ${left} left. Your answers are kept.` : `Your checkpoint is the full one again, ${left} left.`);
}
/** A block's title as today has it: a second pass keeps the id but not the work, and a short checkpoint isn't the full one. */
export function titleToday(id: string): string {
  const day = todayPlan(), block = day?.blocks.find((b) => b.id === id) ?? blockOf(id), title = block?.title ?? '';
  const cp = plan.days.find((d) => d.checkpoint && d.blocks.some((b) => b.id === id && b.action === 'checkpoint'))?.checkpoint;
  const run = cp && state.checkpoints[cp.id];
  return cp && (run ? run.short : shortCheckpoint(cp.id)) ? `${title.replace(/ \(\d+ minutes\)$/, '')}, short version` : title;
}
/** Cards due now. New cards wait until the lesson they come from has had its day. */
export const queueOn = (s: State, date: Iso) => buildQueue(deck, s, date, contentDayOn(plan, s, date), effectivePlan(plan, s, date).lessonsAhead);

/**
 * How long the timer runs for a block. On a minimum day that is the block's share of the 45 minutes,
 * up to and including its first open item, since a block can appear twice.
 */
export function targetMinutes(id: string): number {
  const now = Date.now(), cp = activeCheckpoint(state, now);
  if (cp && plan.days.some((d) => d.checkpoint === cp && d.blocks.some((b) => b.id === id && b.action === 'checkpoint'))) return state.checkpoints[cp.id].short?.minutes ?? cp.minutes;
  const day = todayPlan();
  if (!day?.content || !state.minimumOn[day.content.day]) return plannedMinutes(id);
  let sum = 0;
  for (const m of day.minimum) if (m.block === id) {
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
  return todayPlan()?.blocks.find((b) => !state.blocks[b.id]?.done)?.id ?? null;
}

/** Changes one answer and leaves the others as they are, so two open tabs can both be typed in. */
export const setAnswer = (id: string, i: number, v: string) => update((s) => {
  const log = s.problems[id] ?? blankProblem(), answers = [...log.answers];
  while (answers.length <= i) answers.push('');
  answers[i] = v;
  return { ...s, problems: { ...s.problems, [id]: { ...log, answers } } };
});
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
