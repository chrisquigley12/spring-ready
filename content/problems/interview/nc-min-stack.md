---
id: nc-min-stack
title: Min Stack
area: interview
type: write
topic: stack
pattern: store the answer at every level
difficulty: 2
minutes: 15
day: 9
runner: python
neetcode: true
links: [nc-min-stack]
---
## Prompt

Write a class `MinStack` with four methods, each O(1): `push(value)`, `pop()` (removes the top and returns nothing), `top()` (returns the top) and `get_min()` (returns the smallest value now on the stack). `pop`, `top` and `get_min` are only called when the stack isn't empty.

## Starter

```python
class MinStack:
    def __init__(self):
        pass

    def push(self, value):
        pass

    def pop(self):
        pass

    def top(self):
        pass

    def get_min(self):
        pass
```

## Tests

```python
s = MinStack()
s.push(5)
assert s.top() == 5 and s.get_min() == 5, "one value"
s.push(2)
s.push(2)
s.push(9)
assert s.top() == 9 and s.get_min() == 2
s.pop()
s.pop()
assert s.get_min() == 2, "one of the two 2s is still there"
s.pop()
assert s.get_min() == 5, "the old minimum comes back"
s.push(-3)
assert s.top() == -3 and s.get_min() == -3, "negative value"
a, b = MinStack(), MinStack()
a.push(1)
b.push(7)
assert b.get_min() == 7, "two stacks must not share data"
```

## Hint 1

After you pop the smallest value, how can you know the next smallest without searching?

## Hint 2

Keep a second list of the same height. Its top is the minimum of everything at or below that level. Push and pop both lists together.

## Hint 3

```python
def push(self, value):
    self.values.append(value)
    # what is the minimum now? use value and the old top of self.mins
```

## Solution

```python
class MinStack:
    def __init__(self):
        self.values = []
        self.mins = []

    def push(self, value):
        self.values.append(value)
        if self.mins:
            self.mins.append(min(value, self.mins[-1]))
        else:
            self.mins.append(value)

    def pop(self):
        self.values.pop()
        self.mins.pop()

    def top(self):
        return self.values[-1]

    def get_min(self):
        return self.mins[-1]
```

## Why it works

What lies below a value can't change while that value is on the stack, so the minimum recorded with it stays correct. Popping uncovers the minimum recorded one level down. Every method does a fixed number of steps at the end of a list: O(1) time each, O(n) space in all.
