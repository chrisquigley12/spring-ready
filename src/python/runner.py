"""Runs the reader's code and tests inside Pyodide and reports back as JSON."""
import ast
import json
import sys
import traceback
import warnings

DS = "from datascience import *\nimport numpy as np\nimport matplotlib.pyplot as plt\n"
CODE, TESTS = "your code", "tests"
# Notes from inside the libraries, not about the reader's code.
warnings.filterwarnings("ignore", message=".*non-interactive.*")
warnings.filterwarnings("ignore", category=DeprecationWarning)


def _short(value, limit=400):
    if type(value).__module__ == "numpy" and getattr(value, "shape", None) == ():
        value = value.item()  # 6, not np.int32(6)
    text = repr(value)
    return text if len(text) <= limit else text[:limit] + " ..."


def _tidy(err, sources):
    """The error, then only the lines that belong to the reader."""
    name = type(err).__name__
    if isinstance(err, SyntaxError) and err.filename in sources:
        lines = sources[err.filename].split("\n")
        out = [f"{name}: {err.msg}"]
        if err.lineno and err.lineno <= len(lines):
            out.append(f"  line {err.lineno}:  {lines[err.lineno - 1].strip()}")
        return "\n".join(out)
    text = str(err)
    out = [f"{name}: {text}" if text else name]
    frames = [f for f in traceback.extract_tb(err.__traceback__) if f.filename in sources]
    if len(frames) > 6:
        frames = frames[:3] + frames[-3:]
    for f in frames:
        lines = sources[f.filename].split("\n")
        line = lines[f.lineno - 1].strip() if f.lineno and f.lineno <= len(lines) else ""
        where = "" if f.name == "<module>" else f", in {f.name}"
        label = "test line" if f.filename == TESTS else "line"
        out.append(f"  {label} {f.lineno}{where}:  {line}")
    return "\n".join(out)


def _check(node, ns, source):
    """One assert. Shows both sides when it compares two things."""
    src = (ast.get_source_segment(source, node) or "assert").removeprefix("assert").strip()
    test = node.test
    if isinstance(test, ast.Compare) and len(test.ops) == 1 and isinstance(test.ops[0], (ast.Eq, ast.Is)):
        ev = lambda n: eval(compile(ast.Expression(n), TESTS, "eval"), ns)
        got, want = ev(test.left), ev(test.comparators[0])
        ns["__got"], ns["__want"] = got, want
        same = got is want if isinstance(test.ops[0], ast.Is) else bool(got == want)
        return {"src": src, "ok": same, "detail": "" if same else f"got {_short(got)}\nexpected {_short(want)}"}
    try:
        exec(compile(ast.Module([node], []), TESTS, "exec"), ns)
        return {"src": src, "ok": True, "detail": ""}
    except AssertionError as err:
        return {"src": src, "ok": False, "detail": str(err) or "This is not true yet."}


def run(code, tests, datascience):
    ns = {"__name__": "__main__"}
    out = {"error": None, "value": None, "tests": [], "figures": []}
    sources = {CODE: code, TESTS: tests}
    try:
        if datascience:
            exec(DS, ns)
            ns["plt"].close("all")
        tree = ast.parse(code, CODE)
        last = tree.body.pop() if tree.body and isinstance(tree.body[-1], ast.Expr) else None
        exec(compile(tree, CODE, "exec"), ns)
        if last is not None:
            value = eval(compile(ast.Expression(last.value), CODE, "eval"), ns)
            if value is not None and not type(value).__module__.startswith("matplotlib"):
                out["value"] = str(value) if type(value).__name__ == "Table" else _short(value, 4000)
        for node in ast.parse(tests, TESTS).body:
            if isinstance(node, ast.Assert):
                try:
                    out["tests"].append(_check(node, ns, tests))
                except Exception as err:
                    src = (ast.get_source_segment(tests, node) or "assert").removeprefix("assert").strip()
                    out["tests"].append({"src": src, "ok": False, "detail": _tidy(err, sources)})
            else:
                exec(compile(ast.Module([node], []), TESTS, "exec"), ns)
    except BaseException as err:
        out["error"] = _tidy(err, sources)
    if "matplotlib.pyplot" in sys.modules:
        import base64
        import io
        plt = sys.modules["matplotlib.pyplot"]
        for n in plt.get_fignums()[:6]:
            buf = io.BytesIO()
            plt.figure(n).savefig(buf, format="png", dpi=110, bbox_inches="tight")
            out["figures"].append(base64.b64encode(buf.getvalue()).decode())
        plt.close("all")
    sys.stdout.flush()
    return json.dumps(out)
