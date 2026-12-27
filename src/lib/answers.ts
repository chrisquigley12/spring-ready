import type { ProblemMetaT } from '../../scripts/schema.ts';
import type { ProblemLog } from './state.ts';

/** Case and whitespace never matter. Phones type curly quotes, so those match straight ones. */
export const tidy = (s: string) => s.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/\s+/g, '');
export const matches = (given: string, accepted: string[]) => tidy(given) !== '' && accepted.some((a) => tidy(a) === tidy(given));
/** One verdict per question: true, false, or null when left empty. */
export const checkAnswers = (given: string[], accepted: string[][]): (boolean | null)[] =>
  accepted.map((a, i) => tidy(given[i] ?? '') === '' ? null : matches(given[i], a));

/** New code needed before hints open: this many characters, in at least three separate pieces. */
export const MIN_ATTEMPT = 10;
const lines = (code: string, python: boolean) => (python
  ? code.replace(/("""|\'\'\')[\s\S]*?\1/g, '').replace(/#.*$/gm, '')
  : code.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')).split('\n').map((l) => l.match(/\w+|[^\w\s]/g) ?? []).filter((l) => l.length > 0);
/** The words of `a` that aren't in `b`, counting repeats. */
const minus = (a: string[], b: string[]) => { const left = [...b]; return a.filter((t) => { const i = left.indexOf(t); if (i >= 0) left.splice(i, 1); return i < 0; }); };
/** Characters of `a` left after what it shares with `b` at both ends. */
function changed(a: string, b: string) {
  let i = 0, j = 0;
  while (i < Math.min(a.length, b.length) && a[i] === b[i]) i++;
  while (j < Math.min(a.length, b.length) - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
  return a.length - i - j;
}

/**
 * How much code is really new. Lines from the starter don't count, wherever they are now, and neither do comments
 * and spaces. An edited starter line counts only for the words that changed, and an edited word only for its new letters.
 */
export function newCode(attempt: string, starter: string, python = false): { chars: number; pieces: number } {
  const old = lines(starter, python), same = (l: string[]) => old.findIndex((o) => o.join(' ') === l.join(' '));
  const edited = lines(attempt, python).filter((l) => { const i = same(l); if (i >= 0) old.splice(i, 1); return i < 0; });
  let chars = 0, pieces = 0;
  for (const line of edited) {
    // The starter line this one came from, if it shares more than half its words with one.
    const kept = old.map((o) => o.length - minus(o, line).length), i = kept.indexOf(Math.max(...kept)), from = i >= 0 && kept[i] * 2 > Math.min(line.length, old[i].length) ? old.splice(i, 1)[0] : [];
    const gone = minus(from, line).filter((t) => /^\w/.test(t));
    for (const t of minus(line, from)) {
      const near = gone.findIndex((g) => changed(t, g) <= t.length / 2);
      if (near >= 0) chars += changed(t, gone.splice(near, 1)[0]); else { chars += t.length; pieces++; }
    }
  }
  return { chars, pieces };
}
export const wroteCode = (attempt: string, starter: string, python = false) => {
  const n = newCode(attempt, starter, python);
  return n.chars >= MIN_ATTEMPT && n.pieces >= 3;
};
/** Answers that are only symbols and still make sense in code. */
const SYMBOLS = new Set(['<', '>', '<=', '>=', '==', '!=', '=', '+', '-', '*', '/', '%', '//', '**', '&&', '||', '!', '++', '--', '+=', '-=', '*=', '/=', '[]', '{}', '()', '""', "''", '->', '.', ';', '[', ']', '{', '}', '(', ')']);
/** A word, a number or a real operator. "?" and "..." are not answers. */
export const plausible = (given: string, accepted: string[]) => matches(given, accepted) || /[\p{L}\p{N}]/u.test(given) || SYMBOLS.has(tidy(given));
/** A real attempt: new code for write problems, a real answer checked for every question otherwise. */
export function hasAttempt(meta: ProblemMetaT, log: ProblemLog, starter: string): boolean {
  if (meta.type === 'write') return wroteCode(log.attempt, starter, meta.runner === 'python');
  const accepted = meta.answers ?? [], given = accepted.map((_, i) => tidy(log.answers[i] ?? ''));
  const filler = given.length > 2 && new Set(given).size === 1 && !accepted.some((a, i) => matches(given[i], a));
  return log.checked && !filler && accepted.every((a, i) => plausible(given[i], a));
}
export const TEN_MINUTES = 10 * 60_000;
export const stuckLeft = (log: ProblemLog, now: number) => log.stuckAt === null ? null : Math.max(0, log.stuckAt + TEN_MINUTES - now);

/** What gets recorded when a problem is solved now. */
export const outcomeOf = (log: ProblemLog) => log.solution ? 'read' as const : log.hints > 0 ? 'hints' as const : 'alone' as const;
export const lastSolve = (log?: ProblemLog) => log?.solves.at(-1) ?? null;
