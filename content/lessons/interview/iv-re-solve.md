---
id: iv-re-solve
title: How to re-solve from memory
area: interview
day: 7
minutes: 10
summary: A 20-minute routine that turns a problem you have read into one you can write.
links: [nc-neetcode-150]
---
## Recall

1. What are the three steps of a window that changes size? (Day 5, Sliding window.)
2. Name one problem from this week that used opposite-end pointers, and say what each step ruled out. (Day 1, Two pointers.)

## Why do it again

Reading a solution feels like knowing it. Writing it on a blank page shows what you actually remember. The effort of pulling it back is what makes it stick, so struggling for a few minutes is the point.

Don't try to memorize lines of code. Remember three things and rebuild the rest:

1. **The signal:** what in the question suggested the pattern.
2. **The invariant:** what stays true after every step. For example, "`lowest` is the cheapest price so far".
3. **The trap:** the edge case or line that went wrong last time.

## The routine

| Minutes | Do |
|---|---|
| 2 | Read only the prompt. Say the pattern and the signal out loud. |
| 3 | Write the plan in words: variables, loop, when it stops, what it returns. |
| 10 | Write the code on a blank page. Don't look anything up. |
| 3 | Trace one normal case and one edge case by hand. **Then** run the tests. |
| 2 | Compare with the solution and log what was different. |

If you are stuck for 5 minutes, open one hint, not the solution. Note which one you needed.

## Worked example

Suppose the problem is "largest sum of `size` neighbors" from Day 5. The notes before any code might be:

- *Signal:* "neighbors", a fixed size.
- *Invariant:* `total` is the sum of the last `size` elements.
- *Trap:* the element that leaves is at `right - size`, not `right - size + 1`.

Now the code comes from the notes:

```python
def best_run(nums, size):
    total = sum(nums[:size])
    best = total
    for right in range(size, len(nums)):
        total += nums[right] - nums[right - size]
        best = max(best, total)
    return best

assert best_run([4, 1, 6], 1) == 6
assert best_run([4, 1, 6], 3) == 11
```

The two checks at the end are the smallest and the largest possible window. Edge sizes find index mistakes faster than ordinary ones.

## When to come back

- Solved with no hint: try again in about a week.
- Needed a hint: again in two or three days.
- Needed the solution: again tomorrow.

## Your turn

Choose the problem from this week that you would least like to see today. That's the right one. Write its signal, invariant and trap from memory, then start the timer.

## Common mistakes

- **Rereading first.** Then you are testing the last two minutes, not your memory.
- **Running the tests before tracing.** You learn to patch code until it passes, not to see why it's wrong.
- **Always choosing the easy one.** It feels good and teaches little.
