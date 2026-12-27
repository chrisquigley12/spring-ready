/** The content contract. Everything in content/ is checked against this at build time. */
import { z } from 'zod';

export const Area = z.enum(['cs61b', 'data8', 'interview', 'ethics', 'logistics']);
const id = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'use lowercase-kebab ids');
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

export const Link = z.strictObject({
  id, url: z.url(), title: z.string().min(3), area: Area, kind: z.string(),
  term: z.string().nullable(), topics: z.array(z.string()).default([]),
  checkedOn: isoDate, checkMethod: z.enum(['http', 'browser']), note: z.string().optional(),
});

export const Card = z.strictObject({
  id, area: Area, lesson: id, front: z.string().min(5), back: z.string().min(1),
});

export const LessonMeta = z.strictObject({
  id, title: z.string(), area: Area, day: z.number().int().min(1).max(24),
  minutes: z.number().int().min(3).max(45), summary: z.string().max(200), links: z.array(id).default([]),
});

export const ProblemMeta = z.strictObject({
  id, title: z.string(), area: Area,
  type: z.enum(['trace', 'fill', 'write']),
  topic: z.string(), pattern: z.string(),
  difficulty: z.number().int().min(1).max(3), minutes: z.number().int().min(3).max(45),
  day: z.number().int().min(1).max(24),
  /** java: run the JUnit test in IntelliJ. python: run in the browser. none: self-checked. */
  runner: z.enum(['java', 'python', 'none']),
  /** python only: load the datascience package first. */
  datascience: z.boolean().default(false),
  /** java only: e.g. day06/IntLists.java in the starter project, and its test. */
  javaFile: z.string().optional(), javaTest: z.string().optional(),
  /** trace and fill: accepted answers, one list per blank or question, in order. */
  answers: z.array(z.array(z.string()).min(1)).optional(),
  compareWith: z.strictObject({ id, because: z.string() }).optional(),
  neetcode: z.boolean().default(false), links: z.array(id).default([]),
});

export const Block = z.strictObject({
  id, area: z.enum([...Area.options, 'review']), title: z.string().max(70), minutes: z.number().int().min(5).max(120),
  goal: z.string().max(180), priority: z.number().int().min(1).max(3),
  steps: z.array(z.string().max(220)).default([]),
  lessons: z.array(id).default([]), problems: z.array(id).default([]), links: z.array(id).default([]),
  references: z.array(id).default([]),
  /** review: opens the card deck. checkin: opens the check-in. */
  action: z.enum(['review', 'checkin', 'weekly', 'checkpoint', 'applications']).optional(),
});

export const Day = z.strictObject({
  day: z.number().int().min(1).max(24), date: isoDate, theme: z.string().max(80), why: z.string().max(220),
  blocks: z.array(Block).min(3).max(5),
  /** 45 minutes total. Each part names a block and what to do from it. */
  minimum: z.array(z.strictObject({
    block: id, minutes: z.number().int().min(5).max(30), do: z.string().max(200),
    problems: z.array(id).default([]),
  })).min(2).max(4),
  checkpoint: z.strictObject({
    id, title: z.string(), minutes: z.number().int(), problems: z.array(id).min(3),
    /** Fewer points than this on `problems` (one point each) turns on the next day's reteach plan. */
    passPoints: z.number(),
  }).optional(),
  /** Replaces blocks with the same id when the previous checkpoint was weak. */
  reteach: z.strictObject({ theme: z.string(), blocks: z.array(Block).min(1) }).optional(),
  weeklyReview: z.boolean().default(false),
  reading: z.strictObject({ title: z.string(), minutes: z.number().int(), why: z.string() }).optional(),
});

export const Plan = z.strictObject({
  start: isoDate, end: isoDate, classesStart: isoDate, days: z.array(Day).length(24),
});

export const ReferenceMeta = z.strictObject({ id, title: z.string(), area: Area, summary: z.string().max(200) });

export const Checklist = z.strictObject({
  id, title: z.string(), area: Area, intro: z.string(),
  groups: z.array(z.strictObject({
    title: z.string(),
    items: z.array(z.strictObject({ id, text: z.string(), detail: z.string().optional(), links: z.array(id).default([]) })).min(1),
  })).min(1),
});

export type LinkT = z.infer<typeof Link>;
export type CardT = z.infer<typeof Card>;
export type LessonMetaT = z.infer<typeof LessonMeta>;
export type ProblemMetaT = z.infer<typeof ProblemMeta>;
export type BlockT = z.infer<typeof Block>;
export type DayT = z.infer<typeof Day>;
export type PlanT = z.infer<typeof Plan>;
export type ReferenceMetaT = z.infer<typeof ReferenceMeta>;
export type ChecklistT = z.infer<typeof Checklist>;

/** Fetched one at a time from public/content/. All *Html fields are rendered at build time. */
export interface LessonBody { html: string }
export interface ProblemBody {
  promptHtml: string; starter: string; starterHtml: string; hintsHtml: string[];
  solutionHtml: string; whyHtml: string; tests: string;
}
export interface Core {
  plan: PlanT; lessons: LessonMetaT[]; problems: ProblemMetaT[]; cards: CardT[]; links: LinkT[];
  references: ReferenceMetaT[]; checklists: ChecklistT[]; builtOn: string;
}
