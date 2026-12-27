---
id: nc-valid-palindrome
title: Valid Palindrome
area: interview
type: write
topic: two pointers
pattern: two pointers, opposite ends
difficulty: 1
minutes: 20
day: 1
runner: python
neetcode: true
links: [nc-valid-palindrome]
---
## Prompt

Return `True` if `s` reads the same forwards and backwards once you ignore case and skip everything that isn't a letter or digit. Use O(1) extra space: no new string, no reversed copy.

## Starter

```python
def is_palindrome(s):
    pass
```

## Tests

```python
assert is_palindrome("Never odd or even") == True
assert is_palindrome("race a car") == False
assert is_palindrome("") == True
assert is_palindrome(" ,!") == True
assert is_palindrome("0P") == False
assert is_palindrome("a") == True
```

## Hint 1

If you had the string on paper, which two characters would you compare first? Which two next?

## Hint 2

Keep one index at each end. Skip characters that aren't letters or digits. Compare what's left, then move both indexes inward. `ch.isalnum()` tells you whether to skip.

## Hint 3

```python
left, right = 0, len(s) - 1
while left < right:
    if not s[left].isalnum():
        left += 1
    # what are the other three cases?
```

## Solution

```python
def is_palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        if not s[left].isalnum():
            left += 1
        elif not s[right].isalnum():
            right -= 1
        elif s[left].lower() != s[right].lower():
            return False
        else:
            left += 1
            right -= 1
    return True
```

## Why it works

Every pass moves at least one index inward, so the loop ends after at most `len(s)` steps: O(n) time, O(1) space. If the string has no letters or digits, the indexes meet without a comparison and the answer is `True`.
