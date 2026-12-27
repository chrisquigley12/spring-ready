---
id: d8-join
title: Joining two tables
area: data8
day: 11
minutes: 11
summary: Combine two tables by matching values in a column, and predict how many rows you get.
links: [d8-cit-8-4-joining-tables-by-columns, d8-table-visualizer]
---
## Recall

1. In `t.pivot('A', 'B')`, which one runs across the top? (Day 10, Two categories at once.)
2. When does `group(['A', 'B'])` leave out a combination? (Day 10, same lesson.)

## Two tables, one key

Facts about the same thing often live in two tables. Here one table has orders and the other has calories.

```python
orders = Table().with_columns(
    'Customer', make_array('Ana', 'Bo', 'Cy', 'Dee'),
    'Drink', make_array('tea', 'latte', 'tea', 'cider'))
facts = Table().with_columns(
    'Item', make_array('tea', 'latte', 'mocha'),
    'Calories', make_array(5, 190, 290))
print(orders.join('Drink', facts, 'Item'))
```

```text
Drink | Customer | Calories
latte | Bo       | 190
tea   | Ana      | 5
tea   | Cy       | 5
```

Read `a.join('Drink', b, 'Item')` as: for each row of `a`, find the rows of `b` where `Item` equals this row's `Drink`, and glue them together.

What `join` does:

- The matching column comes **first**, named as in the first table.
- Rows are sorted by that column.
- A value with no match on the other side is **dropped**. Dee's cider and the mocha are both gone.
- If both tables use the same label, you can leave out the third argument: `a.join('Drink', b)`.

## Counting rows before you run it

For each value of the key, multiply how often it appears in each table. Then add up.

| Key | In `orders` | In `facts` | Rows |
|---|---|---|---|
| tea | 2 | 1 | 2 |
| latte | 1 | 1 | 1 |
| cider | 1 | 0 | 0 |
| mocha | 0 | 1 | 0 |

Total 3. When a key repeats in **both** tables, every pairing appears. Two rows and three rows give six.

```python
left = Table().with_columns('K', make_array('x', 'x'), 'A', make_array(1, 2))
right = Table().with_columns('K', make_array('x', 'x', 'x'), 'B', make_array(7, 8, 9))
print(left.join('K', right).num_rows)
```

```text
6
```

## Worked example

**Task:** how many calories did each customer who bought a listed drink have, most first?

1. *Where are the facts?* Names in `orders`, calories in `facts`. Two tables, so `join`.
2. *What links them?* `Drink` and `Item` hold the same kind of value.
3. *What do I keep?* `Customer` and `Calories`, sorted.

```python
joined = orders.join('Drink', facts, 'Item')
answer = joined.select('Customer', 'Calories').sort('Calories', descending=True)
print(answer.column('Customer').item(0), answer.num_rows)
```

```text
Bo 3
```

4. *Check the count.* The table above predicted 3 rows. If you had expected 4, this is where you would notice Dee is missing.

## Your turn

`facts` has 3 rows. How many rows does `facts.join('Item', orders, 'Drink')` have, and what is its first column called? Answer, then run it in a problem's editor.

## Common mistakes

- **Joining on columns that don't mean the same thing.** The code runs, but the matches are nonsense. Ask what one value in each column stands for.
- **Not noticing dropped rows.** Compare `num_rows` before and after.
- **No matches at all.** In this version of the library, `join` then returns `None`, not an empty table. The next line fails with a message about `NoneType`. Look for a difference in spelling or capitals between the two columns.
