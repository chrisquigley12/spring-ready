---
id: d8-sample-with-without
title: With or without replacement?
area: data8
type: trace
topic: sampling
pattern: know the defaults
difficulty: 1
minutes: 6
day: 15
runner: none
answers:
  - ["yes", "y", "true"]
  - ["5", "5.0", "five"]
  - ["no", "n", "false"]
  - ["error", "an error", "it errors", "valueerror", "a valueerror", "it fails", "fails", "crash", "it crashes"]
  - ["15", "15.0", "fifteen"]
  - ["no", "n", "false"]
links: [d8-cit-10-4-random-sampling-in-python]
---
## Prompt

```python
t = Table().with_columns(
    'Name', make_array('Ana', 'Bo', 'Cy', 'Dee', 'Eli'),
    'Age', make_array(1, 2, 3, 4, 5))
```

1. Can `t.sample(3)` contain Ana twice? Answer yes or no.
2. How many rows does `t.sample()` have?
3. Is `t.sample()` sure to contain every name? Answer yes or no.
4. `t.sample(6, with_replacement=False)`: how many rows does it have, or does it give an error? Answer with a number or `error`.
5. What is `sum(t.sample(with_replacement=False).column('Age'))`?
6. You survey the first 50 people who enter the gym. Is that a random sample? Answer yes or no.

## Hint 1

If you give `sample` only a size, are repeats allowed?

## Hint 2

By default, a row goes back after each draw, and the size is the number of rows in the table. Without replacement, a row can be used once at most.

## Hint 3

For 5: all five rows are drawn, each exactly once. Does the order change the sum? For 6: could you have worked out each person's chance in advance?

## Solution

1. yes
2. `5`
3. no
4. error
5. `15`
6. no

## Why it works

`sample` draws with replacement unless you say otherwise, so repeats can happen and some names may be missing even when the size is 5. Without replacement you can't draw 6 rows from 5. Drawing all 5 without replacement only shuffles them, so the sum stays 1 + 2 + 3 + 4 + 5. The gym survey is a convenience sample: nobody can say what chance each person had.
