import { describe, expect, it, vi } from 'vitest';
import type { CardT, LessonMetaT, ProblemMetaT } from '../../scripts/schema.ts';
import { checkAnswers, hasAttempt, matches, newCode, outcomeOf, stuckLeft, TEN_MINUTES } from '../../src/lib/answers.ts';
import { addDays, clock, daysBetween, isIso, isoOf, isSunday, minutesText } from '../../src/lib/dates.ts';
import { effectivePlan } from '../../src/lib/plan.ts';
import { hoursByArea, needsBackup, neetcodeCount, patternCounts, solveCounts, verdict } from '../../src/lib/progress.ts';
import { aheadCards, buildQueue, gradeAhead, gradeCard, NEW_PER_DAY, nextBox, queueFor, retention } from '../../src/lib/scheduler.ts';
import { BEFORE_IMPORT_KEY, blankProblem, blankState, DAMAGED_KEY, exportText, KEY, load, MAX_CHARS, migrate, normalize, readImport, replaceSaved, save, VERSION } from '../../src/lib/state.ts';
import { elapsed, pause, setDone, start } from '../../src/lib/timer.ts';
import { day, finish, fixturePlan, fresh, range, solve } from './fixture.ts';

const plan = fixturePlan();
const memory = (init: Record<string, string> = {}) => {
  const m = new Map(Object.entries(init));
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => { m.set(k, v); }, m };
};

describe('dates', () => {
  it('uses the local calendar day around midnight', () => {
    expect(isoOf(new Date(2026, 11, 26, 23, 59, 59))).toBe('2026-12-26');
    expect(isoOf(new Date(2026, 11, 27, 0, 0, 0))).toBe('2026-12-27');
  });
  it('counts days across a DST change, a month and a year', () => {
    expect(addDays('2027-03-13', 2)).toBe('2027-03-15');
    expect(daysBetween('2027-03-13', '2027-03-15')).toBe(2);
    expect(daysBetween('2026-12-26', '2027-01-19')).toBe(24);
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
  });
  it('rejects impossible dates', () => {
    expect(isIso('2027-02-30')).toBe(false); expect(isIso('2027-2-3')).toBe(false); expect(isIso(null)).toBe(false); expect(isIso('2027-02-28')).toBe(true);
  });
  it('formats', () => {
    expect(isSunday('2026-12-27')).toBe(true);
    expect(minutesText(180)).toBe('3 h'); expect(minutesText(95)).toBe('1 h 35 min');
    expect(clock(65)).toBe('1:05'); expect(clock(3725)).toBe('1:02:05'); expect(clock(-4)).toBe('0:00');
  });
});

