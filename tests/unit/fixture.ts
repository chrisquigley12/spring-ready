import type { BlockT, DayT, PlanT } from '../../scripts/schema.ts';
import { addDays } from '../../src/lib/dates.ts';
import { blankProblem, blankState, type Outcome, type State } from '../../src/lib/state.ts';

const START = '2026-12-26';
const pad = (n: number) => String(n).padStart(2, '0');
const block = (id: string, area: BlockT['area'], minutes: number, priority: number, extra: Partial<BlockT> = {}): BlockT =>
  ({ id, area, title: id, minutes, goal: 'g', priority, steps: [], lessons: [], problems: [], links: [], references: [], ...extra });

/** 24 days: Java 55 + 50 (essential), interview 40 (2), Data C8 25 (3), review 10. Day 7 is a 75-minute checkpoint. */
export function fixturePlan(): PlanT {
  const days: DayT[] = Array.from({ length: 24 }, (_, i) => {
    const n = i + 1, d = `d${pad(n)}`;
    const java = n === 7
      ? [block(`${d}-check`, 'cs61b', 75, 1, { action: 'checkpoint' }), block(`${d}-java`, 'cs61b', 30, 1)]
      : [block(`${d}-java`, 'cs61b', 55, 1), block(`${d}-java2`, 'cs61b', 50, 1)];
    return {
      day: n, date: addDays(START, i), theme: `Theme ${n}`, why: 'w', weeklyReview: false,
      blocks: [...java, block(`${d}-interview`, 'interview', 40, 2), block(`${d}-data8`, 'data8', 25, 3), block(`${d}-review`, 'review', 10, 1, { action: 'checkin' })],
      minimum: [{ block: java[0].id, minutes: 35, do: 'x', problems: [] }, { block: `${d}-review`, minutes: 10, do: 'y', problems: [] }],
      ...(n === 7 ? { checkpoint: { id: 'check1', title: 'Checkpoint 1', minutes: 75, problems: ['a', 'b', 'c', 'd'], passPoints: 3 } } : {}),
      ...(n === 8 ? { reteach: { theme: 'Second pass', blocks: [block('d08-java', 'cs61b', 55, 1, { title: 'Second pass block' })] } } : {}),
    };
  });
  return { start: START, end: '2027-01-18', classesStart: '2027-01-19', days };
}
export const day = (n: number) => addDays(START, n - 1);

/** Finishes every block of the given days on their own dates. */
export function finish(s: State, plan: PlanT, days: number[], skip: string[] = []): State {
  const blocks = { ...s.blocks };
  for (const n of days) for (const b of plan.days[n - 1].blocks) if (!skip.includes(b.id)) blocks[b.id] = { done: day(n), seconds: b.minutes * 60 };
  return { ...s, blocks };
}
export const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
export const solve = (s: State, id: string, date: string, outcome: Outcome): State =>
  ({ ...s, problems: { ...s.problems, [id]: { ...blankProblem(), solves: [{ date, outcome, seconds: 60 }] } } });
export const fresh = () => ({ ...blankState(), firstUse: START });
