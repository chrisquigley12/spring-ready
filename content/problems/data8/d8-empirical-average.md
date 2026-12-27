---
id: d8-empirical-average
title: Averages of many samples
area: data8
type: write
topic: empirical distributions
pattern: simulate a statistic
difficulty: 2
minutes: 8
day: 17
runner: python
datascience: true
links: [d8-cit-10-3-empirical-distribution-of-a-statistic]
compareWith:
  id: d8-simulate-loop
  because: "one function makes one random number and a loop collects many of them"
---
## Prompt

1. `one_average(population, size)` draws `size` values at random **with replacement** from the array `population` and returns their average.
2. `simulate_averages(population, size, repetitions)` returns an array of `repetitions` such averages.
3. `spread(values)` returns the largest value minus the smallest. You will use it to compare sample sizes. `values` has at least one element.

## Starter

```python
def one_average(population, size):
    pass

def simulate_averages(population, size, repetitions):
    pass

def spread(values):
    pass
```

## Tests

```python
np.random.seed(17)
population = np.arange(0, 101)
assert one_average(make_array(5, 5, 5), 10) == 5, "every value is 5"
assert one_average(make_array(-2), 4) == -2, "a population of one, sampled 4 times"
small = simulate_averages(population, 5, 1000)
large = simulate_averages(population, 200, 1000)
assert len(small) == 1000 and len(large) == 1000, "one average per repetition"
assert min(small) >= 0 and max(small) <= 100
assert abs(np.average(large) - 50) < 2, "averages should center near the population average, 50"
assert spread(make_array(3, -1, 8)) == 9
assert spread(make_array(4)) == 0, "one value has no spread"
assert spread(large) < spread(small), "bigger samples should give averages that vary less"
assert len(simulate_averages(population, 5, 0)) == 0, "no repetitions"
```

## Hint 1

Which of the two numbers, `size` and `repetitions`, belongs inside one trial?

## Hint 2

One trial is one call to `np.random.choice` with a size, then an average. The second function is the usual pattern: start empty, loop, append.

## Hint 3

```python
def one_average(population, size):
    sample = np.random.choice(population, size)
    # return one number
```

## Solution

```python
def one_average(population, size):
    sample = np.random.choice(population, size)
    return np.average(sample)

def simulate_averages(population, size, repetitions):
    averages = make_array()
    for i in np.arange(repetitions):
        averages = np.append(averages, one_average(population, size))
    return averages

def spread(values):
    return max(values) - min(values)
```

## Why it works

Each repetition draws a new sample, so the array shows how the average varies from sample to sample. High and low values cancel out more in a big sample, so its averages stay closer to 50. More repetitions don't shrink the spread. They only show it more clearly. Both this and "Repeat and collect" are simulate-and-collect problems because one function makes one random number and a loop collects many of them.
