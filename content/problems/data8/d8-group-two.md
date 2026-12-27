---
id: d8-group-two
title: Common combinations
area: data8
type: write
topic: group
pattern: group by two columns
difficulty: 2
minutes: 6
day: 10
runner: python
datascience: true
links: [d8-cit-8-3-cross-classifying-by-more-than-one-variable]
compareWith:
  id: d8-pivot-table
  because: "they classify every row by two categories at once"
---
## Prompt

Write `common_pairs(t, first, second, least)`. It returns a table with one row for each combination of values in the columns `first` and `second` that appears **at least** `least` times. The columns are `first`, `second` and `count`. Put the most frequent combination first.

## Starter

```python
def common_pairs(t, first, second, least):
    pass
```

## Tests

```python
shirts = Table().with_columns(
    'Color', make_array('red', 'blue', 'red', 'red', 'blue', 'green'),
    'Size', make_array('M', 'M', 'M', 'L', 'M', 'S'),
    'Price', make_array(9, 9, 8, 9, 7, 9))
shirts = shirts.with_row(['red', 'M', 12])
result = common_pairs(shirts, 'Color', 'Size', 2)
assert list(result.labels) == ['Color', 'Size', 'count']
assert list(result.column('Color')) == ['red', 'blue'], "red M three times, blue M twice"
assert list(result.column('count')) == [3, 2]
assert common_pairs(shirts, 'Color', 'Size', 1).num_rows == 4, "four different combinations"
assert common_pairs(shirts, 'Color', 'Size', 5).num_rows == 0, "nothing is that common"
assert list(common_pairs(shirts, 'Size', 'Color', 3).column('Size')) == ['M'], "labels in the other order"
```

## Hint 1

What does one row of the answer stand for? How do you tell `group` about two columns?

## Hint 2

Put both labels in a list and group. Then it is a filter and a sort on the `count` column.

## Hint 3

```python
pairs = t.group([first, second])
# pairs has a column named 'count'
```

## Solution

```python
def common_pairs(t, first, second, least):
    pairs = t.group([first, second])
    often = pairs.where('count', are.above_or_equal_to(least))
    return often.sort('count', descending=True)
```

## Why it works

Grouping by a list makes one row per combination that appears in the data. Because each combination is a row, you can filter and sort combinations. In a pivot table they would be spread over several columns. Both this and "Compare two columns side by side" are cross-classifying problems because they classify every row by two categories at once.
