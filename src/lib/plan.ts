/**
 * Works out what each day really holds, from the written plan and what has been done.
 *
 * Essential Java is one sequence, checkpoints included. Each day takes from the front of it whatever fits,
 * never something from a later day, so missed work pushes later topics back instead of being skipped or
 * jumped over, and a checkpoint never comes before what it tests.
 * What no longer fits by the last day falls off the end and is listed.
 *
 * Everything is recomputed from dated records, and only records from before a day can change that day.
 * So the same inputs always give the same plan, and ticking things off never reshuffles today.
 */
import type { BlockT, DayT, PlanT } from '../../scripts/schema.ts';
import { addDays, daysBetween, type Iso } from './dates.ts';
import type { State } from './state.ts';

export const FULL_DAY = 180;

/** A block as scheduled. `from` is the calendar day it was moved from. */
export interface Planned extends BlockT { from?: number }
export interface Move { block: BlockT; from: number; to: number; reason: string }
export type DropKind = 'missed' | 'minimum' | 'no-room' | 'late-start' | 'replaced' | 'order';
export interface Drop { block: BlockT; day: number; kind: DropKind; reason: string }
/** What a second pass took out of the plan. Still on the site, no longer scheduled. */
export interface Swap { /** The day the second pass starts. */ day: number; title: string; lessons: string[]; problems: string[] }
export interface CheckpointResult {
  id: string; title: string; day: number; points: number; of: number; pass: number; weak: boolean; declined: boolean;
  /** Taken as the minimum-day version, with only some of the problems. */
  short: boolean;
}
export interface MinimumItem { key: string; block: string; minutes: number; do: string; problems: string[] }
export interface EffDay {
  /** Calendar day, 1 to 24. */
  day: number; date: Iso;
  /** The written day that belongs to this date. Null before a late start. */
  content: DayT | null;
  theme: string; why: string; blocks: Planned[];
  /** Lower-priority blocks this day gave up to stay within three hours. */
  replaced: BlockT[];
  /** The 45-minute version of what this day really holds. */
  minimum: MinimumItem[];
  weeklyReview: boolean;
  /** Set when a weak checkpoint changed this day, or would have if the reader hadn't declined. */
  reteach: CheckpointResult | null;
}
export interface EffPlan {
  days: EffDay[]; moves: Move[]; drops: Drop[]; swaps: Swap[];
  /** Lessons whose day hasn't come yet, after moves. */
  lessonsAhead: Set<string>;
  /** Days lost to a late start. */
  offset: number;
}

const isDeckBlock = (b: BlockT) => b.area === 'review' || b.action === 'review' || b.action === 'checkin' || b.action === 'weekly';
const isJava = (b: BlockT) => b.area === 'cs61b';
const sum = (bs: { minutes: number }[]) => bs.reduce((n, b) => n + b.minutes, 0);

export const offsetOn = (plan: PlanT, state: State, today: Iso) =>
  state.startFrom && state.startFrom <= today ? Math.min(plan.days.length - 1, Math.max(0, daysBetween(plan.start, state.startFrom))) : 0;

/** Calendar day number for a date. Below 1 before the plan, above 24 after it. */
export const dayNumber = (plan: PlanT, today: Iso) => daysBetween(plan.start, today) + 1;
/** Which written day the reader is on. Decides which cards and lessons are in play. */
export const contentDayOn = (plan: PlanT, state: State, today: Iso) =>
  Math.max(0, Math.min(plan.days.length, dayNumber(plan, today)) - offsetOn(plan, state, today));

/** The date the minimum version was finished, or null. A finished block also covers its minimum part. */
export function minimumDoneOn(state: State, day: EffDay): Iso | null {
  let last: Iso = '';
  for (const m of day.minimum) {
    const when = state.minimum[m.key] ?? state.blocks[m.block]?.done;
    if (!when) return null;
    if (when > last) last = when;
  }
  return last || null;
}

