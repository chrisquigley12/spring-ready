import { longDate, shortDate, weekdayShort } from '../lib/dates.ts';
import { dayNumber, effectivePlan, statusOf, type DayStatus, type Drop } from '../lib/plan.ts';
import { Icon, Page, type IconName } from '../ui/bits.tsx';
import { AREAS, plan } from '../ui/data.ts';
import { useApp, useToday } from '../ui/store.ts';
import { checkpointMoves, Swapped } from './today.tsx';

const LABEL: Record<DayStatus, [string, IconName]> = {
  done: ['Done', 'check'], minimum: ['Minimum day', 'check'], partly: ['Partly done', 'half'], missed: ['Missed', 'dash'],
  today: ['Today', 'today'], upcoming: ['Upcoming', 'ring'], skipped: ['Before you started', 'dash'],
};
const KINDS: [Drop['kind'], string][] = [
  ['no-room', 'Essential, but no longer fits'], ['replaced', 'Made room for moved work'], ['missed', 'Not done, not carried over'],
  ['minimum', 'Let go on a minimum day'], ['order', 'Skipped, because it builds on Java that now comes later'], ['late-start', 'Past the end after a late start'],
];
/** Monday-first column, 1 to 7. */
const column = (iso: string) => ((new Date(iso).getUTCDay() + 6) % 7) + 1;

export default function Plan() {
  const s = useApp(), today = useToday(), eff = effectivePlan(plan, s, today), now = dayNumber(plan, today);
  const status = eff.days.map((d) => statusOf(s, d, today));
  // The flag is where a checkpoint is, or was really taken, not where it was missed.
  const taken = new Set(plan.days.flatMap((d) => { const b = d.checkpoint && d.blocks.find((x) => x.action === 'checkpoint'); return b ? [s.checkpoints[d.checkpoint!.id]?.date ?? s.blocks[b.id]?.done] : []; }));
  const done = status.filter((x) => x === 'done' || x === 'minimum').length;
  return (
    <Page className="wide" title="Plan" lead={<><span className="num">{done} of {plan.days.length}</span> days done. {shortDate(plan.start)} to {shortDate(plan.end)}, 3 hours a day. Classes start {longDate(plan.classesStart)}.</>}>
      <ol className="calendar">
        {plan.days.map((_, i) => {
          const n = i + 1, st = status[i], [text, icon] = LABEL[st], day = eff.days[i];
          const cp = day.date < today ? taken.has(day.date) : day.blocks.some((b) => b.action === 'checkpoint'), left = day.blocks.filter((b) => s.blocks[b.id]?.done).length;
          return (
            <li key={n} className={`cell is-${st}`} style={{ gridColumn: `var(--col, ${column(day.date)})` }}>
              <a href={n === now ? '#/' : `#/day/${n}`} aria-current={n === now ? 'date' : undefined}>
                <span className="cell-date"><span className="num">{weekdayShort(day.date)} {shortDate(day.date)}</span><span className="num muted">Day {n}</span></span>
                <strong>{day.theme}</strong>
                <span className="cell-foot"><span className={`status is-${st}`}><Icon name={icon} />{text}{(st === 'partly' || st === 'today') && left > 0 && <span className="num"> {left}/{day.blocks.length}</span>}</span>
                  {cp && <span className="status is-checkpoint"><Icon name="flag" />Checkpoint</span>}</span>
              </a>
              {day.weeklyReview && <a className="cell-extra" href={`#/weekly/${n}`}>Weekly review{s.weekly[n] ? ', saved' : ''}</a>}
            </li>);
        })}
        <li className="cell is-classes" style={{ gridColumn: `var(--col, ${column(plan.classesStart)})` }}><div>
          <span className="cell-date"><span className="num">{weekdayShort(plan.classesStart)} {shortDate(plan.classesStart)}</span></span><strong>Classes start</strong></div></li>
      </ol>

      <section className="section" id="changes">
        <h2>What changed</h2>
        {!eff.moves.length && !eff.drops.length && !eff.swaps.length ? <p className="muted">Nothing has moved. If you miss an essential block, it moves to the next day with room, later topics wait their turn, and what no longer fits is listed here.</p> : <>
          {checkpointMoves(eff).map((x) => <p key={x}>{x}</p>)}
          {eff.swaps.map((x) => <div key={x.day} className="swap"><h3>Day {x.day}, after {x.title}</h3><Swapped swap={x} /></div>)}
          {eff.moves.length > 0 && <div className="table-wrap" tabIndex={0} role="region" aria-label="Moved blocks"><table><caption>Moved</caption>
            <thead><tr><th>Block</th><th>From</th><th>To</th><th>Why</th></tr></thead>
            <tbody>{eff.moves.map((m) => <tr key={m.block.id}><td>{m.block.title}</td><td className="num">Day {m.from}</td><td className="num"><a href={`#/day/${m.to}`}>Day {m.to}</a></td><td>{m.reason}</td></tr>)}</tbody></table></div>}
          {KINDS.map(([kind, title]) => {
            const rows = eff.drops.filter((d) => d.kind === kind);
            if (!rows.length) return null;
            return (
              <details key={kind} open={rows.length <= 8 || kind === 'no-room'}><summary>{title} <span className="muted num">{rows.length}</span></summary>
                <div className="table-wrap" tabIndex={0} role="region" aria-label={title}><table>
                  <thead><tr><th>Dropped block</th><th>Course</th><th>Day</th><th>Why</th></tr></thead>
                  <tbody>{rows.map((d) => <tr key={d.block.id}><td>{d.block.title}</td><td>{AREAS[d.block.area]}</td><td className="num"><a href={`#/day/${d.day}`}>Day {d.day}</a></td><td>{d.reason}</td></tr>)}</tbody></table></div></details>);
          })}</>}
      </section>
    </Page>
  );
}
