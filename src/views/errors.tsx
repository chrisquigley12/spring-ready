import { useState } from 'react';
import { shortDate } from '../lib/dates.ts';
import { patternCounts } from '../lib/progress.ts';
import { errorCard, queueFor } from '../lib/scheduler.ts';
import type { ErrorEntry } from '../lib/state.ts';
import { Icon, Page } from '../ui/bits.tsx';
import { ErrorForm } from '../ui/log.tsx';
import { setQuery, useRoute } from '../ui/router.ts';
import { getToday, update, useApp } from '../ui/store.ts';
import { toast } from '../ui/toast.ts';

const tag = (e: ErrorEntry) => e.pattern.trim().toLowerCase() || 'untagged';

export default function Errors() {
  const s = useApp(), { query } = useRoute(), pattern = query.get('pattern') ?? '';
  const [q, setQ] = useState(''), [adding, setAdding] = useState(false), [editing, setEditing] = useState<string | null>(null);
  const words = q.toLowerCase().trim();
  const shown = s.errors.filter((e) => (!pattern || tag(e) === pattern) && (!words || [e.problem, e.mistake, e.rule, e.pattern].join(' ').toLowerCase().includes(words)));
  const counts = patternCounts(s.errors);
  const remove = (e: ErrorEntry) => {
    const at = s.errors.indexOf(e), key = errorCard(e.id), card = s.cards[key];
    update((st) => { const { [key]: _, ...cards } = st.cards; return { ...st, cards, errors: st.errors.filter((x) => x.id !== e.id) }; });
    toast('Entry deleted.', { label: 'Undo', run: () => update((st) => ({ ...st, errors: st.errors.toSpliced(at, 0, e), cards: card ? { ...st.cards, [key]: card } : st.cards })) });
  };
  return (
    <Page title="Error log" lead="What went wrong, and the rule that prevents it. The most useful page to read before an exam."
      side={!adding && s.errors.length > 0 ? <button className="btn primary" onClick={() => setAdding(true)}><Icon name="plus" />Add entry</button> : undefined}>
      {(adding || !s.errors.length) && <section className="section panel"><h2>New entry</h2><ErrorForm onDone={() => setAdding(false)} /></section>}
      {s.errors.length > 0 && <>
        <div className="filters" role="search"><div className="grow"><label htmlFor="err-q">Search</label><input id="err-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          <div><label htmlFor="err-p">Pattern</label><select id="err-p" value={pattern} onChange={(e) => setQuery({ pattern: e.target.value })}><option value="">All patterns</option>{counts.map(([p, n]) => <option key={p} value={p}>{p} ({n})</option>)}</select></div></div>
        {counts.length > 1 && !pattern && !words && <ul className="plain bars" aria-label="Entries by pattern">{counts.slice(0, 6).map(([p, n]) => <li key={p}><button className="link" onClick={() => setQuery({ pattern: p })}>{p}</button><i style={{ width: `${n / counts[0][1] * 100}%` }} /><span className="num">{n}</span></li>)}</ul>}
        <p className="muted num" role="status">{shown.length} {shown.length === 1 ? 'entry' : 'entries'}</p>
        <ul className="plain entries">{shown.map((e) => <li key={e.id}>
          {editing === e.id ? <ErrorForm entry={e} onDone={() => setEditing(null)} /> : <>
            <div className="section-head"><h2>{e.problemId ? <a href={`#/practice/${e.problemId}`}>{e.problem || 'Problem'}</a> : e.problem || 'Untitled'}</h2><span className="muted num">{shortDate(e.date)}</span></div>
            {e.mistake && <p>{e.mistake}</p>}{e.rule && <p className="rule"><strong>Rule:</strong> {e.rule}</p>}
            <div className="row"><span className="muted">{tag(e)}</span><span className="spacer" />
              {s.cards[errorCard(e.id)] ? <span className="muted">In review</span> : <button className="link" onClick={() => update((st) => ({ ...st, cards: { ...st.cards, [errorCard(e.id)]: queueFor(undefined, getToday()) } }))}>Add to review</button>}
              <button className="link" onClick={() => setEditing(e.id)} aria-label={`Edit ${e.problem || 'entry'}`}>Edit</button><button className="link" onClick={() => remove(e)} aria-label={`Delete ${e.problem || 'entry'}`}>Delete</button></div></>}
        </li>)}</ul></>}
    </Page>
  );
}
