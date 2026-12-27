---
id: nc-valid-parentheses
title: Valid Parentheses
area: interview
type: write
topic: stack
pattern: match the most recent
difficulty: 1
minutes: 12
day: 9
runner: python
neetcode: true
links: [nc-valid-parentheses]
---
## Prompt

`s` contains only the characters `()[]{}`. Return `True` if every opening bracket is closed by the same kind of bracket, in the right order. An empty string is valid.

## Starter

```python
def is_valid(s):
    pass
```

## Tests

```python
assert is_valid("{[]()}") == True
assert is_valid("([)]") == False, "closed in the wrong order"
assert is_valid("((") == False, "never closed"
assert is_valid("]") == False, "nothing to close"
assert is_valid("(}") == False, "wrong kind"
assert is_valid("") == True, "empty string"
assert is_valid("()[]") == True
```

## Hint 1

When you reach a closing bracket, which of the open brackets must it match?

## Hint 2

Push each opening bracket on a stack. At a closing bracket, the top of the stack must be its partner. If the stack is empty or the top is wrong, the answer is `False`. What must be true of the stack at the end?

## Hint 3

```python
partner = {')': '(', ']': '[', '}': '{'}
stack = []
for ch in s:
    if ch in partner:
        # closing bracket: two ways this can fail
```

## Solution

```python
def is_valid(s):
    partner = {')': '(', ']': '[', '}': '{'}
    stack = []
    for ch in s:
        if ch in partner:
            if not stack or stack.pop() != partner[ch]:
                return False
        else:
            stack.append(ch)
    return not stack
```

## Why it works

The most recently opened bracket must close first, and the top of a stack is always the most recent item. The final check catches brackets that never closed. O(n) time and O(n) space.
