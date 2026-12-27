import type { BlockT } from '../../scripts/schema.ts';
import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { daysBetween, longDate, minutesText, plural, shortDate } from '../lib/dates.ts';
import { dayAsSeen, dayNumber, effectivePlan, minimumDoneOn, streak, type EffDay, type EffPlan, type Planned, type Swap } from '../lib/plan.ts';
import { needsBackup, verdict } from '../lib/progress.ts';
import type { State } from '../lib/state.ts';
import { elapsed } from '../lib/timer.ts';
import { Icon, NotFound, Out, Page, termLabel, type IconName } from '../ui/bits.tsx';
import { AREAS, blockOf, core, found, lessonOf, linkOf, plan, problemOf, referenceOf, TYPES } from '../ui/data.ts';
import { BlockTimer, Checklist, ErrorForm, problemStatus, Status } from '../ui/log.tsx';
import { queueOn, setBlockDone, setMinimumDay, shortCheckpoint, titleToday, update, useApp, useNow, useToday } from '../ui/store.ts';
import { toast } from '../ui/toast.ts';

const total = plan.days.length;
export const VERDICTS = { 'not-started': 'Not started', 'on-track': 'On track', 'slightly-behind': 'Slightly behind', behind: 'Behind' } as const;

export function Today() {
  const s = useApp(), today = useToday(), n = dayNumber(plan, today);
  if (n < 1) return <DayView n={1} s={s} today={today} />;
  if (n > total) return <After s={s} today={today} />;
  return <DayView n={n} s={s} today={today} />;
}
export function DayPage({ n }: { n: number }) {
  const s = useApp(), today = useToday();
  if (!Number.isInteger(n) || n < 1 || n > total) return <NotFound what="day" />;
  return <DayView n={n} s={s} today={today} />;
}

function Facts({ s, today }: { s: State; today: string }) {
  const left = daysBetween(today, plan.classesStart), run = streak(plan, s, today), v = verdict(plan, s, today);
  return (
    <dl className="facts">
      <div><dt>Until classes</dt><dd className="num">{left > 0 ? plural(left, 'day') : left === 0 ? 'Today' : 'Started'}</dd></div>
      <div><dt>Streak</dt><dd className="num">{plural(run, 'day')}</dd></div>
      <div><dt>Pace</dt><dd><a href="#/progress" className={`pace is-${v.level}`}>{VERDICTS[v.level]}</a></dd></div>
    </dl>
  );
}

function DayView({ n, s, today }: { n: number; s: State; today: string }) {
  const day = dayAsSeen(plan, s, n, today), now = dayNumber(plan, today), c = day.content;
  const isToday = n === now, preview = n === 1 && now < 1;
  if (!c) return (
    <Page title="Before you started" above={`Day ${n} of ${total} · ${longDate(day.date)}`} lead="Your plan began on a later date, so there is nothing to do here.">
      <p><a href="#/">Go to today</a></p></Page>
  );
  const small = !!s.minimumOn[c.day], minDone = !!minimumDoneOn(s, day);
  const allDone = day.blocks.every((b) => s.blocks[b.id]?.done);
  const finished = allDone || (small && minDone);
  const above = preview ? `Starts in ${plural(1 - now, 'day')} · Day 1 of ${total}, ${longDate(day.date)}` : `${longDate(day.date)} · Day ${n} of ${total}`;
  const setSmall = (on: boolean) => setMinimumDay(c.day, on);
  return (
    <Page className="today" title={day.theme} above={<>{above}{!isToday && !preview && <> · <a href="#/">Go to today</a></>}</>} lead={day.why} side={<Facts s={s} today={today} />}>
      {(isToday || preview) && <Notes day={day} s={s} today={today} />}
      {!isToday && !preview && <SlideNote day={day} s={s} today={today} />}
      <ReteachNote day={day} s={s} today={today} />
      <div className="day-bar">
        <Track day={day} s={s} small={small} />
        <div className="segmented" role="group" aria-label="Length of the day">
          <button aria-pressed={!small} onClick={() => setSmall(false)}>Full day <span className="num">3 h</span></button>
          <button aria-pressed={small} onClick={() => setSmall(true)}>Minimum day <span className="num">45 min</span></button>
        </div>
      </div>
      {finished && <Finished n={n} s={s} today={today} small={small && !allDone} />}
      {small ? <Minimum day={day} s={s} today={today} /> : <Blocks day={day} s={s} today={today} />}
      {c.reading && !small && <p className="aside"><strong>Optional, outside the 3 hours.</strong> {c.reading.title}, about {c.reading.minutes} min. {c.reading.why}</p>}
      {(isToday || preview) && <CheckIn s={s} today={today} day={day} />}
      <nav className="pager" aria-label="Other days">
        {n > 1 ? <a href={`#/day/${n - 1}`}><Icon name="prev" />Day {n - 1}</a> : <span />}
        {n < total && <a href={`#/day/${n + 1}`}>Day {n + 1}: {dayAsSeen(plan, s, n + 1, today).theme}<Icon name="next" /></a>}
      </nav>
    </Page>
  );
}

