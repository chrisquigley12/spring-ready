---
id: d8-tables-select-sort
title: "Tables: build, select, sort"
area: data8
day: 3
minutes: 11
summary: Make a table from arrays, keep the columns you need, and put the rows in order.
links: [d8-cit-3-4-introduction-to-tables, d8-cit-6-tables, d8-cit-6-1-sorting-rows]
---
## Recall

1. How do you count how many values in an array are above 10? (Day 2, Arrays.)
2. What does `np.arange(2, 10, 4)` contain? (Day 2, Arrays.)

## A table is a set of named columns

Each column is an array with a label. Each row is one individual: one drink, one person, one trip. `with_columns` takes label, array, label, array.

```python
drinks = Table().with_columns(
    'Drink', make_array('tea', 'latte', 'mocha', 'juice'),
    'Price', make_array(3, 5, 6, 4),
    'Sold', make_array(40, 65, 20, 30))
print(drinks)
```

```text
Drink | Price | Sold
tea   | 3     | 40
latte | 5     | 65
mocha | 6     | 20
juice | 4     | 30
```

`drinks.num_rows` is 4 and `drinks.num_columns` is 3. Neither takes parentheses.

## Tables in, tables out

`select` keeps the columns you name. `drop` removes them. Both return a **new table** and leave the old one alone.

```python
print(drinks.select('Drink', 'Sold'))
print(drinks.num_columns)
```

```text
Drink | Sold
tea   | 40
latte | 65
mocha | 20
juice | 30
3
```

`column` is different: it returns the array inside. Use it when you want to do arithmetic.

```python
print(drinks.column('Price') * drinks.column('Sold'))
```

```text
[120 325 120 120]
```

## Sorting

`sort('Price')` orders whole rows, smallest first. Add `descending=True` for largest first. `take` keeps rows by position, so sorting and then taking gives a "top 2".

```python
by_sales = drinks.sort('Sold', descending=True)
print(by_sales.take(np.arange(2)))
```

```text
Drink | Price | Sold
latte | 5     | 65
tea   | 3     | 40
```

## Worked example

**Task:** which drink brought in the most money?

1. *Is there a column for it?* No. Money is price times number sold, so add one.
2. *How do I find the row with the most?* Sort by the new column, largest first.
3. *How do I get the name out?* Take the `Drink` column (an array), then its first item.

```python
with_revenue = drinks.with_columns(
    'Revenue', drinks.column('Price') * drinks.column('Sold'))
ranked = with_revenue.sort('Revenue', descending=True)
print(ranked.column('Drink').item(0))
```

```text
latte
```

Read the last line left to right: table, then array, then one value. Naming the type at each dot is the best way to debug table code.

## Your turn

Fill in the blanks to get the name of the cheapest drink. Then start the practice problems.

```text
drinks.______('Price').______('Drink').______(0)
```

## Common mistakes

- **Not saving the result.** `drinks.sort('Price')` alone changes nothing. Give the new table a name.
- **Mixing up `select` and `column`.** `drinks.select('Price') * 2` fails, because a table can't be multiplied. `drinks.column('Price') * 2` works.
- **A misspelled label.** `drinks.column('price')` says the column is not in the table and lists the ones that are. Capitals count.
