/** Content lookups. An id that doesn't exist gives undefined, and views skip it. */
import { useEffect, useState } from 'react';
import type { BlockT, Core, LessonBody, ProblemBody } from '../../scripts/schema.ts';
import json from '../generated/core.json';
import { dayAsSeen, dayNumber } from '../lib/plan.ts';
import type { Iso } from '../lib/dates.ts';
import type { State } from '../lib/state.ts';

export const core = json as unknown as Core;
export const plan = core.plan;

const index = <T extends { id: string }>(xs: T[]) => { const m = new Map(xs.map((x) => [x.id, x])); return (id: string) => m.get(id); };
export const lessonOf = index(core.lessons);
export const problemOf = index(core.problems);
export const linkOf = index(core.links);
export const referenceOf = index(core.references);
export const found = <T,>(ids: string[], of: (id: string) => T | undefined): T[] => ids.map(of).filter((x) => x !== undefined);

export const blockOf = index<BlockT>(plan.days.flatMap((d) => [...d.blocks, ...(d.reteach?.blocks ?? []).map((b) => ({ ...b, id: `${b.id}-again` }))]));
export const plannedMinutes = (id: string) => blockOf(id)?.minutes ?? 30;

export type AreaId = BlockT['area'];
export const AREAS: Record<AreaId, string> = {
  cs61b: 'CS 61B', data8: 'Data C8', interview: 'Interview', ethics: 'Ethics', logistics: 'Logistics', review: 'Review',
};
export const TYPES = { trace: 'Trace', fill: 'Fill in', write: 'Write' } as const;

/** Which checkpoint a problem belongs to, if any. */
const checkpointDays = plan.days.filter((d) => d.checkpoint);
export const checkpointOf = (problemId: string) => checkpointDays.find((d) => d.checkpoint!.problems.includes(problemId))?.checkpoint;

export interface Step { href: string; title: string; kind: string }
/** What comes before and after a lesson or problem in today's block, so there is no hunting. */
export function neighbours(state: State, today: Iso, kind: 'lesson' | 'practice', id: string) {
  const n = dayNumber(plan, today);
  if (n < 1 || n > plan.days.length) return null;
  for (const block of dayAsSeen(plan, state, n, today).blocks) {
    const steps: Step[] = [
      ...found(block.lessons, lessonOf).map((l) => ({ href: `#/lesson/${l.id}`, title: l.title, kind: 'Lesson' })),
      ...found(block.problems, problemOf).map((p) => ({ href: `#/practice/${p.id}`, title: p.title, kind: 'Problem' })),
    ];
    const at = steps.findIndex((s) => s.href === `#/${kind}/${id}`);
    if (at >= 0) return { block, prev: steps[at - 1], next: steps[at + 1] };
  }
  return null;
}

const cache = new Map<string, unknown>();
export type Body<T> = { status: 'loading' | 'missing' } | { status: 'ready'; body: T };
export function useBody<T extends LessonBody | ProblemBody>(kind: 'lessons' | 'problems' | 'reference', id: string | undefined): Body<T> & { retry: () => void } {
  const key = `${kind}/${id}`;
  const [, render] = useState(0);
  const [failed, setFailed] = useState<string | null>(null);
  const [tries, setTries] = useState(0);
  useEffect(() => {
    if (!id || cache.has(key)) return;
    let live = true;
    fetch(new URL(`content/${key}.json`, document.baseURI))
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then((b) => { cache.set(key, b); if (live) render((n) => n + 1); }, () => { if (live) setFailed(key); });
    return () => { live = false; };
  }, [id, key, tries]);
  const retry = () => { setFailed(null); setTries((n) => n + 1); };
  if (cache.has(key)) return { status: 'ready', body: cache.get(key) as T, retry };
  return { status: failed === key ? 'missing' : 'loading', retry };
}
