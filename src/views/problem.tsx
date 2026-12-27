import { Fragment, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { ProblemBody, ProblemMetaT } from '../../scripts/schema.ts';
import { checkAnswers, hasAttempt, lastSolve, outcomeOf, stuckLeft, tidy, wroteCode } from '../lib/answers.ts';
import { clock, minutesText, shortDate } from '../lib/dates.ts';
import { blankProblem, type ProblemLog } from '../lib/state.ts';
import { confirm, Html, Icon, LinkRow, Loading, NotFound, Page, useCopied } from '../ui/bits.tsx';
import { CodeBox } from '../ui/code-box.tsx';
import { AREAS, checkpointOf, found, linkOf, neighbours, problemOf, TYPES, useBody } from '../ui/data.ts';
import { ErrorForm, sealed, STATUS } from '../ui/log.tsx';
import { activeCheckpoint, getState, patchProblem, recordSolve, setAnswer, useApp, useNow, useToday } from '../ui/store.ts';
import { toast } from '../ui/toast.ts';
import { PythonConsole } from '../python/console.tsx';

export default function Problem({ id }: { id: string }) {
  const meta = problemOf(id), s = useApp(), cp = checkpointOf(id);
  if (!meta) return <NotFound what="problem" />;
  if (cp && sealed(id, s.checkpoints)) return (
    <Page className="narrow" title={meta.title} above={cp.title} lead={s.checkpoints[cp.id] ? 'This one is not part of the short checkpoint you are taking. It opens when the checkpoint ends.'
      : "This problem is part of a checkpoint. Keep it unseen until you take the checkpoint, or the result won't tell you much."}>
      <p><a className="btn" href={`#/checkpoint/${cp.id}`}>{s.checkpoints[cp.id] ? 'Back' : 'Go'} to the checkpoint</a></p></Page>
  );
  return <Work meta={meta} />;
}

/** Counts time only while the page is in view and the round is open. */
function useActiveTime(id: string, on: boolean) {
  useEffect(() => {
    if (!on) return;
    let since = document.hidden ? 0 : Date.now();
    const flush = () => {
      if (since) {
        const add = (Date.now() - since) / 1000, log = getState().problems[id];
        // A gap much longer than the beat means the computer slept.
        if (log && !log.recorded) patchProblem(id, { seconds: log.seconds + Math.min(add, 30) });
      }
      since = document.hidden ? 0 : Date.now();
    };
    const t = setInterval(flush, 15_000);
    document.addEventListener('visibilitychange', flush);
    return () => { flush(); clearInterval(t); document.removeEventListener('visibilitychange', flush); };
  }, [id, on]);
}

function Work({ meta }: { meta: ProblemMetaT }) {
  const { id } = meta, s = useApp(), today = useToday(), got = useBody<ProblemBody>('problems', id);
  const log = s.problems[id] ?? blankProblem();
  const now = useNow(log.stuckAt !== null || Object.keys(s.checkpoints).length > 0);
  const cp = checkpointOf(id), timed = !!cp && activeCheckpoint(s, now)?.id === cp.id;
  useActiveTime(id, !log.recorded);
  const near = neighbours(s, today, 'practice', id), inCp = (cp && s.checkpoints[cp.id]?.short?.problems) ?? cp?.problems ?? [], at = inCp.indexOf(id);
  const next = near?.next ?? (cp && inCp[at + 1] ? { href: `#/practice/${inCp[at + 1]}`, title: problemOf(inCp[at + 1])?.title ?? '', kind: 'Problem' } : undefined);
  const last = lastSolve(log);
  return (
    <Page className="problem" title={meta.title}
      above={<><a href={cp ? `#/checkpoint/${cp.id}` : near ? '#/' : '#/practice'}>{cp ? cp.title : near ? 'Today' : 'Practice'}</a> · {AREAS[meta.area]} · {TYPES[meta.type]} · <span className="num">{meta.minutes} min</span> · {meta.topic}</>}>
      <p className="no-ai">No AI until you've made an attempt. After that, only to explain.</p>
      {got.status !== 'ready' ? <Loading status={got.status} what="problem" retry={got.retry} /> : <>
        <div className="work">
          <section className="prompt" aria-label="Problem">
            <Html html={got.body.promptHtml} />
            {meta.links.length > 0 && meta.type === 'write' && <ul className="plain links">{found(meta.links, linkOf).map((l) => <LinkRow key={l.id} link={l} brief />)}</ul>}
          </section>
          <section className="attempt" aria-label="Your work">
            {meta.type === 'write' ? <WriteBox key={id} meta={meta} body={got.body} log={log} /> : <Answers key={id} meta={meta} body={got.body} log={log} />}
            {log.recorded && last && <Result meta={meta} log={log} />}
          </section>
          <Ladder meta={meta} body={got.body} log={log} now={now} timed={timed} />
        </div>
        {log.recorded && !timed && <After meta={meta} body={got.body} log={log} />}
        {(near || cp) && <nav className="pager" aria-label="In this block">
          {near?.prev ? <a href={near.prev.href}><Icon name="prev" />{near.prev.title}</a> : <span />}
          {next ? <a href={next.href}>Next: {next.title}<Icon name="next" /></a> : near ? <a href="#/">Back to today<Icon name="next" /></a> : cp ? <a href={`#/checkpoint/${cp.id}`}>Back to the checkpoint<Icon name="next" /></a> : null}
        </nav>}
      </>}
    </Page>
  );
}

/** Keeps the keyboard where the work is when the control that was used goes away. */
const focusOn = (selector: string) => requestAnimationFrame(() => {
  const el = document.querySelector<HTMLElement>(selector);
  if (el && !el.matches('button')) el.tabIndex = -1;
  el?.focus({ preventScroll: true });
});

function solved(meta: ProblemMetaT) {
  const log = getState().problems[meta.id] ?? blankProblem();
  if (!log.recorded) recordSolve(meta.id, outcomeOf(log));
}

/** A file path that wraps after a slash, not in the middle of a name. */
const Path = ({ of }: { of: string }) => <code>{of.split('/').map((part, i, all) => <Fragment key={i}>{part}{i < all.length - 1 && <>/<wbr /></>}</Fragment>)}</code>;

/** Local text, written to storage shortly after typing stops and when the page goes away. */
function useDraft(id: string, saved: string, starter: string) {
  const [text, set] = useState(saved || starter), latest = useRef(text), pending = useRef(0);
  const flush = useCallback(() => {
    if (!pending.current) return;
    clearTimeout(pending.current);
    pending.current = 0;
    patchProblem(id, { attempt: latest.current === starter ? '' : latest.current });
  }, [id, starter]);
  useEffect(() => { addEventListener('pagehide', flush); document.addEventListener('visibilitychange', flush); return () => { flush(); removeEventListener('pagehide', flush); document.removeEventListener('visibilitychange', flush); }; }, [flush]);
  const type = (v: string) => { latest.current = v; set(v); clearTimeout(pending.current); pending.current = window.setTimeout(flush, 300); };
  // "Start over" and imports change the saved text from outside.
  useEffect(() => { if (!pending.current && (saved || starter) !== latest.current) { latest.current = saved || starter; set(latest.current); } }, [saved, starter]);
  return { text, type, flush, latest };
}

function WriteBox({ meta, body, log }: { meta: ProblemMetaT; body: ProblemBody; log: ProblemLog }) {
  const { text, type, flush, latest } = useDraft(meta.id, log.attempt, body.starter), [copied, copy] = useCopied(), [notYet, setNotYet] = useState(false);
  const file = meta.javaFile, test = meta.javaTest, testClass = test?.split('/').at(-1)?.replace('.java', '');
  // Java is written in IntelliJ, so the page can't see it. When nothing is pasted, ask instead of assuming.
  const passed = async () => {
    flush();
    if (!wroteCode(latest.current, body.starter) && !await confirm({
      title: 'Is every test green?', action: 'I wrote this in IntelliJ and every test is green',
      body: `Your code isn't on this page, so it can't check. Say yes only if you wrote the solution yourself and ran ${testClass ?? 'the tests'} with no failures. ${checkpointOf(meta.id) ? 'It counts toward your checkpoint score.' : 'It is recorded as solved, and the solution opens.'}`,
    })) return;
    solved(meta);
    focusOn('.result');
  };
  if (meta.runner === 'python') return (
    <>
      <CodeBox value={text} onChange={type} label="Your code" />
      <PythonConsole code={() => { flush(); return latest.current; }} tests={body.tests} datascience={meta.datascience}
        onResult={(r) => { if (!r.error && r.tests.length > 0 && r.tests.every((t) => t.ok)) solved(meta); }} />
    </>
  );
  return (
    <>
      {file && <ol className="steps how">
        <li><span>In the practice project, open <Path of={`src/main/java/${file}`} />. <a href="./java-starter.zip" download>Download the project</a> if you don't have it.</span></li>
        <li><span>Write your solution there. Run <Path of={`src/test/java/${test}`} />: open it and click the green arrow next to <code>class {testClass}</code>.</span></li>
        <li><span>Stuck? Paste what you have below. That opens the hints.</span></li></ol>}
      <CodeBox value={text} onChange={type} label="Your attempt" name={file?.split('/').at(-1)} />
      <div className="row">
        <button className="btn primary" disabled={log.recorded} onClick={passed}><Icon name="check" />All tests pass</button>
        <button className="btn" disabled={log.recorded} onClick={() => { flush(); setNotYet(true); }}>Not yet</button>
        <button className="btn ghost" onClick={() => copy(body.starter)}>{copied ? 'Copied' : 'Copy starter'}</button>
      </div>
      {notYet && !log.recorded && <p role="status" className="muted">Read the first failing test: what did it call, what came back, what did it want? Trace that one call on paper. {!wroteCode(text, body.starter) && !log.tried ? 'Paste your code above to open the hints.' : 'If you are still stuck, open one hint.'}</p>}
    </>
  );
}

/** Fill-in blanks sit inside the highlighted code. If a blank can't be placed there, it is listed below. */
function Answers({ meta, body, log }: { meta: ProblemMetaT; body: ProblemBody; log: ProblemLog }) {
  // The saved answers are the only copy, so another tab's typing shows up here instead of being overwritten.
  const accepted = meta.answers ?? [], given = accepted.map((_, i) => log.answers[i] ?? '');
  /** What was in each box at the last check. A box edited since then has no mark. */
  const [seen, setSeen] = useState<string[] | null>(() => log.checked ? given : null);
  const marks = seen && log.checked ? checkAnswers(given, accepted).map((m, i) => seen[i] === given[i] ? m : null) : null;
  const box = useRef<HTMLDivElement>(null), [slots, setSlots] = useState<(Element | null)[]>([]);
  const [html] = useState(() => meta.type === 'fill' ? body.starterHtml.replace(/__(\d+)__/g, '<span class="slot" data-n="$1"></span>') : '');
  useLayoutEffect(() => { if (html) setSlots(accepted.map((_, i) => box.current?.querySelector(`.slot[data-n="${i + 1}"]`) ?? null)); }, [html]); // eslint-disable-line

  const check = () => {
    patchProblem(meta.id, { checked: true });
    const now = getState().problems[meta.id].answers, all = accepted.map((_, i) => now[i] ?? '');
    setSeen(all);
    if (checkAnswers(all, accepted).every(Boolean)) solved(meta);
  };
  const word = meta.type === 'fill' ? 'Blank' : 'Question';
  const input = (i: number) => {
    const mark = marks?.[i], wrong = mark === false;
    return (
      <span className={`answer ${mark === true ? 'right' : wrong ? 'wrong' : ''}`}>
        <input value={given[i]} onChange={(e) => setAnswer(meta.id, i, e.target.value)} aria-label={`${word} ${i + 1}`} aria-invalid={wrong || undefined}
          placeholder={meta.type === 'fill' ? String(i + 1) : ''} style={meta.type === 'fill' ? { width: `${Math.max(8, given[i].length + 2)}ch` } : undefined}
          autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false} />
        {mark != null && <><Icon name={mark ? 'check' : 'cross'} /><span className="sr">{mark ? 'Right' : 'Not right'}</span></>}
      </span>);
  };
  const right = marks?.filter(Boolean).length ?? 0, empty = given.filter((g) => !tidy(g)).length;
  return (
    <form onSubmit={(e) => { e.preventDefault(); check(); }}>
      {html && <div ref={box} className="prose fill"><StaticHtml html={html} /></div>}
      {html && slots.map((el, i) => el && createPortal(input(i), el, String(i)))}
      <ol className="questions">{accepted.map((_, i) => (!html || (slots.length > 0 && !slots[i])) && <li key={i} value={i + 1}>{input(i)}</li>)}</ol>
      <div className="row"><button className="btn primary">Check answers</button>
        <span role="status" className={marks ? right === accepted.length ? 'good-text' : '' : 'muted'}>{!marks ? 'Try as often as you like.' : right === accepted.length ? 'All right.'
          : `${right} of ${accepted.length} right.${empty ? ` ${empty} still empty.` : ' Wrong ones are marked.'}`}</span></div>
    </form>
  );
}
/** Never re-rendered, so the inputs placed inside it stay put. */
function StaticHtml({ html }: { html: string }) {
  const [once] = useState({ __html: html });
  return <div dangerouslySetInnerHTML={once} />;
}

