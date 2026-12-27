---
id: nc-container-with-most-water
title: Container With Most Water
area: interview
type: write
topic: two pointers
pattern: two pointers, opposite ends
difficulty: 2
minutes: 20
day: 4
runner: python
neetcode: true
links: [nc-container-with-most-water]
compareWith:
  id: nc-two-sum-ii-input-array-is-sorted
  because: "at each step one end can be ruled out for good, so no pair has to be checked twice"
---
## Prompt

`heights[i]` is the height of a wall standing at position `i`. Choose two walls. Together with the ground they hold water up to the height of the **shorter** one, and the width is the distance between their positions. Return the largest amount any two walls can hold. With fewer than two walls, return 0.

## Starter

```python
def max_area(heights):
    pass
```

## Tests

```python
assert max_area([3, 1, 2, 4]) == 9, "walls 3 and 4, three apart"
assert max_area([5, 5]) == 5, "two equal walls, one apart"
assert max_area([1, 9, 9, 1]) == 9, "tall and close can beat short and far"
assert max_area([0, 7, 0]) == 0, "a wall of height 0 holds nothing"
assert max_area([6]) == 0, "one wall"
assert max_area([]) == 0, "no walls"
assert max_area([2, 2, 2, 2, 2]) == 8
```

## Hint 1

Start with the widest pair. If you keep the shorter wall and move the other one inward, can the area ever grow?

## Hint 2

Keep one index at each end and track the best area so far. After measuring, move the index at the shorter wall. If they are equal, either one can move.

## Hint 3

```python
left, right = 0, len(heights) - 1
best = 0
while left < right:
    area = min(heights[left], heights[right]) * (right - left)
    # update best, then decide which index moves
```

## Solution

```python
def max_area(heights):
    left, right = 0, len(heights) - 1
    best = 0
    while left < right:
        area = min(heights[left], heights[right]) * (right - left)
        best = max(best, area)
        if heights[left] < heights[right]:
            left += 1
        else:
            right -= 1
    return best
```

## Why it works

The shorter wall limits the height. Any closer partner gives it less width and no more height, so its best area has just been measured and it can be dropped. Each step drops one wall: O(n) time, O(1) space. Both this and "Two Sum II" are opposite-ends problems because at each step one end can be ruled out for good, so no pair has to be checked twice.
