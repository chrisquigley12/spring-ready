---
id: d8-chart-table
title: Build the table a chart needs
area: data8
type: write
topic: charts
pattern: one row per bar
difficulty: 2
minutes: 8
day: 5
runner: python
datascience: true
links: [d8-cit-7-1-visualizing-categorical-distributions]
---
## Prompt

`sales` has the columns `Item`, `Price`, `Sold` and `Aisle`. You want a bar chart of money earned per item, longest bar at the top.

Write `chart_table(sales, minimum)`. It returns a table with exactly two columns, `Item` and `Revenue`, in that order. Revenue is price times number sold. Keep only items with revenue **above** `minimum`, largest first.

Then call `.barh('Item', 'Revenue')` on your result to see the chart. Drawing it isn't tested.

## Starter

```python
def chart_table(sales, minimum):
    pass
```

## Tests

```python
sales = Table().with_columns(
    'Item', make_array('pens', 'lamps', 'mugs', 'tape'),
    'Price', make_array(2, 30, 8, 3),
    'Sold', make_array(50, 6, 40, 10),
    'Aisle', make_array(1, 4, 2, 1))
result = chart_table(sales, 0)
assert list(result.labels) == ['Item', 'Revenue'], "exactly two columns, label column first"
assert list(result.column('Item')) == ['mugs', 'lamps', 'pens', 'tape'], "largest revenue first"
assert list(result.column('Revenue')) == [320, 180, 100, 30]
assert list(chart_table(sales, 100).column('Item')) == ['mugs', 'lamps'], "exactly 100 is not above 100"
empty = chart_table(sales, 1000)
assert empty.num_rows == 0 and list(empty.labels) == ['Item', 'Revenue'], "no matches: right columns, no rows"
assert list(sales.labels) == ['Item', 'Price', 'Sold', 'Aisle'], "sales should be unchanged"
```

## Hint 1

What is one bar in this chart? What two facts does it need?

## Hint 2

Add the `Revenue` column, filter on it, sort by it, and keep the two columns you need. `Revenue` has to exist before you can filter on it.

## Hint 3

```python
revenue = sales.column('Price') * sales.column('Sold')
table = sales.with_columns('Revenue', revenue)
# where, sort and select are left
```

## Solution

```python
def chart_table(sales, minimum):
    revenue = sales.column('Price') * sales.column('Sold')
    table = sales.with_columns('Revenue', revenue)
    kept = table.where('Revenue', are.above(minimum))
    return kept.sort('Revenue', descending=True).select('Item', 'Revenue')
```

## Why it works

A bar chart needs one row per bar, with a label and a length. `barh` draws rows in table order with the first row at the top, so sorting decides how the chart reads. Selecting two columns also stops `barh` from drawing prices and aisles when you don't name a column.
