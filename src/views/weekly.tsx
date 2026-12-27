import { useState } from 'react';
import { addDays, shortDate } from '../lib/dates.ts';
import { dayStatus, effectivePlan } from '../lib/plan.ts';
import { patternCounts, verdict } from '../lib/progress.ts';
import { NotFound, Page } from '../ui/bits.tsx';
import { AREAS, plan } from '../ui/data.ts';
import { getToday, update, useApp, useToday } from '../ui/store.ts';
import { VERDICTS } from './today.tsx';

export default function Weekly({ day }: { day: number }) {
  const s = useApp(), today = useToday(), saved = s.weekly[day];
  const [f, set] = useState({ wins: saved?.wins ?? '', patterns: saved?.patterns ?? '', adjust: saved?.adjust ?? '' });
  const [ok, setOk] = useState(false);
  if (!plan.days[day - 1]) return <NotFound what="weekly review" />;
  const end = addDays(plan.start, day - 1), first = Math.max(1, day - 6), start = addDays(plan.start, first - 1);
  const days = Array.from({ length: day - first + 1 }, (_, i) => dayStatus(plan, s, first + i, today));
  const errors = s.errors.filter((e) => e.date >= start && e.date <= end), patterns = patternCounts(errors), v = verdict(plan, s, today);
  const moves = effectivePlan(plan, s, today).moves;
  const solves = Object.values(s.problems).flatMap((p) => p.solves).filter((x) => x.date >= start && x.date <= end);
  const field = (k: keyof typeof f) => ({ id: `w-${k}`, value: f[k], rows: 3, onChange: (e: { target: { value: string } }) => { setOk(false); set({ ...f, [k]: e.target.value }); } });
  return (
    <Page className="narrow" title="Weekly review" above={`${shortDate(start)} to ${shortDate(end)}`} lead="15 minutes. Look back, pick one thing to change, and stop.">
      <dl className="stats">
        <div><dt>Days done</dt><dd className="num">{days.filter((d) => d === 'done' || d === 'minimum').length} of {days.length}</dd></div>
        <div><dt>Solved alone</dt><dd className="num">{solves.filter((x) => x.outcome === 'alone').length} of {solves.length}</dd></div>
        <div><dt>Pace</dt><dd className={`pace is-${v.level}`}>{VERDICTS[v.level]}</dd></div>
      </dl>
      <p>{v.reason}{moves.length > 0 && <> <a href="#/plan">See what moved</a></>}</p>
      <section className="section"><h2>Mistakes this week</h2>
        {patterns.length ? <><ul className="plain bars">{patterns.map(([p, n]) => <li key={p}><a href={`#/errors?pattern=${encodeURIComponent(p)}`}>{p}</a><i style={{ width: `${n / patterns[0][1] * 100}%` }} /><span className="num">{n}</span></li>)}</ul></>
          : <p className="muted">Nothing in the error log for these days.</p>}
      </section>
      <form className="form section" onSubmit={(e) => { e.preventDefault(); update((st) => ({ ...st, weekly: { ...st.weekly, [day]: { date: getToday(), ...f } } })); setOk(true); }}>
        <h2>Three questions</h2>
        <label htmlFor="w-wins">What went well?</label><textarea {...field('wins')} />
        <label htmlFor="w-patterns">Which mistake keeps coming back, and what is the rule for it?</label><textarea {...field('patterns')} />
        <label htmlFor="w-adjust">What will you change next week?</label><textarea {...field('adjust')} />
        {v.cuts.length > 0 && <p className="muted">If you need to cut, start here: {v.cuts.map((c) => `${c.block.title} (${AREAS[c.block.area]}, Day ${c.day})`).join('; ')}.</p>}
        <div className="row"><button className="btn primary">{saved ? 'Save changes' : 'Save review'}</button><span role="status" className="muted">{ok ? 'Saved.' : ''}</span></div>
      </form>
    </Page>
  );
}