/** Where checkpoints went and why, in one sentence each. With a day, only what concerns that day. */
export function checkpointMoves(eff: EffPlan, day?: EffDay): string[] {
  const name = (b: BlockT) => b.title.replace(/ \(\d+ minutes\)$/, ''), gone = (n: number) => !day || (day.day === n && !day.blocks.some((b) => b.action === 'checkpoint' && b.from === undefined));
  return [
    ...eff.moves.filter((m) => m.block.action === 'checkpoint').flatMap((m) => day?.day === m.to ? [`${name(m.block)} moved here from Day ${m.from}. ${m.reason}`]
      : gone(m.from) ? [`${name(m.block)} moved from Day ${m.from} to Day ${m.to}. ${m.reason}`] : []),
    ...eff.drops.filter((d) => d.block.action === 'checkpoint' && d.kind === 'no-room' && gone(d.day)).map((d) => `${name(d.block)} no longer fits before classes start. ${d.reason}`),
  ];
}
function SlideNote({ day, s, today }: { day: EffDay; s: State; today: string }) {
  const lines = checkpointMoves(effectivePlan(plan, s, today), day);
  return lines.length > 0 && <div className="note"><p>{lines.join(' ')} <a href="#/plan">See what changed</a></p></div>;
}

/** What changed today and why, plus the late-start offer and the backup reminder. */
function Notes({ day, s, today }: { day: EffDay; s: State; today: string }) {
  const eff = effectivePlan(plan, s, today), checkMoved = (n: 'to' | 'from') => eff.moves.some((m) => m[n] === day.day && m.block.action === 'checkpoint');
  // Going over a checkpoint moves along with it, so it isn't news of its own.
  const along = (b: BlockT) => plan.days.some((d) => d.checkpoint && d.blocks.some((x) => x.id === b.id && x.area === 'cs61b'));
  const here = eff.moves.filter((m) => m.to === day.day && !(checkMoved('to') && along(m.block))), checks = checkpointMoves(eff, day);
  const late = !s.startFrom && today <= plan.end && !Object.values(s.blocks).some((b) => b.done) && !Object.keys(s.minimum).length && day.day > 1;
  // What this day was written for but no longer holds: given up, or moved further back.
  const pushed = eff.moves.filter((m) => m.from === day.day && !(checkMoved('from') && along(m.block))).map((m) => m.block), gaveWay = [...day.replaced, ...pushed];
  const restart = () => {
    update((st) => ({ ...st, startFrom: today }));
    toast('Day 1 now starts today.', { label: 'Undo', run: () => update((st) => ({ ...st, startFrom: null })) });
  };
  const past = day.day - 1;
  return (
    <>
      {late ? (
        <div className="note"><h2>You're starting on Day {day.day}. That's fine.</h2>
          <p>{past === 1 ? "Day 1's setup and first program come first today, because everything else needs them." : 'Setup and the first program come first today, because everything else needs them. The other essential blocks you missed are spread over the next days.'}
            {gaveWay.length > 0 && ' To keep the day under 3 hours, some of today\'s work moved later or was dropped.'} {checks.join(' ')} <a href="#/plan">See what changed</a></p>
          <p>You can also start the whole plan at Day 1 today. Nothing is skipped at the start, but the plan's last {past === 1 ? 'day' : `${past} days`} won't fit.</p>
          <button className="btn" onClick={restart}>Start from today</button></div>
      ) : here.length + checks.length > 0 && (
        <div className="note"><p>{checks.join(' ')} {here.length === 0 ? '' : here.length === 1 ? `"${here[0].block.title}" moved here from Day ${here[0].from}.` : `${here.length} blocks moved here from earlier days.`}
          {gaveWay.length > 0 && <> {gaveWay.length <= 2 ? gaveWay.map((b) => `"${b.title}"`).join(' and ') : `${gaveWay.length} blocks`} made room.</>} <a href="#/plan">See what changed</a></p></div>
      )}
      {needsBackup(s, today) && <div className="note"><p>{s.lastExport ? `Your last backup was ${plural(daysBetween(s.lastExport, today), 'day')} ago.` : "You haven't made a backup yet."} Progress lives only in this browser. <a href="#/settings">Export a copy</a></p></div>}
    </>
  );
}
function ReteachNote({ day, s, today }: { day: EffDay; s: State; today: string }) {
  const r = day.reteach;
  if (!r) return null;
  const swap = effectivePlan(plan, s, today).swaps.find((x) => x.title === r.title);
  const set = (declined: boolean) => update((s) => ({ ...s, checkpoints: { ...s.checkpoints, [r.id]: { ...s.checkpoints[r.id], declined } } }));
  return (
    <div className="note"><p><strong>{r.title}{r.short && ', short version'}: {r.points} of {r.of} {r.of === 1 ? 'point' : 'points'}, {r.pass} needed.</strong> {r.declined
      ? 'You chose the normal plan for this day.' : 'This day goes over the weak parts again before adding new material.'}</p>
      {!r.declined && swap && <Swapped swap={swap} />}
      <button className="btn" onClick={() => set(!r.declined)}>{r.declined ? 'Use the second-pass plan' : 'Use the normal plan instead'}</button></div>
  );
}

