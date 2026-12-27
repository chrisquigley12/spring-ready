---
id: iv-sliding-window
title: Sliding window
area: interview
day: 5
minutes: 10
summary: Keep a stretch of neighbors up to date as its ends move, and never recompute it from scratch.
links: [nc-roadmap]
---
## Recall

1. What makes it safe to move one of two pointers and never go back? (Day 1, Two pointers.)
2. In Container With Most Water, which side moves, and why? (Day 4 problem.)

## The idea

A **window** is a stretch of neighboring elements, from a left index to a right index. If you know something about one window, such as its sum, you can update it when an end moves by one. You don't need to add everything again.

Here the window has a fixed size:

```python
def best_run(nums, size):
    """Largest sum of `size` neighbors."""
    total = sum(nums[:size])
    best = total
    for right in range(size, len(nums)):
        total += nums[right] - nums[right - size]
        best = max(best, total)
    return best

print(best_run([2, 5, 1, 8, 3], 2))
```

```text
11
```

One element enters, one leaves.

## When the size can change

Often the question is "the longest" or "the shortest stretch such that ...". Then the window grows and shrinks:

1. Move `right` one step and add the new element.
2. Move `left` while a rule tells you to.
3. Update the best answer.

It looks like a loop inside a loop, but `left` only moves forward. Over the whole run each end moves at most n times. So the total is O(n), not O(n²).

## When to think of it

- The words **substring**, **subarray**, **in a row** or **consecutive**.
- "Longest", "shortest" or "largest" stretch with some property.
- Growing the window can only push the property one way, and shrinking pushes it back.

Two pointers is the wider idea. A sliding window is the case where you care about **everything between** the two indexes.

## Worked example

**Task:** all numbers are positive. Return the length of the shortest stretch whose sum is at least `goal`, or 0 if there is none.

1. *What do I track?* The sum of the window.
2. *When does it shrink?* When the sum is already enough, try a shorter one.
3. *When do I update the best?* While the window is good, so inside the shrinking loop.
4. *Why does this need positive numbers?* Removing one must always lower the sum. A negative would break that.

```python
def shortest_reaching(nums, goal):
    left = 0
    total = 0
    best = len(nums) + 1
    for right in range(len(nums)):
        total += nums[right]
        while total >= goal:
            best = min(best, right - left + 1)
            total -= nums[left]
            left += 1
    return best if best <= len(nums) else 0

print(shortest_reaching([2, 1, 5, 2, 8], 7), shortest_reaching([1, 1], 9), shortest_reaching([], 3))
```

```text
1 0 0
```

`len(nums) + 1` stands for "nothing found yet", because no window can be that long.

## Your turn

Today's stock problem is a simple relative: you go through the days once and keep one fact about the past. Say what that fact is before you write code.

## Common mistakes

- **Wrong length.** A window from `left` to `right` has `right - left + 1` elements.
- **Updating the best at the wrong moment.** For "longest", update after the window is valid again. For "shortest", update while it is still valid.
- **Recomputing inside the loop.** Calling `sum(nums[left:right + 1])` each time brings back O(n²).
