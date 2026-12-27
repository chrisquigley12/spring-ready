---
id: d8-pivot-table
title: Compare two columns side by side
area: data8
type: write
topic: pivot
pattern: pivot, then column arithmetic
difficulty: 2
minutes: 7
day: 10
runner: python
datascience: true
links: [d8-cit-8-3-cross-classifying-by-more-than-one-variable]
---
## Prompt

`trips` has the columns `Route`, `Weather` (`'dry'` or `'rain'`) and `Minutes`. Every route has at least one trip in each kind of weather.

Write `rain_delay(trips)`. It returns a table with one row per route and the columns `Route`, `dry`, `rain` and `Delay`. The `dry` and `rain` columns hold the average minutes. `Delay` is rain minus dry.

## Starter

```python
def rain_delay(trips):
    pass
```

## Tests

```python
trips = Table().with_columns(
    'Route', make_array('F', '51B', 'F', '51B', 'F', '51B'),
    'Weather', make_array('dry', 'rain', 'rain', 'dry', 'dry', 'rain'),
    'Minutes', make_array(20, 40, 33, 30, 24, 50))
result = rain_delay(trips)
assert list(result.labels) == ['Route', 'dry', 'rain', 'Delay'], "weather goes across the top"
assert list(result.column('Route')) == ['51B', 'F'], "one row per route"
assert np.allclose(result.column('dry'), make_array(30, 22))
assert np.allclose(result.column('rain'), make_array(45, 33))
assert np.allclose(result.column('Delay'), make_array(15, 11))
faster = Table().with_columns('Route', make_array('A', 'A'), 'Weather', make_array('rain', 'dry'), 'Minutes', make_array(5, 9))
assert np.allclose(rain_delay(faster).column('Delay'), make_array(-4)), "one route, and rain can be faster"
```

## Hint 1

To subtract dry from rain, do you want those two averages in the same row or in different rows?

## Hint 2

Use `pivot`, with weather across the top and routes down the side. Fill the cells with the average of `Minutes`. Then subtract one column from the other.

## Hint 3

```python
grid = trips.pivot('Weather', 'Route', values=..., collect=...)
```

## Solution

```python
def rain_delay(trips):
    grid = trips.pivot('Weather', 'Route', values='Minutes', collect=np.average)
    return grid.with_columns('Delay', grid.column('rain') - grid.column('dry'))
```

## Why it works

The first label of `pivot` supplies the column names, so `dry` and `rain` become columns, in alphabetical order. Side-by-side columns can be subtracted as arrays. The prompt promises every combination, which matters: a missing one would show 0 and look like an instant trip.
