/** Python in a worker, so an endless loop can be stopped without freezing the page. */
import runner from './runner.py?raw';

const CDN = 'https://cdn.jsdelivr.net/pyodide/v314.0.8/full/';
/** datascience 0.18.1 as published on PyPI. A direct address, so it also works offline once cached. */
const DATASCIENCE = 'https://files.pythonhosted.org/packages/8c/df/4ed0eeee67afb03b931ec5cf5ad2d666449051868f9ea0d2521a13bddb74/datascience-0.18.1-py3-none-any.whl';
const PACKAGES = ['micropip', 'numpy', 'pandas', 'matplotlib', 'scipy', 'setuptools'];

export interface Request { id: number; code: string; tests: string; datascience: boolean; setup: string }
export interface Result { error: string | null; value: string | null; tests: { src: string; ok: boolean; detail: string }[]; figures: string[] }
export type Message =
  | { type: 'stage'; text: string; step: number; of: number }
  | { type: 'running' }
  | { type: 'out'; text: string }
  | { type: 'result'; id: number; result: Result }
  | { type: 'failed'; id: number; error: string };

interface Py {
  loadPackage(names: string[], o?: object): Promise<unknown>; loadPackagesFromImports(code: string, o?: object): Promise<unknown>;
  runPython(code: string): unknown; runPythonAsync(code: string): Promise<unknown>;
  setStdout(o: object): void; setStderr(o: object): void; globals: { get(name: string): (...a: unknown[]) => string };
}
const post = (m: Message) => postMessage(m);
let py: Py | null = null, science = false, printed = 0;
const LIMIT = 100_000;
const quiet = { messageCallback() {}, errorCallback() {} };

function print(text: string) {
  if (printed > LIMIT) return;
  printed += text.length + 1;
  post({ type: 'out', text: printed > LIMIT ? '... output cut off here\n' : text + '\n' });
}

async function prepare(datascience: boolean, setup: string) {
  const of = datascience ? 4 : 1;
  if (!py) {
    post({ type: 'stage', text: 'Loading Python', step: 1, of });
    const { loadPyodide } = await import(/* @vite-ignore */ `${CDN}pyodide.mjs`);
    py = await loadPyodide({ indexURL: CDN }) as Py;
    py.setStdout({ batched: print });
    py.setStderr({ batched: print });
    py.runPython(runner);
  }
  if (datascience && !science) {
    post({ type: 'stage', text: 'Loading numpy, pandas, scipy and matplotlib', step: 2, of });
    await py.loadPackage(PACKAGES, quiet);
    post({ type: 'stage', text: 'Installing datascience', step: 3, of });
    await py.runPythonAsync(`import micropip\nawait micropip.install('${DATASCIENCE}', deps=False)`);
    await py.runPythonAsync(setup);
    post({ type: 'stage', text: 'Starting datascience', step: 4, of });
    await py.runPythonAsync('from datascience import *\nimport matplotlib.pyplot as plt');
    science = true;
  }
  return py;
}

onmessage = async (e: MessageEvent<Request>) => {
  const { id, code, tests, datascience, setup } = e.data;
  try {
    const p = await prepare(datascience, setup);
    await p.loadPackagesFromImports(`${code}\n${tests}`, quiet).catch(() => { /* a syntax error is reported by the run itself */ });
    printed = 0;
    post({ type: 'running' });
    post({ type: 'result', id, result: JSON.parse(p.globals.get('run')(code, tests, datascience)) as Result });
  } catch (err) {
    post({ type: 'failed', id, error: String((err as Error)?.message ?? err) });
  }
};
