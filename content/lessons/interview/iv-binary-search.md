---
id: iv-binary-search
title: Binary search
area: interview
day: 12
minutes: 10
summary: Halve the possibilities at every step, in a sorted list or in a range of possible answers.
links: [nc-roadmap]
---
## Recall

1. What does the stack hold in Daily Temperatures? (Day 11 problem.)
2. When is it better to push indexes than values? (Day 9, Stacks.)

## The idea

In a sorted list, one look at the middle tells you which half can't contain your target. Throw that half away and repeat. A million items take about 20 looks, because halving a million 20 times leaves about one. That is what O(log n) means, and you will meet it again in the Day 20 Java lesson on counting steps.

The search needs a **yes or no question whose answer switches only once**. "Is this value at least 7?" on a sorted list goes no, no, no, yes, yes. Binary search finds the switch.

## Say what the range means

Most bugs come from not deciding this. Pick one and write it down.

| | Look for an exact value | Look for the first "yes" |
|---|---|---|
| Meaning | The target, if present, is in `low..high` | The first yes is in `low..high` |
| Loop | `while low <= high` | `while low < high` |
| Move right | `low = mid + 1` | `low = mid + 1` |
| Move left | `high = mid - 1` | `high = mid`, since `mid` may be the answer |
| End | Not found: return -1 | `low` is the answer |

Don't mix the columns. `high = mid` with `low <= high` can loop forever.

## When to think of it

- The input is sorted, and the question asks for a position or a value.
- The required time is O(log n).
- You want the smallest or largest number that **works**, and if one number works, all larger (or all smaller) ones do too. Then you can search the possible answers, even with no sorted list in sight.

## Worked example

**Task:** return the first position in sorted `nums` whose value is at least `target`. If there is none, return `len(nums)`.

1. *Yes or no question?* "Is `nums[i]` at least `target`?" It switches once. So use the right-hand column.
2. *What range?* The answer can be any position from 0 to `len(nums)`, so `high` starts at `len(nums)`.
3. *Middle says yes:* it may be the first one. Keep it with `high = mid`.
4. *Middle says no:* the answer is after it.

```python
def first_at_least(nums, target):
    low, high = 0, len(nums)
    while low < high:
        mid = (low + high) // 2
        if nums[mid] >= target:
            high = mid
        else:
            low = mid + 1
    return low

nums = [2, 4, 4, 9]
print(first_at_least(nums, 4), first_at_least(nums, 5), first_at_least(nums, 10), first_at_least([], 1))
```

```text
1 3 4 0
```

5. *Does it always end?* `mid` is always less than `high`, so both branches make the range smaller.

With duplicates, this gives the **first** 4. The exact-value version could return either one.

## Your turn

Today's problem uses the left-hand column. Write the four lines of that column for it before you type anything.

## Common mistakes

- **Never checking the last element.** `while low < high` in an exact search misses a list of one.
- **An endless loop.** If the range has two elements and an update leaves it unchanged, it never ends. Test with two.
- **Searching unsorted data.** You get a wrong answer with no error.