describe('answers', () => {
  it('ignores case, whitespace and curly quotes', () => {
    expect(matches(' I <  nums.Length ', ['i < nums.length'])).toBe(true);
    expect(matches('\u201chi\u201d', ['"hi"'])).toBe(true);
    expect(matches('', [''])).toBe(false); expect(matches('8', ['9'])).toBe(false);
  });
  it('marks each question', () => expect(checkAnswers(['9', '', 'x'], [['9'], ['1'], ['y']])).toEqual([true, null, false]));

  const meta = { id: 'p', type: 'write' } as ProblemMetaT;
  const starter = 'def f(xs):\n    pass\n';
  it('does not accept the starter, comments or blank lines as an attempt', () => {
    expect(newCode(starter, starter, true).chars).toBe(0);
    expect(newCode('def f(xs):\n  # I am not sure what to do here at all\n\n    pass', starter, true).chars).toBe(0);
    expect(hasAttempt(meta, { ...blankProblem(), attempt: starter + '    x = 1' }, starter)).toBe(false);
  });
  it('accepts a short real attempt', () =>
    expect(hasAttempt(meta, { ...blankProblem(), attempt: 'def f(xs):\n    return [x for x in xs if x]' }, starter)).toBe(true));
  it('wants every trace question answered and checked', () => {
    const t = { id: 't', type: 'trace', answers: [['1'], ['2']] } as ProblemMetaT;
    expect(hasAttempt(t, { ...blankProblem(), answers: ['5'], checked: true }, '')).toBe(false);
    expect(hasAttempt(t, { ...blankProblem(), answers: ['5', '6'] }, '')).toBe(false);
    expect(hasAttempt(t, { ...blankProblem(), answers: ['5', '6'], checked: true }, '')).toBe(true);
  });
  const java = 'package day01;\n\npublic class FirstMethods {\n    public static int larger(int a, int b) {\n        throw new UnsupportedOperationException("TODO: larger");\n    }\n}\n';
  const wrote = (attempt: string) => hasAttempt({ ...meta, runner: 'java' } as ProblemMetaT, { ...blankProblem(), attempt }, java);
  it.each([
    ['one added letter', java.replace('TODO', 'TODOx')], ['a comment', java.replace('throw', '// I have no idea where to begin here\n        throw')],
    ['a long note in the message', java.replace('TODO: larger', 'TODO: largerabcdefghijklmnop')], ['new spacing', java.replaceAll('    ', '\t\t')],
    ['the starter twice', java + java], ['the starter three times, once edited', java + java.replace('TODO', 'TODOx') + java],
    ['moved lines', java.split('\n').reverse().join('\n')], ['a deleted line', java.replace(/.*throw.*\n/, '')], ['one long word', java.replace('throw', 'asdfasdfasdfasdf throw')],
  ])('does not take %s for an attempt', (_, text) => expect(wrote(text)).toBe(false));
  it.each([
    ['a one-line answer', java.replace(/throw.*/, 'return a > b ? a : b;')], ['a wrong but real try', java.replace(/throw.*/, 'if (a > b) return a;')], ['only the new part, pasted', 'if (a > b) { return a; }'],
  ])('takes %s for an attempt', (_, text) => expect(wrote(text)).toBe(true));
  it('keeps Python integer division out of the comment rule', () =>
    expect(newCode('n = a // b + 1', '', true).pieces).toBeGreaterThan(newCode('n = a // b + 1', '').pieces));
  it('wants plausible answers in trace and fill', () => {
    const t = { id: 't', type: 'fill', answers: [['=='], ['nums[0]'], ['i++']] } as ProblemMetaT;
    const ok = (...answers: string[]) => hasAttempt(t, { ...blankProblem(), answers, checked: true }, '');
    expect(ok('?', '?', '?')).toBe(false); expect(ok('...', '1', '2')).toBe(false); expect(ok('x', 'x', 'x')).toBe(false); expect(ok('!=', '??', 'i')).toBe(false);
    expect(ok('!=', 'nums', 'i')).toBe(true); expect(ok('==', '0', '0')).toBe(true);
  });
  it('names the outcome and times the stuck timer', () => {
    expect(outcomeOf(blankProblem())).toBe('alone');
    expect(outcomeOf({ ...blankProblem(), hints: 1 })).toBe('hints');
    expect(outcomeOf({ ...blankProblem(), hints: 3, solution: true })).toBe('read');
    expect(stuckLeft({ ...blankProblem(), stuckAt: 1000 }, 1000 + TEN_MINUTES + 5)).toBe(0);
    expect(stuckLeft(blankProblem(), 1)).toBeNull();
  });
});

