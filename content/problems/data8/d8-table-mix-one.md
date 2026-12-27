---
id: d8-table-mix-one
title: "Mixed tables: a bike shop"
area: data8
type: write
topic: tables
pattern: choose the table method
difficulty: 2
minutes: 12
day: 12
runner: python
datascience: true
links: [d8-ds-reference]
---
## Prompt

Each row of `rides` is one bike rental, with the columns `Bike`, `Station`, `Minutes` and `Member` (`'yes'` or `'no'`). Write three functions. Decide on paper which methods each needs before you type.

1. `longest_ride(rides)` returns the **station** of the ride with the most minutes. At least one row, no ties.
2. `member_minutes(rides)` returns the total minutes ridden by members. Return 0 if there are none.
3. `busy_stations(rides, least)` returns an **array** of the stations with at least `least` rides, in alphabetical order.

## Starter

```python
def longest_ride(rides):
    pass

def member_minutes(rides):
    pass

def busy_stations(rides, least):
    pass
```

## Tests

```python
rides = Table().with_columns(
    'Bike', make_array(7, 3, 7, 9, 3, 1),
    'Station', make_array('Park', 'Dock', 'Hill', 'Park', 'Park', 'Dock'),
    'Minutes', make_array(12, 45, 8, 30, 5, 20),
    'Member', make_array('yes', 'no', 'yes', 'yes', 'no', 'no'))
assert longest_ride(rides) == 'Dock'
assert longest_ride(rides.take(2)) == 'Hill', "one row"
assert member_minutes(rides) == 50, "12 + 8 + 30"
assert member_minutes(rides.where('Member', 'no')) == 0, "no members"
assert list(busy_stations(rides, 2)) == ['Dock', 'Park'], "alphabetical, not by count"
assert list(busy_stations(rides, 1)) == ['Dock', 'Hill', 'Park']
assert len(busy_stations(rides, 10)) == 0, "no station is that busy"
```

## Hint 1

For each function, ask: is the answer about one row, about some rows, or about one row **per station**?

## Hint 2

First: sort, then read a value. Second: filter, then add up a column. Third: group to count, filter on the count, then take the station column.

## Hint 3

```python
counts = rides.group('Station')
# keep the rows of counts where 'count' is at least `least`
```

## Solution

```python
def longest_ride(rides):
    return rides.sort('Minutes', descending=True).column('Station').item(0)

def member_minutes(rides):
    return sum(rides.where('Member', 'yes').column('Minutes'))

def busy_stations(rides, least):
    counts = rides.group('Station')
    return counts.where('count', are.above_or_equal_to(least)).column('Station')
```

## Why it works

Each function follows the question's shape. One particular row: sort. Some rows summarized to one number: filter, then `sum`, which is already 0 for an empty column. One row per category: `group`. `group` sorts by station, so the alphabetical order comes free.