/** Second passes take work out of the day. It is named, with a way to it. */
export function Swapped({ swap }: { swap: Swap }) {
  const items = [...found(swap.lessons, lessonOf).map((l) => ({ href: `#/lesson/${l.id}`, title: l.title })), ...found(swap.problems, problemOf).map((p) => ({ href: `#/practice/${p.id}`, title: p.title }))];
  if (!items.length) return null;
  return <p>Swapped out for reteaching: {items.map((x, i) => <Fragment key={x.href}>{i > 0 && ', '}<a href={x.href}>{x.title}</a></Fragment>)}. Still here as extra: problems in Practice, lessons on the CS 61B page.</p>;
}

const jump = (id: string) => {
  const el = document.getElementById(id);
  el?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  el?.focus({ preventScroll: true });
};

/** A block as this day has it. After a weak checkpoint the same id holds different work. */
const inDay = (day: EffDay, id: string) => day.blocks.find((b) => b.id === id) ?? blockOf(id);

/** The three hours as one line, each block as wide as it is long. */
function Track({ day, s, small }: { day: EffDay; s: State; small: boolean }) {
  const now = useNow(!!s.timer);
  const parts = small && day.content
    ? day.minimum.map((m) => ({ id: m.block, key: m.key, title: titleToday(m.block), minutes: m.minutes, done: !!(s.minimum[m.key] ?? s.blocks[m.block]?.done) }))
    : day.blocks.map((b) => ({ id: b.id, key: b.id, title: b.title, minutes: b.minutes, done: !!s.blocks[b.id]?.done }));
  const all = parts.reduce((t, p) => t + p.minutes, 0), done = parts.filter((p) => p.done).reduce((t, p) => t + p.minutes, 0);
  return (
    <div className="track-wrap">
      <ol className="track" aria-label="Blocks by length">
        {parts.map((p) => (
          <li key={p.key} style={{ flexGrow: p.minutes }} className={p.done ? 'done' : ''}>
            <button onClick={() => jump(`block-${p.id}`)} title={p.title} aria-label={`${p.title}, ${p.minutes} minutes${p.done ? ', done' : ''}`}>
              <i style={{ width: `${p.done ? 100 : Math.min(100, elapsed(s, p.id, now) / 60 / p.minutes * 100)}%` }} /></button>
            <span className="num" aria-hidden="true">{p.minutes}</span>
          </li>))}
      </ol>
      <p className="muted num">{done === 0 ? `${minutesText(all)} planned` : `${minutesText(done)} of ${minutesText(all)} done`}</p>
    </div>
  );
}

function Blocks({ day, s, today }: { day: EffDay; s: State; today: string }) {
  const first = day.blocks.find((b) => s.timer?.block === b.id) ?? day.blocks.find((b) => !s.blocks[b.id]?.done);
  return (
    <section aria-label="Blocks" className="blocks">
      {day.blocks.map((b) => <Block key={b.id} b={b} s={s} today={today} day={day} current={b === first} />)}
    </section>
  );
}

