import { useState } from 'react';
import type { LinkT } from '../../scripts/schema.ts';
import { PythonConsole } from '../python/console.tsx';
import { Icon, LinkRow, NotFound, Page } from '../ui/bits.tsx';
import { CodeBox } from '../ui/code-box.tsx';
import { AREAS, core } from '../ui/data.ts';
import { Checklist, problemStatus } from '../ui/log.tsx';
import { getState, newId, update, useApp } from '../ui/store.ts';
import { ProblemList } from './practice.tsx';

const LEADS: Record<string, string> = {
  cs61b: 'Data structures in Java. Write from scratch first, then check.',
  data8: 'Data science in Python, with the datascience package the course uses.',
  interview: 'Two pointers through trees, one pattern at a time.',
  ethics: 'Confirm the requirement, pick a course, and keep your own reading plan here.',
  logistics: 'Dates, accounts and the first week.',
};
const KINDS: Record<string, string> = {
  site: 'Course sites', schedule: 'Schedules', setup: 'Setup', guide: 'Guides', textbook: 'Textbook', lecture: 'Lectures', slides: 'Slides', video: 'Videos', worksheet: 'Worksheets',
  lab: 'Labs', homework: 'Homework and problems', exam: 'Past exams', solutions: 'Solutions', docs: 'Documentation', tool: 'Tools', requirement: 'Requirement', course: 'Courses', deadline: 'Deadlines',
};

export default function Course({ area }: { area: string }) {
  const s = useApp();
  if (!(area in LEADS)) return <NotFound what="course" />;
  const mine = <T extends { area: string }>(xs: T[]) => xs.filter((x) => x.area === area);
  const lessons = mine(core.lessons).sort((a, b) => a.day - b.day), refs = mine(core.references), lists = mine(core.checklists);
  const problems = mine(core.problems).sort((a, b) => a.day - b.day).map((p) => ({ p, st: problemStatus(p, s.problems[p.id], s.checkpoints) }));
  const groups = new Map<string, LinkT[]>();
  for (const l of mine(core.links)) groups.set(l.kind, [...(groups.get(l.kind) ?? []), l]);
  const kinds = [...groups].sort((a, b) => Object.keys(KINDS).indexOf(a[0]) - Object.keys(KINDS).indexOf(b[0]));
  return (
    <Page className="course" title={AREAS[area as keyof typeof AREAS]} lead={LEADS[area]}
      side={area === 'cs61b' ? <a className="btn" href="./java-starter.zip" download><Icon name="load" />Practice project (zip)</a> : undefined}>
      {area === 'ethics' && <Ethics />}
      {lists.map((c) => <Checklist key={c.id} list={c} />)}
      {refs.length > 0 && <section className="section"><h2>Reference sheets</h2><ul className="plain cols">{refs.map((r) => <li key={r.id}><a href={`#/reference/${r.id}`}>{r.title}</a><small>{r.summary}</small></li>)}</ul></section>}
      {lessons.length > 0 && <section className="section"><h2>Lessons</h2><ul className="plain problem-list">{lessons.map((l) => (
        <li key={l.id}><a href={`#/lesson/${l.id}`}>{l.title}</a><span className="muted what">{l.summary}</span><span className="muted num when">Day {l.day}</span><span className="muted num mins">{l.minutes} min</span>
          <span className={`status is-${s.lessons[l.id] ? 'alone' : 'new'}`}><Icon name={s.lessons[l.id] ? 'check' : 'ring'} />{s.lessons[l.id] ? 'Read' : 'Not read'}</span></li>))}</ul></section>}
      {problems.length > 0 && <section className="section"><h2>Problems</h2><ProblemList rows={problems} area={false} /></section>}
      {area === 'data8' && <Scratch />}
      {kinds.length > 0 && <section className="section"><h2>Links</h2><p className="muted">Links from a past term show which one. Check them again when the Spring 2027 site is up.</p>
        {kinds.map(([k, ls]) => <details key={k} open={kinds.length <= 5}><summary>{KINDS[k] ?? k} <span className="muted num">{ls.length}</span></summary><ul className="plain links">{ls.map((l) => <LinkRow key={l.id} link={l} />)}</ul></details>)}</section>}
    </Page>
  );
}

function Scratch() {
  const s = useApp(), [text, set] = useState(s.scratch || '# datascience, np and plt are already loaded\nmake_array(3, 1, 2) * 10\n');
  return (
    <section className="section"><h2>Python scratchpad</h2><p className="muted">Try anything. The value of the last line is shown, like a notebook cell.</p>
      <CodeBox value={text} onChange={(v) => { set(v); update((st) => ({ ...st, scratch: v })); }} label="Scratchpad" minRows={6} />
      <PythonConsole code={() => getState().scratch || text} datascience label="Run" /></section>
  );
}

function Ethics() {
  const { ethics } = useApp(), [text, setText] = useState('');
  const set = (e: Partial<typeof ethics>) => update((s) => ({ ...s, ethics: { ...s.ethics, ...e } }));
  return (
    <section className="section"><h2>Your course and reading plan</h2>
      <div className="form"><label htmlFor="eth-course">Course you picked</label>
        <input id="eth-course" value={ethics.course} onChange={(e) => set({ course: e.target.value })} placeholder="Nothing chosen yet" autoComplete="off" /></div>
      {ethics.items.length > 0 ? <ul className="plain reading">{ethics.items.map((i) => (
        <li key={i.id}><label className="tick"><input type="checkbox" checked={i.done} onChange={(e) => set({ items: ethics.items.map((x) => x.id === i.id ? { ...x, done: e.target.checked } : x) })} /><span>{i.text}</span></label>
          <button className="icon-btn" aria-label={`Remove ${i.text}`} onClick={() => set({ items: ethics.items.filter((x) => x.id !== i.id) })}><Icon name="cross" /></button></li>))}</ul>
        : <p className="muted measure">No reading plan yet. Once you've picked a course and found its reading list, add what you'll read before class and when. It stays in this browser.</p>}
      <form className="row add" onSubmit={(e) => { e.preventDefault(); if (text.trim()) { set({ items: [...ethics.items, { id: newId(), text: text.trim(), done: false }] }); setText(''); } }}>
        <label className="sr" htmlFor="eth-item">Reading to add</label><input id="eth-item" value={text} onChange={(e) => setText(e.target.value)} placeholder="Reading, pages and by when" autoComplete="off" />
        <button className="btn"><Icon name="plus" />Add</button></form>
    </section>
  );
}
