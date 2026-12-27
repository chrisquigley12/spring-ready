---
id: d8-timed-tables
title: "Timed set: a climbing gym"
area: data8
type: write
topic: tables
pattern: choose the table method
difficulty: 3
minutes: 22
day: 22
runner: python
datascience: true
links: [d8-exam-sp26-midterm, d8-exam-fa25-midterm]
compareWith:
  id: d8-table-mix-two
  because: "the facts sit in two tables and must be joined before they can be summarized"
---
## Prompt

Set a timer for 22 minutes. Two tables:

- `visits`: `Climber`, `Day`, `Hours`. One row per visit.
- `climbers`: `Name`, `Level` (`'new'`, `'mid'` or `'pro'`), `Age`. One row per climber.

Write five functions.

1. `total_hours(visits, climber)`: the total hours for one climber. 0 if they never visited.
2. `regulars(visits, least)`: an array of the climbers with at least `least` visits, most visits first. Ties may be in any order.
3. `hours_by_level(visits, climbers)`: a table with the columns `Level` and `Hours average`, giving the average hours per visit for each level. Visits by people who aren't in `climbers` are ignored.
4. `day_grid(visits)`: a grid of the number of visits, with one row per climber and one column per day.
5. `percent_long(visits, cutoff)`: the percent of visits that lasted more than `cutoff` hours. `visits` has at least one row.

## Starter

```python
def total_hours(visits, climber):
    pass

def regulars(visits, least):
    pass

def hours_by_level(visits, climbers):
    pass

def day_grid(visits):
    pass

def percent_long(visits, cutoff):
    pass
```

## Tests

```python
visits = Table().with_columns(
    'Climber', make_array('Ana', 'Bo', 'Ana', 'Cy', 'Ana', 'Bo', 'Zed', 'Cy'),
    'Day', make_array('Sat', 'Sat', 'Sun', 'Sun', 'Sat', 'Sun', 'Sat', 'Sun'),
    'Hours', make_array(2, 1, 3, 4, 1, 2, 5, 1))
climbers = Table().with_columns(
    'Name', make_array('Ana', 'Bo', 'Cy', 'Dee'),
    'Level', make_array('pro', 'new', 'pro', 'mid'),
    'Age', make_array(30, 22, 41, 19))
assert total_hours(visits, 'Ana') == 6
assert total_hours(visits, 'Dee') == 0, "Dee never visited"
assert list(regulars(visits, 3)) == ['Ana']
assert regulars(visits, 2).item(0) == 'Ana' and set(regulars(visits, 2)) == {'Ana', 'Bo', 'Cy'}, "most visits first"
assert len(regulars(visits, 9)) == 0, "nobody visits that often"
levels = hours_by_level(visits, climbers)
assert list(levels.labels) == ['Level', 'Hours average'], "check the labels"
assert list(levels.column('Level')) == ['new', 'pro'], "no visits by mid climbers, so no row"
assert np.allclose(levels.column('Hours average'), make_array(1.5, 2.2)), "Zed is not in climbers"
grid = day_grid(visits)
assert list(grid.labels) == ['Climber', 'Sat', 'Sun'], "days go across the top"
assert list(grid.column('Sat')) == [2, 1, 0, 1] and list(grid.column('Sun')) == [1, 1, 2, 0]
assert percent_long(visits, 2) == 37.5, "3, 4 and 5 hours: 3 of 8"
assert percent_long(visits, 100) == 0
assert percent_long(visits.take(0), 1) == 100, "one visit"
```

## Hint 1

For each function, decide what one row of the answer stands for. That tells you whether you need `where`, `group`, `pivot` or `join`.

## Hint 2

1: filter, then add. 2: group, filter on the count, sort, take a column. 3: join, select two columns, group with an average. 4: pivot with only two labels. 5: filter, count rows, divide by all rows.

## Hint 3

```python
joined = visits.join('Climber', climbers, 'Name')
# which two columns does the average need?

counts = visits.group('Climber')
# where, then sort, then column
```

## Solution

```python
def total_hours(visits, climber):
    return sum(visits.where('Climber', climber).column('Hours'))

def regulars(visits, least):
    counts = visits.group('Climber').where('count', are.above_or_equal_to(least))
    return counts.sort('count', descending=True).column('Climber')

def hours_by_level(visits, climbers):
    joined = visits.join('Climber', climbers, 'Name')
    return joined.select('Level', 'Hours').group('Level', np.average)

def day_grid(visits):
    return visits.pivot('Day', 'Climber')

def percent_long(visits, cutoff):
    long_visits = visits.where('Hours', are.above(cutoff)).num_rows
    return long_visits / visits.num_rows * 100
```

## Why it works

Each solution is one to three lines once the method is chosen, so choosing is the skill to practice. `join` drops Zed, who isn't in `climbers`, and Dee, who never visited. `sum` of an empty column is 0, so function 1 needs no special case. If you ran out of time, note which function you were on and redo that one tomorrow without looking. Both this and "Mixed tables: a film night" are join-first problems because the facts sit in two tables and must be joined before they can be summarized.
