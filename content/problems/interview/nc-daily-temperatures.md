---
id: nc-daily-temperatures
title: Daily Temperatures
area: interview
type: write
topic: stack
pattern: stack of unanswered items
difficulty: 3
minutes: 25
day: 11
runner: python
neetcode: true
links: [nc-daily-temperatures]
---
## Prompt

For each day in `temps`, find how many days you must wait for a **warmer** one. Return a list of these waits, one per day. Use 0 when no later day is warmer.

## Starter

```python
def daily_temperatures(temps):
    pass
```

## Tests

```python
assert daily_temperatures([60, 58, 59, 65]) == [3, 1, 1, 0]
assert daily_temperatures([50, 60, 70]) == [1, 1, 0], "always warmer"
assert daily_temperatures([70, 60, 50]) == [0, 0, 0], "never warmer"
assert daily_temperatures([40, 40, 41]) == [2, 1, 0], "equal is not warmer"
assert daily_temperatures([-5, -9, -1]) == [2, 1, 0], "negative temperatures"
assert daily_temperatures([33]) == [0], "one day"
assert daily_temperatures([]) == [], "no days"
```

## Hint 1

When a warm day arrives, which earlier days does it answer? Which of them would you check first?

## Hint 2

Keep a stack of the positions still waiting for a warmer day. For each new day, pop every waiting day that is cooler and record its wait. Then push the new day.

## Hint 3

```python
waits = [0] * len(temps)
waiting = []
for day in range(len(temps)):
    while waiting and temps[waiting[-1]] < temps[day]:
        # this earlier day just got its answer
```

## Solution

```python
def daily_temperatures(temps):
    waits = [0] * len(temps)
    waiting = []
    for day in range(len(temps)):
        while waiting and temps[waiting[-1]] < temps[day]:
            earlier = waiting.pop()
            waits[earlier] = day - earlier
        waiting.append(day)
    return waits
```

## Why it works

Temperatures on the stack never increase from bottom to top, because a warmer day removes the cooler ones before it is pushed. So the check can stop at the first day that isn't cooler. Each day is pushed once and popped at most once: O(n) time, O(n) space. Days left on the stack keep their starting value of 0.
