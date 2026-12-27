/** Everything the reader creates. One object, one localStorage key, never sent anywhere. */
import { isIso, type Iso } from './dates.ts';

export const VERSION = 2;

export interface BlockLog { done: Iso | null; seconds: number }
export type Outcome = 'alone' | 'hints' | 'read';
export interface Solve { date: Iso; outcome: Outcome; seconds: number }
export interface ProblemLog {
  attempt: string; answers: string[]; checked: boolean;
  /** How many hints are open, 0 to 3. */
  hints: number; solution: boolean;
  /** Set when the reader says they tried for 10 minutes. */
  tried: boolean;
  /** When the 10-minute stuck timer started (ms). */
  stuckAt: number | null;
  seconds: number;
  /** This round has a result. Cleared by "Start over". */
  recorded: boolean;
  /** Oldest first. The latest entry is the current status. */
  solves: Solve[];
}
export interface CardLog { box: number; due: Iso; added: Iso; last: Iso | null; reps: number; lapses: number }
export interface ErrorEntry { id: string; date: Iso; problem: string; problemId: string | null; mistake: string; rule: string; pattern: string }
export interface Checkin { alone: number; help: number; confidence: number; applications: number }
export interface Weekly { date: Iso; wins: string; patterns: string; adjust: string }
export interface CheckpointRun {
  date: Iso; startedAt: number; finishedAt: number | null; declined: boolean;
  /** Set when it was taken on a minimum day: only these problems, with their own clock. */
  short: { problems: string[]; minutes: number } | null;
}
export interface EthicsPlan { course: string; items: { id: string; text: string; done: boolean }[] }
export type Theme = 'system' | 'light' | 'dark';

export interface State {
  v: number;
  firstUse: Iso | null;
  /** Set by "Start from today": Day 1's work begins on this date. */
  startFrom: Iso | null;
  blocks: Record<string, BlockLog>;
  /** Minimum-day items, keyed "<content day>:<index>". */
  minimum: Record<string, Iso>;
  /** Content days switched to the 45-minute version. */
  minimumOn: Record<string, boolean>;
  lessons: Record<string, Iso>;
  problems: Record<string, ProblemLog>;
  cards: Record<string, CardLog>;
  /** Per day: cards graded, graded "again", and seen for the first time. */
  reviews: Record<Iso, { n: number; again: number; fresh: number }>;
  errors: ErrorEntry[];
  checkins: Record<Iso, Checkin>;
  weekly: Record<string, Weekly>;
  checklist: Record<string, Iso>;
  checkpoints: Record<string, CheckpointRun>;
  ethics: EthicsPlan;
  timer: { block: string; startedAt: number } | null;
  theme: Theme;
  neetcodeStart: number | null;
  lastExport: Iso | null;
  scratch: string;
}

export const blankProblem = (): ProblemLog => ({
  attempt: '', answers: [], checked: false, hints: 0, solution: false, tried: false, stuckAt: null, seconds: 0, recorded: false, solves: [],
});
export const blankState = (): State => ({
  v: VERSION, firstUse: null, startFrom: null, blocks: {}, minimum: {}, minimumOn: {}, lessons: {}, problems: {}, cards: {},
  reviews: {}, errors: [], checkins: {}, weekly: {}, checklist: {}, checkpoints: {}, ethics: { course: '', items: [] },
  timer: null, theme: 'system', neetcodeStart: null, lastExport: null, scratch: '',
});

type Obj = Record<string, unknown>;
const isObj = (x: unknown): x is Obj => typeof x === 'object' && x !== null && !Array.isArray(x);

/** MIGRATIONS[n] turns a version n object into version n + 1. Add one whenever the shape changes. */
export const MIGRATIONS: Record<number, (s: Obj) => Obj> = {
  // Version 1 stored block completion as a bare date: { "d01-java": "2026-12-26" }.
  1: (s) => ({
    ...s,
    blocks: Object.fromEntries(Object.entries(isObj(s.blocks) ? s.blocks : {}).map(([k, v]) =>
      [k, isObj(v) ? v : { done: v, seconds: 0 }])),
  }),
};

const num = (x: unknown, fallback = 0, min = 0, max = 1e9) =>
  typeof x === 'number' && Number.isFinite(x) ? Math.min(max, Math.max(min, x)) : fallback;
