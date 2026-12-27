/**
 * Works out what each day really holds, from the written plan and what has been done.
 * Everything is recomputed from dated records, so the same inputs always give the same day,
 * and "as seen on day N" can be replayed by passing that day's date.
 */
import type { BlockT, DayT, PlanT } from '../../scripts/schema.ts';
import { addDays, daysBetween, type Iso } from './dates.ts';
import type { State } from './state.ts';

export const FULL_DAY = 180;

/** A block as scheduled. `from` is the calendar day it was moved from. */
export interface Planned extends BlockT { from?: number }
export interface Move { block: BlockT; from: number; to: number; replaced: BlockT[]; reason: string }
export type DropKind = 'missed' | 'minimum' | 'no-room' | 'late-start' | 'replaced';
export interface Drop { block: BlockT; day: number; kind: DropKind; reason: string }
export interface CheckpointResult { id: string; title: string; day: number; points: number; of: number; pass: number; weak: boolean; declined: boolean }
export interface EffDay {
  /** Calendar day, 1 to 24. */
  day: number; date: Iso;
  /** The written day whose work is done on this date. Null before a late start. */
  content: DayT | null;
  theme: string; why: string; blocks: Planned[];
  weeklyReview: boolean;
  /** Set when a weak checkpoint changed this day, or would have if the reader hadn't declined. */
  reteach: CheckpointResult | null;
}
export interface EffPlan { days: EffDay[]; moves: Move[]; drops: Drop[]; /** Days lost to a late start. */ offset: number }

const isDeckBlock = (b: BlockT) => b.area === 'review' || b.action === 'review' || b.action === 'checkin' || b.action === 'weekly';
const sum = (bs: BlockT[]) => bs.reduce((n, b) => n + b.minutes, 0);

export const offsetOn = (plan: PlanT, state: State, today: Iso) =>
  state.startFrom && state.startFrom <= today ? Math.min(plan.days.length - 1, Math.max(0, daysBetween(plan.start, state.startFrom))) : 0;

/** Calendar day number for a date. Below 1 before the plan, above 24 after it. */
export const dayNumber = (plan: PlanT, today: Iso) => daysBetween(plan.start, today) + 1;
/** Which written day the reader is on. Decides which cards and lessons are in play. */
export const contentDayOn = (plan: PlanT, state: State, today: Iso) =>
  Math.max(0, Math.min(plan.days.length, dayNumber(plan, today)) - offsetOn(plan, state, today));

export interface MinimumItem { key: string; block: string; minutes: number; do: string; problems: string[] }
/** The 45-minute version. Until setup is done, every day's minimum is Day 1's: nothing else can start without it. */
export function minimumOf(plan: PlanT, state: State, d: DayT, date: Iso): MinimumItem[] {
  const one = plan.days[0], setup = state.blocks[one.blocks[0].id]?.done, needsSetup = d.day > 1 && (!setup || setup >= date);
  const review = d.blocks.find((b) => b.area === 'review')?.id;
  return (needsSetup ? one : d).minimum.map((m, i) => ({
    ...m, key: `${d.day}:${i}`, block: needsSetup && review && one.blocks.find((b) => b.id === m.block)?.area === 'review' ? review : m.block,
  }));
}
/** The date the minimum version was finished, or null. A finished block also covers its minimum part. */
export function minimumDoneOn(plan: PlanT, state: State, d: DayT, date: Iso): Iso | null {
  let last: Iso = '';
  for (const m of minimumOf(plan, state, d, date)) {
    const when = state.minimum[m.key] ?? state.blocks[m.block]?.done;
    if (!when) return null;
    if (when > last) last = when;
  }
  return last;
}

export function scoreCheckpoint(d: DayT, state: State): CheckpointResult | null {
  const cp = d.checkpoint, run = cp && state.checkpoints[cp.id];
  if (!cp || !run) return null;
  let points = 0;
  for (const id of cp.problems) {
    const first = state.problems[id]?.solves.find((s) => s.date === run.date);
    points += first?.outcome === 'alone' ? 1 : first?.outcome === 'hints' ? 0.5 : 0;
  }
  return { id: cp.id, title: cp.title, day: d.day, points, of: cp.problems.length, pass: cp.passPoints, weak: points < cp.passPoints, declined: run.declined };
}

