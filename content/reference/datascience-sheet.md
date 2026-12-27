---
id: datascience-sheet
title: Data C8 tables and simulation
area: data8
summary: The array, table, sampling and testing calls this site uses, with what each one returns.
---
Checked by running version 0.18.1 of the `datascience` library. In the tables below, `t` is a table and `a` is an array.

## Arrays

| Call | Gives |
|---|---|
| `make_array(3, 5, 4)` | An array |
| `np.arange(start, end, step)` | Evenly spaced numbers, end not included |
| `a.item(i)` | One value, counting from 0 |
| `a * 2`, `a + b` | A new array, element by element. `a` and `b` need the same length |
| `a > 3` | An array of `True` and `False` |
| `np.count_nonzero(a > 3)` | How many are `True` |
| `np.average(a)`, `sum(a)`, `min(a)`, `max(a)` | One number |
| `np.diff(a)` | Each value minus the one before. One element shorter |
| `np.append(a, x)` | A **new** array with `x` at the end |

## Tables: what comes back

| Call | Returns |
|---|---|
| `Table().with_columns('A', a, 'B', b)` | A table |
| `t.with_columns('C', c)` | A new table with a column added or replaced |
| `t.select('A', 'B')`, `t.drop('C')` | A table with fewer columns |
| `t.relabeled('Old', 'New')` | A new table with one label changed |
| `t.column('A')` | An **array** |
| `t.sort('A')`, `t.sort('A', descending=True)` | A table, in order |
| `t.take(np.arange(3))` | A table: rows by position |
| `t.where('A', are.above(3))` | A table: rows that match |
| `t.apply(f, 'A')` | An **array**: `f` run on each value |
| `t.num_rows`, `t.num_columns`, `t.labels` | No parentheses |

No method here changes `t`. Give the result a name.

In a course notebook, `t.show()` displays a table. In this site's editor, use `print(t)`.

## Predicates for where

| Predicate | Keeps |
|---|---|
| `are.equal_to(x)`, or only `x` | Equal |
| `are.above(x)`, `are.below(x)` | More, less |
| `are.above_or_equal_to(x)`, `are.below_or_equal_to(x)` | At least, at most |
| `are.between(x, y)` | x included, **y not included** |
| `are.between_or_equal_to(x, y)` | Both included |
| `are.containing('s')` | Strings with `s` inside |
| `are.contained_in(values)` | Any of these values |
| `are.not_equal_to(x)` | Different |

## Group, pivot, join

| Call | One row per | Notes |
|---|---|---|
| `t.group('A')` | Value of A | New column is `count`. Sorted by A |
| `t.group('A', np.average)` | Value of A | Labels become `B average`. Select first |
| `t.group(['A', 'B'])` | Combination that appears | Labels go in a list |
| `t.pivot('A', 'B')` | Value of B | A goes across the top. Missing is 0 |
| `t.pivot('A', 'B', values='C', collect=sum)` | Value of B | Needs both `values` and `collect` |
| `t.join('A', u, 'B')` | Matching pair | Unmatched rows are dropped. No matches at all returns `None` |

## Charts

| Data | Call |
|---|---|
| One number per category | `t.barh('Category', 'Number')` |
| Two numerical variables | `t.scatter('X', 'Y')` |
| A number over time | `t.plot('Time', 'Number')` |
| One numerical variable | `t.hist('Number', bins=edges, unit='minute')` |

Histogram rules:

- Each bin includes its left edge and not its right. The last bin includes both.
- Area of a bar = percent of the data. Height = percent ÷ width, in percent per unit.
- Values outside the bins are left out, and the percents are out of the values that remain.

## Chance and sampling

| Call | Default |
|---|---|
| `np.random.choice(a)`, `np.random.choice(a, n)` | With replacement |
| `np.random.choice(a, n, replace=False)` | Without |
| `t.sample(n)` | With replacement |
| `t.sample()` | With replacement, as many rows as `t` |
| `t.sample(with_replacement=False)` | Every row once, shuffled |
| `sample_proportions(n, model)` | An array of proportions. `model` holds chances that add to 1 |

- And: multiply, using the second chance given the first.
- Or, when both can't happen: add.
- At least one: 1 minus the chance of none.

## The simulation pattern

```python
def one_value():
    return sample_proportions(100, make_array(0.25, 0.75)).item(0)

results = make_array()
for i in np.arange(1000):
    results = np.append(results, one_value())
print(len(results))
```

```text
1000
```

## A hypothesis test in six lines

1. **Null:** a complete chance model. **Alternative:** something else is going on.
2. **Statistic:** one number. Decide whether large or small values favor the alternative.
3. **Observed value:** the statistic on the real data.
4. **Simulate** the statistic many times under the null.
5. **P-value:** the share of simulated values equal to the observed one or further toward the alternative.
6. **Conclude:** below the cutoff, the data favors the alternative. Otherwise it is consistent with the null.

| Question | Statistic |
|---|---|
| Different from a chance? | `abs(proportion - chance)` |
| Higher or lower than a chance? | `proportion - chance` |
| Several categories? | `sum(abs(p - q)) / 2` (TVD) |
| Two groups? | Difference of averages, with labels shuffled |
