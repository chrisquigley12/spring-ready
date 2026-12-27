---
id: d8-group-average
title: Best average in each group
area: data8
type: write
topic: group
pattern: filter, group with a function, sort
difficulty: 2
minutes: 8
day: 9
runner: python
datascience: true
links: [d8-cit-8-2-classifying-by-one-variable]
compareWith:
  id: d8-group-counts
  because: "they make one row per category and then sort by the new column to find the winner"
---
## Prompt

`reviews` has the columns `Cafe`, `Drink`, `Price` and `Rating`.

Write `best_cafe(reviews, limit)`. Look only at drinks that cost `limit` **or less**. Return the name of the cafe with the highest average rating among them. Return `None` if no drink qualifies. There are no ties.

## Starter

```python
def best_cafe(reviews, limit):
    pass
```

## Tests

```python
reviews = Table().with_columns(
    'Cafe', make_array('Nook', 'Nook', 'Perch', 'Perch', 'Sill'),
    'Drink', make_array('tea', 'mocha', 'tea', 'latte', 'latte'),
    'Price', make_array(3, 7, 3, 5, 6),
    'Rating', make_array(4, 1, 2, 5, 3))
assert best_cafe(reviews, 10) == 'Perch', "averages: Nook 2.5, Perch 3.5, Sill 3"
assert best_cafe(reviews, 3) == 'Nook', "only the two teas count"
assert best_cafe(reviews, 5) == 'Nook', "a drink that costs exactly the limit counts: Nook 4, Perch 3.5"
assert best_cafe(reviews, 1) is None, "nothing is that cheap"
assert best_cafe(reviews.take(0), 3) == 'Nook', "one row"
assert reviews.num_rows == 5, "reviews should be unchanged"
```

## Hint 1

Should you filter by price before you group or after? Which columns still exist after grouping?

## Hint 2

Filter by price. If nothing is left, return `None`. Otherwise keep the cafe and rating columns, group by cafe with `np.average`, sort by the new column and take the first name.

## Hint 3

```python
cheap = reviews.where('Price', are.below_or_equal_to(limit))
averages = cheap.select('Cafe', 'Rating').group('Cafe', np.average)
# what is the second column of averages called?
```

## Solution

```python
def best_cafe(reviews, limit):
    cheap = reviews.where('Price', are.below_or_equal_to(limit))
    if cheap.num_rows == 0:
        return None
    averages = cheap.select('Cafe', 'Rating').group('Cafe', np.average)
    return averages.sort('Rating average', descending=True).column('Cafe').item(0)
```

## Why it works

Filtering comes first because grouping replaces individual prices with one row per cafe. The new column is named after the old label and the function: `Rating average`. The empty check is needed because `.item(0)` on an empty column is an error. Both this and "The most common category" are group-then-sort problems because they make one row per category and then sort by the new column to find the winner.