function Block({ b, s, today, day, current }: { b: Planned; s: State; today: string; day: EffDay; current: boolean }) {
  const [opened, setOpened] = useState<boolean | null>(null);
  const log = s.blocks[b.id], done = !!log?.done, open = opened ?? (current && !done);
  const was = useRef(current);
  useEffect(() => { if (was.current !== current) { was.current = current; setOpened(null); } }, [current]);
  const check = (on: boolean) => { setBlockDone(b.id, on); setOpened(null); };
  return (
    <article id={`block-${b.id}`} data-block={b.id} tabIndex={-1} aria-label={b.title}
      className={`block ${current ? 'now' : ''} ${done ? 'done' : ''} ${open ? 'open' : ''}`}
      onKeyDown={(e) => { if (e.key === 'Enter' && e.target === e.currentTarget) setOpened(!open); }}>
      <div className="block-head">
        <input type="checkbox" className="check" checked={done} onChange={(e) => check(e.target.checked)} aria-label={`Done: ${b.title}`} />
        <button className="block-title" aria-expanded={open} onClick={() => setOpened(!open)}>
          <h2>{b.title}</h2>
          <span className="block-sub">{AREAS[b.area]}{b.from && <> · Moved from Day {b.from}</>}{done && log.seconds > 60 && <> · {minutesText(log.seconds / 60)} logged</>}</span>
        </button>
        <span className="num mins">{b.minutes} min</span>
      </div>
      {open && (
        <div className="block-body">
          <p className="goal">{b.goal}</p>
          <div className="row block-foot"><BlockTimer block={b.id} big={current} />
            <button className="btn" onClick={() => check(!done)}>{done ? 'Mark as not done' : <><Icon name="check" />Mark done</>}</button></div>
          <div className="block-cols">
            {b.steps.length > 0 && <ol className="steps">{b.steps.map((x, i) => <StepItem key={i} text={x} />)}</ol>}
            <Resources b={b} s={s} today={today} day={day} />
          </div>
        </div>
      )}
    </article>
  );
}
/** "Read the lesson (15 min)" shows its minutes in their own column. */
function StepItem({ text }: { text: string }) {
  const m = /^(.*?)\s*\((\d+ min)\)\.?$/.exec(text);
  return <li><span>{m ? m[1] : text}</span>{m && <span className="num muted">{m[2]}</span>}</li>;
}

const Res = ({ kind, href, title, meta, out }: { kind: string; href: string; title: string; meta?: ReactNode; out?: boolean }) => (
  <li><span className="res-kind">{kind}</span><span className="res-main">{out ? <Out href={href}>{title}</Out> : <a href={href}>{title}</a>}{meta && <span className="res-meta">{meta}</span>}</span></li>
);