/**
 * Alone 1, with hints 0.5, read 0. The short version is scored out of the problems it assigned,
 * and is weak only when at least half of those points were missed.
 */
export function scoreCheckpoint(d: DayT, state: State): CheckpointResult | null {
  const cp = d.checkpoint, run = cp && state.checkpoints[cp.id];
  if (!cp || !run) return null;
  const ids = run.short?.problems ?? cp.problems, pass = run.short ? ids.length / 2 + 0.5 : cp.passPoints;
  let points = 0;
  for (const id of ids) {
    const first = state.problems[id]?.solves.find((s) => s.date === run.date);
    points += first?.outcome === 'alone' ? 1 : first?.outcome === 'hints' ? 0.5 : 0;
  }
  return { id: cp.id, title: cp.title, day: d.day, points, of: ids.length, pass, weak: points < pass, declined: run.declined, short: !!run.short };
}

/** The cheapest blocks to give up for `need` minutes: as little priority 2 as possible, then as little priority 3. */
function giveUp(blocks: BlockT[], need: number): BlockT[] {
  let best: BlockT[] = blocks, cost = Infinity;
  for (let bits = 0; bits < 1 << blocks.length; bits++) {
    const out = blocks.filter((_, i) => bits & (1 << i));
    if (sum(out) < need) continue;
    const c = sum(out.filter((b) => b.priority === 2)) * 1000 + sum(out);
    if (c < cost) { best = out; cost = c; }
  }
  return [...best].sort((a, b) => b.priority - a.priority);
}

/** Essential work waiting for a day. */
interface Unit {
  block: BlockT;
  /** Written day it belongs to. */
  k: number;
  /** Place in the sequence. */
  order: number;
  kind: 'java' | 'checkpoint' | 'over' | 'other';
}
/** Setup, and going over a checkpoint already taken, come before the rest of the sequence. */
const SETUP = -2, OVER = -1;