function Ladder({ meta, body, log, now, timed }: { meta: ProblemMetaT; body: ProblemBody; log: ProblemLog; now: number; timed: boolean }) {
  const { id } = meta;
  if (timed) return <section className="ladder"><h2>Hints and solution</h2><p className="muted locked"><Icon name="lock" />These open when the checkpoint ends.</p></section>;
  const tried = hasAttempt(meta, log, body.starter), open = tried || log.tried || log.recorded, left = stuckLeft(log, now);
  const openHint = (n: number) => { patchProblem(id, { hints: n }); focusOn(`.rungs li:nth-child(${n}) h3`); };
  const tryNow = () => { patchProblem(id, { tried: true }); focusOn('.rungs button:not(:disabled)'); };
  const openSolution = async () => {
    if (!log.recorded && !await confirm({ title: 'Open the solution?', body: "This records the problem as read, not solved, and adds it to tomorrow's review.", action: 'Open the solution' })) return;
    patchProblem(id, { solution: true });
    if (!log.recorded) recordSolve(id, 'read');
    focusOn('.rungs li:last-child h3');
  };
  const early = async () => {
    if (await confirm({ title: 'Did you try for 10 minutes?', body: 'Only say yes if you worked on it away from this page, on paper or in IntelliJ.', action: 'Yes, I tried' })) tryNow();
  };
  return (
    <section className="ladder"><h2>Hints and solution</h2>
      {!open && <div className="gate">
        <p className="muted">{meta.type === 'write' ? 'They open once you have written some code of your own.' : 'They open once you have checked a real answer to every question.'} Stuck before that? Give it 10 honest minutes.</p>
        <div className="row">
          {left === null ? <button className="btn" onClick={() => { patchProblem(id, { stuckAt: Date.now() }); focusOn('.gate .time'); }}><Icon name="today" />Start 10 minutes</button>
            : left > 0 ? <span className="num time" role="timer">{clock(Math.ceil(left / 1000))} left</span> : null}
          {left !== null && <button className="btn" disabled={left > 0} onClick={tryNow}>I tried for 10 minutes</button>}
          {left !== 0 && <button className="link" onClick={early}>I already tried elsewhere</button>}
        </div></div>}
      <ol className="rungs">
        {body.hintsHtml.map((h, i) => {
          const n = i + 1, shown = log.hints >= n, can = open && log.hints === i;
          return <li key={n} className={shown ? 'shown' : ''}>{shown ? <><h3>Hint {n}</h3><Html html={h} /></>
            : <button className="rung" disabled={!can} onClick={() => openHint(n)}><Icon name={can ? 'down' : 'lock'} />Hint {n}{can && <span className="muted">{['A question that points the way', 'The plan in words', 'Part of the code'][i]}</span>}</button>}</li>;
        })}
        <li className={log.solution ? 'shown' : ''}>{log.solution ? <><h3>Solution</h3><Html html={body.solutionHtml} /></>
          : <button className="rung" disabled={!(open && (log.hints === 3 || log.recorded))} onClick={openSolution}><Icon name={open && (log.hints === 3 || log.recorded) ? 'down' : 'lock'} />{log.recorded ? 'Compare with the solution' : 'Solution'}</button>}</li>
      </ol>
    </section>
  );
}