function Resources({ b, s, today, day, problems = b.problems }: { b: Planned; s: State; today: string; day: EffDay; problems?: string[] }) {
  const cp = b.action === 'checkpoint' ? plan.days.find((d) => d.checkpoint && d.blocks.some((x) => x.id === b.id))?.checkpoint : undefined;
  const short = cp && !s.checkpoints[cp.id] ? shortCheckpoint(cp.id) : cp && s.checkpoints[cp.id]?.short;
  const deckBlock = b.area === 'review' || b.action === 'review' || b.action === 'checkin' || b.action === 'weekly';
  const due = deckBlock ? queueOn(s, today).length : 0;
  const lessons = found(b.lessons, lessonOf), probs = cp ? [] : found(problems, problemOf), refs = found(b.references, referenceOf), links = found(b.links, linkOf);
  const project = b.area === 'cs61b' && b.steps.some((x) => /practice project/i.test(x));
  if (!cp && !deckBlock && !project && !lessons.length && !probs.length && !refs.length && !links.length && b.area !== 'ethics' && b.area !== 'logistics') return null;
  return (
    <ul className="plain resources" aria-label={`Open for ${b.title}`}>
      {cp && <Res kind="Checkpoint" href={`#/checkpoint/${cp.id}`} title={s.checkpoints[cp.id] ? 'Open the checkpoint' : 'Go to the checkpoint'} meta={short ? `Short version: ${plural(short.problems.length, 'problem')}, ${short.minutes} min` : `${cp.problems.length} problems, ${cp.minutes} min`} />}
      {deckBlock && <>
        <Res kind="Cards" href="#/review" title="Review cards" meta={due ? `${due} due` : 'Nothing due'} />
        {b.steps.some((x) => /data c8 cards/i.test(x)) && <Res kind="Cards" href="#/review?ahead=data8" title="Data C8 cards, once more" meta="After the due ones" />}
        {b.action === 'weekly' && <Res kind="Form" href={`#/weekly/${day.day}`} title="Weekly review" meta={s.weekly[day.day] ? 'Saved' : '15 min'} />}
        <li><span className="res-kind">Form</span><span className="res-main"><button className="link" onClick={() => jump('check-in')}>Check-in</button><span className="res-meta">{s.checkins[today] ? 'Saved' : '2 min'}</span></span></li>
        <Res kind="Log" href="#/errors" title="Error log" meta={plural(s.errors.length, 'entry', 'entries')} />
        {b.steps.some((x) => /ethics/i.test(x)) && <Res kind="Checklist" href="#/course/ethics" title="Ethics course" />}
      </>}
      {lessons.map((l) => <Res key={l.id} kind="Lesson" href={`#/lesson/${l.id}`} title={l.title} meta={s.lessons[l.id] ? 'Read' : `${l.minutes} min`} />)}
      {probs.map((p) => <Res key={p.id} kind="Problem" href={`#/practice/${p.id}`} title={p.title} meta={<>{TYPES[p.type]}, {p.minutes} min{problemStatus(p, s.problems[p.id], s.checkpoints) !== 'new' && <Status of={problemStatus(p, s.problems[p.id], s.checkpoints)} />}</>} />)}
      {project && <li><span className="res-kind">File</span><span className="res-main"><a href="./java-starter.zip" download>Practice project</a><span className="res-meta">Zip, opens in IntelliJ</span></span></li>}
      {refs.map((r) => <Res key={r.id} kind="Sheet" href={`#/reference/${r.id}`} title={r.title} />)}
      {(b.area === 'ethics' || b.area === 'logistics') && <Res kind="Page" href={`#/course/${b.area}`} title={`${AREAS[b.area]} checklist and links`} />}
      {links.map((l) => <Res key={l.id} out kind="Link" href={l.url} title={l.title} meta={termLabel(l)} />)}
    </ul>
  );
}

function Minimum({ day, s, today }: { day: EffDay; s: State; today: string }) {
  const items = day.minimum.map((m) => { const b = inDay(day, m.block); return { ...m, b: b && { ...b, title: titleToday(m.block) } }; });
  const isDone = (m: (typeof items)[number]) => !!(s.minimum[m.key] ?? s.blocks[m.block]?.done);
  const first = items.find((m) => !isDone(m));
  const set = (key: string, on: boolean) => update((st) => { const { [key]: _, ...rest } = st.minimum; return { ...st, minimum: on ? { ...rest, [key]: today } : rest }; });
  return (
    <section aria-label="Minimum day" className="blocks">
      {items.map((m) => m.b && (
        <article key={m.key} id={`block-${m.block}`} data-block={m.block} tabIndex={-1} aria-label={m.b.title} className={`block open ${m === first ? 'now' : ''} ${isDone(m) ? 'done' : ''}`}>
          <div className="block-head">
            <input type="checkbox" className="check" checked={isDone(m)} disabled={!!s.blocks[m.block]?.done} onChange={(e) => set(m.key, e.target.checked)} aria-label={`Done: ${m.b.title}, minimum`} />
            <div className="block-title"><h2>{m.b.title}</h2><span className="block-sub">{AREAS[m.b.area]}</span></div>
            <span className="num mins">{m.minutes} min</span>
          </div>
          {!isDone(m) && <div className="block-body"><p className="goal">{m.do}</p>
            {m === first && <div className="row block-foot"><BlockTimer block={m.block} big /></div>}<div className="block-cols">
            <Resources b={{ ...m.b, links: m.problems.length ? [] : m.b.links }} s={s} today={today} day={day} problems={m.problems} /></div>
</div>}
        </article>))}
    </section>
  );
}

function Finished({ n, s, today, small }: { n: number; s: State; today: string; small: boolean }) {
  const next = n < total ? dayAsSeen(plan, s, n + 1, today) : null;
  return (
    <div className="note good" role="status"><Icon name="check" size={20} /><div>
      <h2>{small ? 'Minimum day done. Your streak holds.' : `Day ${n} is done.`}</h2>
      <p>{!s.checkins[today] && n === dayNumber(plan, today) ? <>Fill in the <button className="link" onClick={() => jump('check-in')}>check-in</button>, then stop. </> : 'Stop here. '}
        {next && <>Next: {next.theme}.</>}</p></div></div>
  );
}