const str = (x: unknown) => typeof x === 'string' ? x : '';
const date = (x: unknown): Iso | null => isIso(x) ? x : null;
const list = (x: unknown): unknown[] => Array.isArray(x) ? x : [];
const stamp = (x: unknown) => typeof x === 'number' && Number.isFinite(x) && x > 0 ? x : null;
function map<T>(x: unknown, read: (v: unknown) => T | null): Record<string, T> {
  const out: Record<string, T> = {};
  if (isObj(x)) for (const [k, v] of Object.entries(x)) {
    const r = read(v);
    if (r !== null && k !== '__proto__') out[k] = r;
  }
  return out;
}
const outcome = (x: unknown): Outcome | null => x === 'alone' || x === 'hints' || x === 'read' ? x : null;

/** Reads anything into a valid State. Missing or malformed parts fall back to empty; the rest is kept. */
export function normalize(raw: unknown): State {
  const s = isObj(raw) ? raw : {};
  const b = blankState();
  const eth = isObj(s.ethics) ? s.ethics : {};
  const timer = isObj(s.timer) && str(s.timer.block) && stamp(s.timer.startedAt)
    ? { block: str(s.timer.block), startedAt: stamp(s.timer.startedAt)! } : null;
  return {
    ...b,
    firstUse: date(s.firstUse), startFrom: date(s.startFrom),
    blocks: map(s.blocks, (v) => isObj(v) ? { done: date(v.done), seconds: num(v.seconds) } : null),
    minimum: map(s.minimum, date),
    minimumOn: map(s.minimumOn, (v) => v === true ? true : null),
    lessons: map(s.lessons, date),
    problems: map(s.problems, (v) => !isObj(v) ? null : {
      attempt: str(v.attempt), answers: list(v.answers).map(str), checked: v.checked === true,
      hints: num(v.hints, 0, 0, 3), solution: v.solution === true, tried: v.tried === true,
      stuckAt: stamp(v.stuckAt), seconds: num(v.seconds), recorded: v.recorded === true,
      solves: list(v.solves).flatMap((x) => {
        if (!isObj(x)) return [];
        const d = date(x.date), o = outcome(x.outcome);
        return d && o ? [{ date: d, outcome: o, seconds: num(x.seconds) }] : [];
      }),
    }),
    cards: map(s.cards, (v) => {
      if (!isObj(v)) return null;
      const due = date(v.due);
      return !due ? null : { box: num(v.box, 0, 0, 4), due, added: date(v.added) ?? due, last: date(v.last), reps: num(v.reps), lapses: num(v.lapses) };
    }),
    reviews: map(s.reviews, (v) => isObj(v) ? { n: num(v.n), again: num(v.again), fresh: num(v.fresh) } : null),
    errors: list(s.errors).flatMap((x, i) => isObj(x) ? [{
      id: str(x.id) || `restored-${i}`, date: date(x.date) ?? '2026-12-26', problem: str(x.problem),
      problemId: str(x.problemId) || null, mistake: str(x.mistake), rule: str(x.rule), pattern: str(x.pattern),
    }] : []),
    checkins: map(s.checkins, (v) => isObj(v) ? {
      alone: num(v.alone), help: num(v.help), confidence: num(v.confidence, 0, 0, 5), applications: num(v.applications),
    } : null),
    weekly: map(s.weekly, (v) => {
      const d = isObj(v) ? date(v.date) : null;
      return isObj(v) && d ? { date: d, wins: str(v.wins), patterns: str(v.patterns), adjust: str(v.adjust) } : null;
    }),
    checklist: map(s.checklist, date),
    checkpoints: map(s.checkpoints, (v) => {
      const d = isObj(v) ? date(v.date) : null, at = isObj(v) ? stamp(v.startedAt) : null;
      return isObj(v) && d && at ? { date: d, startedAt: at, finishedAt: stamp(v.finishedAt), declined: v.declined === true,
        short: isObj(v.short) && list(v.short.problems).some(str) ? { problems: list(v.short.problems).map(str).filter(Boolean), minutes: num(v.short.minutes, 25, 1, 600) } : null } : null;
    }),
    ethics: {
      course: str(eth.course),
      items: list(eth.items).flatMap((x, i) => isObj(x) ? [{ id: str(x.id) || `item-${i}`, text: str(x.text), done: x.done === true }] : []),
    },
    timer,
    theme: s.theme === 'light' || s.theme === 'dark' ? s.theme : 'system',
    neetcodeStart: typeof s.neetcodeStart === 'number' ? num(s.neetcodeStart) : null,
    lastExport: date(s.lastExport), scratch: str(s.scratch),
  };
}