export function effectivePlan(plan: PlanT, state: State, today: Iso): EffPlan {
  const offset = offsetOn(plan, state, today), total = plan.days.length, last = total - offset;
  const order = new Map(plan.days.flatMap((d) => d.blocks).map((b, i) => [b.id, i]));
  const setup = plan.days[0].blocks[0].id;
  const moves: Move[] = [], drops: Drop[] = [], days: EffDay[] = [], scheduled = new Map<string, number>();
  /** Blocks let go by finished minimum days, with the date that became known. */
  const letGo: { ids: Set<string>; when: Iso }[] = [];
  const drop = (block: BlockT, day: number, kind: DropKind, reason: string) => { if (!state.blocks[block.id]?.done && !drops.some((d) => d.block.id === block.id)) drops.push({ block, day, kind, reason }); };

  const setupMinimum = plan.days[0].minimum.flatMap((m, i) => m.block === setup ? [`1:${i}`] : []);
  const doneBy = (b: BlockT, k: number, cut: Iso) => {
    const before = (d?: Iso | null) => !!d && d < cut;
    if (before(state.blocks[b.id]?.done)) return true;
    // Installing the tools is all that Day 1's minimum asks of setup, so it counts as setup.
    if (b.id === setup) return setupMinimum.some((key) => before(state.minimum[key]));
    const cp = b.action === 'checkpoint' && plan.days[k - 1].checkpoint;
    return !!cp && before(state.checkpoints[cp.id]?.date);
  };
  const isLetGo = (id: string, cut: Iso) => letGo.some((x) => x.when < cut && x.ids.has(id));

  /** The second pass in effect for written day k, knowing only what came before `cut`. */
  const secondPass = (k: number, cut: Iso) => {
    const re = plan.days[k - 1]?.reteach, before = plan.days[k - 2], result = re && before && scoreCheckpoint(before, state);
    if (!re || !result?.weak) return null;
    const taken = state.checkpoints[result.id].date;
    if (taken >= cut) return null; // still being taken
    // A block already finished in its first version gets its second pass as extra work.
    const early = (b: BlockT) => { const d = state.blocks[b.id]?.done; return !!d && d <= taken; };
    return { result, re, swap: result.declined ? [] : re.blocks.filter((b) => !early(b)), extra: result.declined ? [] : re.blocks.filter(early) };
  };
  const blocksOf = (k: number, cut: Iso) => {
    const pass = secondPass(k, cut);
    return plan.days[k - 1].blocks.map((b) => pass?.swap.find((r) => r.id === b.id) ?? b);
  };

  /** Every essential block of written days 1 to `upTo` that still needs a day, in order. */
  const waiting = (upTo: number, cut: Iso): Unit[] => {
    const out: Unit[] = [];
    const add = (u: Unit) => { if (!scheduled.has(u.block.id) && !doneBy(u.block, u.k, cut) && !isLetGo(u.block.id, cut)) out.push(u); };
    for (let k = 1; k <= upTo; k++) {
      const cp = plan.days[k - 1].blocks.find((b) => b.action === 'checkpoint');
      for (const block of blocksOf(k, cut)) {
        if (isDeckBlock(block) || block.priority !== 1) continue;
        const at = order.get(block.id)!;
        if (!isJava(block)) add({ block, k, order: at, kind: 'other' });
        else if (block === cp) add({ block, k, order: at, kind: 'checkpoint' });
        // Going over a checkpoint follows it: behind it while it waits, first thing once it is taken.
        else if (cp) add({ block, k, order: doneBy(cp, k, cut) ? OVER : at, kind: 'over' });
        else add({ block, k, order: block.id === setup ? SETUP : at, kind: 'java' });
      }
      for (const b of secondPass(k, cut)?.extra ?? []) add({ block: { ...b, id: `${b.id}-again`, priority: 1 }, k, order: order.get(b.id)! + 0.5, kind: 'java' });
    }
    return out.sort((a, b) => a.order - b.order);
  };

  /** Second-pass blocks that made it into a day, with the first day they did. The rest of the swap never happened. */
  const placed = new Map<string, number>();
  const asWritten = (b: BlockT) => placed.has(b.id) ? b : plan.days.flatMap((d) => d.blocks).find((x) => x.id === b.id) ?? b;

  /** A title and a reason that match what the day holds now, not what was written for that date. */
  const describe = (own: number, chosen: Unit[], blocks: Planned[], cut: Iso) => {
    const essential = blocks.filter((b) => b.priority === 1 && !isDeckBlock(b)), over = new Set(chosen.filter((u) => u.kind === 'over').map((u) => u.block.id));
    // Going over a checkpoint only names the day when there is nothing else in it.
    const core = essential.some((b) => !over.has(b.id)) ? essential.filter((b) => !over.has(b.id)) : essential;
    if (!core.length) return { theme: blocks.filter((b) => !isDeckBlock(b)).slice(0, 2).map((b) => b.title).join(', then ') || 'Cards and check-in', why: 'What is left for this day stands on its own.' };
    const dayOf = (b: BlockT) => chosen.find((u) => u.block.id === b.id)?.k ?? own;
    const parts = [...new Set(core.map(dayOf))].map((k) => {
      const mine = core.filter((b) => dayOf(b) === k), day = plan.days[k - 1], pass = secondPass(k, cut);
      const second = pass && mine.some((b) => b.id.endsWith('-again') || pass.swap.some((r) => r.id === b.id)) ? pass : null;
      const needed = day.checkpoint ? day.blocks.filter((b) => b.action === 'checkpoint') : day.blocks.filter((b) => b.priority === 1 && !isDeckBlock(b));
      const whole = needed.every((b) => mine.some((m) => m.id === b.id));
      return {
        minutes: sum(mine), name: second ? second.re.theme : whole ? day.theme : mine.slice(0, 2).map((b) => b.title).join(' and '),
        why: second ? `${second.result.title} showed gaps here, so this comes before new material.` : day.why,
      };
    });
    const main = parts.reduce((a, b) => b.minutes > a.minutes ? b : a), full = parts.map((p) => p.name).join(', then ');
    return { theme: full.length <= 90 ? full : `${main.name}, plus catch-up`, why: main.why };
  };

  /**
   * The 45-minute version follows the work the day really starts with, so it never skips ahead either.
   * Items keep the key of the written day they come from. Cards and check-in always come from the day itself.
   */
  const minimumFor = (own: number, lead: Unit | undefined, cut: Iso): MinimumItem[] => {
    const items = (k: number, deck: boolean) => plan.days[k - 1].minimum.map((m, i) => ({ ...m, key: `${k}:${i}` }))
      .filter((m) => { const b = plan.days[k - 1].blocks.find((x) => x.id === m.block); return !!b && isDeckBlock(b) === deck; });
    const pass = lead && secondPass(lead.k, cut), second = pass && [...pass.swap, ...pass.extra].find((b) => b.id === lead.block.id || `${b.id}-again` === lead.block.id);
    if (!second && (!lead || lead.k === own)) return plan.days[own - 1].minimum.map((m, i) => ({ ...m, key: `${own}:${i}` }));
    // Skip what is already done. If the written items don't cover what is left, take the first part of the next block.
    const written = second ? [] : items(lead!.k, false).filter((m) => !doneBy(plan.days[lead!.k - 1].blocks.find((b) => b.id === m.block)!, lead!.k, cut));
    const { id, lessons, problems } = lead!.block;
    const work = sum(written) >= 20 ? written : [{ block: id, minutes: 35, key: `block:${id}`, problems: problems.slice(0, 1),
      do: lessons.length ? problems.length ? 'Read the lesson, then do the first problem only.' : 'Read the lesson.' : 'Do the first part only.' }];
    let room = 45 - sum(work);
    const deck = items(own, true).flatMap((m) => { const minutes = Math.min(m.minutes, room); room -= minutes; return minutes >= 5 ? [{ ...m, minutes }] : []; });
    return [...work.slice(0, 1), ...deck, ...work.slice(1)];
  };

  for (let n = 1; n <= total; n++) {
    const date = addDays(plan.start, n - 1), own = n - offset, content = own >= 1 ? plan.days[own - 1] : null;
    if (!content) { days.push({ day: n, date, content, theme: 'Before you started', why: '', blocks: [], replaced: [], minimum: [], weeklyReview: false, reteach: null }); continue; }
    // A past day is laid out as it was seen then. Today and later use everything known before today.
    const past = date < today, cut = past ? date : today;
    const written = blocksOf(own, cut), at = new Map(written.map((b, i) => [b.id, i]));
    const queue = waiting(own, cut), chosen: Unit[] = [];

    const kept = written.filter((b) => isDeckBlock(b) || (b.priority === 1 && !isJava(b)) || doneBy(b, own, cut));
    let used = sum(kept);
    const take = (u: Unit) => { if (used + u.block.minutes > FULL_DAY) return false; used += u.block.minutes; chosen.push(u); return true; };
    const left: Unit[] = [];
    let open = true;
    for (const u of queue) {
      if (kept.some((b) => b.id === u.block.id)) continue;
      const inLine = u.kind !== 'other';
      if ((open || !inLine) && take(u)) continue;
      left.push(u);
      // Nothing later in the sequence may jump ahead of what didn't fit.
      if (inLine) open = false;
    }

    const extras = written.filter((b) => b.priority > 1 && !kept.includes(b));
    const early = extras.filter((b) => isJava(b) && left.some((u) => u.kind !== 'other' && u.order < order.get(b.id)!));
    const optional = extras.filter((b) => !early.includes(b));
    const out = giveUp(optional, used + sum(optional) - FULL_DAY);

    const rows: { b: Planned; o: number }[] = [
      ...chosen.map((u) => ({ b: u.k === own ? u.block : { ...u.block, from: u.k + offset }, o: u.kind === 'other' ? 900 : u.order })),
      ...[...kept, ...optional.filter((b) => !out.includes(b))].map((b) => ({ b, o: isJava(b) ? order.get(b.id)! : 1000 + at.get(b.id)! })),
    ];
    const blocks = rows.sort((a, b) => a.o - b.o).map((r) => r.b);

    for (const k of new Set([own, ...chosen.map((u) => u.k)])) for (const b of secondPass(k, cut)?.swap ?? []) if (blocks.some((x) => x.id === b.id) && !placed.has(b.id)) placed.set(b.id, n);
    // What gave way is named as it was written, unless its second pass had already started.
    const replaced = out.map(asWritten), skipped = early.map(asWritten);

    const pass = secondPass(own, cut), lead = chosen.find((u) => u.kind !== 'over');
    const second = [...new Set(chosen.map((u) => u.k))].map((k) => secondPass(k, cut)).find((p) => p && chosen.some((u) => p.re.blocks.some((b) => b.id === u.block.id || `${b.id}-again` === u.block.id)));
    const day: EffDay = {
      day: n, date, content, blocks, replaced, weeklyReview: written.some((b) => b.action === 'weekly'),
      reteach: second?.result ?? (pass?.result.declined ? pass.result : null), minimum: minimumFor(own, lead, cut), ...describe(own, chosen, blocks, cut),
    };
    days.push(day);

    if (past) {
      const when = state.minimumOn[own] ? minimumDoneOn(state, day) : null;
      if (when) letGo.push({ when, ids: new Set([...(lead ? blocksOf(lead.k, cut) : []).map((b) => b.id), ...(lead ? [lead.block.id] : [])]) });
      const small = !!when && when < today;
      for (const b of extras) if (!doneBy(b, own, today)) {
        if (small) drop(b, n, 'minimum', `Day ${n} was a minimum day, so the rest was let go.`);
        else if (out.includes(b)) drop(asWritten(b), n, 'replaced', `Made room on Day ${n} for essential work.`);
        else if (early.includes(b)) drop(asWritten(b), n, 'order', 'Skipped, because the Java it builds on was not done yet.');
        else drop(b, n, 'missed', `Not done on Day ${n}. Lower priority, so it isn't carried over.`);
      }
      if (small && lead) for (const b of blocksOf(lead.k, cut)) if (b.priority === 1 && !isDeckBlock(b) && !doneBy(b, lead.k, today)) drop(b, lead.k + offset, 'minimum', `Day ${n} was a minimum day, so the rest was let go.`);
    } else {
      const names = chosen.filter((u) => u.k !== own).map((u) => `"${u.block.title}"`).join(' and ');
      for (const b of replaced) drop(b, n, 'replaced', `Made room on Day ${n} for ${names || 'essential work'}.`);
      for (const b of skipped) drop(b, n, 'order', 'Skipped, because the Java it builds on now comes later.');
      for (const b of kept) scheduled.set(b.id, n);
      for (const u of chosen) {
        scheduled.set(u.block.id, n);
        const from = u.k + offset;
        if (from === n) continue;
        const reason = u.block.id.endsWith('-again') ? `${secondPass(u.k, cut)!.result.title} was taken late and showed gaps.`
          // It was on that day and wasn't done, or that day never got to it.
          : days[from - 1].date < today && days[from - 1].blocks.some((b) => b.id === u.block.id) ? `Not done on Day ${from}.`
            : u.kind === 'checkpoint' ? 'It comes after the topics it tests.' : u.kind === 'over' ? 'It follows the checkpoint.' : 'Moved back so earlier topics come first.';
        moves.push({ block: u.block, from, to: n, reason });
      }
    }
  }

  for (const u of waiting(last, today)) drop(asWritten(u.block), u.k + offset, 'no-room', u.kind === 'checkpoint'
    ? 'The days left are full with what it tests. You can still take it any time.'
    : `The days left are full with earlier work. Open Day ${u.k + offset} to do it anyway.`);
  const early = offset === 1 ? 'a day' : `${offset} days`, tail = offset === 1 ? 'day' : `${offset} days`;
  for (const d of plan.days.slice(last)) for (const b of d.blocks) if (!isDeckBlock(b)) drop(b, d.day, 'late-start', `You started ${early} in, so the plan's last ${tail} no longer fit.`);

  const swaps: Swap[] = [], lessonsAhead = new Set<string>();
  for (let k = 1; k <= last; k++) {
    const pass = secondPass(k, today), swapped = pass?.swap.filter((b) => placed.has(b.id)) ?? [];
    if (pass && swapped.length) {
      const old = plan.days[k - 1].blocks.filter((b) => swapped.some((r) => r.id === b.id)), now = plan.days[k - 1].blocks.map((b) => swapped.find((r) => r.id === b.id) ?? b);
      const gone = (key: 'lessons' | 'problems') => [...new Set(old.flatMap((b) => b[key]))].filter((id) => !now.some((b) => b[key].includes(id)));
      swaps.push({ day: Math.min(...swapped.map((b) => placed.get(b.id)!)), title: pass.result.title, lessons: gone('lessons'), problems: gone('problems') });
    }
    for (const b of blocksOf(k, today)) {
      const to = scheduled.get(b.id);
      if (b.priority === 1 && isJava(b) && !state.blocks[b.id]?.done && (to === undefined ? !isLetGo(b.id, today) : days[to - 1].date > today)) for (const id of b.lessons) if (!state.lessons[id]) lessonsAhead.add(id);
    }
  }
  drops.sort((a, b) => order.get(a.block.id.replace(/-again$/, ''))! - order.get(b.block.id.replace(/-again$/, ''))!);
  return { days, moves, drops, swaps, lessonsAhead, offset };
}

