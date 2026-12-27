---
id: nc-longest-substring-without-repeating-characters
title: Longest Substring Without Repeating Characters
area: interview
type: write
topic: sliding window
pattern: grow right, shrink left
difficulty: 2
minutes: 25
day: 6
runner: python
neetcode: true
links: [nc-longest-substring-without-repeating-characters]
---
## Prompt

Return the length of the longest stretch of neighboring characters in `s` that contains no character twice.

## Starter

```python
def longest_unique(s):
    pass
```

## Tests

```python
assert longest_unique("banana") == 3, "ban"
assert longest_unique("zzz") == 1
assert longest_unique("") == 0, "empty string"
assert longest_unique("q") == 1, "one character"
assert longest_unique("abba") == 2, "the left end must never move backwards"
assert longest_unique("tmmzuxt") == 5, "mzuxt"
assert longest_unique("a b c") == 3, "spaces are characters too"
```

## Hint 1

You have a stretch with no repeats, and the next character is already in it. What is the least you must give up to include it?

## Hint 2

Keep a window with a left and a right end, and a set of the characters inside. Move right one step at a time. While the new character is already in the set, remove characters from the left. Then add it and measure.

## Hint 3

```python
window = set()
left = 0
for right in range(len(s)):
    while s[right] in window:
        # shrink from the left
    # add the new character, then update the best length
```

## Solution

```python
def longest_unique(s):
    window = set()
    left = 0
    best = 0
    for right in range(len(s)):
        while s[right] in window:
            window.remove(s[left])
            left += 1
        window.add(s[right])
        best = max(best, right - left + 1)
    return best
```

## Why it works

After the inner loop, the window is the longest valid stretch that ends at `right`. Checking every `right` finds the best. There is a loop inside a loop, but each character is added once and removed at most once: O(n) time. Space is O(k), where k is the number of different characters.
