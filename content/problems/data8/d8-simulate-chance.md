---
id: d8-simulate-chance
title: Estimate a chance
area: data8
type: write
topic: chance
pattern: count successes over trials
difficulty: 2
minutes: 8
day: 14
runner: python
datascience: true
links: [d8-cit-9-3-simulation, d8-cit-9-5-finding-probabilities]
compareWith:
  id: d8-simulate-loop
  because: "they run one trial many times with fresh randomness and then summarize the results"
---
## Prompt

A game has you roll a fair die `rolls` times. You win if **at least one** roll is a 6.

1. `exact_chance(rolls)` returns the exact chance of winning.
2. `estimate_chance(rolls, repetitions)` plays the game `repetitions` times and returns the proportion of wins. `repetitions` is at least 1.

## Starter

```python
def exact_chance(rolls):
    pass

def estimate_chance(rolls, repetitions):
    pass
```

## Tests

```python
assert np.isclose(exact_chance(1), 1 / 6)
assert np.isclose(exact_chance(2), 11 / 36), "not 2/6: both rolls could be 6"
assert exact_chance(0) == 0, "no rolls, no win"
np.random.seed(14)
for rolls in [1, 4, 10]:
    exact = 1 - (5 / 6) ** rolls
    estimate = estimate_chance(rolls, 3000)
    assert 0 <= estimate <= 1, "a proportion is between 0 and 1"
    assert abs(estimate - exact) < 0.06, "the estimate should be close to the exact chance"
assert estimate_chance(3, 1) in (0, 1), "one game is either won or lost"
```

## Hint 1

What is the opposite of "at least one 6"? Is its chance easier to find?

## Hint 2

Exact: 1 minus the chance that every roll misses. Estimate: for each game, make the rolls, check whether any is a 6, and add 1 to a counter if so. Then divide.

## Hint 3

```python
wins = 0
for i in np.arange(repetitions):
    outcome = np.random.choice(np.arange(1, 7), rolls)
    # when does this game count as a win?
```

## Solution

```python
def exact_chance(rolls):
    return 1 - (5 / 6) ** rolls

def estimate_chance(rolls, repetitions):
    wins = 0
    for i in np.arange(repetitions):
        outcome = np.random.choice(np.arange(1, 7), rolls)
        if np.count_nonzero(outcome == 6) >= 1:
            wins = wins + 1
    return wins / repetitions
```

## Why it works

"No 6 at all" needs every roll to miss, so its chance is 5/6 multiplied by itself `rolls` times. The simulation counts games, not sixes: a game with three 6s is still one win. Both this and "Repeat and collect" are simulations because they run one trial many times with fresh randomness and then summarize the results.
