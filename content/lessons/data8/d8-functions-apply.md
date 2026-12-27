---
id: d8-functions-apply
title: Functions and apply
area: data8
day: 8
minutes: 11
summary: Write a function for one value, then use apply to run it on a whole column.
links: [d8-cit-8-functions-and-tables, d8-cit-8-1-applying-a-function-to-a-column]
---
## Recall

1. A bar is 5 wide and 4 percent per unit tall. What percent of the data is in it? (Day 6, Histograms.)
2. What is the difference between a function that prints a value and one that returns it? (Plain Python. Decide, then check it in the last section below.)

## Why apply exists

Arithmetic already works on a whole column. Most other things don't: a string method, an `if`, `len`, or `round` with your own rule. For those, write a function that handles **one** value. Then `apply` calls it once per row.

```python
members = Table().with_columns(
    'Name', make_array('ana lopez', 'bo chen', 'cy park'),
    'Visits', make_array(4, 11, 7))

def initials(name):
    first, last = name.split(' ')
    return (first[0] + last[0]).upper()

print(initials('ana lopez'))
print(members.apply(initials, 'Name'))
```

```text
AL
['AL' 'BC' 'CP']
```

Notice three things:

1. You pass `initials`, the function itself. `initials()` would try to call it now, with no name.
2. You pass the label `'Name'`, not the column.
3. `apply` returns an **array**, one element per row, in row order. The table is unchanged.

To keep the result, add it as a column:

```python
members = members.with_columns('Initials', members.apply(initials, 'Name'))
print(members)
```

```text
Name      | Visits | Initials
ana lopez | 4      | AL
bo chen   | 11     | BC
cy park   | 7      | CP
```

## Functions of two columns

If the function takes two arguments, give two labels in the same order.

```python
def badge(name, visits):
    return name.split(' ')[0] + ' x' + str(visits)

print(members.apply(badge, 'Name', 'Visits'))
```

```text
['ana x4' 'bo x11' 'cy x7']
```

## Worked example

**Task:** members with 7 or more visits are "regular", and the rest are "new". How many regulars are there?

1. *Write it for one value.* One number in, one string out.
2. *Test it on one value, including the edge.* 7 should be regular.
3. *Apply it and store the column.*
4. *Then it is a `where` question.*

```python
def status(visits):
    if visits >= 7:
        return 'regular'
    return 'new'

print(status(7), status(6))
labeled = members.with_columns('Status', members.apply(status, 'Visits'))
print(labeled.where('Status', 'regular').num_rows)
```

```text
regular new
2
```

Step 2 is worth the ten seconds. A bug in `status` is easy to see on one value and hard to see inside a table.

## Print is not return

A function without `return` gives back `None`. `apply` collects what is returned, so you get an array of `None`s.

```python
def shout(name):
    print(name.upper())

print(members.apply(shout, 'Name'))
```

```text
ANA LOPEZ
BO CHEN
CY PARK
[None None None]
```

## Your turn

Write `last_name(name)` on paper, then the one line that makes an array of everyone's last name.

## Common mistakes

- **`members.apply(initials('Name'))`.** This calls the function on the word "Name" before `apply` starts. Write `members.apply(initials, 'Name')`.
- **Using `apply` for plain arithmetic.** `members.column('Visits') * 2` is shorter and does the same thing.
- **An `if` on a whole array.** `status(members.column('Visits'))` stops with `The truth value of an array with more than one element is ambiguous`. That message means you needed `apply`.
