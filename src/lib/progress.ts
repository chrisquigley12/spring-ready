import type { BlockT, PlanT, ProblemMetaT } from '../../scripts/schema.ts';
import { daysBetween, type Iso } from './dates.ts';
import { dayNumber, effectivePlan, scoreCheckpoint, type CheckpointResult } from './plan.ts';
import type { State } from './state.ts';

export type AreaKey = BlockT['area'];
export interface AreaHours { area: AreaKey; planned: number; plannedSoFar: number; done: number; timed: number }

/** Minutes finished as part of a minimum day, per block, at the length each item had on its day. */
export function minimumMinutes(plan: PlanT, state: State, today: Iso): Map<string, number> {
  const out = new Map<string, number>(), shown = new Map<string, { block: string; minutes: number }>();
  for (const d of effectivePlan(plan, state, today).days) for (const m of d.minimum) if (state.minimum[m.key] === d.date) shown.set(m.key, m);
  for (const key of Object.keys(state.minimum)) {
    const [a, b] = [key.slice(0, key.indexOf(':')), key.slice(key.indexOf(':') + 1)];
    const m = shown.get(key) ?? (a === 'block' ? { block: b, minutes: 35 } : plan.days[Number(a) - 1]?.minimum[Number(b)]);
    if (m) out.set(m.block, (out.get(m.block) ?? 0) + m.minutes);
  }
  return out;
}

/** Minutes per area. `done` counts finished blocks and minimum items at their planned length, or the timer if it ran longer. */
export function hoursByArea(plan: PlanT, state: State, today: Iso): AreaHours[] {
  const rows = new Map<AreaKey, AreaHours>();
  const row = (area: AreaKey) => { let r = rows.get(area); if (!r) rows.set(area, r = { area, planned: 0, plannedSoFar: 0, done: 0, timed: 0 }); return r; };
  const upTo = dayNumber(plan, today);
  for (const d of effectivePlan(plan, state, today).days) for (const b of d.content?.blocks ?? []) {
    const r = row(b.area);
    r.planned += b.minutes;
    if (d.day <= upTo) r.plannedSoFar += b.minutes;
  }
  const blocks = new Map(plan.days.flatMap((d) => [...d.blocks, ...(d.reteach?.blocks ?? []).map((b) => ({ ...b, id: `${b.id}-again` }))]).map((b) => [b.id, b]));
  const small = minimumMinutes(plan, state, today);
  for (const id of new Set([...Object.keys(state.blocks), ...small.keys()])) {
    const b = blocks.get(id), log = state.blocks[id];
    if (!b) continue;
    const timed = (log?.seconds ?? 0) / 60;
    row(b.area).timed += timed;
    row(b.area).done += Math.max(timed, log?.done ? b.minutes : small.get(id) ?? 0);
  }
  return [...rows.values()];
}

export interface SolveCounts { alone: number; hints: number; read: number; total: number }
/** First result per problem, so solving something again later doesn't hide that it needed help. */
export function solveCounts(problems: ProblemMetaT[], state: State): SolveCounts {
  const c = { alone: 0, hints: 0, read: 0, total: 0 };
  for (const p of problems) {
    const first = state.problems[p.id]?.solves[0];
    if (first) { c[first.outcome]++; c.total++; }
  }
  return c;
}
/** Problems solved (not just read), on top of the reader's own starting number. */
export const neetcodeCount = (problems: ProblemMetaT[], state: State) => (state.neetcodeStart ?? 0) +
  problems.filter((p) => p.neetcode && state.problems[p.id]?.solves.some((s) => s.outcome !== 'read')).length;
export const applicationsSent = (state: State) => Object.values(state.checkins).reduce((n, c) => n + c.applications, 0);
export const checkpointResults = (plan: PlanT, state: State): CheckpointResult[] =>
  plan.days.map((d) => scoreCheckpoint(d, state)).filter((r) => r !== null);