interface Unit {
  blocks: BlockT[]; from: number;
  /** Position in the written plan. Moved work keeps this order. */
  order: number;
  why: string; after: Iso;
  /** May push one essential block to a later day: checkpoints, and Day 1's setup, which all Java depends on. */
  force: boolean;
}

/**
 * Smallest set of a day's blocks to give up for `need` minutes: priority 3 first, then 2.
 * With `force`, one priority 1 block may go too (it is then moved on itself, never lost).
 */
function makeRoom(day: EffDay, need: number, free: (b: Planned) => boolean, force: boolean): Planned[] | null {
  const spare = FULL_DAY - sum(day.blocks);
  const open = day.blocks.filter((b) => b.from === undefined && !isDeckBlock(b) && b.action !== 'checkpoint' && free(b));
  const pick = (order: Planned[]) => {
    const out: Planned[] = [];
    for (const b of order) { if (spare + sum(out) >= need) break; out.push(b); }
    if (spare + sum(out) < need) return null;
    // Taking a big block may have made an earlier small one unnecessary. Keep what can be kept.
    for (const b of [...out]) if (spare + sum(out) - b.minutes >= need) out.splice(out.indexOf(b), 1);
    return out;
  };
  const extras = [...open.filter((b) => b.priority === 3), ...open.filter((b) => b.priority === 2)];
  const easy = pick(extras);
  if (easy || !force) return easy;
  // Later blocks build on earlier ones, so the last essential block gives way first.
  for (const b of open.filter((x) => x.priority === 1).reverse()) { const out = pick([...extras, b]); if (out) return out; }
  return null;
}

export function effectivePlan(plan: PlanT, state: State, today: Iso): EffPlan {
  const offset = offsetOn(plan, state, today);
  const total = plan.days.length;
  const order = new Map(plan.days.flatMap((d) => d.blocks).map((b, i) => [b.id, i]));
  const doneBefore = (id: string) => { const d = state.blocks[id]?.done; return !!d && d < today; };
  const moves: Move[] = [], drops: Drop[] = [], units: Unit[] = [];

  const days: EffDay[] = plan.days.map((_, i) => {
    const date = addDays(plan.start, i);
    const content = i >= offset ? plan.days[i - offset] : null;
    return {
      day: i + 1, date, content, theme: content?.theme ?? 'Before you started', why: content?.why ?? '',
      blocks: content ? [...content.blocks] : [], weeklyReview: !!content?.blocks.some((b) => b.action === 'weekly'), reteach: null,
    };
  });
  for (const d of plan.days.slice(total - offset)) for (const block of d.blocks) if (!isDeckBlock(block))
    drops.push({ block, day: d.day, kind: 'late-start', reason: `You started ${offset === 1 ? 'a day' : `${offset} days`} in, so the plan's last ${offset === 1 ? 'day' : `${offset} days`} no longer fit.` });

  // A weak checkpoint swaps in the next day's second-pass version.
  for (const day of days) {
    const re = day.content?.reteach, before = day.content && plan.days[day.content.day - 2];
    const result = re && before ? scoreCheckpoint(before, state) : null;
    if (!re || !before?.checkpoint || !result?.weak) continue;
    const taken = state.checkpoints[before.checkpoint.id].date;
    if (taken >= today && taken >= day.date) continue; // still being taken
    if (taken < day.date) {
      day.reteach = result;
      if (result.declined) continue;
      day.theme = re.theme;
      day.blocks = day.blocks.map((b) => re.blocks.find((r) => r.id === b.id) ?? b);
    } else if (!result.declined) {
      // Taken late, after the second-pass day had begun: schedule the second pass as its own work.
      for (const b of re.blocks) {
        const block = { ...b, id: `${b.id}-again`, title: b.title, priority: 1 };
        if (!doneBefore(block.id)) units.push({ blocks: [block], from: day.day, order: order.get(b.id) ?? 0, why: `${result.title} was taken late and showed gaps.`, after: taken, force: false });
      }
    }
  }

  // Past days: carry the essential work forward, let the rest go.
  for (const day of days) {
    if (day.date >= today || !day.content) continue;
    const min = minimumDoneOn(plan, state, day.content, day.date);
    const byMinimum = !!state.minimumOn[day.content.day] && !!min && min < today;
    // Review, check-in and weekly blocks never carry over: every day has its own.
    const open = day.blocks.filter((b) => !isDeckBlock(b) && !doneBefore(b.id));
    const cp = open.filter((b) => b.action === 'checkpoint');
    if (cp.length && !byMinimum) units.push({ blocks: cp, from: day.day, order: order.get(cp[0].id) ?? 0, why: '', after: '', force: true });
    for (const block of open) {
      if (byMinimum) drops.push({ block, day: day.day, kind: 'minimum', reason: `Day ${day.day} was a minimum day, so the rest was let go.` });
      else if (cp.includes(block)) continue;
      else if (block.priority === 1) units.push({ blocks: [block], from: day.day, order: order.get(block.id) ?? 0, why: '', after: '', force: day.content.day === 1 });
      else drops.push({ block, day: day.day, kind: 'missed', reason: `Not done on Day ${day.day}. Lower priority, so it isn't carried over.` });
    }
  }

  let floor: Iso = today;
  while (units.length) {
    units.sort((a, b) => a.order - b.order);
    const u = units.shift()!;
    const need = sum(u.blocks);
    const place = (() => {
      for (const day of days) {
        if (day.date < floor || day.date <= u.after || !day.content) continue;
        const out = makeRoom(day, need, (b) => !doneBefore(b.id), u.force);
        if (out) return { day, out };
      }
      return null;
    })();
    if (!place) {
      for (const block of u.blocks) drops.push({ block, day: u.from, kind: 'no-room', reason: `Essential, but no day left has ${need} minutes to give. Open Day ${u.from} to do it anyway.` });
      continue;
    }
    const { day, out } = place;
    floor = day.date;
    const at = day.blocks.findLastIndex((b) => b.from !== undefined) + 1;
    const kept = day.blocks.filter((b) => !out.includes(b));
    kept.splice(at, 0, ...u.blocks.map((b) => ({ ...b, from: u.from })));
    day.blocks = kept;
    for (const b of out) {
      if (b.priority === 1) units.push({ blocks: [b], from: day.day, order: order.get(b.id) ?? 0, why: `Made room for "${u.blocks[0].title}".`, after: day.date, force: false });
      else drops.push({ block: b, day: day.day, kind: 'replaced', reason: `Made room on Day ${day.day} for "${u.blocks[0].title}".` });
    }
    for (const block of u.blocks) moves.push({ block, from: u.from, to: day.day, replaced: out, reason: u.why || `Not done on Day ${u.from}.` });
  }
  return { days, moves, drops, offset };
}

