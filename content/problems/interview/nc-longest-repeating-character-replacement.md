---
id: nc-longest-repeating-character-replacement
title: Longest Repeating Character Replacement
area: interview
type: write
topic: sliding window
pattern: grow right, shrink left
difficulty: 3
minutes: 25
day: 8
runner: python
neetcode: true
links: [nc-longest-repeating-character-replacement]
compareWith:
  id: nc-longest-substring-without-repeating-characters
  because: "the right end grows the window and the left end moves only when the window breaks a rule"
---
## Prompt

`s` contains capital letters. You may change up to `k` of them to any other letter. Return the length of the longest stretch of one repeated letter you can make.

## Starter

```python
def character_replacement(s, k):
    pass
```

## Tests

```python
assert character_replacement("XYXX", 1) == 4, "change the Y"
assert character_replacement("AABCBBB", 1) == 5, "change the C to get BBBBB"
assert character_replacement("ABCDE", 0) == 1, "no changes allowed"
assert character_replacement("DDDD", 2) == 4, "nothing needs changing"
assert character_replacement("ABC", 5) == 3, "more changes than letters"
assert character_replacement("", 2) == 0, "empty string"
assert character_replacement("Z", 0) == 1, "one letter"
```

## Hint 1

For one fixed stretch, which letter would you keep? How many changes does the rest need?

## Hint 2

A window is allowed if its length minus the count of its most common letter is at most `k`. Keep a dictionary of counts. Grow on the right. While the window isn't allowed, shrink from the left.

## Hint 3

```python
counts[s[right]] = counts.get(s[right], 0) + 1
while (right - left + 1) - max(counts.values()) > k:
    # drop s[left] from the counts and move left
```

## Solution

```python
def character_replacement(s, k):
    counts = {}
    left = 0
    best = 0
    for right in range(len(s)):
        counts[s[right]] = counts.get(s[right], 0) + 1
        while (right - left + 1) - max(counts.values()) > k:
            counts[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best
```

## Why it works

Keeping the most common letter needs the fewest changes, so the rule tests exactly whether a window can be fixed. `max` looks at no more than 26 counts, so each step costs a constant amount: O(n) time, O(1) space. Both this and "Longest Substring Without Repeating Characters" are sliding windows because the right end grows the window and the left end moves only when the window breaks a rule.
