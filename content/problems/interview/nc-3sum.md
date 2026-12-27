---
id: nc-3sum
title: 3Sum
area: interview
type: write
topic: two pointers
pattern: fix one, two pointers on the rest
difficulty: 3
minutes: 25
day: 3
runner: python
neetcode: true
links: [nc-3sum]
compareWith:
  id: nc-two-sum-ii-input-array-is-sorted
  because: "once one number is fixed, the rest is a search for a pair with a known sum in sorted data"
---
## Prompt

Return every group of three numbers from `nums`, taken from different positions, that adds up to 0. Each group is a list of three values. The same three values must appear only once in the answer, even if `nums` has duplicates. The order of the groups, and the order inside a group, don't matter.

## Starter

```python
def three_sum(nums):
    pass
```

## Tests

```python
def tidy(groups):
    return sorted(sorted(g) for g in groups)

assert tidy(three_sum([3, -1, -2, 0, 1])) == [[-2, -1, 3], [-1, 0, 1]]
assert tidy(three_sum([0, 0, 0, 0])) == [[0, 0, 0]], "report the same values once"
assert tidy(three_sum([-2, 1, 1, 1, 4, -2])) == [[-2, -2, 4], [-2, 1, 1]], "duplicates can be used, but not reported twice"
assert three_sum([]) == [], "empty input"
assert three_sum([0]) == [], "too few numbers"
assert three_sum([1, 2, 3]) == [], "all positive"
assert three_sum([-1, -2, -3]) == [], "all negative"
```

## Hint 1

If you had already chosen the first number, what smaller problem would be left? Have you solved it?

## Hint 2

Sort first. For each number, use two pointers on the part after it to find pairs that bring the sum to 0. To avoid repeats, skip a first number equal to the one before it, and after a match skip equal values on the left.

## Hint 3

```python
nums = sorted(nums)
for i in range(len(nums)):
    if i > 0 and nums[i] == nums[i - 1]:
        continue
    left, right = i + 1, len(nums) - 1
    # two pointers, as in Two Sum II; what changes after a match?
```

## Solution

```python
def three_sum(nums):
    nums = sorted(nums)
    groups = []
    for i in range(len(nums)):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        left, right = i + 1, len(nums) - 1
        while left < right:
            total = nums[i] + nums[left] + nums[right]
            if total < 0:
                left += 1
            elif total > 0:
                right -= 1
            else:
                groups.append([nums[i], nums[left], nums[right]])
                left += 1
                while left < right and nums[left] == nums[left - 1]:
                    left += 1
    return groups
```

## Why it works

Sorting puts equal values side by side, so one comparison with the previous value is enough to skip repeats. The outer loop runs n times and each inner search is O(n): O(n²) time. Extra space is O(n) for the sorted copy, not counting the answer. Both this and "Two Sum II" are sorted-pair searches because once one number is fixed, the rest is a search for a pair with a known sum in sorted data.
