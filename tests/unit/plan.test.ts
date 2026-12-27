import { describe, expect, it } from 'vitest';
import { contentDayOn, dayAsSeen, dayStatus, effectivePlan, FULL_DAY, minimumDoneOn, scoreCheckpoint, streak } from '../../src/lib/plan.ts';
import type { State } from '../../src/lib/state.ts';
import { day, finish, fixturePlan, fresh, range, solve } from './fixture.ts';

const plan = fixturePlan();
const total = (bs: { minutes: number }[]) => bs.reduce((n, b) => n + b.minutes, 0);
const ids = (s: State, n: number, today: string) => effectivePlan(plan, s, today).days[n - 1].blocks.map((b) => b.id);

describe('replanning', () => {
  it('leaves the plan alone when nothing is overdue', () => {
    const e = effectivePlan(plan, fresh(), day(1));
    expect(e.moves).toEqual([]); expect(e.drops).toEqual([]);
    expect(e.days.map((d) => d.blocks.map((b) => b.id))).toEqual(plan.days.map((d) => d.blocks.map((b) => b.id)));
  });

  it('moves missed essential blocks and drops the rest, with reasons', () => {
    const s = finish(fresh(), plan, [1, 2], ['d02-java2', 'd02-data8']);
    const e = effectivePlan(plan, s, day(3));
    expect(e.moves).toHaveLength(1);
    expect(e.moves[0]).toMatchObject({ from: 2, to: 3, block: { id: 'd02-java2' } });
    expect(e.moves[0].reason).toBeTruthy();
    // 50 minutes needs both the 25-minute priority 3 block and the 40-minute priority 2 block.
    expect(e.days[2].replaced.map((b) => b.id)).toEqual(['d03-data8', 'd03-interview']);
    expect(e.drops.map((d) => d.block.id).sort()).toEqual(['d02-data8', 'd03-data8', 'd03-interview']);
    expect(e.drops.every((d) => d.reason)).toBe(true);
    expect(e.days[2].blocks[0]).toMatchObject({ id: 'd02-java2', from: 2 });
  });

  it('gives up only the priority 3 block when that is enough', () => {
    const p = fixturePlan();
    p.days[1].blocks[1].minutes = 20;
    const s = finish(fresh(), p, [1, 2], ['d02-java2']);
    expect(effectivePlan(p, s, day(3)).days[2].replaced.map((b) => b.id)).toEqual(['d03-data8']);
  });

  it('keeps an early block that a later, bigger one made unnecessary', () => {
    const p = fixturePlan();
    p.days[1].blocks[1].minutes = 40;
    const s = finish(fresh(), p, [1, 2], ['d02-java2']);
    expect(effectivePlan(p, s, day(3)).days[2].replaced.map((b) => b.id)).toEqual(['d03-interview']);
  });

  it('never exceeds 180 minutes and never stacks two days of work, however much was missed', () => {
    for (let n = 1; n <= 24; n++) {
      const e = effectivePlan(plan, fresh(), day(n));
      for (const d of e.days.slice(n - 1)) {
        expect(total(d.blocks)).toBeLessThanOrEqual(FULL_DAY);
        expect(new Set(d.blocks.map((b) => b.id)).size).toBe(d.blocks.length);
      }
      const all = e.days.slice(n - 1).flatMap((d) => d.blocks.map((b) => b.id));
      expect(new Set(all).size).toBe(all.length);
    }
  });

  it('accounts for every undone past block as moved or dropped', () => {
    const e = effectivePlan(plan, fresh(), day(12));
    const seen = new Set([...e.moves.map((m) => m.block.id), ...e.drops.map((d) => d.block.id)]);
    for (const d of plan.days.slice(0, 11)) for (const b of d.blocks) expect(seen.has(b.id), b.id).toBe(b.area !== 'review');
  });

  it('does not reshuffle today while blocks are being checked off', () => {
    let s = finish(fresh(), plan, [1], ['d01-java', 'd01-java2']);
    const today = day(2), before = effectivePlan(plan, s, today);
    for (const b of before.days[1].blocks) {
      s = { ...s, blocks: { ...s.blocks, [b.id]: { done: today, seconds: 0 } } };
      expect(ids(s, 2, today)).toEqual(before.days[1].blocks.map((x) => x.id));
      expect(ids(s, 3, today)).toEqual(before.days[2].blocks.map((x) => x.id));
    }
  });

  it('stops carrying a block once it is done on its new day', () => {
    let s = finish(fresh(), plan, [1], ['d01-java']);
    s = finish(s, plan, [2], ['d02-interview', 'd02-data8']);
    s.blocks['d01-java'] = { done: day(2), seconds: 0 };
    expect(effectivePlan(plan, s, day(3)).moves).toEqual([]);
    expect(dayStatus(plan, s, 2, day(3))).toBe('done');
  });

  it('never carries or lists review blocks: every day has its own', () => {
    const e = effectivePlan(plan, finish(fresh(), plan, [1], ['d01-review']), day(2));
    expect(e.moves).toEqual([]); expect(e.drops).toEqual([]);
  });

  it('keeps moved blocks in their original order', () => {
    const e = effectivePlan(plan, finish(fresh(), plan, [1]), day(5));
    const order = plan.days.flatMap((d) => d.blocks.map((b) => b.id));
    const at = e.moves.map((m) => [order.indexOf(m.block.id), m.to]);
    for (let i = 1; i < at.length; i++) { expect(at[i][0]).toBeGreaterThan(at[i - 1][0]); expect(at[i][1]).toBeGreaterThanOrEqual(at[i - 1][1]); }
  });

  it('says so when essential work no longer fits', () => {
    const s = finish(fresh(), plan, range(1, 23), ['d22-java', 'd22-java2']);
    const e = effectivePlan(plan, s, day(24));
    // Both missed blocks come first, and the plan gives up its own last block instead.
    expect(e.moves.map((m) => m.block.id)).toEqual(['d22-java', 'd22-java2']);
    expect(e.drops.filter((d) => d.kind === 'no-room').map((d) => d.block.id)).toEqual(['d24-java2']);
  });

  it('drops everything open after the last day', () => {
    const e = effectivePlan(plan, fresh(), '2027-01-19');
    expect(e.moves).toEqual([]);
    expect(e.drops.length).toBe(plan.days.flatMap((d) => d.blocks).length - 24);
  });

  it('lets the rest of a minimum day go instead of moving it', () => {
    const s = finish(fresh(), plan, [1]);
    s.minimumOn = { 2: true };
    s.minimum = { '2:0': day(2), '2:1': day(2) };
    const e = effectivePlan(plan, s, day(3));
    expect(e.moves).toEqual([]);
    expect(e.drops.map((d) => [d.block.id, d.kind])).toEqual(['java', 'java2', 'interview', 'data8'].map((x) => [`d02-${x}`, 'minimum']));
    expect(dayStatus(plan, s, 2, day(3))).toBe('minimum');
  });

  it('still moves a skipped essential block when the finished blocks happen to cover the minimum', () => {
    const s = finish(fresh(), plan, [1, 2], ['d02-java2']);
    expect(minimumDoneOn(s, dayAsSeen(plan, s, 2, day(3)))).toBe(day(2));
    expect(effectivePlan(plan, s, day(3)).moves.map((m) => m.block.id)).toEqual(['d02-java2']);
  });
});

