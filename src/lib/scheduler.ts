/** Spaced repetition for a 24-day plan: five boxes, each with a fixed wait. */
import type { CardT, LessonMetaT, ProblemMetaT } from '../../scripts/schema.ts';
import { addDays, type Iso } from './dates.ts';
import type { CardLog, State } from './state.ts';

export const WAITS = [0, 1, 3, 7, 14];
export const NEW_PER_DAY = 12;
export type Grade = 'again' | 'hard' | 'good' | 'easy';
export const GRADES: Grade[] = ['again', 'hard', 'good', 'easy'];

/** New cards land on 0, 1, 3 or 7 days. After that: again resets, hard repeats, good moves up one, easy two. */
export function nextBox(box: number, grade: Grade): number {
  if (grade === 'again') return 0;
  const fresh = box === 0;
  const to = grade === 'hard' ? Math.max(1, box) : grade === 'good' ? (fresh ? 2 : box + 1) : (fresh ? 3 : box + 2);
  return Math.min(WAITS.length - 1, to);
}
export function gradeCard(log: CardLog | undefined, grade: Grade, today: Iso): CardLog {
  const box = nextBox(log?.box ?? 0, grade);
  return {
    box, due: addDays(today, WAITS[box]), added: log?.added ?? today, last: today,
    reps: (log?.reps ?? 0) + 1, lapses: (log?.lapses ?? 0) + (grade === 'again' && log?.last ? 1 : 0),
  };
}

export interface ReviewItem { id: string; kind: 'card' | 'problem' | 'error'; label: string; front: string; back: string; href?: string; fresh: boolean }
export interface Deck { cards: CardT[]; lessons: LessonMetaT[]; problems: ProblemMetaT[] }

export const problemCard = (id: string) => `problem:${id}`;
export const errorCard = (id: string) => `error:${id}`;

/** A due-tomorrow entry for something the reader needed help with. Keeps an existing schedule but pulls it in. */
export const queueFor = (log: CardLog | undefined, today: Iso): CardLog =>
  ({ box: 1, due: addDays(today, 1), added: log?.added ?? today, last: log?.last ?? null, reps: log?.reps ?? 0, lapses: log?.lapses ?? 0 });

const AREA: Record<string, string> = { cs61b: 'CS 61B', data8: 'Data C8', interview: 'Interview', ethics: 'Ethics', logistics: 'Logistics' };

/**
 * Today's cards: everything due (longest overdue first), then new cards.
 * A new card appears once its lesson's day has come, at most NEW_PER_DAY a day.
 * `contentDay` is the plan day the reader is on, 0 before Day 1. `ahead` holds lessons that were moved to a later day.
 */
export function buildQueue(deck: Deck, state: State, today: Iso, contentDay: number, ahead: ReadonlySet<string> = new Set()): ReviewItem[] {
  const lessonDay = new Map(deck.lessons.map((l) => [l.id, l.day]));
  const due: (ReviewItem & { due: Iso })[] = [];
  const fresh: (ReviewItem & { day: number })[] = [];
  let addedToday = 0;
  for (const c of deck.cards) {
    const log = state.cards[c.id];
    const item = { id: c.id, kind: 'card' as const, label: AREA[c.area] ?? c.area, front: c.front, back: c.back, fresh: !log };
    if (log) {
      if (log.added === today) addedToday++;
      if (log.due <= today) due.push({ ...item, due: log.due });
    } else {
      const day = lessonDay.get(c.lesson);
      if (day !== undefined && day <= contentDay && !ahead.has(c.lesson)) fresh.push({ ...item, day });
    }
  }
  const byId = new Map(deck.problems.map((p) => [p.id, p]));
  for (const [id, log] of Object.entries(state.cards)) {
    if (log.due > today) continue;
    if (id.startsWith('problem:')) {
      const p = byId.get(id.slice(8));
      if (p) due.push({ id, kind: 'problem', label: 'Solve again', due: log.due, fresh: false, href: `#/practice/${p.id}`,
        front: `${p.title}: say the plan from memory, then write it without looking.`, back: `Pattern: ${p.pattern}. Topic: ${p.topic}.` });
    } else if (id.startsWith('error:')) {
      const e = state.errors.find((x) => x.id === id.slice(6));
      if (e) due.push({ id, kind: 'error', label: 'From your error log', due: log.due, fresh: false,
        front: `${e.problem || 'A past mistake'}: what went wrong, and what is the rule?`, back: [e.mistake, e.rule].filter(Boolean).join('\n\n') });
    }
  }
  due.sort((a, b) => a.due.localeCompare(b.due));
  fresh.sort((a, b) => a.day - b.day);
  return [...due, ...fresh.slice(0, Math.max(0, NEW_PER_DAY - addedToday))];
}

/** Cards already started that aren't due yet, soonest first. For going over a course once more. */
export function aheadCards(deck: Deck, state: State, today: Iso, area?: string): ReviewItem[] {
  return deck.cards.filter((c) => (!area || c.area === area) && state.cards[c.id]?.last && state.cards[c.id].due > today)
    .sort((a, b) => state.cards[a.id].due.localeCompare(state.cards[b.id].due))
    .map((c) => ({ id: c.id, kind: 'card', label: AREA[c.area] ?? c.area, front: c.front, back: c.back, fresh: false }));
}
/** Remembering a card early proves little, so its date stays. Forgetting it is real news: it comes back tomorrow. */
export const gradeAhead = (log: CardLog, grade: Grade, today: Iso): CardLog =>
  grade === 'again' ? { ...log, box: 1, due: addDays(today, 1), lapses: log.lapses + 1 } : log;

/** Share of repeat reviews remembered, or null before there are any. */
export function retention(state: State): number | null {
  let n = 0, again = 0;
  for (const r of Object.values(state.reviews)) { n += r.n - r.fresh; again += r.again; }
  return n > 0 ? Math.max(0, n - again) / n : null;
}
