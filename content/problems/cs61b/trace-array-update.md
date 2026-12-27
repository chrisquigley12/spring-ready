---
id: trace-array-update
title: Follow an array through a loop
area: cs61b
type: trace
topic: arrays
pattern: update in place
difficulty: 1
minutes: 6
day: 3
runner: none
answers:
  - ["8"]
  - ["6"]
  - ["0"]
  - ["8"]
  - ["0"]
---
## Prompt

Draw the array as four boxes. Cross out a value when it changes.

```java
int[] a = {2, 4, 6, 8};
a[1] = a[0] + a[2];
int early = a[1];
for (int i = 0; i < a.length - 1; i += 1) {
    a[i + 1] = a[i + 1] - a[i];
}
int[] fresh = new int[3];
```

1. What is `early`?
2. What is `a[1]` at the end?
3. What is `a[2]` at the end?
4. What is `a[3]` at the end?
5. What is `fresh[2]`?

## Hint 1

When the loop reaches `i = 1`, which value of `a[1]` does it use: the one from the first line, or the newest one?

## Hint 2

Write one row per pass with `i`, `a[i]`, and the new `a[i + 1]`. The loop stops before the last index, so there are three passes.

## Hint 3

Before the loop the array is 2, 8, 6, 8. In the first pass, `a[1]` becomes 8 - 2. For question 5: `new int[3]` fills the array with a starting value. Which one makes sense for numbers?

## Solution

1. `8`
2. `6`
3. `0`
4. `8`
5. `0`

The array goes 2 8 6 8, then 2 6 6 8, then 2 6 0 8, and stays 2 6 0 8.

## Why it works

Each pass writes a box that the next pass reads, so changes carry forward. An `int` array made with `new` starts full of zeros. Python has no direct match: you would write `[0] * 3`.
