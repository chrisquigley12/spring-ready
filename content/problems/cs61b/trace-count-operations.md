---
id: trace-count-operations
title: Count the steps
area: cs61b
type: trace
topic: asymptotics
pattern: exact counting
difficulty: 1
minutes: 8
day: 20
runner: none
answers:
  - ["10"]
  - ["55"]
  - ["4", "four"]
  - ["5", "five"]
  - ["1", "one"]
  - ["8", "eight"]
links: [61b-textbook-ch12]
---
## Prompt

Count exactly. Each method returns the number of times its innermost step ran.

```java
static int triangle(int N) {
    int steps = 0;
    for (int i = 0; i < N; i += 1) {
        for (int j = 0; j <= i; j += 1) {
            steps += 1;
        }
    }
    return steps;
}

static int doubling(int N) {
    int steps = 0;
    for (int i = 1; i < N; i *= 2) {
        steps += 1;
    }
    return steps;
}

static int comparisons(int[] a, int x) {
    int steps = 0;
    for (int item : a) {
        steps += 1;
        if (item == x) {
            return steps;
        }
    }
    return steps;
}
```

1. What is `triangle(4)`?
2. What is `triangle(10)`?
3. What is `doubling(16)`?
4. What is `doubling(17)`?
5. For arrays of length 8, what is the **smallest** value `comparisons` can return?
6. For arrays of length 8, what is the **largest**?

## Hint 1

For each method, list the values that `i` takes. How much work happens for each one?

## Hint 2

In `triangle`, row `i` does `i + 1` steps, so you are adding 1, 2, 3 and so on. In `doubling`, write out 1, 2, 4, ... and stop at the first value that isn't less than N.

## Hint 3

`triangle(4)` is 1 + 2 + 3 + 4. For 10 there is a shortcut: pair the first and last numbers.

## Solution

1. `10`
2. `55`, which is 10 × 11 / 2.
3. `4`: 1, 2, 4 and 8.
4. `5`: 16 is less than 17, so it counts too.
5. `1`: `x` is the first item.
6. `8`: `x` is last or missing.

## Why it works

`triangle` grows like N²: 10 is 2.5 times 4, and 55 is about 5.5 times 10. `doubling` hardly grows at all, because each step covers as much ground as all the steps before it. Adding one item only matters when N passes a power of 2.

`comparisons` has no single answer for length 8. That is why you have to say best case or worst case.
