---
id: trace-ring-indices
title: Which box?
area: cs61b
type: trace
topic: circular arrays
pattern: wrap with remainder
difficulty: 1
minutes: 8
day: 13
runner: none
answers:
  - ["4"]
  - ["0", "box 0"]
  - ["2", "box 2"]
  - ["-2"]
  - ["4"]
  - ["1", "box 1"]
links: [61b-disc03-fa26]
---
## Prompt

A list is stored in a circular array with 6 boxes. `start` is 4 and `size` is 4. Item `i` of the list is in box `(start + i) % 6`.

```java
int start = 4;
int size = 4;
int length = 6;
```

1. Which box holds item 0?
2. Which box holds item 2?
3. Which box will the next item added at the end go in?
4. What does Java give for `(start - 6) % length`?
5. What does `Math.floorMod(start - 6, length)` give?
6. The two front items are removed, then one item is added at the end, then one more front item is removed. Which box is `start` now?

## Hint 1

There are two numbering systems here. In each question, are you given a place in the list or a box?

## Hint 2

Draw 6 boxes in a circle and mark box 4 as the start. Count forward from there. For question 4, remember which number Java's `%` takes its sign from.

## Hint 3

The end of the list is always `size` places after `start`. Adding at the end doesn't move `start`. Removing the front moves it by one.

## Solution

1. `4`
2. `0`, because `(4 + 2) % 6` is 0.
3. `2`, because `(4 + 4) % 6` is 2.
4. `-2`. Java keeps the sign of the left number.
5. `4`
6. `1`. `start` moves three times: 4 to 5, 5 to 0, 0 to 1.

## Why it works

The formula answers "how far is it from the start, and did we go past the end?" in one step. It works for every item, wrapped or not, so there is no `if` for the wrapped case. Only front operations touch `start`, and only by one box, which is why nothing has to shift.
