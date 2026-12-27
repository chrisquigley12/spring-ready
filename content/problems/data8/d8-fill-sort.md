---
id: d8-fill-sort
title: Top three, in order
area: data8
type: fill
topic: tables
pattern: sort then take
difficulty: 1
minutes: 6
day: 3
runner: none
answers:
  - ["'Score', descending=True", "\"Score\", descending=True", "'Score',descending=True", "2, descending=True", "\"Score\", descending = True", "column_or_label='Score', descending=True"]
  - ["np.arange(3)", "np.arange(0, 3)", "np.arange(0,3,1)", "make_array(0, 1, 2)", "[0, 1, 2]", "range(3)", "0, 1, 2", "np.arange(stop=3)", "range(0, 3)"]
  - ["select"]
compareWith:
  id: d8-table-basics
  because: "they sort the whole table by a number, largest first, and then read off the top rows"
---
## Prompt

`games` has the columns `Player`, `Team` and `Score`, and at least three rows. Fill in the blanks so that `top_three` returns the three highest scores' players and scores, best first, as a **table** with the columns `Player` and `Score`.

## Starter

```python
def top_three(games):
    ranked = games.sort(__1__)
    top = ranked.take(__2__)
    return top.__3__('Player', 'Score')
```

## Hint 1

Which order does `sort` use if you say nothing else?

## Hint 2

Sort largest first. The top three rows are then at positions 0, 1 and 2. The last step must keep it a table.

## Hint 3

```python
top = ranked.take(np.arange(...))
```

What goes inside `np.arange` to get 0, 1, 2?

## Solution

```python
def top_three(games):
    ranked = games.sort('Score', descending=True)
    top = ranked.take(np.arange(3))
    return top.select('Player', 'Score')
```

## Why it works

After the sort, position and rank agree: row 0 is first place. `take` keeps rows by position. `select` returns a table; `column` would return an array and accepts only one label. Both this and "Build and rank a table" are sort-then-take problems because they sort the whole table by a number, largest first, and then read off the top rows.
