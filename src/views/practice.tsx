import { Page } from '../ui/bits.tsx';
import { AREAS, core, TYPES } from '../ui/data.ts';
import { problemStatus, STATUS, Status, type ProblemStatus } from '../ui/log.tsx';
import { setQuery, useRoute } from '../ui/router.ts';
import { useApp } from '../ui/store.ts';

const uniq = (xs: string[]) => [...new Set(xs)].sort((a, b) => a.localeCompare(b));
const KEYS = ['area', 'type', 'topic', 'pattern', 'status'] as const;

export default function Practice() {
  const s = useApp(), { query } = useRoute();
  const f = Object.fromEntries(KEYS.map((k) => [k, query.get(k) ?? ''])) as Record<(typeof KEYS)[number], string>;
  const rows = core.problems.map((p) => ({ p, st: problemStatus(p, s.problems[p.id], s.checkpoints) }));
  const inArea = rows.filter(({ p }) => !f.area || p.area === f.area);
  const ok = (st: ProblemStatus) => !f.status || (f.status === 'help' ? st === 'hints' || st === 'read' : f.status === st);
  const shown = inArea.filter(({ p, st }) => (!f.type || p.type === f.type) && (!f.topic || p.topic === f.topic) && (!f.pattern || p.pattern === f.pattern) && ok(st))
    .sort((a, b) => a.p.day - b.p.day);
  const set = (k: string, v: string) => setQuery({ ...f, ...(k === 'area' ? { topic: '', pattern: '' } : {}), [k]: v });
  const pick = (k: (typeof KEYS)[number], label: string, all: string, options: [string, string][]) => (
    <div><label htmlFor={`f-${k}`}>{label}</label>
      <select id={`f-${k}`} value={f[k]} onChange={(e) => set(k, e.target.value)}><option value="">{all}</option>{options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select></div>
  );
  const done = rows.filter((r) => r.st === 'alone' || r.st === 'hints' || r.st === 'read').length;
  return (
    <Page className="wide" title="Practice" lead={<><span className="num">{done} of {rows.length}</span> done. Try first, then open hints one at a time. No AI until you've made an attempt; after that, only to explain.</>}>
      <div className="filters" role="search" aria-label="Filter problems">
        {pick('area', 'Course', 'All courses', uniq(core.problems.map((p) => p.area)).map((a) => [a, AREAS[a as keyof typeof AREAS]]))}
        {pick('type', 'Type', 'All types', Object.entries(TYPES))}
        {pick('topic', 'Topic', 'All topics', uniq(inArea.map(({ p }) => p.topic)).map((x) => [x, x]))}
        {pick('pattern', 'Pattern', 'All patterns', uniq(inArea.map(({ p }) => p.pattern)).map((x) => [x, x]))}
        {pick('status', 'Status', 'Any status', [['help', 'Needed help'], ...Object.entries(STATUS).map(([k, v]): [string, string] => [k, v.text])])}
        {KEYS.some((k) => f[k]) && <button className="btn ghost" onClick={() => setQuery({})}>Clear</button>}
      </div>
      <p className="muted num" role="status">{shown.length} {shown.length === 1 ? 'problem' : 'problems'}</p>
      {shown.length ? <ProblemList rows={shown} area={!f.area} /> : <p className="empty">No problem matches these filters.</p>}
    </Page>
  );
}

export function ProblemList({ rows, area }: { rows: { p: (typeof core.problems)[number]; st: ProblemStatus }[]; area: boolean }) {
  return (
    <ul className="plain problem-list">{rows.map(({ p, st }) => (
      <li key={p.id}><a href={`#/practice/${p.id}`}>{p.title}</a>
        <span className="muted what">{area && `${AREAS[p.area]} · `}{TYPES[p.type]} · {p.pattern}</span>
        <span className="muted num when">Day {p.day}</span><span className="muted num mins">{p.minutes} min</span><Status of={st} /></li>))}</ul>
  );
}
