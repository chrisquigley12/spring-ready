/** The replanning rules against the plan that ships. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { PlanT } from '../../scripts/schema.ts';
import { dayNumber, effectivePlan, scoreCheckpoint } from '../../src/lib/plan.ts';
import { verdict } from '../../src/lib/progress.ts';
import { blankProblem, type State } from '../../src/lib/state.ts';
import { day, finish, fresh, range } from './fixture.ts';

const plan = JSON.parse(readFileSync('content/plan.json', 'utf8')) as PlanT;
const order = plan.days.flatMap((d) => d.blocks.map((b) => b.id));
const essential = plan.days.flatMap((d) => d.blocks.filter((b) => b.priority === 1 && b.area !== 'review').map((b) => ({ id: b.id, day: d.day })));
const over = new Set(plan.days.filter((d) => d.checkpoint).flatMap((d) => d.blocks.filter((b) => b.area === 'cs61b' && b.action !== 'checkpoint').map((b) => b.id)));

/** True for any state: doable days, no block twice, nothing essential lost without being listed. */
function sane(s: State, today: string) {
  const e = effectivePlan(plan, s, today), n = dayNumber(plan, today);
  const ahead = e.days.filter((d) => d.date >= today);
  for (const d of ahead) {
    expect(d.blocks.reduce((t, b) => t + b.minutes, 0), `day ${d.day}`).toBeLessThanOrEqual(180);
    expect(d.blocks.filter((b) => b.area === 'review').length, `day ${d.day} review`).toBeGreaterThan(0);
  }
  const ids = ahead.flatMap((d) => d.blocks.map((b) => b.id));
  expect(new Set(ids).size).toBe(ids.length);
  const lost = new Set(e.drops.map((d) => d.block.id));
  for (const b of essential) if (!s.blocks[b.id]?.done) expect(ids.includes(b.id) || lost.has(b.id), `${b.id} on day ${n}`).toBe(true);
  const at = e.moves.filter((m) => !over.has(m.block.id)).map((m) => order.indexOf(m.block.id));
  expect(at).toEqual([...at].sort((a, b) => a - b));
  return e;
}
const blocks = (e: ReturnType<typeof sane>, n: number) => e.days[n - 1].blocks.map((b) => b.id);

describe('the real plan', () => {
  it('first visit on Day 2: setup, then the first Java program, in a sane day', () => {
    const e = sane({ ...fresh(), firstUse: day(2) }, day(2));
    expect(blocks(e, 2).slice(0, 2)).toEqual(['d01-setup', 'd01-java']);
    expect(blocks(e, 2)).toContain('d02-review');
    // Day 2's own Java moves on, still in order and before Day 3's.
    expect(blocks(e, 3)[0]).toBe('d02-java');
    expect(e.moves.find((m) => m.block.id === 'd02-java2')!.to).toBeLessThanOrEqual(5);
    expect(e.drops.some((d) => d.block.priority === 1)).toBe(false);
  });
  it('three missed days in a row', () => {
    const e = sane(finish(fresh(), plan, range(1, 5)), day(9));
    expect(e.moves[0]).toMatchObject({ block: { id: 'd06-java' }, to: 9 });
    expect(e.drops.filter((d) => d.kind === 'no-room')).toEqual([]);
  });
  it.each([[7, 'd07'], [16, 'd16']])('a missed checkpoint on day %i is taken the next day, before going over it', (n, id) => {
    const e = sane(finish(fresh(), plan, range(1, n - 1)), day(n + 1));
    expect(e.moves.find((m) => m.block.id === `${id}-checkpoint`)!.to).toBe(n + 1);
    const over = e.moves.find((m) => m.block.id === `${id}-java`);
    if (over) expect(over.to).toBeGreaterThanOrEqual(n + 1);
    expect(blocks(e, n + 1)[0]).toBe(`${id}-checkpoint`);
  });
  it('checkpoint 3 missed: it leads Day 24, and the work after it falls off the end', () => {
    const e = sane(finish(fresh(), plan, range(1, 22)), day(24));
    expect(blocks(e, 24).slice(0, 2)).toEqual(['d23-checkpoint', 'd23-java']);
    expect(e.drops.filter((d) => d.kind === 'no-room').map((d) => d.block.id)).toEqual(['d24-java', 'd24-java2']);
  });
  it('a checkpoint that slides off the end is listed', () => {
    const e = sane(finish(fresh(), plan, range(1, 20)), day(23));
    expect(e.drops.find((d) => d.block.id === 'd23-checkpoint')).toMatchObject({ kind: 'no-room', day: 23 });
    expect(e.days[23].blocks.some((b) => b.action === 'checkpoint')).toBe(false);
  });
  it('everything missed until January 15: doable days and an honest list', () => {
    const e = sane(fresh(), '2027-01-15');
    expect(blocks(e, 21).slice(0, 2)).toEqual(['d01-setup', 'd01-java']);
    expect(e.drops.filter((d) => d.kind === 'no-room').length).toBeGreaterThan(20);
    expect(verdict(plan, fresh(), '2027-01-15').level).toBe('behind');
  });
  it('holds for every day, with nothing done and with every other day done', () => {
    for (const n of range(1, 24)) {
      sane(fresh(), day(n));
      sane(finish(fresh(), plan, range(1, n - 1).filter((d) => d % 2)), day(n));
      sane({ ...fresh(), startFrom: day(n) }, day(n));
    }
  });
  it('missing December 30 to January 2 keeps topics in order: recursion, the IntList, then changing one', () => {
    const e = sane(finish(fresh(), plan, range(1, 4)), day(9)), to = (id: string) => e.days.find((d) => d.date >= day(9) && d.blocks.some((b) => b.id === id))!.day;
    const seq = ['d05-java', 'd06-java', 'd06-java2', 'd08-java', 'd09-java', 'd09-java2', 'd10-java'].map(to);
    expect(seq).toEqual([...seq].sort((a, b) => a - b));
    expect(seq[0]).toBe(9);
    expect(e.lessonsAhead.has('intlist-mutation')).toBe(true); expect(e.lessonsAhead.has('references-golden-rule')).toBe(false);
  });
  it('gives up disjoint sets before any essential Java', () => {
    for (const n of range(2, 24)) {
      const e = effectivePlan(plan, fresh(), day(n)), lost = e.drops.filter((d) => d.kind === 'no-room' && d.block.area === 'cs61b').length;
      if (lost) expect(e.drops.some((d) => d.block.id === 'd21-java2'), `day ${n}`).toBe(true);
    }
  });
  it('titles a day after the work it holds', () => {
    const e = effectivePlan(plan, fresh(), day(2));
    expect(e.days[1]).toMatchObject({ theme: plan.days[0].theme, why: plan.days[0].why });
    expect(e.days[2]).toMatchObject({ theme: plan.days[1].theme, why: plan.days[1].why });
    expect(e.days[3].theme).toContain('Constructors');
  });
});