describe('scheduler', () => {
  it('spaces new cards 0, 1, 3 and 7 days out', () => {
    const due = (g: 'again' | 'hard' | 'good' | 'easy') => gradeCard(undefined, g, day(1)).due;
    expect([due('again'), due('hard'), due('good'), due('easy')]).toEqual([day(1), day(2), day(4), day(8)]);
  });
  it('moves up on good, resets on again, caps at 14 days', () => {
    expect(nextBox(2, 'good')).toBe(3); expect(nextBox(2, 'hard')).toBe(2); expect(nextBox(4, 'easy')).toBe(4); expect(nextBox(3, 'again')).toBe(0);
    const c = gradeCard({ box: 3, due: day(8), added: day(1), last: day(1), reps: 1, lapses: 0 }, 'again', day(8));
    expect(c).toMatchObject({ box: 0, due: day(8), lapses: 1, reps: 2, added: day(1) });
  });
  const cards = range(1, 30).map((i) => ({ id: `c${i}`, area: 'cs61b', lesson: i <= 20 ? 'l1' : 'l5', front: `f${i}`, back: 'b' })) as CardT[];
  const deck = { cards, lessons: [{ id: 'l1', day: 1 }, { id: 'l5', day: 5 }] as LessonMetaT[], problems: [{ id: 'p1', title: 'P1', pattern: 'x', topic: 'y' }] as ProblemMetaT[] };
  it('holds new cards until their lesson day and caps them per day', () => {
    expect(buildQueue(deck, fresh(), day(1), 0)).toEqual([]);
    expect(buildQueue(deck, fresh(), day(1), 1).map((c) => c.id)).toEqual(cards.slice(0, NEW_PER_DAY).map((c) => c.id));
    const s = fresh();
    for (const c of cards.slice(0, 10)) s.cards[c.id] = gradeCard(undefined, 'good', day(1));
    expect(buildQueue(deck, s, day(1), 1)).toHaveLength(2);
    expect(buildQueue(deck, s, day(2), 2)).toHaveLength(10);
  });
  it('puts overdue cards first and includes problems and errors', () => {
    const s = fresh();
    s.cards = { c2: gradeCard(undefined, 'hard', day(2)), c1: gradeCard(undefined, 'hard', day(1)), 'problem:p1': queueFor(undefined, day(1)), 'problem:gone': queueFor(undefined, day(1)), 'error:e1': queueFor(undefined, day(1)) };
    s.errors = [{ id: 'e1', date: day(1), problem: 'Q', problemId: null, mistake: 'm', rule: 'r', pattern: '' }];
    const q = buildQueue(deck, s, day(3), 0);
    expect(q.map((c) => c.id)).toEqual(['c1', 'problem:p1', 'error:e1', 'c2']);
    expect(q[2].back).toBe('m\n\nr');
  });
  it('measures retention on repeat reviews only', () => {
    expect(retention(fresh())).toBeNull();
    expect(retention({ ...fresh(), reviews: { [day(1)]: { n: 14, again: 1, fresh: 10 } } })).toBe(0.75);
  });
});

describe('timer', () => {
  const planned = () => 25;
  it('survives a reload and adds up across pauses', () => {
    let s = start(fresh(), 'a', 1000, planned);
    s = migrate(JSON.parse(JSON.stringify(s)));
    expect(elapsed(s, 'a', 61_000)).toBe(60);
    s = pause(s, 61_000, planned).state;
    s = start(s, 'a', 100_000, planned);
    expect(elapsed(s, 'a', 130_000)).toBe(90);
  });
  it('runs one block at a time', () => {
    const s = start(start(fresh(), 'a', 0, planned), 'b', 60_000, planned);
    expect(s.timer?.block).toBe('b'); expect(s.blocks.a.seconds).toBe(60); expect(elapsed(s, 'a', 999_999)).toBe(60);
  });
  it('trims a timer left running overnight, and says how much', () => {
    const r = pause(start(fresh(), 'a', 1, planned), 8 * 3600_000 + 1, planned);
    expect(r.state.blocks.a.seconds).toBe(25 * 60); expect(r.trimmed).toBe(8 * 3600 - 25 * 60);
    expect(pause(start(fresh(), 'a', 1, planned), 40 * 60_000 + 1, planned).trimmed).toBe(0);
  });
  it('does not go backwards if the clock does', () => expect(elapsed(start(fresh(), 'a', 5000, planned), 'a', 1000)).toBe(0));
  it('stops when its block is finished, and undo keeps the time', () => {
    let s = setDone(start(fresh(), 'a', 1, planned), 'a', true, day(1), 60_001, planned);
    expect(s.timer).toBeNull(); expect(s.blocks.a).toEqual({ done: day(1), seconds: 60 });
    s = setDone(s, 'a', false, day(1), 70_000, planned);
    expect(s.blocks.a).toEqual({ done: null, seconds: 60 });
  });
});

