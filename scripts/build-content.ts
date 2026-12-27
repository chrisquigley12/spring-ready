/**
 * Turns content/ into JSON the app can load, and fails loudly on any mistake.
 *   src/generated/core.json          everything the shell needs
 *   public/content/<kind>/<id>.json  one lesson, problem or reference sheet
 *   public/java-starter.zip          the practice project
 * Pass --check to validate without writing. Pass --loose to report missing ids as warnings.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { basename, join, relative } from 'node:path';
import matter from 'gray-matter';
import MarkdownIt from 'markdown-it';
import { createHighlighter } from 'shiki';
import { zipSync, strToU8 } from 'fflate';
import type { z } from 'zod';
import * as S from './schema.ts';

const check = process.argv.includes('--check');
const loose = process.argv.includes('--loose');
const errors: string[] = [];
const warnings: string[] = [];

const walk = (dir: string): string[] => !existsSync(dir) ? [] :
  readdirSync(dir).sort().flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

function parse<T extends z.ZodType>(schema: T, data: unknown, where: string): z.infer<T> | null {
  const r = schema.safeParse(data);
  if (r.success) return r.data;
  for (const i of r.error.issues) errors.push(`${where}: ${i.path.join('.') || '(top)'}: ${i.message}`);
  return null;
}
function readJson(file: string): unknown {
  try { return JSON.parse(readFileSync(file, 'utf8')); }
  catch (e) { errors.push(`${file}: ${(e as Error).message}`); return []; }
}

const hl = await createHighlighter({
  themes: ['github-light-high-contrast', 'github-dark-high-contrast'],
  langs: ['java', 'python', 'bash', 'json', 'text', 'xml'],
});
const code = (src: string, lang: string, where: string) => {
  const known = lang === 'text' || hl.getLoadedLanguages().includes(lang);
  if (!known) errors.push(`${where}: code block language "${lang}" is not one of java, python, bash, json, xml, text`);
  return hl.codeToHtml(src.replace(/\n$/, ''), {
    lang: known ? lang : 'text',
    themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' }, defaultColor: false,
  });
};
let here = '';
const md = new MarkdownIt({ html: false, linkify: false, typographer: false });
md.renderer.rules.fence = (t, i) => code(t[i].content, t[i].info.trim() || 'text', here);
md.renderer.rules.table_open = () => '<div class="table-wrap" tabindex="0"><table>';
md.renderer.rules.table_close = () => '</table></div>';
const render = (src: string, where: string) => {
  here = where;
  if (/\]\(https?:/.test(src)) errors.push(`${where}: put external links in content/links and list the id in frontmatter, not inline`);
  return md.render(src);
};

function sections(body: string): Record<string, string> {
  const out: Record<string, string> = {};
  let name = '', fence = false;
  for (const line of body.split('\n')) {
    if (line.startsWith('```')) fence = !fence;
    const m = !fence && /^## (.+)$/.exec(line);
    if (m) { name = m[1].trim().toLowerCase(); out[name] = ''; }
    else if (name) out[name] += line + '\n';
  }
  return out;
}
const firstCode = (s = '') => /```\w*\n([\s\S]*?)```/.exec(s)?.[1].replace(/\n$/, '') ?? '';

function jsonArrays<T extends z.ZodType>(dir: string, schema: T): z.infer<T>[] {
  return walk(dir).filter((f) => f.endsWith('.json')).flatMap((f) =>
    (readJson(f) as unknown[]).map((d, i) => parse(schema, d, `${f}[${i}]`)).filter((x) => x !== null) as z.infer<T>[]);
}

const out = new Map<string, unknown>();
const links = jsonArrays('content/links', S.Link);
const cards = jsonArrays('content/cards', S.Card);
const checklists = jsonArrays('content/checklists', S.Checklist);

function markdown<T extends z.ZodType>(kind: string, schema: T, body: (b: string, meta: z.infer<T>, f: string) => unknown) {
  return walk(`content/${kind}`).filter((f) => f.endsWith('.md')).flatMap((f) => {
    let m;
    try { m = matter(readFileSync(f, 'utf8')); } catch (e) { errors.push(`${f}: ${(e as Error).message}`); return []; }
    const meta = parse(schema, m.data, f) as (z.infer<T> & { id: string }) | null;
    if (!meta) return [];
    if (basename(f, '.md') !== meta.id) errors.push(`${f}: file name must match id "${meta.id}"`);
    out.set(`${kind}/${meta.id}`, body(m.content, meta, f));
    return [meta];
  });
}

const lessons = markdown('lessons', S.LessonMeta, (b, _m, f): S.LessonBody => ({ html: render(b, f) }));
const references = markdown('reference', S.ReferenceMeta, (b, _m, f): S.LessonBody => ({ html: render(b, f) }));
const problems = markdown('problems', S.ProblemMeta, (b, m, f): S.ProblemBody => {
  const s = sections(b);
  for (const need of ['prompt', 'hint 1', 'hint 2', 'hint 3', 'solution', 'why it works'])
    if (!s[need]?.trim()) errors.push(`${f}: missing section "## ${need}"`);
  const starter = firstCode(s.starter), tests = firstCode(s.tests);
  if (m.type === 'write' && !starter) errors.push(`${f}: write problems need "## Starter" with a code block`);
  if (m.type !== 'write' && !m.answers) errors.push(`${f}: ${m.type} problems need "answers" in frontmatter`);
  if (m.type === 'fill' && m.answers) {
    const blanks = new Set((starter.match(/__\d+__/g) ?? []));
    if (blanks.size !== m.answers.length) errors.push(`${f}: ${blanks.size} blanks like __1__ in Starter but ${m.answers.length} answer lists`);
  }
  if (m.runner === 'python' && m.type === 'write' && !tests) errors.push(`${f}: python write problems need "## Tests"`);
  if (m.runner === 'java') {
    for (const [base, p] of [['java/starter/src/main/java', m.javaFile], ['java/solutions/src/main/java', m.javaFile], ['java/starter/src/test/java', m.javaTest]] as const)
      if (!p) errors.push(`${f}: java problems need javaFile and javaTest`);
      else if (!existsSync(join(base, p))) errors.push(`${f}: ${join(base, p)} does not exist`);
  }
  const lang = m.area === 'cs61b' ? 'java' : 'python';
  return {
    promptHtml: render(s.prompt ?? '', f), starter, starterHtml: starter ? code(starter, lang, f) : '',
    hintsHtml: [1, 2, 3].map((n) => render(s[`hint ${n}`] ?? '', f)),
    solutionHtml: render(s.solution ?? '', f), whyHtml: render(s['why it works'] ?? '', f), tests,
  };
});

const plan = existsSync('content/plan.json') ? parse(S.Plan, readJson('content/plan.json'), 'content/plan.json') : null;
if (!plan) errors.push('content/plan.json is missing or invalid');

// Cross-references.
const ids = (xs: { id: string }[], what: string) => {
  const seen = new Set<string>();
  for (const x of xs) { if (seen.has(x.id)) errors.push(`duplicate ${what} id "${x.id}"`); seen.add(x.id); }
  return seen;
};
const L = ids(links, 'link'), LE = ids(lessons, 'lesson'), P = ids(problems, 'problem'), R = ids(references, 'reference');
ids(cards, 'card'); ids(checklists, 'checklist');
const need = (set: Set<string>, list: string[], what: string, where: string) => {
  for (const x of list) if (!set.has(x)) (loose ? warnings : errors).push(`${where}: unknown ${what} "${x}"`);
};
for (const l of lessons) need(L, l.links, 'link', `lesson ${l.id}`);
for (const p of problems) {
  need(L, p.links, 'link', `problem ${p.id}`);
  if (p.compareWith) need(P, [p.compareWith.id], 'problem', `problem ${p.id} compareWith`);
}
for (const c of cards) need(LE, [c.lesson], 'lesson', `card ${c.id}`);
for (const c of checklists) for (const g of c.groups) for (const i of g.items) need(L, i.links, 'link', `checklist ${c.id}`);
if (plan) {
  const blockIds = plan.days.flatMap((d) => d.blocks);
  ids(blockIds, 'block');
  const used = new Set<string>(), usedLessons = new Set<string>();
  plan.days.forEach((d, i) => {
    const w = `day ${d.day}`;
    if (d.day !== i + 1) errors.push(`${w}: days must be in order`);
    const date = new Date(Date.parse(plan.start) + i * 864e5).toISOString().slice(0, 10);
    if (d.date !== date) errors.push(`${w}: date should be ${date}`);
    const total = d.blocks.reduce((n, b) => n + b.minutes, 0);
    if (total !== 180) errors.push(`${w}: blocks add up to ${total} minutes, not 180`);
    const min = d.minimum.reduce((n, b) => n + b.minutes, 0);
    if (min !== 45) errors.push(`${w}: minimum day adds up to ${min} minutes, not 45`);
    if (!d.blocks.some((b) => b.priority === 1)) errors.push(`${w}: needs a priority 1 block`);
    for (const m of d.minimum) {
      if (!d.blocks.some((b) => b.id === m.block)) errors.push(`${w}: minimum names unknown block "${m.block}"`);
      need(P, m.problems, 'problem', `${w} minimum`);
    }
    const all = [...d.blocks, ...(d.reteach?.blocks ?? [])];
    for (const b of d.reteach?.blocks ?? []) {
      const swap = d.blocks.find((x) => x.id === b.id);
      if (!swap) errors.push(`${w}: reteach block "${b.id}" does not replace anything`);
      else if (swap.minutes !== b.minutes) errors.push(`${w}: reteach block "${b.id}" must keep ${swap.minutes} minutes`);
    }
    for (const b of all) {
      need(LE, b.lessons, 'lesson', `${w} ${b.id}`); need(P, b.problems, 'problem', `${w} ${b.id}`);
      need(L, b.links, 'link', `${w} ${b.id}`); need(R, b.references, 'reference', `${w} ${b.id}`);
      b.problems.forEach((x) => used.add(x)); b.lessons.forEach((x) => usedLessons.add(x));
    }
    d.checkpoint?.problems.forEach((x) => used.add(x));
    if (d.checkpoint) need(P, d.checkpoint.problems, 'problem', `${w} checkpoint`);
  });
  for (const p of problems) if (!used.has(p.id)) warnings.push(`problem ${p.id} is not used in the plan (extra practice)`);
  for (const l of lessons) if (!usedLessons.has(l.id)) warnings.push(`lesson ${l.id} is not used in the plan`);
}

// The site lists items in the order the plan uses them. Extra practice follows its own day.
if (plan) {
  const order = (pick: (b: S.BlockT) => string[]) =>
    new Map(plan.days.flatMap((d) => [...d.blocks.flatMap(pick), ...(d.checkpoint ? pick({ problems: d.checkpoint.problems, lessons: [] as string[] } as S.BlockT) : [])]).map((x, i) => [x, i]));
  const byPlan = <T extends { id: string; day: number }>(xs: T[], at: Map<string, number>) =>
    xs.sort((a, b) => a.day - b.day || (at.get(a.id) ?? 1e6) - (at.get(b.id) ?? 1e6) || a.id.localeCompare(b.id));
  byPlan(lessons, order((b) => b.lessons));
  byPlan(problems, order((b) => b.problems));
}

for (const w of warnings) console.warn('warning:', w);
if (errors.length) { for (const e of errors) console.error('error:', e); console.error(`\n${errors.length} content error(s)`); process.exit(1); }
console.log(`content ok: ${lessons.length} lessons, ${problems.length} problems, ${cards.length} cards, ${links.length} links, ${references.length} reference sheets`);
if (check) process.exit(0);

rmSync('public/content', { recursive: true, force: true });
for (const [k, v] of out) {
  mkdirSync(join('public/content', k, '..'), { recursive: true });
  writeFileSync(`public/content/${k}.json`, JSON.stringify(v));
}
mkdirSync('src/generated', { recursive: true });
const core: S.Core = { plan: plan!, lessons, problems, cards, links, references, checklists, builtOn: new Date().toISOString().slice(0, 10) };
writeFileSync('src/generated/core.json', JSON.stringify(core));
const zip: Record<string, Uint8Array> = {};
for (const f of walk('java/starter').filter((f) => !/\/(target|\.idea)\//.test(f)))
  zip[join('spring-ready-practice', relative('java/starter', f))] = strToU8(readFileSync(f, 'utf8'));
writeFileSync('public/java-starter.zip', zipSync(zip));
