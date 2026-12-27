---
id: d8-shuffle-labels
title: Shuffle the labels
area: data8
type: write
topic: A/B testing
pattern: permutation test
difficulty: 3
minutes: 8
day: 20
runner: python
datascience: true
links: [d8-cit-12-1-ab-testing]
compareWith:
  id: d8-full-test
  because: "they simulate one statistic many times under the null and compare the observed value with the results"
---
## Prompt

`t` has the columns `Group` (exactly two different labels) and `Score`.

1. `group_difference(t)` returns the average score of the group whose label comes **second** alphabetically minus that of the group that comes first.
2. `shuffled_difference(t)` shuffles the group labels among the rows and returns the same statistic for the shuffled table. `t` must not change.

## Starter

```python
def group_difference(t):
    pass

def shuffled_difference(t):
    pass
```

## Tests

```python
np.random.seed(20)
t = Table().with_columns(
    'Group', make_array('new', 'old', 'old', 'new', 'old'),
    'Score', make_array(10, 4, 6, 20, 5))
assert group_difference(t) == -10, "old (5) minus new (15)"
pair = Table().with_columns('Group', make_array('b', 'a'), 'Score', make_array(3, 1))
assert group_difference(pair) == 2, "one row in each group"
results = [shuffled_difference(t) for _ in range(400)]
assert list(t.column('Group')) == ['new', 'old', 'old', 'new', 'old'], "t should be unchanged"
assert len(set(np.round(results, 6))) > 4, "the shuffled difference should vary"
assert min(results) >= -10.001 and max(results) <= 8.334, "keep 2 new and 3 old: shuffle without replacement"
assert abs(np.average(results)) < 1.5, "shuffled differences should center near 0"
assert set(np.round([shuffled_difference(pair) for _ in range(60)], 6)) == {-2, 2}, "with two rows, only two results are possible"
```

## Hint 1

If the group makes no difference, what could you do to the labels without changing anything that matters?

## Hint 2

For the statistic: group by `Group` with `np.average` and subtract the two averages. For the shuffle: `sample` all rows without replacement and take the label column. Build a table with those labels and the original scores.

## Hint 3

```python
shuffled_labels = t.sample(with_replacement=False).column('Group')
shuffled_table = t.with_columns('Group', shuffled_labels)
# this is a new table; now use your first function
```

## Solution

```python
def group_difference(t):
    averages = t.select('Group', 'Score').group('Group', np.average).column('Score average')
    return averages.item(1) - averages.item(0)

def shuffled_difference(t):
    shuffled_labels = t.sample(with_replacement=False).column('Group')
    shuffled_table = t.with_columns('Group', shuffled_labels)
    return group_difference(shuffled_table)
```

## Why it works

Under the null, the labels have nothing to do with the scores, so any arrangement of them is equally likely. Shuffling makes one such arrangement and keeps the group sizes the same. `with_columns` replaces a column that already exists, and does it in a new table. Both this and "Run a whole test" are hypothesis tests because they simulate one statistic many times under the null and compare the observed value with the results.