export function migrate(raw: unknown, steps = MIGRATIONS, target = VERSION): State {
  let s: Obj = isObj(raw) ? raw : {};
  for (let v = num(s.v, 1); v < target; v++) s = { ...(steps[v]?.(s) ?? s), v: v + 1 };
  return normalize(s);
}

/* ---------- saving ---------- */
export const KEY = 'spring-ready';
export const BEFORE_IMPORT_KEY = 'spring-ready:before-import';
export const DAMAGED_KEY = 'spring-ready:damaged';

type Store = Pick<Storage, 'getItem' | 'setItem'>;
export type SaveProblem = 'full' | 'blocked' | null;
export interface Loaded { state: State; damaged: boolean; blocked: boolean }

/** Never throws and never discards: text that can't be read is copied to DAMAGED_KEY first. */
export function load(store: Store | null): Loaded {
  let text: string | null = null;
  try { if (!store) throw 0; text = store.getItem(KEY); } catch { return { state: blankState(), damaged: false, blocked: true }; }
  if (text === null) return { state: blankState(), damaged: false, blocked: false };
  try {
    const raw = JSON.parse(text);
    if (!isObj(raw)) throw new Error('not an object');
    // Written by a newer version of the site: read what we can, keep the original.
    if (num(raw.v, 1) > VERSION) try { store!.setItem(DAMAGED_KEY, text); } catch { /* keep going */ }
    return { state: migrate(raw), damaged: false, blocked: false };
  } catch {
    try { store!.setItem(DAMAGED_KEY, text); } catch { /* the original stays until the next save */ }
    return { state: blankState(), damaged: true, blocked: false };
  }
}
export function save(store: Store | null, s: State): SaveProblem {
  try { if (!store) return 'blocked'; store.setItem(KEY, JSON.stringify(s)); return null; }
  catch (e) { return /quota/i.test(String((e as Error)?.name) + String((e as Error)?.message)) ? 'full' : 'blocked'; }
}

/** Browsers allow about 5 million characters per site. */
export const MAX_CHARS = 5_000_000;
export type Replaced = { ok: true } | { ok: false; error: string };
/**
 * Swaps the saved state for another one and keeps a copy of the old one, or changes nothing at all.
 * Success is only reported after reading the new text back.
 */
export function replaceSaved(store: Store | null, next: State, before: State, at: Iso): Replaced {
  const text = JSON.stringify(next), old = JSON.stringify(before), mb = (n: number) => `${Math.max(0.1, Math.round(n / 1e5) / 10)} MB`;
  if (!store) return { ok: false, error: 'This browser is blocking storage, so nothing was changed.' };
  const tooBig = { ok: false as const, error: `That is ${mb(text.length)}, more than this browser can store for one site (about 5 MB). Nothing was changed.` };
  if (text.length > MAX_CHARS) return tooBig;
  const put = (key: string, value: string) => { try { store.setItem(key, value); return store.getItem(key) === value; } catch { return false; } };
  if (!put(KEY, text)) { put(KEY, old); return tooBig; }
  if (!put(BEFORE_IMPORT_KEY, JSON.stringify({ state: before, at }))) {
    put(KEY, old);
    return { ok: false, error: "There isn't room to keep a copy of what is here now, so nothing was changed." };
  }
  return { ok: true };
}

/* ---------- export and import ---------- */
export const exportText = (s: State, when: string) =>
  JSON.stringify({ app: 'spring-ready', exportedAt: when, state: { ...s, timer: null } }, null, 1);

export type ImportResult = { ok: true; state: State; exportedAt: string | null } | { ok: false; error: string };
export function readImport(text: string): ImportResult {
  let raw: unknown;
  try { raw = JSON.parse(text); } catch { return { ok: false, error: "This file isn't valid JSON. It may be cut off or not an export." }; }
  if (!isObj(raw) || raw.app !== 'spring-ready' || !isObj(raw.state))
    return { ok: false, error: "This file isn't a Spring Ready export." };
  if (num(raw.state.v, 1) > VERSION)
    return { ok: false, error: 'This export is from a newer version of the site. Reload the page to update, then try again.' };
  return { ok: true, state: migrate(raw.state), exportedAt: str(raw.exportedAt) || null };
}
export const summarize = (s: State) => ({
  blocks: Object.values(s.blocks).filter((b) => b.done).length,
  problems: Object.values(s.problems).filter((p) => p.solves.length).length,
  cards: Object.keys(s.cards).length,
  errors: s.errors.length,
  checkins: Object.keys(s.checkins).length,
});
