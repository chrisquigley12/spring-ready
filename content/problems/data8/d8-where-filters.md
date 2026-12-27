---
id: d8-where-filters
title: Filter, then answer
area: data8
type: write
topic: where
pattern: filter then summarize
difficulty: 1
minutes: 8
day: 4
runner: python
datascience: true
links: [d8-cit-6-2-selecting-rows]
---
## Prompt

`rooms` has the columns `Building` (string), `Seats` (number) and `Projector` (`'yes'` or `'no'`).

1. `count_big(rooms, seats)` returns how many rooms have **at least** `seats` seats.
2. `average_seats(rooms, building)` returns the average number of seats among rooms in `building` that have a projector. If no room matches, return 0.

## Starter

```python
def count_big(rooms, seats):
    pass

def average_seats(rooms, building):
    pass
```

## Tests

```python
rooms = Table().with_columns(
    'Building', make_array('North', 'North', 'South', 'North', 'East'),
    'Seats', make_array(30, 50, 100, 20, 12),
    'Projector', make_array('yes', 'yes', 'yes', 'no', 'no'))
assert count_big(rooms, 30) == 3, "a room with exactly 30 seats counts"
assert count_big(rooms, 101) == 0, "no rooms that big"
assert count_big(rooms, 0) == 5, "all of them"
assert average_seats(rooms, 'North') == 40, "only the North rooms with a projector: 30 and 50"
assert average_seats(rooms, 'South') == 100, "one matching room"
assert average_seats(rooms, 'East') == 0, "East has a room, but no projector"
assert average_seats(rooms, 'West') == 0, "no such building"
```

## Hint 1

After you filter, what does the number of rows tell you?

## Hint 2

Chain two `where` calls for "in this building **and** has a projector". Give the result a name so you can check whether it has any rows before you average.

## Hint 3

```python
matches = rooms.where('Building', building).where('Projector', 'yes')
if matches.num_rows == 0:
    # what should come back here?
```

## Solution

```python
def count_big(rooms, seats):
    return rooms.where('Seats', are.above_or_equal_to(seats)).num_rows

def average_seats(rooms, building):
    matches = rooms.where('Building', building).where('Projector', 'yes')
    if matches.num_rows == 0:
        return 0
    return np.average(matches.column('Seats'))
```

## Why it works

Each `where` returns a table, so filters chain, and a row survives only if it passes them all. The empty check matters because the average of no values is `nan`, not 0. `where` with a plain value means "equal to".
