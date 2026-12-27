---
id: nc-koko-eating-bananas
title: Koko Eating Bananas
area: interview
type: write
topic: binary search
pattern: binary search on the answer
difficulty: 2
minutes: 25
day: 13
runner: python
neetcode: true
links: [nc-koko-eating-bananas]
compareWith:
  id: nc-binary-search
  because: "the candidates are in order and testing the middle one rules out half of them"
---
## Prompt

`piles` lists the bananas in each pile. Koko picks a whole-number speed: bananas per hour. Each hour she eats from one pile only. If the pile has less than her speed, she finishes it and waits for the next hour. Return the slowest speed that finishes every pile within `hours`. There is at least one pile, every pile has at least one banana, and `hours` is at least the number of piles.

## Starter

```python
def min_eating_speed(piles, hours):
    pass
```

## Tests

```python
assert min_eating_speed([4, 9, 6], 6) == 4, "at 4 she needs 1 + 3 + 2 hours"
assert min_eating_speed([4, 9, 6], 3) == 9, "one hour per pile: the largest pile decides"
assert min_eating_speed([10], 4) == 3, "one pile"
assert min_eating_speed([10], 100) == 1, "plenty of time"
assert min_eating_speed([5, 5, 5], 4) == 5, "equal piles"
assert min_eating_speed([1], 1) == 1, "the smallest input"
assert min_eating_speed([1000000000], 2) == 500000000, "too slow if you try every speed"
```

## Hint 1

If a speed is fast enough, what do you know about every faster speed?

## Hint 2

The answer is from 1 to the largest pile. Binary search that range. For a middle speed, add up the hours each pile needs, rounded up. If it's fast enough, keep it as a candidate and look lower. If not, look higher.

## Hint 3

```python
low, high = 1, max(piles)
while low < high:
    speed = (low + high) // 2
    needed = sum((pile + speed - 1) // speed for pile in piles)
    # fast enough: could `speed` itself be the answer?
```

## Solution

```python
def min_eating_speed(piles, hours):
    low, high = 1, max(piles)
    while low < high:
        speed = (low + high) // 2
        needed = sum((pile + speed - 1) // speed for pile in piles)
        if needed <= hours:
            high = speed
        else:
            low = speed + 1
    return low
```

## Why it works

Slow speeds fail and fast ones succeed, with a single switch between them. The search finds the first success. `high = speed` keeps a speed that works, since it may be the answer. `(pile + speed - 1) // speed` rounds up. With m as the largest pile, the search takes O(log m) steps of O(n) work: O(n log m) time, O(1) space. Both this and "Binary Search" are halving problems because the candidates are in order and testing the middle one rules out half of them.