/** A day as the reader sees it, or saw it when it was today. */
export const dayAsSeen = (plan: PlanT, state: State, day: number, today: Iso): EffDay => effectivePlan(plan, state, today).days[day - 1];

export type DayStatus = 'done' | 'minimum' | 'partly' | 'missed' | 'today' | 'upcoming' | 'skipped';
export function statusOf(state: State, d: EffDay, today: Iso): DayStatus {
  if (d.date < today && (!d.content || (state.startFrom && d.date < state.startFrom))) return 'skipped';
  const done = d.blocks.filter((b) => state.blocks[b.id]?.done);
  if (d.blocks.length && done.length === d.blocks.length) return 'done';
  if (d.date > today) return 'upcoming';
  if (d.content && state.minimumOn[d.content.day] && minimumDoneOn(state, d)) return 'minimum';
  if (d.date === today) return 'today';
  // Work caught up on a later day doesn't make this one partly done.
  return done.some((b) => state.blocks[b.id].done! <= d.date) || d.minimum.some((m) => state.minimum[m.key] === d.date) ? 'partly' : 'missed';
}
export const dayStatus = (plan: PlanT, state: State, day: number, today: Iso) => statusOf(state, dayAsSeen(plan, state, day, today), today);

/** Was a full or minimum day finished on its own date? */
function finishedOnTime(state: State, d: EffDay): boolean {
  if (!d.content) return false;
  const min = minimumDoneOn(state, d);
  if (min && min <= d.date) return true;
  return d.blocks.length > 0 && d.blocks.every((b) => { const w = state.blocks[b.id]?.done; return !!w && w <= d.date; });
}
/** Finished days in a row up to yesterday, plus today once it is finished. */
export function streak(plan: PlanT, state: State, today: Iso): number {
  const { days } = effectivePlan(plan, state, today);
  let day = Math.min(dayNumber(plan, today), days.length + 1), n = 0;
  if (day >= 1 && day <= days.length && finishedOnTime(state, days[day - 1])) n++;
  for (day--; day >= 1 && finishedOnTime(state, days[day - 1]); day--) n++;
  return n;
}
