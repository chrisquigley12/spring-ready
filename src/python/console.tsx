/** Run button, stop button and output. One worker is shared, so the second run is quick. */
import { useEffect, useRef, useState } from 'react';
import { Icon } from '../ui/bits.tsx';
import type { Message, Request, Result } from './worker.ts';

const RUN_LIMIT = 20;
let worker: Worker | null = null, runs = 0, setup: Promise<string> | null = null;
const getSetup = () => setup ??= fetch(new URL('py/setup.py', document.baseURI)).then((r) => { if (!r.ok) throw new Error('setup'); return r.text(); })
  .catch((e) => { setup = null; throw e; });
const drop = () => { worker?.terminate(); worker = null; };

type Phase = { is: 'idle' } | { is: 'loading'; text: string; step: number; of: number; since: number } | { is: 'running'; since: number };

export function PythonConsole({ code, tests = '', datascience, onResult, label = 'Run tests' }: {
  code: () => string; tests?: string; datascience: boolean; label?: string; onResult?: (r: Result) => void;
}) {
  const [phase, setPhase] = useState<Phase>({ is: 'idle' });
  const [out, setOut] = useState(''), [result, setResult] = useState<Result | null>(null), [trouble, setTrouble] = useState<string | null>(null);
  const [, beat] = useState(0);
  const busy = phase.is !== 'idle', id = useRef(0);

  useEffect(() => {
    if (!busy) return;
    const t = setInterval(() => beat((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, [busy]);
  // Leaving mid-run stops the run. A loaded, idle Python is kept for the next problem.
  const busyRef = useRef(false);
  busyRef.current = busy;
  useEffect(() => () => { if (busyRef.current) drop(); }, []);
  useEffect(() => {
    if (phase.is !== 'running') return;
    const t = setTimeout(() => stop(`Stopped after ${RUN_LIMIT} seconds. This is usually a loop whose condition never becomes false.`), RUN_LIMIT * 1000);
    return () => clearTimeout(t);
  }, [phase.is]);

  function stop(why: string) { drop(); setPhase({ is: 'idle' }); setTrouble(why); }
  async function run() {
    setOut(''); setResult(null); setTrouble(null);
    const since = Date.now(), mine = id.current = ++runs;
    setPhase({ is: 'loading', text: 'Getting ready', step: 0, of: datascience ? 4 : 1, since });
    let py = '';
    try { if (datascience) py = await getSetup(); }
    catch { setPhase({ is: 'idle' }); setTrouble("Python's setup file couldn't be loaded. Check your connection and run again."); return; }
    if (id.current !== mine) return;
    worker ??= new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
    worker.onerror = () => stop("Python couldn't start. It needs a connection the first time. Check it and run again.");
    worker.onmessage = (e: MessageEvent<Message>) => {
      const m = e.data;
      if (m.type === 'stage') setPhase({ is: 'loading', text: m.text, step: m.step, of: m.of, since });
      else if (m.type === 'running') setPhase({ is: 'running', since: Date.now() });
      else if (m.type === 'out') setOut((o) => o + m.text);
      else if (m.id !== mine) return;
      else if (m.type === 'failed') stop(/fetch|import|network/i.test(m.error)
        ? "Python couldn't be downloaded. It needs a connection the first time. Check it and run again." : `Python stopped: ${m.error.trim().split('\n').at(-1)}`);
      else { setPhase({ is: 'idle' }); setResult(m.result); onResult?.(m.result); }
    };
    worker.postMessage({ id: mine, code: code(), tests, datascience, setup: py } satisfies Request);
  }

  const secs = busy ? Math.floor((Date.now() - phase.since) / 1000) : 0;
  const passed = result?.tests.filter((t) => t.ok).length ?? 0, all = result?.tests.length ?? 0;
  return (
    <div className="console">
      <div className="row">
        <button className="btn primary" onClick={run} disabled={busy}><Icon name="play" />{label}</button>
        {busy && <button className="btn" onClick={() => stop('Stopped.')}><Icon name="stop" />Stop</button>}
        {phase.is === 'running' && <span className="muted num">Running, {secs} s</span>}
        {phase.is === 'idle' && !result && !trouble && <span className="muted">{worker ? '' : `Downloads Python the first time, about ${datascience ? 40 : 6} MB.`}</span>}
      </div>
      <div role="status" aria-live="polite">
        {phase.is === 'loading' && <div className="loading"><progress max={phase.of} value={Math.max(0, phase.step - 0.5)} aria-label="Loading Python" />
          <span className="num">{phase.text}{phase.of > 1 && phase.step > 0 && ` (step ${phase.step} of ${phase.of})`}, {secs} s</span></div>}
        {trouble && <p className="bad-text">{trouble}</p>}
        {result && !result.error && all > 0 && <p className={passed === all ? 'good-text' : 'bad-text'}><Icon name={passed === all ? 'check' : 'cross'} />{passed === all ? `All ${all} tests pass.` : `${passed} of ${all} tests pass.`}</p>}
        {result && !result.error && all === 0 && !out && !result.value && !result.figures.length && <p className="muted">Finished. Nothing was printed.</p>}
      </div>
      {result?.error && <pre className="output bad" tabIndex={0} aria-label="Error">{result.error}</pre>}
      {result && !result.error && passed < all && <ul className="plain fails">{result.tests.filter((t) => !t.ok).slice(0, 4).map((t, i) => <li key={i}><code>{t.src}</code><pre tabIndex={0}>{t.detail}</pre></li>)}</ul>}
      {(out || result?.value) && <pre className="output" tabIndex={0} aria-label="Output">{out}{result?.value}</pre>}
      {result?.figures.map((f, i) => <img key={i} className="figure" src={`data:image/png;base64,${f}`} alt={`Chart ${i + 1} drawn by your code`} />)}
    </div>
  );
}
