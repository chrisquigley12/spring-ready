---
id: d8-group-pivot
title: Two categories at once, group and pivot
area: data8
day: 10
minutes: 11
summary: Classify rows by two columns, as a long list with group or as a grid with pivot.
links: [d8-cit-8-3-cross-classifying-by-more-than-one-variable, d8-table-visualizer]
---
## Recall

1. What is the label of the new column after `group('Drink', sum)` on a `Price` column? (Day 9, Grouping rows by one column.)
2. Why use `select` before `group` with a function? (Day 9, same lesson.)

## group with two columns

Give `group` a **list** of labels. You get one row for each combination that appears in the data.

```python
orders = Table().with_columns(
    'Drink', make_array('tea', 'latte', 'tea', 'mocha', 'latte', 'tea'),
    'Size', make_array('S', 'S', 'L', 'L', 'S', 'S'),
    'Price', make_array(3, 5, 4, 6, 5, 2))
print(orders.group(['Drink', 'Size']))
```

```text
Drink | Size | count
latte | S    | 2
mocha | L    | 1
tea   | L    | 1
tea   | S    | 2
```

There is no row for a large latte, because nobody ordered one.

## pivot makes a grid

`pivot` shows the same counts as a grid. The **first** label becomes the columns across the top. The **second** becomes the rows down the side.

```python
print(orders.pivot('Size', 'Drink'))
```

```text
Drink | L    | S
latte | 0    | 2
mocha | 1    | 0
tea   | 1    | 2
```

Combinations that never happen get a 0. To remember the order: *columns, then rows*.

To fill the cells with something other than a count, say which column to use and how to combine it. You need both `values` and `collect`.

```python
print(orders.pivot('Size', 'Drink', values='Price', collect=np.average))
```

```text
Drink | L    | S
latte | 0    | 5
mocha | 6    | 0
tea   | 4    | 2.5
```

Careful: the 0 for a large latte does not mean it was free. It means there were none.

## Which one?

| | `group([a, b])` | `pivot(a, b)` |
|---|---|---|
| Shape | One row per combination | A grid |
| Missing combinations | Left out | Shown as 0 |
| Good for | Sorting and filtering combinations | Comparing across a row, side-by-side bars |

## Worked example

**Task:** for each drink, how many more small orders than large ones?

1. *What do I need side by side?* The `S` count and the `L` count for one drink. Side by side means columns, so `pivot`.
2. *Which label goes across?* `Size`, so it comes first.
3. *Then it is column arithmetic.*

```python
grid = orders.pivot('Size', 'Drink')
result = grid.with_columns('S minus L', grid.column('S') - grid.column('L'))
print(result)
```

```text
Drink | L    | S    | S minus L
latte | 0    | 2    | 2
mocha | 1    | 0    | -1
tea   | 1    | 2    | 1
```

With `group`, the two counts would be in different rows and this subtraction would be awkward.

## Your turn

Fill in the blanks for a grid with one column per drink, one row per size, and the total money in each cell.

```text
orders.pivot('______', '______', values='______', collect=____)
```

## Common mistakes

- **Two labels without a list.** `orders.group('Drink', 'Size')` treats `'Size'` as the function and fails. Write `['Drink', 'Size']`.
- **Rows and columns swapped.** The grid looks sideways. Swap the first two labels.
- **`collect` without `values`.** It stops with `collect requires values to be specified`.
