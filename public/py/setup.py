"""Runs once inside Pyodide before any Data C8 code.

The real `datascience` package is installed without its map and widget
dependencies (folium, plotly, IPython). They are replaced by empty stand-ins,
so tables and matplotlib charts work and interactive charts and maps do not.
"""
import sys
import types


class _Missing(types.ModuleType):
    __path__ = []

    def __getattr__(self, name):
        if name.startswith("__"):
            raise AttributeError(name)
        return type(name, (object,), {})


for _name in [
    "folium", "folium.plugins", "branca", "branca.colormap", "branca.element",
    "plotly", "plotly.express", "plotly.graph_objects", "plotly.graph_objs",
    "plotly.subplots", "IPython", "IPython.display",
]:
    if _name not in sys.modules:
        sys.modules[_name] = _Missing(_name)

# matplotlib asks IPython whether a shell is running. There is none here.
sys.modules["IPython"].get_ipython = lambda: None
sys.modules["IPython"].version_info = (8, 24)


class _HTML(str):
    """Table.show() hands its table over as HTML. Here it is printed as text."""


def _display(*items, **_options):
    for item in items:
        print(item)


sys.modules["IPython.display"].display = _display
sys.modules["IPython.display"].HTML = _HTML
sys.modules["IPython"].display = sys.modules["IPython.display"]

import matplotlib

matplotlib.use("agg")

import datascience


def _show(self, max_rows=0):
    """Prints the table. The notebook version draws an HTML table instead."""
    print(self.as_text(max_rows))


datascience.Table.show = _show

import warnings

import numpy

# The library expects this older print style and warns whenever it changes.
numpy.set_printoptions(legacy="1.13")
warnings.filterwarnings("ignore", message="We've detected you're not using")
