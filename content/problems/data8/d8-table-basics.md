---
id: d8-table-basics
title: Build and rank a table
area: data8
type: write
topic: tables
pattern: add a column, sort, take the first
difficulty: 1
minutes: 8
day: 3
runner: python
datascience: true
links: [d8-cit-6-1-sorting-rows]
---
## Prompt

1. `make_books(titles, pages, days)` takes three arrays and returns a table with columns `Title`, `Pages` and `Days`, in that order.
2. `fastest_read(books)` takes a table like that and returns the **title** (a string) of the book read at the most pages per day. There are no ties and at least one row. Don't change `books`.

## Starter

```python
def make_books(titles, pages, days):
    pass

def fastest_read(books):
    pass
```

## Tests

```python
books = make_books(make_array('Dune', 'Emma', 'Kindred'), make_array(600, 400, 260), make_array(20, 10, 4))
assert list(books.labels) == ['Title', 'Pages', 'Days'], "check the labels and their order"
assert books.num_rows == 3
assert list(books.column('Pages')) == [600, 400, 260]
assert fastest_read(books) == 'Kindred', "Kindred was read at 65 pages a day"
assert list(books.labels) == ['Title', 'Pages', 'Days'], "books should be unchanged"
one = make_books(make_array('Solo'), make_array(10), make_array(5))
assert fastest_read(one) == 'Solo', "one row"
assert make_books(make_array(), make_array(), make_array()).num_rows == 0, "empty arrays give a table with no rows"
```

## Hint 1

Is pages per day already a column? If not, how do you make it one?

## Hint 2

Divide one column's array by the other's. Add the result as a new column, sort by it with the largest first, then take the first title.

## Hint 3

```python
rate = books.column('Pages') / books.column('Days')
ranked = books.with_columns('Rate', rate)
# sort ranked, then go table -> array -> one value
```

## Solution

```python
def make_books(titles, pages, days):
    return Table().with_columns('Title', titles, 'Pages', pages, 'Days', days)

def fastest_read(books):
    rate = books.column('Pages') / books.column('Days')
    ranked = books.with_columns('Rate', rate).sort('Rate', descending=True)
    return ranked.column('Title').item(0)
```

## Why it works

Sorting moves whole rows, so the title stays with its rate. `with_columns` and `sort` both return new tables, so `books` never changes. Reading the last line as table, array, value explains each dot.
