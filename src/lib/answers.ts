import type { ProblemMetaT } from '../../scripts/schema.ts';
import type { ProblemLog } from './state.ts';

/** Case and whitespace never matter. Phones type curly quotes, so those match straight ones. */
export const tidy = (s: string) => s.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/\s+/g, '');
export const matches = (given: string, accepted: string[]) => tidy(given) !== '' && accepted.some((a) => tidy(a) === tidy(given));
/** One verdict per question: true, false, or null when left empty. */
export const checkAnswers = (given: string[], accepted: string[][]): (boolean | null)[] =>
  accepted.map((a, i) => tidy(given[i] ?? '') === '' ? null : matches(given[i], a));

/** New code needed before hints open, in characters, not counting comments, spaces or lines from the starter. */
export const MIN_ATTEMPT = 20;
const codeLines = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, '').split('\n')
  .map((l) => l.replace(/(#|\/\/).*$/, '').replace(/\s+/g, '')).filter(Boolean);

export function attemptSize(attempt: string, starter: string): number {
  const left = codeLines(starter);
  let n = 0;
  for (const line of codeLines(attempt)) {
    const i = left.indexOf(line);
    if (i >= 0) left.splice(i, 1); else n += line.length;
  }
  return n;
}
/** A real attempt: new code for write problems, an answer checked for every question otherwise. */
export function hasAttempt(meta: ProblemMetaT, log: ProblemLog, starter: string): boolean {
  if (meta.type === 'write') return attemptSize(log.attempt, starter) >= MIN_ATTEMPT;
  return log.checked && (meta.answers ?? []).every((_, i) => tidy(log.answers[i] ?? '') !== '');
}
export const TEN_MINUTES = 10 * 60_000;
export const stuckLeft = (log: ProblemLog, now: number) => log.stuckAt === null ? null : Math.max(0, log.stuckAt + TEN_MINUTES - now);

/** What gets recorded when a problem is solved now. */
export const outcomeOf = (log: ProblemLog) => log.solution ? 'read' as const : log.hints > 0 ? 'hints' as const : 'alone' as const;
export const lastSolve = (log?: ProblemLog) => log?.solves.at(-1) ?? null;
