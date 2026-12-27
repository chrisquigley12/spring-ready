---
id: d8-group-counts
title: The most common category
area: data8
type: write
topic: group
pattern: group, sort, take the first
difficulty: 1
minutes: 6
day: 9
runner: python
datascience: true
links: [d8-cit-8-2-classifying-by-one-variable]
---
## Prompt

1. `most_common(t, label)` returns the value that appears most often in the column `label`. There is at least one row and no tie for first.
2. `percent_table(t, label)` returns a table with one row per different value in that column. Its columns are `label` and `Percent`: the percent of all rows with that value. Leave the rows in the order `group` gives.

## Starter

```python
def most_common(t, label):
    pass

def percent_table(t, label):
    pass
```

## Tests

```python
pets = Table().with_columns(
    'Pet', make_array('dog', 'cat', 'dog', 'fish', 'dog'),
    'Age', make_array(3, 3, 9, 1, 3))
assert most_common(pets, 'Pet') == 'dog'
assert most_common(pets, 'Age') == 3, "it should work for any column"
result = percent_table(pets, 'Pet')
assert list(result.labels) == ['Pet', 'Percent'], "no count column in the result"
assert list(result.column('Pet')) == ['cat', 'dog', 'fish']
assert np.allclose(result.column('Percent'), make_array(20, 60, 20))
one = Table().with_columns('X', make_array('only'))
assert most_common(one, 'X') == 'only', "one row"
assert np.allclose(percent_table(one, 'X').column('Percent'), make_array(100))
```

## Hint 1

After `group`, what does one row stand for? What is the new column called?

## Hint 2

Both start with `t.group(label)`. For the first, sort by the count, largest first, and take the first label. For the second, divide the count column by the number of rows in the **original** table.

## Hint 3

```python
counts = t.group(label)
percents = counts.column('count') / t.num_rows * 100
```

## Solution

```python
def most_common(t, label):
    return t.group(label).sort('count', descending=True).column(label).item(0)

def percent_table(t, label):
    counts = t.group(label)
    percents = counts.column('count') / t.num_rows * 100
    return counts.with_columns('Percent', percents).select(label, 'Percent')
```

## Why it works

`group` turns many rows into one per category and calls the new column `count`. It sorts by category, so the biggest count isn't first until you sort again. The percents add up to 100 because every row lands in exactly one group.
