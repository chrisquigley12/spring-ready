---
id: d8-array-trace
title: Read array code
area: data8
type: trace
topic: arrays
pattern: elementwise arithmetic
difficulty: 1
minutes: 6
day: 2
runner: none
answers:
  - ["6", "6.0"]
  - ["3", "3.0", "three"]
  - ["2", "2.0", "two"]
  - ["4", "4.0", "four"]
  - ["14", "14.0"]
---
## Prompt

Work each one out on paper.

```python
a = make_array(2, 4, 8, 5)
b = np.arange(0, 12, 3)
c = np.diff(a)
np.append(a, 100)
```

1. What is `b.item(2)`?
2. What is `len(c)`?
3. What is `np.count_nonzero(a > 4)`?
4. What is `len(a)` after all four lines have run?
5. What is `(a + b).item(2)`?

## Hint 1

Write out all of `b` first. Does it include 12?

## Hint 2

Four values have how many gaps between them? And does the last line give its result a name?

## Hint 3

`b` is 0, 3, 6, 9. `c` is 4 - 2, 8 - 4, 5 - 8. The result of `np.append` is thrown away.

## Solution

1. `6`
2. `3`
3. `2`
4. `4`
5. `14`

## Why it works

`np.arange` stops before its end, so `b` has the four values 0, 3, 6, 9. `np.diff` is always one shorter than its input. `a > 4` is true for 8 and 5 only. `np.append` returns a new array and leaves `a` with 4 elements. Position 2 holds 8 in `a` and 6 in `b`, which add to 14.
