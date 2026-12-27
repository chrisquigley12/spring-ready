import { clock, plural } from '../lib/dates.ts';
import { scoreCheckpoint } from '../lib/plan.ts';
import { confirm, Icon, NotFound, Page } from '../ui/bits.tsx';
import { found, plan, problemOf, TYPES } from '../ui/data.ts';
import { problemStatus, Status } from '../ui/log.tsx';
import { checkpointEnds, getState, getToday, setBlockDone, toggleTimer, update, useApp, useNow } from '../ui/store.ts';

export default function Checkpoint({ id }: { id: string }) {
  const s = useApp(), day = plan.days.find((d) => d.checkpoint?.id === id), cp = day?.checkpoint, run = cp && s.checkpoints[cp.id];
  const now = useNow(!!run);
  if (!day || !cp) return <NotFound what="checkpoint" />;
  const problems = found(cp.problems, problemOf), block = day.blocks.find((b) => b.action === 'checkpoint');
  const left = run ? (checkpointEnds(run, cp.minutes) - now) / 1000 : 0, live = !!run && left > 0, ended = !!run && !live;
  const score = scoreCheckpoint(day, s);
  const begin = () => {
    update((st) => ({ ...st, checkpoints: { ...st.checkpoints, [cp.id]: { date: getToday(), startedAt: Date.now(), finishedAt: null, declined: false } } }));
    if (block && getState().timer?.block !== block.id) toggleTimer(block.id);
  };
  const finish = async () => {
    const open = problems.filter((p) => !s.problems[p.id]?.recorded).length;
    if (open && !await confirm({ title: 'Finish now?', body: `${plural(open, 'problem')} ${open === 1 ? 'is' : 'are'} still open and there is time left. Finishing opens the hints.`, action: 'Finish' })) return;
    update((st) => ({ ...st, checkpoints: { ...st.checkpoints, [cp.id]: { ...st.checkpoints[cp.id], finishedAt: Date.now() } } }));
    if (block) setBlockDone(block.id, true);
  };
  const next = plan.days[day.day], hasSecondPass = !!next?.reteach;
  return (
    <Page className="narrow" title={cp.title} above={<a href="#/">Today</a>}
      lead={!run ? `${problems.length} problems, ${cp.minutes} minutes, no notes. The clock keeps running if you leave the page.` : live ? 'Skip a stuck one and come back. Hints and solutions stay locked until the end.' : undefined}
      side={live ? <div className="bigclock num" role="timer">{clock(left)}<span className="muted">left</span></div> : undefined}>
      {!run && <><ul className="rules"><li>Close your notes, lessons and other tabs.</li><li>Solving a problem alone is 1 point. {cp.passPoints} of {cp.problems.length} is enough to move on.</li>
        {hasSecondPass && <li>Below that, the next day goes over the weak parts again before new material. You can decline.</li>}</ul>
        <p><button className="btn primary large" onClick={begin}><Icon name="play" />Start the {cp.minutes} minutes</button></p></>}
      {ended && score && <div className={`note ${score.weak ? '' : 'good'}`}><div><h2><span className="num">{score.points} of {score.of}</span> points. {score.weak ? 'Worth another pass.' : 'Enough to move on.'}</h2>
        <p>{score.weak ? hasSecondPass ? `${score.pass} were needed, so the next day goes over the weak parts first.` : `${score.pass} were needed.` : 'The next day runs as planned.'} Alone counts 1, with hints 0.5, reading the solution 0. Problems you finish today still count.</p>
        {block && !s.blocks[block.id]?.done && <button className="btn" onClick={() => setBlockDone(block.id, true)}>Mark the checkpoint block done</button>}</div></div>}
      {run && <><h2 className="sr">Problems</h2><ul className="plain problem-list">{problems.map((p) => (
        <li key={p.id}><a href={`#/practice/${p.id}`}>{p.title}</a><span className="muted what">{TYPES[p.type]}</span><span className="muted num mins">{p.minutes} min</span><Status of={problemStatus(p, s.problems[p.id], s.checkpoints)} /></li>))}</ul></>}
      {live && <div className="row section"><button className="btn" onClick={finish}><Icon name="flag" />Finish the checkpoint</button></div>}
    </Page>
  );
}
