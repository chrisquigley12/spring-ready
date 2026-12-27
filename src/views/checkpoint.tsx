import { clock, plural } from '../lib/dates.ts';
import { scoreCheckpoint } from '../lib/plan.ts';
import { confirm, Icon, NotFound, Page } from '../ui/bits.tsx';
import { found, plan, problemOf, TYPES } from '../ui/data.ts';
import { problemStatus, Status } from '../ui/log.tsx';
import { checkpointEnds, getState, getToday, setBlockDone, shortCheckpoint, toggleTimer, update, useApp, useNow, useToday } from '../ui/store.ts';

export default function Checkpoint({ id }: { id: string }) {
  const s = useApp(), day = plan.days.find((d) => d.checkpoint?.id === id), cp = day?.checkpoint, run = cp && s.checkpoints[cp.id];
  const now = useNow(!!run);
  const today = useToday();
  if (!day || !cp) return <NotFound what="checkpoint" />;
  // On a minimum day only part of it is taken, with its own clock and its own score.
  const offer = run ? null : shortCheckpoint(cp.id), short = run ? run.short : offer;
  const problems = found(short?.problems ?? cp.problems, problemOf), minutes = short?.minutes ?? cp.minutes, others = cp.problems.length - problems.length, block = day.blocks.find((b) => b.action === 'checkpoint');
  const left = run ? (checkpointEnds(run, cp.minutes) - now) / 1000 : 0, live = !!run && left > 0, ended = !!run && !live;
  const score = scoreCheckpoint(day, s);
  const begin = () => {
    update((st) => ({ ...st, checkpoints: { ...st.checkpoints, [cp.id]: { date: getToday(), startedAt: Date.now(), finishedAt: null, declined: false, short: offer && { problems: offer.problems, minutes: offer.minutes } } } }));
    if (block && getState().timer?.block !== block.id) toggleTimer(block.id);
  };
  const finish = async () => {
    const open = problems.filter((p) => !s.problems[p.id]?.recorded).length;
    if (open && !await confirm({ title: 'Finish now?', body: `${plural(open, 'problem')} ${open === 1 ? 'is' : 'are'} still open and there is time left. Finishing opens the hints.`, action: 'Finish' })) return;
    update((st) => ({ ...st, checkpoints: { ...st.checkpoints, [cp.id]: { ...st.checkpoints[cp.id], finishedAt: Date.now() } } }));
    markDone();
  };
  /** The full checkpoint finishes its block. The short one finishes today's minimum item. */
  const item = run?.short ? shortCheckpoint(cp.id) : null;
  const marked = run?.short ? !item || !!s.minimum[item.key] : !block || !!s.blocks[block.id]?.done;
  function markDone() {
    if (!getState().checkpoints[cp!.id]?.short) { if (block) setBlockDone(block.id, true); return; }
    if (block && getState().timer?.block === block.id) toggleTimer(block.id);
    const it = shortCheckpoint(cp!.id);
    if (it) update((st) => ({ ...st, minimum: { ...st.minimum, [it.key]: getToday() } }));
  }
  // It is about the day after it is taken, wherever that is. After the last day nothing can follow.
  const hasSecondPass = !!plan.days[day.day]?.reteach && (run?.date ?? today) < plan.end;
  return (
    <Page className="narrow" title={cp.title} above={<a href="#/">Today</a>}
      lead={!run ? `${short ? 'Short version for a minimum day: ' : ''}${plural(problems.length, 'problem')}, ${minutes} minutes, no notes. The clock keeps running if you leave the page.` : live ? 'Skip a stuck one and come back. Hints and solutions stay locked until the end.' : undefined}
      side={live ? <div className="bigclock num" role="timer">{clock(left)}<span className="muted">left</span></div> : undefined}>
      {!run && <><ul className="rules"><li>Close your notes, lessons and other tabs.</li>{short ? <>
          <li>Solving a problem alone is 1 point. Only {problems.length === 1 ? 'this one counts' : `these ${problems.length} count`}.</li>
          {hasSecondPass && <li>If you miss half or more, the next day goes over the weak parts again. You can decline.</li>}
          <li>The other {others} stay sealed until you finish, then open as extra practice.</li></> : <>
          <li>Solving a problem alone is 1 point. {cp.passPoints} of {cp.problems.length} is enough to move on.</li>
          {hasSecondPass && <li>Below that, the next day goes over the weak parts again before new material. You can decline.</li>}</>}</ul>
        <p><button className="btn primary large" onClick={begin}><Icon name="play" />Start the {minutes} minutes</button></p>
        {short && <p className="muted after">Have the full {cp.minutes} minutes after all? Switch <a href="#/">today</a> to the full day first.</p>}</>}
      {ended && score && <div className={`note ${score.weak ? '' : 'good'}`}><div><h2><span className="num">{score.points} of {score.of}</span> {score.of === 1 ? 'point' : 'points'}{score.short && ', short version'}. {score.weak ? 'Worth another pass.' : 'Enough to move on.'}</h2>
        <p>{score.weak ? hasSecondPass ? `${score.pass} ${score.pass === 1 ? 'was' : 'were'} needed, so the next day goes over the weak parts first.` : `${score.pass} ${score.pass === 1 ? 'was' : 'were'} needed.` : 'The next day runs as planned.'} Alone counts 1, with hints 0.5, reading the solution 0. Problems you finish today still count.</p>
        {score.short && others > 0 && <p>The other {others} are open now as extra practice.</p>}
        {!marked && <button className="btn" onClick={markDone}>Mark the checkpoint done</button>}</div></div>}
      {run && <><h2 className="sr">Problems</h2><ul className="plain problem-list">{problems.map((p) => (
        <li key={p.id}><a href={`#/practice/${p.id}`}>{p.title}</a><span className="muted what">{TYPES[p.type]}</span><span className="muted num mins">{p.minutes} min</span><Status of={problemStatus(p, s.problems[p.id], s.checkpoints)} /></li>))}</ul></>}
      {live && <div className="row section"><button className="btn" onClick={finish}><Icon name="flag" />Finish the checkpoint</button></div>}
    </Page>
  );
}