/** A day as the reader saw it: past days replay with that day's knowledge. */
export const dayAsSeen = (plan: PlanT, state: State, day: number, today: Iso): EffDay => {
  const date = addDays(plan.start, day - 1);
  return effectivePlan(plan, state, date < today ? date : today).days[day - 1];
};

export type DayStatus = 'done' | 'minimum' | 'partly' | 'missed' | 'today' | 'upcoming' | 'skipped';
export function dayStatus(plan: PlanT, state: State, day: number, today: Iso): DayStatus {
  const d = dayAsSeen(plan, state, day, today);
  if (d.date < today && (!d.content || (state.startFrom && d.date < state.startFrom))) return 'skipped';
  const done = d.blocks.filter((b) => state.blocks[b.id]?.done);
  if (d.blocks.length && done.length === d.blocks.length) return 'done';
  if (d.date > today) return 'upcoming';
  if (d.content && state.minimumOn[d.content.day] && minimumDoneOn(plan, state, d.content, d.date)) return 'minimum';
  if (d.date === today) return 'today';
  return done.length || (d.content && minimumOf(plan, state, d.content, d.date).some((m) => state.minimum[m.key])) ? 'partly' : 'missed';
}

/** Was a full or minimum day finished on its own date? */
export function finishedOnTime(plan: PlanT, state: State, day: number): boolean {
  const date = addDays(plan.start, day - 1);
  const d = effectivePlan(plan, state, date).days[day - 1];
  if (!d.content) return false;
  const min = minimumDoneOn(plan, state, d.content, d.date);
  if (min && min <= date) return true;
  return d.blocks.length > 0 && d.blocks.every((b) => { const w = state.blocks[b.id]?.done; return !!w && w <= date; });
}
/** Finished days in a row up to yesterday, plus today once it is finished. */
export function streak(plan: PlanT, state: State, today: Iso): number {
  let day = Math.min(dayNumber(plan, today), plan.days.length + 1), n = 0;
  if (day >= 1 && day <= plan.days.length && finishedOnTime(plan, state, day)) n++;
  for (day--; day >= 1 && finishedOnTime(plan, state, day); day--) n++;
  return n;
}
