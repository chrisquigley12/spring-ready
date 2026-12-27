---
id: d8-join-tables
title: Bill each customer
area: data8
type: write
topic: join
pattern: join, compute, group
difficulty: 2
minutes: 8
day: 11
runner: python
datascience: true
links: [d8-cit-8-4-joining-tables-by-columns]
---
## Prompt

`orders` has the columns `Customer`, `Item` and `Quantity`. `menu` has the columns `Name` and `Price`, with one row per item.

Write `bills(orders, menu)`. It returns a table with the columns `Customer` and `Total`, one row per customer, in alphabetical order. `Total` is the sum of quantity times price. Items that aren't on the menu are ignored, and a customer who ordered only such items doesn't appear. At least one order is on the menu.

## Starter

```python
def bills(orders, menu):
    pass
```

## Tests

```python
menu = Table().with_columns('Name', make_array('soup', 'salad', 'bread'), 'Price', make_array(6, 8, 2))
orders = Table().with_columns(
    'Customer', make_array('Bo', 'Ana', 'Bo', 'Cy', 'Ana'),
    'Item', make_array('soup', 'bread', 'bread', 'pizza', 'salad'),
    'Quantity', make_array(2, 3, 1, 4, 1))
result = bills(orders, menu)
assert list(result.labels) == ['Customer', 'Total'], "check the labels"
assert list(result.column('Customer')) == ['Ana', 'Bo'], "Cy ordered only pizza, which is not on the menu"
assert list(result.column('Total')) == [14, 14]
single = bills(orders.take(0), menu)
assert single.num_rows == 1 and single.column('Total').item(0) == 12, "one order"
assert orders.num_columns == 3 and menu.num_columns == 2, "the inputs should be unchanged"
```

## Hint 1

Quantity is in one table and price is in the other. What has to happen before you can multiply them?

## Hint 2

Join on the item. Add a cost column. Then make one row per customer by grouping with `sum`. Last, fix the label.

## Hint 3

```python
joined = orders.join('Item', menu, 'Name')
costs = joined.column('Quantity') * joined.column('Price')
# add costs as a column, select two columns, group with sum
```

## Solution

```python
def bills(orders, menu):
    joined = orders.join('Item', menu, 'Name')
    costs = joined.column('Quantity') * joined.column('Price')
    with_total = joined.with_columns('Total', costs)
    grouped = with_total.select('Customer', 'Total').group('Customer', sum)
    return grouped.relabeled('Total sum', 'Total')
```

## Why it works

`join` puts each order next to its price and drops orders with no match, which is exactly the rule for items off the menu. After that, costs are column arithmetic, and "per customer" means `group`. `sum` renames the column to `Total sum`, so `relabeled` puts the asked-for label back.