describe('saved state', () => {
  it('starts blank and round-trips', () => {
    const m = memory();
    expect(load(m).state).toEqual(blankState());
    const s = finish(fresh(), plan, [1]);
    expect(save(m, s)).toBeNull();
    expect(load(m).state).toEqual(s);
  });
  it('migrates version 1 block dates', () => {
    const s = migrate({ v: 1, blocks: { x: '2026-12-26' } });
    expect(s.v).toBe(VERSION); expect(s.blocks.x).toEqual({ done: '2026-12-26', seconds: 0 });
  });
  it('runs every migration step in order', () => {
    const steps = { 1: (s: Record<string, unknown>) => ({ ...s, scratch: s.scratch + 'b' }), 2: (s: Record<string, unknown>) => ({ ...s, scratch: s.scratch + 'c' }) };
    expect(migrate({ v: 1, scratch: 'a' }, steps, 3).scratch).toBe('abc');
  });
  it('keeps good parts of a partly broken state', () => {
    const s = normalize({ blocks: { a: { done: 'soon', seconds: -5 }, b: 7 }, errors: [null, { mistake: 'm' }], theme: 'pink', problems: { p: { hints: 99, solves: [{}, { date: '2026-12-26', outcome: 'alone' }] } }, timer: { block: 3 } });
    expect(s.blocks).toEqual({ a: { done: null, seconds: 0 } });
    expect(s.errors).toHaveLength(1); expect(s.theme).toBe('system'); expect(s.timer).toBeNull();
    expect(s.problems.p).toMatchObject({ hints: 3, solves: [{ outcome: 'alone', seconds: 0 }] });
  });
  it('copies unreadable data before starting over', () => {
    for (const bad of ['{"v":2,"blo', '[]', 'null']) {
      const m = memory({ [KEY]: bad }), r = load(m);
      expect(r.damaged).toBe(true); expect(m.m.get(DAMAGED_KEY)).toBe(bad);
    }
  });
  it('keeps a copy of data from a newer version', () => {
    const text = JSON.stringify({ v: 99, scratch: 'hi' }), m = memory({ [KEY]: text });
    expect(load(m).state.scratch).toBe('hi'); expect(m.m.get(DAMAGED_KEY)).toBe(text);
  });
  it('reports full and blocked storage instead of throwing', () => {
    const full = { getItem: () => null, setItem: vi.fn(() => { throw new DOMException('x', 'QuotaExceededError'); }) };
    const blocked = { getItem: () => { throw new Error('denied'); }, setItem: () => { throw new Error('denied'); } };
    expect(save(full, blankState())).toBe('full'); expect(save(blocked, blankState())).toBe('blocked');
    expect(load(blocked).blocked).toBe(true); expect(load(null).blocked).toBe(true); expect(save(null, blankState())).toBe('blocked');
  });
  it('exports and imports, and refuses other files', () => {
    const s = finish(fresh(), plan, [1, 2]);
    const r = readImport(exportText(s, 'now'));
    expect(r.ok && r.state).toEqual(s);
    expect(readImport('{').ok).toBe(false); expect(readImport('{"app":"other"}').ok).toBe(false);
    expect(readImport(JSON.stringify({ app: 'spring-ready', state: { v: 99 } })).ok).toBe(false);
  });
});

