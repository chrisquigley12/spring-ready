---
id: d8-where
title: Choosing rows with where
area: data8
day: 4
minutes: 11
summary: Keep only the rows that match a condition, and chain conditions together.
links: [d8-cit-6-2-selecting-rows, d8-ds-predicates]
---
## Recall

1. Which method returns a table with fewer columns, and which returns an array? (Day 3, Tables.)
2. How do you get the three rows with the largest values in a column? (Day 3, Tables.)

## where keeps matching rows

`where` takes a column label and a condition. The condition is called a **predicate** and starts with `are.`

```python
trips = Table().with_columns(
    'Route', make_array('6', '51B', '6', '79', '51B'),
    'Day', make_array('Mon', 'Mon', 'Tue', 'Tue', 'Wed'),
    'Minutes', make_array(20, 35, 25, 15, 30))
print(trips.where('Minutes', are.above(20)))
```

```text
Route | Day  | Minutes
51B   | Mon  | 35
6     | Tue  | 25
51B   | Wed  | 30
```

The most used predicates:

| Predicate | Keeps values that are |
|---|---|
| `are.equal_to(x)` | exactly x |
| `are.above(x)`, `are.below(x)` | more than x, less than x |
| `are.above_or_equal_to(x)`, `are.below_or_equal_to(x)` | the same, with x included |
| `are.between(x, y)` | at least x **and less than y** |
| `are.between_or_equal_to(x, y)` | from x to y with both included |
| `are.containing('ab')` | strings with `ab` inside |
| `are.contained_in(values)` | one of the values in an array or list |

Most have a `not_` version, such as `are.not_equal_to(x)`.

If you give a plain value instead of a predicate, `where` checks equality. `trips.where('Day', 'Mon')` means `trips.where('Day', are.equal_to('Mon'))`.

## Chaining means "and"

Each `where` returns a table, so you can filter again. Rows must pass every step.

```python
print(trips.where('Route', '51B').where('Minutes', are.above(30)).num_rows)
```

```text
1
```

`num_rows` after a `where` answers "how many?" questions.

## Worked example

**Task:** what is the average length of trips from 20 up to but not including 35 minutes?

1. *Which rows?* `Minutes` at least 20 and less than 35. That is exactly `are.between(20, 35)`.
2. *Which values?* The `Minutes` column of what is left.
3. *What is the answer's type?* One number, so finish with `np.average`.

```python
middle = trips.where('Minutes', are.between(20, 35))
print(middle.column('Minutes'))
print(np.average(middle.column('Minutes')))
```

```text
[20 25 30]
25.0
```

4. *Check the edges.* 20 is in and 35 is out, as asked.

## When nothing matches

You get a table with the same columns and 0 rows. That isn't an error, but `.item(0)` on an empty column is one, and `np.average` of an empty array is `nan` ("not a number").

```python
none = trips.where('Minutes', are.above(500))
print(none.num_rows, none.num_columns)
```

```text
0 3
```

## Your turn

How many Monday trips took 30 minutes or more? Write the whole line on paper.

```text
trips.where(______, ______).where(______, are.________________(30)).________
```

## Common mistakes

- **Forgetting that `between` drops the right end.** `are.between(1, 6)` misses 6.
- **Comparing the wrong type.** Routes here are strings. `trips.where('Route', 6)` finds no rows, with no error. Use `'6'`.
- **Leaving out the label.** `trips.where(are.above(20))` fails because `where` doesn't know which column to check.
