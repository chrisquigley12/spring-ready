---
id: diag-python-blank-page
title: Keep the rises
area: interview
type: write
topic: lists
pattern: build a new list
difficulty: 1
minutes: 10
day: 1
runner: python
---
## Prompt

Write `keep_rises(nums)` from a blank page. It returns a new list with the first number, plus every later number that is larger than the number **just before it** in `nums`.

`keep_rises([3, 5, 4, 4, 9])` returns `[3, 5, 9]`: 5 is larger than 3, and 9 is larger than 4.

Don't change `nums`. Say your plan out loud before you type.

## Starter

```python
def keep_rises(nums):
    pass
```

## Tests

```python
assert keep_rises([3, 5, 4, 4, 9]) == [3, 5, 9]
assert keep_rises([]) == [], "an empty list should give an empty list"
assert keep_rises([7]) == [7], "one number is always kept"
assert keep_rises([5, 4, 3]) == [5]
assert keep_rises([2, 2, 2]) == [2], "equal is not larger"
assert keep_rises([9, 1, 2]) == [9, 2], "compare with the number just before, not with the last one kept"
assert keep_rises([-3, -1, 0]) == [-3, -1, 0]
nums = [3, 1, 2]
assert keep_rises(nums) == [3, 2]
assert nums == [3, 1, 2], "nums should not change"
```

## Hint 1

Which two positions do you compare to decide whether to keep `nums[i]`? For which position does that comparison make no sense?

## Hint 2

Start with an empty result. Visit each position in order. Keep the number if it is at position 0 or if it is larger than its left neighbor. Return the result after the loop.

## Hint 3

You need positions, not only values, so loop over them:

```python
for i in range(len(nums)):
    # keep nums[i] when ...
```

## Solution

```python
def keep_rises(nums):
    result = []
    for i in range(len(nums)):
        if i == 0 or nums[i] > nums[i - 1]:
            result.append(nums[i])
    return result
```

## Why it works

`i == 0 or ...` stops at the first true part, so position 0 never reaches `nums[-1]`. In Python that index is legal and would quietly compare the first number with the last one. An empty list has no positions, so the loop doesn't run and the result is `[]`.
