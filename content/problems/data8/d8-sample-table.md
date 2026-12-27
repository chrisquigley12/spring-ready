---
id: d8-sample-table
title: Two ways to sample rows
area: data8
type: write
topic: sampling
pattern: sample rows
difficulty: 2
minutes: 8
day: 15
runner: python
datascience: true
links: [d8-cit-10-2-sampling-from-a-population, d8-cit-10-4-random-sampling-in-python]
---
## Prompt

1. `every_kth(t, k)` returns a **systematic** sample. Choose a starting row at random from the first `k` rows, then take every `k`-th row after it. `t` has at least `k` rows.
2. `sample_average(t, label, size)` draws `size` rows at random **without** replacement and returns the average of the column `label` in that sample.

## Starter

```python
def every_kth(t, k):
    pass

def sample_average(t, label, size):
    pass
```

## Tests

```python
np.random.seed(15)
t = Table().with_columns('Id', np.arange(10), 'Score', np.arange(10) * 10)
starts = set()
for _ in range(200):
    ids = list(every_kth(t, 3).column('Id'))
    assert ids == list(range(ids[0], 10, 3)), "rows should be 3 apart and run to the end of the table"
    starts.add(int(ids[0]))
assert starts == {0, 1, 2}, "the start should be random, from the first 3 rows"
assert list(every_kth(t, 1).column('Id')) == list(range(10)), "every 1st row is every row"
assert every_kth(t, 10).num_rows == 1, "k equal to the number of rows gives one row"
assert sample_average(t, 'Score', 10) == 45, "without replacement, all 10 rows give the exact average"
averages = [sample_average(t, 'Score', 4) for _ in range(200)]
assert min(averages) >= 15 and max(averages) <= 75, "4 different rows average from 15 to 75"
assert len(set(averages)) > 5, "the sample should change from call to call"
```

## Hint 1

In a systematic sample, which single choice is random? What follows once it is made?

## Hint 2

Pick the start from 0 to k - 1. Build the row positions with `np.arange` using a step of `k`, stopping at the number of rows. Give them to `take`. For the second function, `sample` has an option that stops repeats.

## Hint 3

```python
start = np.random.choice(np.arange(k))
positions = np.arange(start, ..., ...)
```

## Solution

```python
def every_kth(t, k):
    start = np.random.choice(np.arange(k))
    positions = np.arange(start, t.num_rows, k)
    return t.take(positions)

def sample_average(t, label, size):
    chosen = t.sample(size, with_replacement=False)
    return np.average(chosen.column(label))
```

## Why it works

Once the start is chosen, the rest of a systematic sample is fixed, so only `k` different samples are possible. In the second function almost any set of rows can come up. Drawing all 10 rows without replacement must give the exact average, and that makes a good test: with replacement, it usually wouldn't.
