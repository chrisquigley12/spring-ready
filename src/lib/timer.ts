import type { Iso } from './dates.ts';
import type { State } from './state.ts';

/** One timer at a time, stored as a start time, so reloads and sleeping tabs don't lose anything. */
export const elapsed = (s: State, block: string, now: number) =>
  (s.blocks[block]?.seconds ?? 0) + (s.timer?.block === block ? Math.max(0, (now - s.timer.startedAt) / 1000) : 0);

const log = (s: State, id: string) => s.blocks[id] ?? { done: null, seconds: 0 };

export interface Stopped { state: State; /** Seconds left out because the timer was probably forgotten. */ trimmed: number }

/**
 * Pausing adds the running time to the block. If the timer ran on past twice the planned time
 * (a closed laptop, a long lunch), only the planned time counts and the rest is reported.
 */
export function pause(s: State, now: number, plannedMinutes: (id: string) => number): Stopped {
  if (!s.timer) return { state: s, trimmed: 0 };
  const { block } = s.timer, before = log(s, block);
  const ran = Math.max(0, (now - s.timer.startedAt) / 1000), planned = plannedMinutes(block) * 60;
  const cap = Math.max(planned * 2, planned + 1800);
  const seconds = before.seconds + ran > cap ? Math.max(before.seconds, planned) : before.seconds + ran;
  const next = { ...before, seconds: Math.round(seconds) };
  return { state: { ...s, timer: null, blocks: { ...s.blocks, [block]: next } }, trimmed: Math.round(before.seconds + ran - seconds) };
}
export function start(s: State, block: string, now: number, plannedMinutes: (id: string) => number): State {
  if (s.timer?.block === block) return s;
  return { ...pause(s, now, plannedMinutes).state, timer: { block, startedAt: now } };
}
export function setDone(s: State, block: string, done: boolean, today: Iso, now: number, plannedMinutes: (id: string) => number): State {
  const t = done && s.timer?.block === block ? pause(s, now, plannedMinutes).state : s;
  return { ...t, blocks: { ...t.blocks, [block]: { ...log(t, block), done: done ? today : null } } };
}