/** Goes through some of the days, doing everything shown. Checkpoints come out weak. */
function through(days: number[], s: State = fresh()): State {
  for (const n of days) for (const b of effectivePlan(plan, s, day(n)).days[n - 1].blocks) {
    s.blocks[b.id] = { done: day(n), seconds: 0 };
    const cp = b.action === 'checkpoint' && plan.days.find((d) => d.blocks.some((x) => x.id === b.id))!.checkpoint!;
    if (cp) s.checkpoints[cp.id] = { date: day(n), startedAt: 1, finishedAt: 2, declined: false, short: null };
  }
  return s;
}
const dayOf = (e: ReturnType<typeof sane>, id: string, from: number) => e.days.find((d) => d.day >= from && d.blocks.some((b) => b.id === id))?.day;

describe('checkpoints slide with the Java they test', () => {
  it('exactly the written plan while nothing is missed', () => {
    for (const n of range(1, 24)) {
      const e = effectivePlan(plan, finish(fresh(), plan, range(1, n - 1)), day(n));
      expect(e.days.map((d) => d.blocks), `day ${n}`).toEqual(plan.days.map((d) => d.blocks));
      expect(e.days.map((d) => [d.theme, d.why])).toEqual(plan.days.map((d) => [d.theme, d.why]));
      expect([e.moves, e.drops, e.swaps]).toEqual([[], [], []]);
    }
  });
  it('starting on January 5: each checkpoint waits for its material, or is listed', () => {
    const e = sane(fresh(), day(11)), one = dayOf(e, 'd07-checkpoint', 11)!;
    expect(one).toBeGreaterThanOrEqual(dayOf(e, 'd06-java2', 11)!);
    expect(e.days[15].blocks.some((b) => b.id === 'd16-checkpoint')).toBe(false);
    const two = dayOf(e, 'd16-checkpoint', 11);
    if (two) expect(two).toBeGreaterThanOrEqual(dayOf(e, 'd15-java2', 11)!); else expect(e.drops.some((d) => d.block.id === 'd16-checkpoint')).toBe(true);
    // The day it left holds the next Java, and is named after it.
    expect(e.days[15].blocks.filter((b) => b.area === 'cs61b').length).toBeGreaterThan(0);
    expect(e.days[15].theme).not.toContain('Checkpoint 2');
    expect(e.moves.find((m) => m.block.id === 'd07-checkpoint')).toMatchObject({ from: 7, to: one });
  });
  it('working only on odd days: checkpoint 1 comes after references, recursion and the IntList', () => {
    const s = through([1, 3, 5, 7, 9, 11, 13]), e = sane(s, day(15)), on = (id: string) => s.blocks[id]?.done ?? day(dayOf(e, id, 15)!);
    for (const id of ['d05-java', 'd06-java', 'd06-java2']) expect(on(id) <= on('d07-checkpoint'), id).toBe(true);
    expect(s.blocks['d07-checkpoint']?.done).not.toBe(day(7));
    expect(e.days[6].blocks.some((b) => b.id === 'd07-checkpoint')).toBe(false);
  });
  it('a slid checkpoint says why, in words that match what happened', () => {
    const slid = sane(through([1, 3, 5]), day(7)), missed = sane(finish(fresh(), plan, range(1, 6)), day(8));
    expect(slid.moves.find((m) => m.block.id === 'd07-checkpoint')!.reason).toBe('It comes after the topics it tests.');
    expect(missed.moves.find((m) => m.block.id === 'd07-checkpoint')!.reason).toBe('Not done on Day 7.');
  });
  it('the second pass follows the day it was really taken, and swaps only what is still planned', () => {
    // Six lost days push checkpoint 2 past Day 17, whose optional Java is gone by then.
    const days = [1, 2, 3, 4, ...range(11, 24)];
    let s: State = fresh(), at = 0;
    for (const n of days) { s = through([n], s); if (s.checkpoints['checkpoint-2'] && !at) at = n; if (at) break; }
    expect(at).toBeGreaterThan(16);
    const e = sane(s, day(at + 1)), next = e.days[at], swap = e.swaps.find((x) => x.title === plan.days[15].checkpoint!.title)!;
    expect(next.reteach).toMatchObject({ id: 'checkpoint-2', weak: true });
    expect(swap.day).toBe(at + 1);
    expect(next.blocks.find((b) => b.id === 'd17-java')!.title).toBe(plan.days[16].reteach!.blocks[0].title);
    const optional = plan.days[16].blocks.find((b) => b.id === 'd17-java2')!;
    expect(e.drops.find((d) => d.block.id === 'd17-java2')!.block.title).toBe(optional.title); expect(swap.problems.some((id) => optional.problems.includes(id) && !plan.days[16].blocks[0].problems.includes(id))).toBe(false);
  });
  it('the minimum version still offers the short checkpoint on its new day', () => {
    const e = sane(finish(fresh(), plan, range(1, 5)), day(7)), to = dayOf(e, 'd07-checkpoint', 7)!;
    expect(to).toBeGreaterThan(7);
    const s = finish(fresh(), plan, range(1, 5)); s.blocks['d06-java'] = s.blocks['d06-java2'] = { done: day(7), seconds: 0 };
    const d = sane(s, day(8)).days[7], m = plan.days[6].minimum[0];
    expect(d.minimum[0]).toMatchObject({ key: '7:0', block: 'd07-checkpoint', problems: m.problems, minutes: m.minutes });
    expect(d.minimum.map((x) => x.block)).toEqual(['d07-checkpoint', 'd08-review', 'd07-java']);
  });
});

