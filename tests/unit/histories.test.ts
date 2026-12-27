/** The planning rules, checked against hundreds of random histories on the plan that ships. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { BlockT, PlanT } from '../../scripts/schema.ts';
import { effectivePlan, minimumDoneOn, type EffPlan } from '../../src/lib/plan.ts';
import { blankProblem, type Outcome, type State } from '../../src/lib/state.ts';
import { day, fresh, range } from './fixture.ts';

const plan = JSON.parse(readFileSync('content/plan.json', 'utf8')) as PlanT;
const all = plan.days.flatMap((d) => d.blocks.map((b) => ({ b, day: d.day, over: !!d.checkpoint && b.area === 'cs61b' && b.action !== 'checkpoint' })));
const place = new Map(all.map((x, i) => [x.b.id, i]));
const deck = (b: BlockT) => b.area === 'review';
/** All essential Java, checkpoints and going over them included. One sequence, in written order. */
const sequence = all.filter((x) => x.b.area === 'cs61b' && x.b.priority === 1);
const checks = plan.days.filter((d) => d.checkpoint).map((d) => ({ d, id: d.blocks.find((b) => b.action === 'checkpoint')!.id, over: d.blocks.find((b) => b.area === 'cs61b' && b.action !== 'checkpoint')!.id, cp: d.checkpoint!.id }));

