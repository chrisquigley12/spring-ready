import { useState, type ReactNode } from 'react';
import { shortDate } from '../lib/dates.ts';
import { dayNumber, effectivePlan, streak } from '../lib/plan.ts';
import { applicationsSent, checkpointResults, hoursByArea, neetcodeCount, solveCounts, verdict } from '../lib/progress.ts';
import { retention } from '../lib/scheduler.ts';
import { Page } from '../ui/bits.tsx';
import { AREAS, core, plan } from '../ui/data.ts';
import { update, useApp, useToday } from '../ui/store.ts';
import { VERDICTS } from './today.tsx';

const h = (min: number) => (min / 60).toFixed(1).replace(/\.0$/, '');

export default function Progress() {
  const s = useApp(), today = useToday(), v = verdict(plan, s, today), hours = hoursByArea(plan, s, today), n = dayNumber(plan, today), eff = effectivePlan(plan, s, today);
  const c = solveCounts(core.problems, s), kept = retention(s), results = checkpointResults(plan, s), max = Math.max(...hours.map((r) => r.planned), 1);
  const sum = (k: 'done' | 'plannedSoFar' | 'planned') => hours.reduce((t, r) => t + r[k], 0);
  // Where each checkpoint is now, by the day it was written for.
  const planned = new Map(plan.days.flatMap((d) => { const at = eff.days.find((x) => x.date >= today && x.blocks.some((b) => b.action === 'checkpoint' && d.blocks.some((w) => w.id === b.id))); return d.checkpoint && at ? [[d.day, at.day] as const] : []; }));
  const checkins = Object.entries(s.checkins).filter(([, x]) => x.confidence).sort();
  const stat = (label: string, value: ReactNode, more?: ReactNode) => <div><dt>{label}</dt><dd className="num">{value}</dd>{more && <dd className="more">{more}</dd>}</div>;
  return (
    <Page title="Progress">
      <section className={`verdict is-${v.level}`} aria-label="Verdict"><p className={`pace is-${v.level}`}>{VERDICTS[v.level]}</p><p>{v.reason}</p>
        {v.cuts.length > 0 && <><h2>Cut these first</h2><ul className="plain cuts">{v.cuts.map((x) => <li key={x.block.id}><a href={`#/day/${x.day}`}>{x.block.title}</a><span className="muted num">{AREAS[x.block.area]} · Day {x.day} · {x.block.minutes} min</span></li>)}</ul></>}</section>
      <dl className="stats">
        {stat('Streak', ((x) => `${x} ${x === 1 ? 'day' : 'days'}`)(streak(plan, s, today)))}
        {stat('Solved alone', c.total ? `${Math.round(c.alone / c.total * 100)}%` : 'None yet', c.total ? `${c.alone} alone, ${c.hints} with hints, ${c.read} read` : 'Counted from the first try')}
        {stat('Cards remembered', kept === null ? 'None yet' : `${Math.round(kept * 100)}%`, 'On repeat reviews')}
        {stat('Applications sent', applicationsSent(s), 'From your check-ins')}
        <NeetCode />
      </dl>
      <section className="section"><h2>Hours by course</h2>
        <p className="muted"><span className="num">{h(sum('done'))}</span> of <span className="num">{h(sum(n > 0 ? 'plannedSoFar' : 'planned'))}</span> hours planned {n > 0 ? 'up to today' : 'in total'}.</p>
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Hours by course"><table className="hours"><thead><tr><th>Course</th><th className="bar-col"><span className="sr">Chart</span></th><th>Done</th><th>Planned to today</th><th>Whole plan</th></tr></thead>
          <tbody>{hours.map((r) => <tr key={r.area}><th scope="row">{AREAS[r.area]}</th><td className="bar-col"><div className="hbar" aria-hidden="true" style={{ width: `${r.planned / max * 100}%` }}>
            <i style={{ width: `${Math.min(100, r.done / r.planned * 100)}%` }} /><b style={{ left: `${r.plannedSoFar / r.planned * 100}%` }} /></div></td><td className="num">{h(r.done)}</td><td className="num">{h(r.plannedSoFar)}</td><td className="num">{h(r.planned)}</td></tr>)}</tbody></table></div>
        <p className="muted small">The bar is the whole plan, the filled part is done, and the mark is where the plan is today.</p></section>
      <section className="section"><h2>Checkpoints</h2>
        <ul className="plain rows">{plan.days.filter((d) => d.checkpoint).map((d) => { const r = results.find((x) => x.id === d.checkpoint!.id); return (
          <li key={d.day}><a href={`#/checkpoint/${d.checkpoint!.id}`}>{d.checkpoint!.title}</a><span className="num">{r ? `${r.points} of ${r.of}, ${r.weak ? 'below' : 'reached'} the mark of ${r.pass}${r.short ? ', short version' : ''}` : <span className="muted">{planned.has(d.day) ? `Day ${planned.get(d.day)}` : d.blocks.some((b) => b.action === 'checkpoint' && s.blocks[b.id]?.done) ? 'Marked done, not taken' : 'No longer fits'}</span>}</span></li>); })}</ul></section>
      {checkins.length > 0 && <section className="section"><h2>Confidence</h2><ol className="plain dots">{checkins.map(([d, x]) => <li key={d}><span className="dot-col" aria-hidden="true">{[5, 4, 3, 2, 1].map((k) => <i key={k} className={k <= x.confidence ? 'on' : ''} />)}</span><span className="num">{shortDate(d)}</span><span className="sr">: {x.confidence} of 5</span></li>)}</ol></section>}
    </Page>
  );
}

function NeetCode() {
  const s = useApp(), [text, setText] = useState(''), [open, setOpen] = useState(false), n = neetcodeCount(core.problems, s);
  return (
    <div><dt>NeetCode solved</dt><dd className="num">{n}</dd><dd className="more">
      {s.neetcodeStart === null || open ? <form className="row" onSubmit={(e) => { e.preventDefault(); const x = Math.floor(Number(text)); if (text && x >= 0 && x < 5000) { update((st) => ({ ...st, neetcodeStart: x })); setOpen(false); } }}>
        <label htmlFor="nc-start">Solved before this plan</label><input id="nc-start" type="number" inputMode="numeric" min={0} max={4999} value={text} onChange={(e) => setText(e.target.value)} /><button className="btn small">Set</button></form>
        : <>Includes {s.neetcodeStart} from before. <button className="link" onClick={() => { setText(String(s.neetcodeStart)); setOpen(true); }}>Change</button></>}</dd></div>
  );
}