export type Level = 'not-started' | 'on-track' | 'slightly-behind' | 'behind';
export interface Verdict { level: Level; reason: string; /** Essential minutes from past days not done. */ behind: number; cuts: { block: BlockT; day: number }[] }

/** Up to two hours of essential work outstanding is "slightly behind". More, or work with no room left, is "behind". */
export const SLIGHT = 120;
export function verdict(plan: PlanT, state: State, today: Iso): Verdict {
  const eff = effectivePlan(plan, state, today);
  const n = dayNumber(plan, today);
  const carried = eff.moves.filter((m) => eff.days[m.from - 1].date < today);
  const lost = eff.drops.filter((d) => d.kind === 'no-room' || (d.kind === 'minimum' && d.block.priority === 1));
  const minutes = (xs: { block: BlockT }[]) => xs.reduce((s, x) => s + x.block.minutes, 0);
  // Minimum items count for what they are. A block with one ticked is still open, so it never drops to nothing.
  const small = minimumMinutes(plan, state, today);
  const open = (xs: { block: BlockT }[]) => xs.reduce((s, x) => s + Math.max(5, x.block.minutes - (small.get(x.block.id) ?? 0)), 0);
  // Later work pushed off the end is reported below, but only work already missed counts as time behind.
  const behind = open(carried) + open(lost.filter((d) => eff.days[d.day - 1].date < today));
  const weak = checkpointResults(plan, state).filter((r) => r.weak && state.checkpoints[r.id].date < today).at(-1);

  const cuts: Verdict['cuts'] = [];
  if (behind > 0) {
    const spare = eff.days.filter((d) => d.date >= today).flatMap((d) => d.blocks
      .filter((b) => b.priority > 1 && b.area !== 'review' && !state.blocks[b.id]?.done).map((block) => ({ block, day: d.day })));
    spare.sort((a, b) => b.block.priority - a.block.priority || a.day - b.day);
    for (const c of spare) { if (minutes(cuts) >= behind || cuts.length === 5) break; cuts.push(c); }
  }
  if (n <= 1 && behind === 0) return { level: n < 1 ? 'not-started' : 'on-track', behind, cuts, reason: n < 1 ? `The plan starts in ${daysBetween(today, plan.start)} days.` : 'Day 1. Nothing is overdue.' };
  const h = (m: number) => m >= 60 ? `${Math.round(m / 6) / 10} hours` : `${m} minutes`;
  if (behind === 0) {
    if (weak) return { level: 'slightly-behind', behind, cuts, reason: `All essential blocks so far are done, but ${weak.title} came in at ${weak.points} of ${weak.of} points (${weak.pass} needed).` };
    return { level: 'on-track', behind, cuts, reason: n > plan.days.length ? 'Every essential block is done.' : 'Every essential block up to yesterday is done.' };
  }
  const noRoom = lost.filter((d) => d.kind === 'no-room').length;
  const parts = [`${h(behind)} of essential work from past days isn't done.`];
  if (lost.some((d) => d.kind === 'minimum')) parts.push('That includes what your minimum days left out.');
  if (carried.length) parts.push(`${carried.length === 1 ? 'One block has' : `${carried.length} blocks have`} been moved to a later day.`);
  if (noRoom) parts.push(`${noRoom === 1 ? 'One essential block no longer fits' : `${noRoom} essential blocks no longer fit`} before classes start.`);
  return { level: behind > SLIGHT || noRoom ? 'behind' : 'slightly-behind', behind, cuts, reason: parts.join(' ') };
}

export const needsBackup = (state: State, today: Iso) => {
  const since = state.lastExport ?? state.firstUse;
  return !!since && daysBetween(since, today) > 7 && Object.keys(state.blocks).length > 0;
};
/** Error-log entries per pattern, most common first. */
export function patternCounts(errors: State['errors']): [string, number][] {
  const m = new Map<string, number>();
  for (const e of errors) { const k = e.pattern.trim().toLowerCase() || 'untagged'; m.set(k, (m.get(k) ?? 0) + 1); }
  return [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}