function CheckIn({ s, today, day }: { s: State; today: string; day: EffDay }) {
  const saved = s.checkins[today];
  const solves = Object.values(s.problems).flatMap((p) => p.solves.filter((x) => x.date === today));
  const alone = solves.filter((x) => x.outcome === 'alone').length, help = solves.length - alone;
  const [f, set] = useState<{ alone?: number; help?: number; confidence?: number; applications?: number }>({});
  const v = { alone: f.alone ?? saved?.alone ?? alone, help: f.help ?? saved?.help ?? help, confidence: f.confidence ?? saved?.confidence ?? 0, applications: f.applications ?? saved?.applications ?? 0 };
  const count = (k: 'alone' | 'help' | 'applications', label: string) => (
    <div><label htmlFor={`ci-${k}`}>{label}</label>
      <input id={`ci-${k}`} type="number" inputMode="numeric" min={0} max={99} value={v[k]} onChange={(e) => set({ ...f, [k]: Math.max(0, Math.min(99, Math.floor(Number(e.target.value) || 0))) })} /></div>
  );
  const save = () => {
    update((st) => ({ ...st, checkins: { ...st.checkins, [today]: v } }));
    set({});
    const due = queueOn(s, today).length, open = day.blocks.find((b) => b.area === 'review' && b.action !== 'weekly' && !s.blocks[b.id]?.done);
    if (due) toast(`Check-in saved. ${plural(due, 'card')} still due.`);
    else { if (open) setBlockDone(open.id, true); toast(open ? 'Check-in saved and the review block is marked done.' : 'Check-in saved.'); }
  };
  return (
    <section id="check-in" tabIndex={-1} className="section checkin" aria-labelledby="checkin-title">
      <div className="section-head"><h2 id="checkin-title">End-of-day check-in</h2>{saved && <span className="status is-alone"><Icon name="check" />Saved</span>}</div>
      <form onSubmit={(e) => { e.preventDefault(); save(); }}>
        <div className="fields">
          {count('alone', 'Solved alone')}{count('help', 'Needed help')}{count('applications', 'Applications sent (optional)')}
          <fieldset><legend>Confidence</legend><div className="scale">{[1, 2, 3, 4, 5].map((x) => (
            <label key={x}><input type="radio" name="confidence" value={x} checked={v.confidence === x} onChange={() => set({ ...f, confidence: x })} /><span className="num">{x}</span></label>))}</div>
            <span className="muted scale-ends"><span>Shaky</span><span>Solid</span></span></fieldset>
        </div>
        <button className="btn">{saved ? 'Update check-in' : 'Save check-in'}</button>
      </form>
      <details><summary>Add to the error log</summary><ErrorForm /></details>
    </section>
  );
}

function After({ s, today }: { s: State; today: string }) {
  const since = daysBetween(plan.classesStart, today), first = core.checklists.filter((c) => c.area === 'logistics');
  const due = queueOn(s, today).length, v = verdict(plan, s, today);
  const template = referenceOf('semester-week-template');
  const next: [IconName, ReactNode][] = [
    ['review', <a href="#/review">{due ? `Review ${plural(due, 'card')}` : 'No cards due today'}</a>],
    ...(template ? [['plan', <a href={`#/reference/${template.id}`}>{template.title}</a>] as [IconName, ReactNode]] : []),
    ['practice', <a href="#/practice?status=help">Problems worth solving again</a>],
  ];
  return (
    <Page title={since < 0 ? 'Classes start soon' : since === 0 ? 'Classes start today' : 'The semester is on'} above={longDate(today)} side={<Facts s={s} today={today} />}
      lead={`The 24-day plan ended on ${shortDate(plan.end)}. From here, work from the course sites and keep the cards going.`}>
      <ul className="plain next-up">{next.map(([icon, x], i) => <li key={i}><Icon name={icon} />{x}</li>)}</ul>
      {v.level === 'behind' || v.level === 'slightly-behind' ? <p className="aside">{v.reason} <a href="#/plan">See the list</a></p> : null}
      {first.map((c) => <Checklist key={c.id} list={c} />)}
    </Page>
  );
}
