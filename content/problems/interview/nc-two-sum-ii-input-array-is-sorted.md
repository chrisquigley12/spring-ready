---
id: nc-two-sum-ii-input-array-is-sorted
title: Two Sum II (sorted input)
area: interview
type: write
topic: two pointers
pattern: two pointers, opposite ends
difficulty: 2
minutes: 20
day: 2
runner: python
neetcode: true
links: [nc-two-sum-ii-input-array-is-sorted]
compareWith:
  id: nc-valid-palindrome
  because: "one index starts at each end and every step rules out one element for good"
---
## Prompt

`numbers` is sorted from small to large. Exactly one pair of different positions adds up to `target`. Return those two positions as a list, smaller first, **counting from 1**. Use O(1) extra space, so no dictionary.

## Starter

```python
def two_sum(numbers, target):
    pass
```

## Tests

```python
assert two_sum([1, 4, 6, 9], 10) == [1, 4], "positions count from 1"
assert two_sum([3, 5], 8) == [1, 2], "the shortest possible input"
assert two_sum([2, 5, 5, 11], 10) == [2, 3], "duplicates are two different positions"
assert two_sum([-8, -3, 0, 4, 7], -11) == [1, 2], "negative numbers"
assert two_sum([-5, 0, 2, 5], 0) == [1, 4]
```

## Hint 1

Add the smallest and largest numbers. If the sum is too big, which of the two can't be part of any answer?

## Hint 2

Keep one index at each end. If the sum is too small, move the left one right. If it is too big, move the right one left. Stop when the sum matches.

## Hint 3

```python
left, right = 0, len(numbers) - 1
while left < right:
    total = numbers[left] + numbers[right]
    # three cases: equal, too small, too big
```

## Solution

```python
def two_sum(numbers, target):
    left, right = 0, len(numbers) - 1
    while left < right:
        total = numbers[left] + numbers[right]
        if total == target:
            return [left + 1, right + 1]
        if total < target:
            left += 1
        else:
            right -= 1
```

## Why it works

If the sum is too small, the left number is already paired with the largest one remaining, so it can't work with anything and is safe to drop. The same argument drops the right number when the sum is too big. Each step removes one element: O(n) time, O(1) space. Both this and "Valid Palindrome" are opposite-ends problems because one index starts at each end and every step rules out one element for good.
