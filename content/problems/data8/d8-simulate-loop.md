---
id: d8-simulate-loop
title: Repeat and collect
area: data8
type: write
topic: iteration
pattern: simulate and collect
difficulty: 2
minutes: 8
day: 13
runner: python
datascience: true
links: [d8-cit-9-3-simulation]
---
## Prompt

1. `one_total(dice)` rolls `dice` fair six-sided dice once and returns their total.
2. `simulate_totals(dice, repetitions)` repeats that `repetitions` times and returns an array of the totals. For 0 repetitions, return an empty array.

## Starter

```python
def one_total(dice):
    pass

def simulate_totals(dice, repetitions):
    pass
```

## Tests

```python
np.random.seed(8)
assert all(1 <= one_total(1) <= 6 for _ in range(200)), "one die totals 1 to 6"
totals = simulate_totals(2, 3000)
assert len(totals) == 3000, "one total per repetition"
assert min(totals) >= 2 and max(totals) <= 12, "two dice total 2 to 12"
assert set(totals) == set(range(2, 13)), "every total from 2 to 12 should appear; are you rolling again each time?"
assert abs(np.average(totals) - 7) < 0.4, "two dice should average about 7"
sevens = np.count_nonzero(totals == 7) / 3000
twos = np.count_nonzero(totals == 2) / 3000
assert sevens > 2 * twos, "7 should be far more common than 2; roll two dice, don't pick a total"
assert len(simulate_totals(2, 0)) == 0, "no repetitions"
assert len(simulate_totals(1, 1)) == 1, "one repetition"
```

## Hint 1

What is one trial here? Which single number does it produce?

## Hint 2

`np.random.choice` can pick several values at once. Add them up for one trial. Then use the pattern: empty array, loop, append.

## Hint 3

```python
def simulate_totals(dice, repetitions):
    totals = make_array()
    for i in np.arange(repetitions):
        # run one trial and keep its result
```

## Solution

```python
def one_total(dice):
    rolls = np.random.choice(np.arange(1, 7), dice)
    return sum(rolls)

def simulate_totals(dice, repetitions):
    totals = make_array()
    for i in np.arange(repetitions):
        totals = np.append(totals, one_total(dice))
    return totals
```

## Why it works

Keeping one trial in its own function makes it easy to test alone. The loop calls it fresh each time, so every total is a new roll. Picking directly from the numbers 2 to 12 would be wrong: a 7 can be made in 6 ways and a 2 in only 1, so the totals are not equally likely.