describe('progress', () => {
  it('is on track with no essential work outstanding', () => {
    expect(verdict(plan, fresh(), day(1)).level).toBe('on-track');
    expect(verdict(plan, fresh(), '2026-12-20').level).toBe('not-started');
    expect(verdict(plan, finish(fresh(), plan, range(1, 5), ['d03-data8']), day(6)).level).toBe('on-track');
  });
  it('is slightly behind after one missed Java day and names what to cut, lowest priority first', () => {
    const v = verdict(plan, finish(fresh(), plan, range(1, 5), ['d05-java', 'd05-java2']), day(6));
    expect(v).toMatchObject({ level: 'slightly-behind', behind: 105 });
    expect(v.cuts[0].block.priority).toBe(3);
    expect(v.cuts.every((c) => c.block.priority > 1)).toBe(true);
  });
  it('is behind after two', () => expect(verdict(plan, finish(fresh(), plan, range(1, 3)), day(6)).level).toBe('behind'));
  it('counts what a minimum day gave up', () => {
    const s = finish(fresh(), plan, [1]);
    s.minimumOn = { 2: true }; s.minimum = { '2:0': day(2), '2:1': day(2) };
    expect(verdict(plan, s, day(3))).toMatchObject({ level: 'slightly-behind', behind: 70 }); // 35 of 105 minutes were done
    expect(verdict(plan, s, day(3)).reason).toContain('minimum days left out');
  });
  it('counts minimum items per area, or the timer if it ran longer', () => {
    const s = finish(fresh(), plan, [1]), done = (area: string) => hoursByArea(plan, s, day(3)).find((r) => r.area === area)!.done;
    s.minimumOn = { 2: true }; s.minimum = { '2:0': day(2), '2:1': day(2) };
    expect([done('cs61b'), done('review')]).toEqual([105 + 35, 20]);
    s.blocks['d02-java'] = { done: null, seconds: 48 * 60 };
    expect(done('cs61b')).toBe(105 + 48);
    s.blocks['d02-java'] = { done: day(2), seconds: 0 };
    expect(done('cs61b'), 'a finished block is not counted twice').toBe(105 + 55);
  });
  it('is behind when every day so far was a minimum day, with the hours counted', () => {
    const s = fresh();
    for (const n of range(1, 6)) { s.minimumOn[n] = true; for (const m of effectivePlan(plan, s, day(n)).days[n - 1].minimum) s.minimum[m.key] = day(n); }
    expect(hoursByArea(plan, s, day(7)).reduce((t, r) => t + r.done, 0)).toBe(6 * 45);
    expect(verdict(plan, s, day(7)).level).toBe('behind');
  });
  it('mentions a weak checkpoint', () => {
    const s = finish(fresh(), plan, range(1, 7));
    s.checkpoints = { check1: { date: day(7), startedAt: 1, finishedAt: 2, declined: false, short: null } };
    expect(verdict(plan, s, day(8))).toMatchObject({ level: 'slightly-behind', behind: 0 });
  });
  it('adds up hours, solves and NeetCode', () => {
    const cs = hoursByArea(plan, finish(fresh(), plan, [1]), day(2)).find((r) => r.area === 'cs61b')!;
    expect(cs).toMatchObject({ planned: 24 * 105, plannedSoFar: 210, done: 105 });
    const problems = [{ id: 'a', neetcode: true }, { id: 'b', neetcode: true }, { id: 'c' }] as ProblemMetaT[];
    let s = solve(solve(solve(fresh(), 'a', day(1), 'hints'), 'b', day(1), 'read'), 'c', day(1), 'alone');
    s = { ...s, neetcodeStart: 7 };
    expect(solveCounts(problems, s)).toEqual({ alone: 1, hints: 1, read: 1, total: 3 });
    expect(neetcodeCount(problems, s)).toBe(8);
  });
  it('asks for a backup after a week, only when there is something to lose', () => {
    expect(needsBackup(fresh(), day(20))).toBe(false);
    const s = finish(fresh(), plan, [1]);
    expect(needsBackup(s, day(8))).toBe(false); expect(needsBackup(s, day(9))).toBe(true);
    expect(needsBackup({ ...s, lastExport: day(8) }, day(9))).toBe(false);
  });
  it('groups errors by pattern', () => {
    const e = (pattern: string) => ({ id: pattern, date: day(1), problem: '', problemId: null, mistake: '', rule: '', pattern });
    expect(patternCounts([e('Off by one'), e('off by one '), e('aliasing'), e('')])).toEqual([['off by one', 2], ['aliasing', 1], ['untagged', 1]]);
  });
});

