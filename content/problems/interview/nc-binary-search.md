---
id: nc-binary-search
title: Binary Search
area: interview
type: write
topic: binary search
pattern: halve the range
difficulty: 1
minutes: 12
day: 12
runner: python
neetcode: true
links: [nc-binary-search]
---
## Prompt

`nums` is sorted from small to large and has no duplicates. Return the index of `target`, or -1 if it isn't there. Use O(log n) time.

## Starter

```python
def search(nums, target):
    pass
```

## Tests

```python
nums = [-9, -2, 0, 4, 7, 15]
for i, value in enumerate(nums):
    assert search(nums, value) == i, "every element should be found"
assert search(nums, 5) == -1, "missing, in the middle"
assert search(nums, -20) == -1, "smaller than everything"
assert search(nums, 99) == -1, "larger than everything"
assert search([3], 3) == 0 and search([3], 4) == -1, "one element"
assert search([], 1) == -1, "empty list"
```

## Hint 1

You look at the middle value and it is too small. Which positions can you now ignore, including the middle one?

## Hint 2

Keep `low` and `high` as the ends of the part that could still hold the target, both included. Look at the middle. Move one end past the middle. Stop when the part is empty.

## Hint 3

```python
low, high = 0, len(nums) - 1
while low <= high:
    mid = (low + high) // 2
    # found, too small, or too big
```

## Solution

```python
def search(nums, target):
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1
```

## Why it works

If the target is present, it is always between `low` and `high`. Each step removes the middle and about half of what is left, so the range runs out after about log₂ n steps: O(log n) time, O(1) space. `<=` matters: with `<`, a range of one element would never be checked. The `+ 1` and `- 1` make sure the range shrinks every time.
