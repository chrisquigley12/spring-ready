/**
 * Runs every Python problem's solution against its tests in Pyodide (the same runtime the
 * site uses), checks that the starter alone fails, and runs every python code block in lessons.
 * Usage: npm run test:python [-- <text the file path must contain>]
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
import { loadPython } from './py-host.ts';

const only = process.argv[2] ?? '';
const walk = (d: string): string[] => !existsSync(d) ? [] : readdirSync(d).flatMap((f) => {
  const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.md') ? [p] : [];
});
const blocks = (s: string) => [...s.matchAll(/```python\n([\s\S]*?)```/g)].map((m) => m[1]);
const section = (s: string, name: string) => new RegExp(`^## ${name}\\s*$([\\s\\S]*?)(?=^## |$(?![\\s\\S]))`, 'im').exec(s)?.[1] ?? '';

const py = await loadPython(true);
py.setStdout({ batched() {} });
const run = async (src: string) => {
  const ns = py.globals.get('dict')();
  try { await py.runPythonAsync(src, { globals: ns }); return null; }
  catch (e) { return String(e).trim().split('\n').slice(-3).join(' | '); }
  finally { ns.destroy(); }
};
const DS = 'from datascience import *\nimport numpy as np\nimport matplotlib.pyplot as plt\nplt.close("all")\n';
let bad = 0, ran = 0;
const fail = (f: string, m: string) => { bad += 1; console.error(`FAIL ${f}: ${m}`); };

for (const f of walk('content/problems').filter((f) => f.includes(only))) {
  const { data, content } = matter(readFileSync(f, 'utf8'));
  if (data.runner !== 'python') continue;
  const pre = data.datascience ? DS : '';
  const tests = blocks(section(content, 'Tests'))[0] ?? '';
  const solution = blocks(section(content, 'Solution'))[0] ?? '';
  ran += 1;
  const err = await run(`${pre}${solution}\n${tests}`);
  if (err) fail(f, err);
  if (data.type === 'write') {
    const starter = blocks(section(content, 'Starter'))[0] ?? '';
    if (!(await run(`${pre}${starter}\n${tests}`))) fail(f, 'tests pass on the unsolved starter');
  }
}
for (const f of walk('content/lessons').filter((f) => f.includes(only))) {
  const { data, content } = matter(readFileSync(f, 'utf8'));
  // Blocks in one lesson share a namespace, top to bottom, like a notebook.
  const b = blocks(content);
  if (!b.length) continue;
  ran += 1;
  const err = await run((data.area === 'data8' ? DS : '') + b.join('\n'));
  if (err) fail(f, err);
}
console.log(`${ran} python files run, ${bad} failed`);
process.exit(bad ? 1 : 0);
