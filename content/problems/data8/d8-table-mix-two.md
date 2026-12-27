---
id: d8-table-mix-two
title: "Mixed tables: a film night"
area: data8
type: write
topic: tables
pattern: join, apply, pivot
difficulty: 3
minutes: 12
day: 12
runner: python
datascience: true
links: [d8-ds-reference]
---
## Prompt

`films` has the columns `Film`, `Length` (minutes) and `Genre`. `votes` has the columns `Person`, `Title` and `Stars`. The film's name is under a different label in each table.

1. `size_label(length)` returns `'short'` if the length is under 90, and `'long'` otherwise.
2. `label_votes(films, votes)` returns a table with one row per vote for a listed film and the columns `Title`, `Genre`, `Size` and `Stars`, in that order. `Size` comes from `size_label`.
3. `star_grid(films, votes)` returns a grid of average stars: one row per `Genre`, one column per `Size`.

Every test has at least one vote for a listed film.

## Starter

```python
def size_label(length):
    pass

def label_votes(films, votes):
    pass

def star_grid(films, votes):
    pass
```

## Tests

```python
films = Table().with_columns(
    'Film', make_array('Orbit', 'Pond', 'Quilt', 'Rust'),
    'Length', make_array(120, 75, 90, 60),
    'Genre', make_array('drama', 'comedy', 'drama', 'drama'))
votes = Table().with_columns(
    'Person', make_array('Ana', 'Bo', 'Ana', 'Cy', 'Bo'),
    'Title', make_array('Pond', 'Orbit', 'Quilt', 'Unknown', 'Rust'),
    'Stars', make_array(3, 5, 2, 1, 4))
assert size_label(89) == 'short' and size_label(90) == 'long', "90 is long"
labeled = label_votes(films, votes)
assert list(labeled.labels) == ['Title', 'Genre', 'Size', 'Stars'], "check the labels and order"
assert labeled.num_rows == 4, "the vote for Unknown is dropped"
rows = sorted(zip(labeled.column('Title'), labeled.column('Size'), labeled.column('Stars')))
assert rows == [('Orbit', 'long', 5), ('Pond', 'short', 3), ('Quilt', 'long', 2), ('Rust', 'short', 4)]
grid = star_grid(films, votes)
assert list(grid.labels) == ['Genre', 'long', 'short'], "sizes go across the top"
assert np.allclose(grid.column('long'), make_array(0, 3.5)), "no long comedies, so 0"
assert np.allclose(grid.column('short'), make_array(3, 4))
assert label_votes(films, votes.take(0)).num_rows == 1, "one vote"
```

## Hint 1

`Stars` is in one table, `Length` and `Genre` in the other. Which method brings them together, and on which two labels?

## Hint 2

Join starting from `votes`, so the shared column keeps the name `Title`. Use `apply` on `Length` to get sizes. Add them as a column, then select in the asked order. `star_grid` can call `label_votes` and pivot the result.

## Hint 3

```python
joined = votes.join('Title', films, 'Film')
sizes = joined.apply(size_label, 'Length')
# add the column, then select four columns
```

## Solution

```python
def size_label(length):
    if length < 90:
        return 'short'
    return 'long'

def label_votes(films, votes):
    joined = votes.join('Title', films, 'Film')
    sizes = joined.apply(size_label, 'Length')
    return joined.with_columns('Size', sizes).select('Title', 'Genre', 'Size', 'Stars')

def star_grid(films, votes):
    labeled = label_votes(films, votes)
    return labeled.pivot('Size', 'Genre', values='Stars', collect=np.average)
```

## Why it works

The three tools answer three needs: `join` brings facts from two tables into one row, `apply` runs an `if` once per value, and `pivot` classifies by two categories at once. Starting the join from `votes` gives the label you were asked for. The 0 for long comedies means there were none.
