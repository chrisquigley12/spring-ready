---
id: d8-apply-column
title: One value at a time
area: data8
type: write
topic: apply
pattern: write for one, apply to all
difficulty: 1
minutes: 8
day: 8
runner: python
datascience: true
links: [d8-cit-8-1-applying-a-function-to-a-column]
---
## Prompt

A museum labels each object with a code: the first three letters of the title in uppercase, a dash, then the last two digits of the year. "Blue Vase", 1987 becomes `BLU-87`.

1. `make_code(title, year)` returns the code for one object. `title` is a string and `year` is a whole number from 1000 to 9999. Titles shorter than three letters use what they have.
2. `add_codes(objects)` takes a table with the columns `Title` and `Year` and returns a new table with a third column, `Code`.

## Starter

```python
def make_code(title, year):
    pass

def add_codes(objects):
    pass
```

## Tests

```python
assert make_code('Blue Vase', 1987) == 'BLU-87'
assert make_code('Ox', 2004) == 'OX-04', "keep the zero, and allow a short title"
assert make_code('lamp', 1900) == 'LAM-00'
objects = Table().with_columns('Title', make_array('Blue Vase', 'Ox', 'Ox'), 'Year', make_array(1987, 2004, 2015))
result = add_codes(objects)
assert list(result.labels) == ['Title', 'Year', 'Code'], "check the labels"
assert list(result.column('Code')) == ['BLU-87', 'OX-04', 'OX-15']
assert objects.num_columns == 2, "objects should be unchanged"
assert add_codes(objects.where('Year', are.above(3000))).num_rows == 0, "a table with no rows"
```

## Hint 1

How do you get the last two **characters** of a number?

## Hint 2

Turn the year into a string and slice the end. Then `apply` your function with two labels, in the order its parameters come. `apply` gives an array, which is what `with_columns` wants.

## Hint 3

```python
def make_code(title, year):
    return title[:3].upper() + '-' + str(year)[...]
```

## Solution

```python
def make_code(title, year):
    return title[:3].upper() + '-' + str(year)[-2:]

def add_codes(objects):
    codes = objects.apply(make_code, 'Title', 'Year')
    return objects.with_columns('Code', codes)
```

## Why it works

String slicing works on one string, not on an array, so `apply` is needed: it calls `make_code` once per row and collects what is returned. Using `year % 100` would turn 2004 into 4 and lose the zero. Slicing past the end of a short string is safe in Python.
