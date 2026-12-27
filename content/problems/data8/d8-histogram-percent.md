---
id: d8-histogram-percent
title: Compute a bar's height
area: data8
type: write
topic: histograms
pattern: height is percent over width
difficulty: 2
minutes: 7
day: 6
runner: python
datascience: true
links: [d8-cit-7-2-visualizing-numerical-distributions]
compareWith:
  id: d8-histogram-heights
  because: "area, the percent of the data in a bin, is always height times width"
---
## Prompt

1. `bar_height(values, left, right)` returns the height, in **percent per unit**, of the bar for the bin from `left` up to but not including `right`. The percent is out of all of `values`, which has at least one element.
2. `people_in_bar(height, left, right, total)` goes the other way: given a bar's height and the total number of people, return how many people are in the bin.

## Starter

```python
def bar_height(values, left, right):
    pass

def people_in_bar(height, left, right, total):
    pass
```

## Tests

```python
ages = make_array(3, 5, 10, 14, 19, 20, 20, 33)
assert np.isclose(bar_height(ages, 10, 20), 3.75), "10, 14 and 19: 37.5 percent over 10 units"
assert np.isclose(bar_height(ages, 20, 40), 1.875), "20, 20 and 33: 37.5 percent over 20 units"
assert bar_height(ages, 50, 60) == 0, "nothing in the bin"
assert np.isclose(bar_height(make_array(7), 5, 10), 20), "one value: 100 percent over 5 units"
assert np.isclose(bar_height(make_array(-4, -2, 1, 6), -5, 0), 10), "negative values"
assert np.isclose(people_in_bar(3.75, 10, 20, 8), 3), "undo the first test"
assert np.isclose(people_in_bar(0, 0, 10, 50), 0)
```

## Hint 1

Two separate questions: what percent of the values are in the bin, and how wide is the bin?

## Hint 2

Count the values that are at least `left` **and** less than `right`. Turn the count into a percent. Divide by the width. To count, you can put the values in a table and use `are.between`, or count those below `right` and take away those below `left`.

## Hint 3

```python
in_bin = Table().with_columns('v', values).where('v', are.between(left, right)).num_rows
percent = in_bin / len(values) * 100
# one more step
```

## Solution

```python
def bar_height(values, left, right):
    in_bin = Table().with_columns('v', values).where('v', are.between(left, right)).num_rows
    percent = in_bin / len(values) * 100
    return percent / (right - left)

def people_in_bar(height, left, right, total):
    percent = height * (right - left)
    return percent / 100 * total
```

## Why it works

`are.between` includes the left end and drops the right, which is the rule histogram bins use. The second function is the first one run backwards: multiply by the width, then turn percent into a count. Both this and "Read a histogram by area" are area problems because area, the percent of the data in a bin, is always height times width.