function Result({ meta, log }: { meta: ProblemMetaT; log: ProblemLog }) {
  const last = lastSolve(log)!;
  const again = () => {
    const before = log;
    patchProblem(meta.id, { ...blankProblem(), solves: log.solves });
    focusOn('.attempt');
    toast('Cleared. Solve it again from a blank page.', { label: 'Undo', run: () => patchProblem(meta.id, before) });
  };
  return (
    <div className={`result is-${last.outcome}`} role="status">
      <Icon name={STATUS[last.outcome].icon} size={18} />
      <div><strong>{STATUS[last.outcome].text}</strong>
        <span className="muted num"> {shortDate(last.date)}{last.seconds >= 30 && `, ${minutesText(Math.max(1, last.seconds / 60))}`}</span>
        {last.outcome !== 'alone' && <p>Added to review. It comes back tomorrow so you can solve it without help.</p>}
        {log.solves.length > 1 && <p className="muted">Earlier: {log.solves.slice(0, -1).map((x) => `${STATUS[x.outcome].text.toLowerCase()} (${shortDate(x.date)})`).join(', ')}</p>}</div>
      <button className="btn" onClick={again}>Start over</button>
    </div>
  );
}

function After({ meta, body, log }: { meta: ProblemMetaT; body: ProblemBody; log: ProblemLog }) {
  const other = meta.compareWith && problemOf(meta.compareWith.id), helped = lastSolve(log)?.outcome !== 'alone';
  const logged = useApp().errors.some((e) => e.problemId === meta.id);
  return (
    <div className="after">
      <section className="section"><h2>Why it works</h2><Html html={body.whyHtml} />
        {other && <p className="aside"><strong>Same idea:</strong> <a href={`#/practice/${other.id}`}>{other.title}</a>. {meta.compareWith!.because}</p>}
        <p className="muted">Pattern: {meta.pattern}</p></section>
      {helped && <section className="section"><h2>{logged ? 'In your error log' : 'What tripped you up?'}</h2>
        {logged ? <p><a href="#/errors">See the entry</a></p> : <><p className="muted">One line on the mistake and one on the rule. It becomes a review card.</p><ErrorForm problem={meta.title} problemId={meta.id} pattern={meta.pattern} /></>}</section>}
    </div>
  );
}