describe('replacing everything', () => {
  /** Holds `room` characters in all, like a real browser. */
  const small = (room: number, init: Record<string, string>) => {
    const m = new Map(Object.entries(init));
    return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => {
      const rest = [...m].reduce((n, [key, x]) => n + (key === k ? 0 : x.length), 0);
      if (rest + v.length > room) throw new DOMException('full', 'QuotaExceededError');
      m.set(k, v);
    } };
  };
  const mine = { ...blankState(), scratch: 'mine' }, old = JSON.stringify(mine);
  it('reports success only when both the new state and the copy are stored', () => {
    const store = small(1e6, { [KEY]: old });
    expect(replaceSaved(store, { ...blankState(), scratch: 'new' }, mine, '2027-01-02')).toEqual({ ok: true });
    expect(load(store).state.scratch).toBe('new');
    expect(JSON.parse(store.getItem(BEFORE_IMPORT_KEY)!).state.scratch).toBe('mine');
  });
  it.each([['more than the browser allows', MAX_CHARS + 1, 1e9], ['more than there is room for', 5000, 4000], ['no room for the copy', 2000, old.length + 2100]])('changes nothing with %s', (_, size, room) => {
    const store = small(room, { [KEY]: old }), r = replaceSaved(store, { ...blankState(), scratch: 'x'.repeat(size) }, mine, '2027-01-02');
    expect(r).toMatchObject({ ok: false, error: expect.stringMatching(/nothing was changed/i) });
    expect(store.getItem(KEY)).toBe(old); expect(store.getItem(BEFORE_IMPORT_KEY)).toBeNull();
  });
});

describe('reviewing ahead', () => {
  const log = { box: 3, due: '2027-01-08', added: '2026-12-26', last: '2027-01-01', reps: 3, lapses: 0 };
  const cards = [{ id: 'a', area: 'data8', lesson: 'l', front: 'f', back: 'b' }, { id: 'b', area: 'cs61b', lesson: 'l', front: 'f', back: 'b' }, { id: 'new', area: 'data8', lesson: 'l', front: 'f', back: 'b' }] as CardT[];
  const deck = { cards, lessons: [], problems: [] }, s = { ...blankState(), cards: { a: log, b: { ...log, due: '2027-01-02' } } };
  it('offers started cards that are not due, by course', () => {
    expect(aheadCards(deck, s, '2027-01-02').map((c) => c.id)).toEqual(['a']);
    expect(aheadCards(deck, s, '2027-01-01').map((c) => c.id)).toEqual(['b', 'a']);
    expect(aheadCards(deck, s, '2027-01-01', 'data8').map((c) => c.id)).toEqual(['a']);
  });
  it('leaves the date alone when remembered, and brings a forgotten card back tomorrow', () => {
    for (const g of ['hard', 'good', 'easy'] as const) expect(gradeAhead(log, g, '2027-01-02')).toEqual(log);
    expect(gradeAhead(log, 'again', '2027-01-02')).toMatchObject({ box: 1, due: '2027-01-03', lapses: 1 });
  });
  it('holds back new cards for a lesson that moved to a later day', () => {
    const d = { ...deck, lessons: [{ id: 'l', day: 1 }] as LessonMetaT[] };
    expect(buildQueue(d, blankState(), '2027-01-02', 5)).toHaveLength(3);
    expect(buildQueue(d, blankState(), '2027-01-02', 5, new Set(['l']))).toHaveLength(0);
  });
});
