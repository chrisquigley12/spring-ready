---
id: d8-trace-apply
title: What does apply give back?
area: data8
type: trace
topic: apply
pattern: return versus print
difficulty: 1
minutes: 6
day: 8
runner: none
answers:
  - ["array", "an array", "numpy array", "a numpy array", "np.ndarray", "ndarray", "numpy.ndarray"]
  - ["6", "6.0", "six"]
  - ["2", "2.0", "two"]
  - ["None", "nonetype"]
  - ["3", "3.0", "three"]
---
## Prompt

```python
t = Table().with_columns(
    'Word', make_array('sun', 'river', 'oak'),
    'Times', make_array(2, 1, 4))

def repeat_length(word, times):
    return len(word) * times

def show_length(word):
    print(len(word))

a = t.apply(repeat_length, 'Word', 'Times')
b = t.apply(show_length, 'Word')
t.with_columns('Total', a)
```

1. Is `a` a table, an array or a list?
2. What is `a.item(0)`?
3. What is `t.num_columns` after all the code has run?
4. What is `b.item(1)`?
5. How many times was `show_length` called?

## Hint 1

What does a Python function return when it has no `return` line?

## Hint 2

`apply` calls the function once per row and collects what is **returned**. Then look at the last line: does anything keep its result?

## Hint 3

For the first row, `repeat_length('sun', 2)` runs. `show_length` prints 3, 5 and 3, but gives nothing back.

## Solution

1. array
2. `6`
3. `2`
4. `None`
5. `3`

## Why it works

`apply` always returns an array with one element per row. "sun" has 3 letters, times 2 is 6. `with_columns` returned a new table that was never named, so `t` still has 2 columns. Printing shows a value on the screen, but the function still returns `None`, so `b` holds three `None`s.
