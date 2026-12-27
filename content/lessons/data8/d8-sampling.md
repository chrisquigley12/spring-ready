---
id: d8-sampling
title: Sampling from a table
area: data8
day: 15
minutes: 11
summary: Which samples are random, and what sample and choice do by default.
links: [d8-cit-10-2-sampling-from-a-population, d8-cit-10-4-random-sampling-in-python]
---
## Recall

1. How do you find the chance of "at least one"? (Day 14, Finding chances.)
2. Which rows does `t.take(np.arange(3))` give? (Day 3, Tables.)

## Four ways to pick rows

A **population** is everyone you want to know about. A **sample** is the part you look at.

| Kind | How rows are picked | Random? |
|---|---|---|
| Deterministic | You name them: `t.take(...)` or `t.where(...)` | No |
| Systematic | Every k-th row from a starting point | Only if the start is chosen at random |
| Random | By chance, with the chances known in advance | Yes |
| Convenience | Whoever is easy to reach | No, even if it feels random |

In a random sample you can work out, before drawing, the chance that any group ends up in it. The chances don't have to be equal. Asking the first 20 people you meet fails this test: you can't say what anyone's chance was.

## The defaults

```python
people = Table().with_columns(
    'Name', make_array('Ana', 'Bo', 'Cy', 'Dee', 'Eli'),
    'Year', make_array(1, 2, 2, 3, 4))
print(people.sample().num_rows, people.sample(3).num_rows)
```

```text
5 3
```

`t.sample(n)` draws `n` whole rows at random **with replacement**. The same person can appear twice. With no `n`, it draws as many rows as the table has. That is not a copy of the table: some rows usually repeat and others are missing.

For a sample where nobody repeats:

```python
print(people.sample(3, with_replacement=False).num_rows)
```

```text
3
```

`np.random.choice` works the same way on arrays. It is also with replacement unless you say so, but the option is spelled differently:

```python
names = people.column('Name')
print(len(np.random.choice(names, 2, replace=False)))
```

```text
2
```

Without replacement, `t.sample(with_replacement=False)` with no size gives every row once in a random order: a **shuffle**. You will use that on Day 20.

## Worked example

**Task:** choose every 2nd person, starting at random from one of the first two rows.

1. *Which part is random?* Only the start: 0 or 1.
2. *Which positions follow?* start, start + 2, start + 4, up to the end. That is `np.arange(start, num_rows, 2)`.
3. *Turn positions into rows.* `take`.

```python
start = np.random.choice(np.arange(2))
picked = people.take(np.arange(start, people.num_rows, 2))
print(picked.num_rows == 3 or picked.num_rows == 2)
```

```text
True
```

4. *What can't happen?* Ana and Bo are never both chosen, because they are next to each other. In a simple random sample of the table, they could be. A systematic sample with a random start is random, but not every group is possible.

## Your turn

Write the call for each: 100 rows where repeats are allowed; 3 rows with no repeats; all rows in random order.

## Common mistakes

- **Expecting no repeats by default.** Both `t.sample` and `np.random.choice` allow them.
- **Asking for too many without replacement.** Six from five people stops with `Cannot take a larger sample than population when 'replace=False'`.
- **Calling a large sample a good one.** A big convenience sample still misses the same people.
