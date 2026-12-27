/** The replanning rules against the plan that ships. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { PlanT } from '../../scripts/schema.ts';
import { dayNumber, effectivePlan } from '../../src/lib/plan.ts';
import { verdict } from '../../src/lib/progress.ts';
import type { State } from '../../src/lib/state.ts';
import { day, finish, fresh, range } from './fixture.ts';

const plan = JSON.parse(readFileSync('content/plan.json', 'utf8')) as PlanT;
const order = plan.days.flatMap((d) => d.blocks.map((b) => b.id));
const essential = plan.days.flatMap((d) => d.blocks.filter((b) => b.priority === 1 && b.area !== 'review').map((b) => ({ id: b.id, day: d.day })));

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
  const at = e.moves.filter((m) => !m.block.id.endsWith('-again')).map((m) => order.indexOf(m.block.id));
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
  it('checkpoint 3 missed: Day 24 has no room for 90 minutes, and says so', () => {
    const e = sane(finish(fresh(), plan, range(1, 22)), day(24));
    expect(e.drops.find((d) => d.block.id === 'd23-checkpoint')).toMatchObject({ kind: 'no-room' });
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
});