describe('checkpoints', () => {
  const taken = (outcomes: ('alone' | 'hints' | 'read')[], on = 7, declined = false) => {
    let s = finish(fresh(), plan, range(1, 7));
    s.checkpoints = { check1: { date: day(on), startedAt: 1, finishedAt: 2, declined, short: null } };
    outcomes.forEach((o, i) => { s = solve(s, 'abcd'[i], day(on), o); });
    return s;
  };
  it('scores alone 1, with hints 0.5, read 0', () => {
    expect(scoreCheckpoint(plan.days[6], taken(['alone', 'hints', 'read']))).toMatchObject({ points: 1.5, of: 4, weak: true });
    expect(scoreCheckpoint(plan.days[6], fresh())).toBeNull();
  });
  it('ignores later re-solves', () => {
    const s = taken(['read']);
    s.problems.a.solves.push({ date: day(9), outcome: 'alone', seconds: 1 });
    expect(scoreCheckpoint(plan.days[6], s)!.points).toBe(0);
  });
  it('switches the next day to its second-pass blocks when weak', () => {
    const d = effectivePlan(plan, taken(['alone', 'hints']), day(8)).days[7];
    expect(d.theme).toBe('Second pass');
    expect(d.blocks[0].title).toBe('Second pass block');
    expect(total(d.blocks)).toBe(FULL_DAY);
    expect(d.reteach?.weak).toBe(true);
  });
  it('keeps the normal day after a pass, at exactly the pass mark, and when declined', () => {
    expect(effectivePlan(plan, taken(['alone', 'alone', 'alone']), day(8)).days[7]).toMatchObject({ theme: 'Theme 8', reteach: null });
    const d = effectivePlan(plan, taken([], 7, true), day(8)).days[7];
    expect(d.theme).toBe('Theme 8'); expect(d.reteach?.declined).toBe(true);
  });
  it('moves a missed checkpoint as one unit, ahead of a lower essential block if it must', () => {
    const s = finish(fresh(), plan, range(1, 7), ['d07-check']);
    const e = effectivePlan(plan, s, day(8));
    const m = e.moves.find((x) => x.block.id === 'd07-check')!;
    expect(m.to).toBe(8);
    expect(e.days[7].blocks[0].id).toBe('d07-check');
    // The displaced essential block moves on rather than disappearing.
    expect(e.moves.some((x) => x.block.id === 'd08-java2' && x.to === 9)).toBe(true);
    for (const d of e.days) expect(total(d.blocks)).toBeLessThanOrEqual(FULL_DAY);
  });
  it('schedules the second pass after a late checkpoint', () => {
    const s = taken(['read'], 8);
    s.blocks['d07-check'] = { done: day(8), seconds: 0 };
    expect(effectivePlan(plan, s, day(8)).days[7].reteach).toBeNull();
    const e = effectivePlan(plan, finish(s, plan, [8], ['d08-interview', 'd08-data8']), day(9));
    expect(e.days[8].blocks[0]).toMatchObject({ id: 'd08-java-again', title: 'Second pass block' });
  });
});

