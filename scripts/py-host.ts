/** Loads Pyodide in Node the same way the site does, for testing Python content. */
import { readFileSync } from 'node:fs';
import { loadPyodide } from 'pyodide';

export async function loadPython(withDatascience: boolean) {
  const py = await loadPyodide({ packageCacheDir: '.cache/pyodide' } as never);
  if (withDatascience) {
    const quiet = { messageCallback() {} };
    await py.loadPackage(['micropip', 'numpy', 'pandas', 'matplotlib', 'scipy', 'setuptools'], quiet);
    await py.runPythonAsync("import micropip\nawait micropip.install('datascience==0.18.1', deps=False)");
    await py.runPythonAsync(readFileSync('public/py/setup.py', 'utf8'));
  }
  return py;
}