/** Small seeded generator, so a failure can be repeated. */
function random(seed: number) {
  let a = seed * 0x9e3779b1 | 0;
  const next = () => { a = a + 0x6d2b79f5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  return { next, chance: (p: number) => next() < p, pick: <T,>(xs: T[]) => xs[Math.floor(next() * xs.length)] };
}
type Rand = ReturnType<typeof random>;

const done = (s: State, id: string, on: string) => { s.blocks[id] ??= { done: on, seconds: 0 }; };
function take(s: State, n: number, r: Rand, short: boolean, cpDay: number) {
  const cp = plan.days[cpDay - 1].checkpoint!, m = plan.days[cpDay - 1].minimum[0];
  if (s.checkpoints[cp.id]) return;
  s.checkpoints[cp.id] = { date: day(n), startedAt: 1, finishedAt: 2, declined: r.chance(0.15), short: short ? { problems: m.problems, minutes: m.minutes } : null };
  for (const id of short ? m.problems : cp.problems) if (r.chance(0.8)) s.problems[id] = { ...blankProblem(), recorded: true, solves: [{ date: day(n), outcome: r.pick<Outcome>(['alone', 'alone', 'hints', 'read']), seconds: 1 }] };
}
/** Lives through one day the way the site shows it. */
function live(s: State, n: number, r: Rand, how: string) {
  const d = effectivePlan(plan, s, day(n)).days[n - 1];
  if (!d.content) return;
  const cpDay = (id: string) => all.find((x) => x.b.id === id)?.b.action === 'checkpoint' ? all.find((x) => x.b.id === id)!.day : 0;
  if (how === 'minimum') {
    s.minimumOn[d.content.day] = true;
    for (const m of d.minimum) if (r.chance(0.95)) { s.minimum[m.key] = day(n); if (cpDay(m.block)) take(s, n, r, true, cpDay(m.block)); }
  } else for (const b of d.blocks) if (how === 'full' || (how === 'some' && r.chance(0.5))) { done(s, b.id, day(n)); if (cpDay(b.id)) take(s, n, r, false, cpDay(b.id)); }
  if (r.chance(0.05)) done(s, r.pick(all).b.id, day(n)); // something from another day
}
function history(seed: number) {
  const r = random(seed), s: State = fresh(), n = 1 + Math.floor(r.next() * 24);
  const mood = r.pick([['full', 'full', 'full', 'none'], ['full', 'some', 'none', 'minimum'], ['none', 'none', 'some'], ['minimum', 'minimum', 'full'], ['none']]);
  const start = r.chance(0.15) ? 1 + Math.floor(r.next() * n) : 0;
  if (start > 1) s.startFrom = day(start);
  for (let i = Math.max(1, start); i < n; i++) live(s, i, r, r.pick(mood));
  return { r, s, n };
}
const layout = (e: EffPlan, from: number) => e.days.slice(from - 1).map((d) => d.blocks.map((b) => b.id));
const minutes = (xs: { minutes: number }[]) => xs.reduce((t, x) => t + x.minutes, 0);

function check(s: State, n: number) {
  const e = effectivePlan(plan, s, day(n)), ahead = e.days.slice(n - 1), earlier = (id: string) => { const w = s.blocks[id]?.done; return !!w && w < day(n); };
  const where = new Map(ahead.flatMap((d) => d.blocks.map((b, i) => [b.id, d.day * 100 + i] as const)));
  const listed = new Map(e.drops.map((d) => [d.block.id, d]));

  for (const d of e.days) expect(minutes(d.blocks), `day ${d.day} is at most three hours`).toBeLessThanOrEqual(180);
  for (const d of ahead) if (d.content) {
    expect(minutes(d.minimum), `day ${d.day} minimum`).toBeLessThanOrEqual(45);
    expect(d.minimum.length).toBeGreaterThan(1);
    expect(d.theme && d.why, `day ${d.day} title`).toBeTruthy();
    expect(d.blocks.some(deck)).toBe(true);
  }
  expect(where.size, 'no block twice').toBe(ahead.flatMap((d) => d.blocks).length);

  // Essential Java runs in written order, and nothing runs while something before it has no day.
  // Going over a checkpoint that was already taken comes first, so only then may it leave its place.
  const taken = (cp: string) => { const w = s.checkpoints[cp]?.date; return !!w && w < day(n); };
  const free = new Set(checks.filter((c) => taken(c.cp) || earlier(c.id)).map((c) => c.over)), learning = sequence.map((x) => x.b.id).filter((id) => !free.has(id));
  const open = learning.filter((id) => !earlier(id) && where.has(id));
  const slots = open.map((id) => where.get(id)!);
  expect(slots, 'Java order').toEqual([...slots].sort((a, b) => a - b));
  const firstLost = learning.find((id) => !s.blocks[id]?.done && listed.get(id)?.kind === 'no-room');
  if (firstLost) for (const id of open) expect(place.get(id)!, `${id} runs although ${firstLost} is out`).toBeLessThan(place.get(firstLost)!);
  // No checkpoint before anything it builds on, whether that has a day or fell off the end.
  for (const c of checks) if (where.has(c.id) && !earlier(c.id) && !taken(c.cp)) {
    for (const x of sequence) if (place.get(x.b.id)! < place.get(c.id)! && !free.has(x.b.id)) {
      if (where.has(x.b.id) && !earlier(x.b.id)) expect(where.get(x.b.id)!, `${x.b.id} before ${c.id}`).toBeLessThan(where.get(c.id)!);
      expect(listed.get(x.b.id)?.kind, `${c.id} runs although ${x.b.id} has no day`).not.toBe('no-room');
    }
    // Going over it follows on the same day, or first thing the next.
    if (where.has(c.over)) {
      const gap = (where.get(c.over)! / 100 | 0) - (where.get(c.id)! / 100 | 0);
      expect(where.get(c.over)! - where.get(c.id)! === 1 || (gap === 1 && where.get(c.over)! % 100 === 0), `${c.over} follows ${c.id}`).toBe(true);
    } else if ((where.get(c.id)! / 100 | 0) < 24 && !earlier(c.over)) expect(listed.has(c.over)).toBe(true);
  }
  // A second pass starts after its checkpoint was taken.
  for (const x of e.swaps) expect(day(x.day) > s.checkpoints[checks.find((c) => c.d.checkpoint!.title === x.title)!.cp].date, `${x.title}, second pass on day ${x.day}`).toBe(true);
  // Optional Java never comes before essential Java it builds on.
  for (const x of all) if (x.b.area === 'cs61b' && x.b.priority > 1 && where.has(x.b.id) && !earlier(x.b.id))
    for (const id of open) if (place.get(id)! < place.get(x.b.id)!) expect(where.get(id)!, `${x.b.id} before ${id}`).toBeLessThan(where.get(x.b.id)!);

  // Nothing disappears without being listed.
  const covered = (id: string) => (id === 'd01-setup' && Object.keys(s.minimum).includes('1:0')) || plan.days.some((d) => d.checkpoint && s.checkpoints[d.checkpoint.id] && d.blocks.some((b) => b.id === id && b.action === 'checkpoint'));
  for (const x of all) if (!deck(x.b) && !s.blocks[x.b.id]?.done && !covered(x.b.id)) expect(where.has(x.b.id) || listed.has(x.b.id), `${x.b.id} is on a day or listed`).toBe(true);
  for (const id of listed.keys()) expect(where.has(id), `${id} is listed as dropped but still planned`).toBe(false);
  for (const m of e.moves) expect(where.get(m.block.id)! / 100 | 0, m.block.id).toBe(m.to);

  // Setup comes first until it is done.
  if (!s.blocks['d01-setup']?.done && !covered('d01-setup')) expect(ahead[0].blocks[0].id).toBe('d01-setup');
  return e;
}

describe('random histories', { timeout: 60_000 }, () => {
  it('keep every planning rule, today and on every later day', () => {
    for (let seed = 1; seed <= 500; seed++) {
      const { s, n } = history(seed);
      try { check(s, n); } catch (err) { (err as Error).message = `seed ${seed}, day ${n}: ${(err as Error).message}`; throw err; }
    }
  });
  it('never reshuffle a day while it is being worked on', () => {
    for (let seed = 1; seed <= 300; seed++) {
      const { r, s, n } = history(seed), before = effectivePlan(plan, s, day(n));
      for (const how of ['some', 'minimum', 'full']) {
        live(s, n, r, how);
        const now = effectivePlan(plan, s, day(n));
        expect(layout(now, n), `seed ${seed}, day ${n}, ${how}`).toEqual(layout(before, n));
        expect(now.days[n - 1].minimum).toEqual(before.days[n - 1].minimum);
        expect(now.days[n - 1].theme).toBe(before.days[n - 1].theme);
      }
    }
  });
  it('deliver tomorrow what today promised, when today gets done', () => {
    for (let seed = 1; seed <= 300; seed++) {
      const { s, n } = history(seed);
      if (n === 24) continue;
      const before = effectivePlan(plan, s, day(n));
      for (const b of before.days[n - 1].blocks) done(s, b.id, day(n));
      expect(layout(effectivePlan(plan, s, day(n + 1)), n + 1), `seed ${seed}, day ${n}`).toEqual(layout(before, n + 1));
    }
  });
  it('replay past days exactly as they were shown', () => {
    for (let seed = 1; seed <= 200; seed++) {
      const { s, n } = history(seed);
      if (s.startFrom) continue;
      const e = effectivePlan(plan, s, day(n));
      for (const p of range(1, n)) expect(e.days[p - 1].blocks.map((b) => b.id), `seed ${seed}, day ${p} seen from ${n}`).toEqual(effectivePlan(plan, s, day(p)).days[p - 1].blocks.map((b) => b.id));
    }
  });
});

describe('minimum days only', () => {
  it('move on from Day 1 and reach the end, one written day at a time', () => {
    const s = fresh();
    for (const n of range(1, 24)) {
      const d = effectivePlan(plan, s, day(n)).days[n - 1];
      expect(d.minimum.map((m) => m.key), `day ${n}`).toEqual(plan.days[n - 1].minimum.map((_, i) => `${n}:${i}`));
      expect(d.blocks.some((b) => b.id === 'd01-setup'), `day ${n} setup`).toBe(n === 1);
      s.minimumOn[n] = true;
      for (const m of d.minimum) s.minimum[m.key] = day(n);
      expect(minimumDoneOn(s, d)).toBe(day(n));
    }
  });
  it('count the setup item as setup, even when the rest of Day 1 is still open', () => {
    const s = { ...fresh(), minimumOn: { 1: true }, minimum: { '1:0': day(1) } };
    const e = effectivePlan(plan, s, day(2));
    expect(e.days.slice(1).some((d) => d.blocks.some((b) => b.id === 'd01-setup'))).toBe(false);
    expect(e.days[1].blocks[0].id).toBe('d01-java');
    expect(e.days[1].minimum[0].block).toBe('d01-java');
  });
});