describe('late start', () => {
  it('begins with Day 1 today and drops the tail', () => {
    const s = { ...fresh(), firstUse: day(4), startFrom: day(4) };
    const e = effectivePlan(plan, s, day(4));
    expect(e.offset).toBe(3); expect(e.moves).toEqual([]);
    expect(e.days[3].content?.day).toBe(1);
    expect(e.days[23].content?.day).toBe(21);
    expect(new Set(e.drops.map((d) => d.day))).toEqual(new Set([22, 23, 24]));
    expect(e.drops.every((d) => d.kind === 'late-start')).toBe(true);
    expect(dayStatus(plan, s, 2, day(4))).toBe('skipped');
    expect(contentDayOn(plan, s, day(5))).toBe(2);
  });
  it('counts earlier days as missed until then', () => {
    expect(dayStatus(plan, { ...fresh(), firstUse: day(4) }, 2, day(4))).toBe('missed');
  });
});

describe('streak and status', () => {
  it('counts finished days and does not hold today against it', () => {
    const s = finish(fresh(), plan, [1, 2, 3]);
    expect(streak(plan, s, day(4))).toBe(3);
    expect(streak(plan, finish(s, plan, [4]), day(4))).toBe(4);
    expect(streak(plan, s, day(5))).toBe(0);
    expect(streak(plan, fresh(), day(1))).toBe(0);
    expect(streak(plan, fresh(), '2026-12-20')).toBe(0);
  });
  it('is kept by a minimum day but not by catching up later', () => {
    const s = finish(fresh(), plan, [1, 3]);
    s.minimum = { '2:0': day(2), '2:1': day(2) };
    expect(streak(plan, s, day(4))).toBe(3);
    s.minimum['2:1'] = day(3);
    expect(streak(plan, s, day(4))).toBe(1);
  });
  it('uses the setup minimum until setup is done', () => {
    const s = fresh();
    const first = (n: number) => dayAsSeen(plan, s, n, day(n)).minimum;
    expect(first(3).map((m) => [m.key, m.block])).toEqual([['1:0', 'd01-java'], ['3:1', 'd03-review']]);
    s.blocks['d01-java'] = { done: day(3), seconds: 0 };
    expect(first(3)[0].block).toBe('d01-java');
    expect(first(4)[0].block).toBe('d01-java2');
  });
  it('calls a day missed when its work was only caught up later', () => {
    const s = fresh(), block = plan.days[0].blocks[0].id;
    s.blocks[block] = { done: day(4), seconds: 0 };
    expect(dayStatus(plan, s, 1, day(5))).toBe('missed');
    s.blocks[block] = { done: day(1), seconds: 0 };
    expect(dayStatus(plan, s, 1, day(5))).toBe('partly');
  });
  it('counts a day whose blocks were partly replaced', () => {
    const s = finish(fresh(), plan, [1, 2], ['d01-java', 'd02-interview', 'd02-data8']);
    s.blocks['d01-java'] = { done: day(2), seconds: 0 };
    expect(streak(plan, s, day(3))).toBe(1);
  });
  it('survives past the last day', () => {
    expect(streak(plan, finish(fresh(), plan, range(1, 24)), '2027-01-25')).toBe(24);
  });
  it('names each status', () => {
    const s = finish(fresh(), plan, [1, 2], ['d02-java']);
    expect(range(1, 5).map((n) => dayStatus(plan, s, n, day(4)))).toEqual(['done', 'partly', 'missed', 'today', 'upcoming']);
  });
  it('replays a past day as it was seen', () => {
    const s = finish(fresh(), plan, [1], ['d01-java']);
    expect(dayAsSeen(plan, s, 1, day(5)).blocks.map((b) => b.id)).toEqual(plan.days[0].blocks.map((b) => b.id));
    expect(dayAsSeen(plan, s, 2, day(5)).blocks[0].from).toBe(1);
  });
});