describe('checkpoints in the real plan', () => {
  const took = (n: number, short: boolean, points: number): State => {
    const d = plan.days[n - 1], cp = d.checkpoint!, m = d.minimum[0], s = finish(fresh(), plan, range(1, n), short ? [`d${String(n).padStart(2, '0')}-checkpoint`] : []);
    s.checkpoints = { [cp.id]: { date: day(n), startedAt: 1, finishedAt: 2, declined: false, short: short ? { problems: m.problems, minutes: m.minutes } : null } };
    (short ? m.problems : cp.problems).forEach((id, i) => { const p = Math.min(1, Math.max(0, points - i)); if (p) s.problems[id] = { ...blankProblem(), solves: [{ date: day(n), outcome: p === 1 ? 'alone' : 'hints', seconds: 1 }] }; });
    return s;
  };
  it.each([[7, 0, true], [7, 1, true], [7, 1.5, false], [7, 2, false], [16, 0.5, true], [16, 1, false], [23, 0, true], [23, 1, false]])('short version on day %i with %d points: second pass %s', (n, points, weak) => {
    const s = took(n, true, points), d = plan.days[n - 1], e = effectivePlan(plan, s, day(n + 1));
    expect(scoreCheckpoint(d, s)).toMatchObject({ points, of: d.minimum[0].problems.length, weak, short: true });
    expect(e.days[n].reteach !== null).toBe(weak);
    expect(e.moves.some((m) => m.block.action === 'checkpoint'), 'not taken twice').toBe(false);
  });
  it.each([8, 17, 24])('day %i lists what the second pass took out', (n) => {
    const e = effectivePlan(plan, took(n - 1, false, 0), day(n)), swap = e.swaps[0], now = e.days[n - 1].blocks, was = plan.days[n - 1];
    expect(e.days[n - 1].theme).toBe(was.reteach!.theme);
    expect(swap.day).toBe(n);
    for (const b of was.blocks.filter((x) => was.reteach!.blocks.some((r) => r.id === x.id))) {
      for (const id of b.problems) expect(swap.problems.includes(id) || now.some((x) => x.problems.includes(id)), id).toBe(true);
      for (const id of b.lessons) expect(swap.lessons.includes(id) || now.some((x) => x.lessons.includes(id)), id).toBe(true);
    }
    expect(swap.problems.length + swap.lessons.length).toBeGreaterThan(0);
  });
});
