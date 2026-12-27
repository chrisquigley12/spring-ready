---
id: d8-full-test
title: Run a whole test
area: data8
type: write
topic: hypothesis testing
pattern: simulate under the null
difficulty: 3
minutes: 12
day: 19
runner: python
datascience: true
links: [d8-cit-11-1-assessing-a-model, d8-cit-11-3-decisions-and-uncertainty]
compareWith:
  id: d8-empirical-average
  because: "they collect many simulated values of one statistic to see how it varies by chance"
---
## Prompt

A machine should put a prize in 20% of boxes. In `total` boxes, `prizes` had one. Is the chance **different** from what it should be?

The null: each box has a prize with chance `null_chance`, independently of the others. The statistic: the absolute difference between the proportion of boxes with a prize and `null_chance`.

1. `statistic(proportion, null_chance)` returns the statistic.
2. `simulate_null(total, null_chance, repetitions)` returns an array of `repetitions` simulated statistics, assuming the null is true.
3. `share_as_extreme(prizes, total, null_chance, repetitions)` returns the proportion of simulated statistics that are at least as large as the observed one.

## Starter

```python
def statistic(proportion, null_chance):
    pass

def simulate_null(total, null_chance, repetitions):
    pass

def share_as_extreme(prizes, total, null_chance, repetitions):
    pass
```

## Tests

```python
np.random.seed(19)
assert np.isclose(statistic(0.3, 0.2), 0.1) and np.isclose(statistic(0.1, 0.2), 0.1), "distance in either direction"
sims = simulate_null(100, 0.2, 1500)
assert len(sims) == 1500, "one statistic per repetition"
assert min(sims) >= 0, "an absolute difference is never negative"
assert 0.02 < np.average(sims) < 0.045, "typical distance for 100 boxes is about 0.03; simulate from the null"
assert np.average(simulate_null(2500, 0.2, 500)) < 0.015, "use the size you are given"
assert share_as_extreme(20, 100, 0.2, 500) == 1, "observed distance 0: everything is at least that far"
assert share_as_extreme(45, 100, 0.2, 1500) < 0.01, "45 of 100 is far too many"
assert share_as_extreme(2, 100, 0.2, 1500) < 0.01, "2 of 100 is far too few"
assert 0.2 < share_as_extreme(24, 100, 0.2, 1500) < 0.6, "24 of 100 is ordinary"
```

## Hint 1

When you simulate, which chance do you use: the one in the data or the one in the null?

## Hint 2

One trial: draw proportions for `total` boxes with chances `null_chance` and `1 - null_chance`, take the first, and turn it into the statistic. Collect many. Then compute the statistic on the real data and count the simulated values that are at least as large.

## Hint 3

```python
model = make_array(null_chance, 1 - null_chance)
one_proportion = sample_proportions(total, model).item(0)
# turn it into the statistic and append it, inside the loop
```

## Solution

```python
def statistic(proportion, null_chance):
    return abs(proportion - null_chance)

def simulate_null(total, null_chance, repetitions):
    model = make_array(null_chance, 1 - null_chance)
    results = make_array()
    for i in np.arange(repetitions):
        proportion = sample_proportions(total, model).item(0)
        results = np.append(results, statistic(proportion, null_chance))
    return results

def share_as_extreme(prizes, total, null_chance, repetitions):
    observed = statistic(prizes / total, null_chance)
    simulated = simulate_null(total, null_chance, repetitions)
    return np.count_nonzero(simulated >= observed) / repetitions
```

## Why it works

The simulation shows which distances chance produces when the machine works properly. Using one `statistic` function for both the data and the simulation makes the comparison fair. A tiny share means the observed distance is unusual under the null, so the data favors the alternative. Both this and "Averages of many samples" are simulate-and-collect problems because they collect many simulated values of one statistic to see how it varies by chance.
