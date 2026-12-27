---
id: d8-test-statistic
title: Measure the distance
area: data8
type: write
topic: test statistics
pattern: distance from the model
difficulty: 2
minutes: 8
day: 18
runner: python
datascience: true
links: [d8-cit-11-1-assessing-a-model, d8-cit-11-2-multiple-categories]
---
## Prompt

1. `distance_from(count, total, chance)` measures how far a sample is from a model with one chance. `count` of `total` people said yes. Return the absolute difference between the proportion of yes and `chance`.
2. `tvd(first, second)` returns the total variation distance between two arrays of proportions: add up the absolute differences, then divide by 2.
3. `simulated_tvd(size, model)` draws one sample of `size` under the array of chances `model` and returns its TVD from `model`.

## Starter

```python
def distance_from(count, total, chance):
    pass

def tvd(first, second):
    pass

def simulated_tvd(size, model):
    pass
```

## Tests

```python
assert np.isclose(distance_from(30, 100, 0.25), 0.05)
assert np.isclose(distance_from(20, 100, 0.25), 0.05), "too low and too high are the same distance"
assert np.isclose(distance_from(0, 10, 0.5), 0.5), "nobody said yes"
assert np.isclose(tvd(make_array(0.2, 0.5, 0.3), make_array(0.3, 0.3, 0.4)), 0.2)
assert tvd(make_array(0.5, 0.5), make_array(0.5, 0.5)) == 0, "identical distributions"
assert np.isclose(tvd(make_array(1, 0), make_array(0, 1)), 1), "completely different"
np.random.seed(18)
model = make_array(0.2, 0.3, 0.5)
small = [simulated_tvd(20, model) for _ in range(300)]
large = [simulated_tvd(5000, model) for _ in range(300)]
assert min(small) >= 0 and max(small) <= 1, "a TVD is from 0 to 1"
assert len(set(small)) > 5, "each call should draw a new sample"
assert np.average(large) < 0.03 < np.average(small), "big samples land closer to the model"
```

## Hint 1

If one sample is 0.05 too high and another is 0.05 too low, which is further from the model?

## Hint 2

Turn the count into a proportion before you compare. For the TVD, subtract the arrays, drop the signs, add and halve. `sample_proportions(size, model)` draws one sample and returns its proportions.

## Hint 3

```python
def tvd(first, second):
    differences = abs(first - second)
    # add them up, then halve
```

## Solution

```python
def distance_from(count, total, chance):
    return abs(count / total - chance)

def tvd(first, second):
    return sum(abs(first - second)) / 2

def simulated_tvd(size, model):
    return tvd(sample_proportions(size, model), model)
```

## Why it works

Without `abs`, the differences in a TVD would always add to 0, because both arrays add to 1: whatever one category gains, others lose. Halving avoids counting each shift twice. The simulated value is what chance alone produces when the model is true. That is what you compare an observed value with.
