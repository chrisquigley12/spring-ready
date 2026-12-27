---
id: d8-group
title: Grouping rows by one column
area: data8
day: 9
minutes: 11
summary: Turn many rows into one row per category, with a count or any summary you choose.
links: [d8-cit-8-2-classifying-by-one-variable, d8-table-visualizer]
---
## Recall

1. What does `apply` return, and how do you put that into a table? (Day 8, Functions and apply.)
2. Which chart shows one number per category? (Day 5, Choosing and drawing charts.)

## Counting per category

`group` collects the rows that share a value and makes **one row per value**. With only a label, it counts.

```python
orders = Table().with_columns(
    'Drink', make_array('tea', 'latte', 'tea', 'mocha', 'latte', 'tea'),
    'Size', make_array('S', 'S', 'L', 'L', 'S', 'S'),
    'Price', make_array(3, 5, 4, 6, 5, 2))
print(orders.group('Drink'))
```

```text
Drink | count
latte | 2
mocha | 1
tea   | 3
```

Two facts to memorize: the new column is named `count` in lowercase, and the rows come out sorted by the label column (alphabetical here), not by count.

## Any other summary

Give `group` a function as the second argument. It gathers each group's values into an array, calls the function on that array, and puts the answer in the new table.

```python
print(orders.select('Drink', 'Price').group('Drink', np.average))
```

```text
Drink | Price average
latte | 5
mocha | 6
tea   | 3
```

The new label is the old label plus the function's name: `Price average`, `Price sum`, `Price max`.

You can use your own function too. It gets an array and must return one value.

```python
def spread(values):
    return max(values) - min(values)

print(orders.select('Drink', 'Price').group('Drink', spread))
```

```text
Drink | Price spread
latte | 0
mocha | 0
tea   | 2
```

## Why select first

`group` applies the function to **every** other column. `Size` holds strings, which have no average, so that column comes out blank:

```python
print(orders.group('Drink', np.average))
```

```text
Drink | Size average | Price average
latte |              | 5
mocha |              | 6
tea   |              | 3
```

Selecting the two columns you need keeps the answer clean.

## Worked example

**Task:** which drink brought in the most money in total?

1. *One row per what?* Per drink. So group by `Drink`.
2. *Which number, summarized how?* `Price`, added up. So `sum`.
3. *How do I pick the biggest?* Sort by `Price sum`, largest first, and take the first name.

```python
totals = orders.select('Drink', 'Price').group('Drink', sum)
print(totals)
print(totals.sort('Price sum', descending=True).column('Drink').item(0))
```

```text
Drink | Price sum
latte | 10
mocha | 6
tea   | 9
latte
```

Tea was ordered most often, but latte earned the most. A count and a sum answer different questions.

## Your turn

Fill in the blanks for the number of orders of each size, with the most common size first.

```text
orders.______('Size').______('______', descending=True)
```

## Common mistakes

- **Using the old label after grouping.** `totals.column('Price')` fails. The column is now `Price sum`.
- **Reading the first row as the biggest.** `group` sorts by category. Sort again by the number.
- **Calling the function.** Write `np.average`, not `np.average()`. As with `apply`, you hand over the function.
