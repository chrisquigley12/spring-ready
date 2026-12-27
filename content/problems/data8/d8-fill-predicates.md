---
id: d8-fill-predicates
title: Pick the predicate
area: data8
type: fill
topic: where
pattern: words to predicates
difficulty: 1
minutes: 6
day: 4
runner: none
answers:
  - ["are.between(18, 65)", "are.between(18,65)"]
  - ["are.containing('Lee')", "are.containing(\"Lee\")"]
  - ["are.not_equal_to('Oakland')", "are.not_equal_to(\"Oakland\")", "are.not_containing('Oakland')"]
  - ["num_rows"]
links: [d8-ds-predicates]
---
## Prompt

`people` has the columns `Name`, `Age` and `City`. Fill each blank with a complete predicate, starting with `are.`, or with the property that finishes the line.

- `adults`: everyone aged 18 or more but **younger than** 65. Use one predicate.
- `lees`: everyone with `Lee` anywhere in their name.
- `elsewhere`: everyone whose city is not `Oakland`.
- `how_many`: the number of rows in `elsewhere`.

## Starter

```python
adults = people.where('Age', __1__)
lees = people.where('Name', __2__)
elsewhere = people.where('City', __3__)
how_many = elsewhere.__4__
```

## Hint 1

For the ages, which end is included and which isn't? Which predicate treats its two ends differently?

## Hint 2

`between` keeps the left end and drops the right end. For text inside a longer string, there is a predicate that sounds like what it does. Many predicates have a `not_` version.

## Hint 3

```python
people.where('Age', are.between(18, ...))
people.where('Name', are.containing(...))
```

## Solution

```python
adults = people.where('Age', are.between(18, 65))
lees = people.where('Name', are.containing('Lee'))
elsewhere = people.where('City', are.not_equal_to('Oakland'))
how_many = elsewhere.num_rows
```

## Why it works

`are.between(18, 65)` keeps 18 and drops 65, the same rule `np.arange` uses. `are.containing` looks inside strings, so it also finds "Leeson". `num_rows` is a property, not a method, so it takes no parentheses.
