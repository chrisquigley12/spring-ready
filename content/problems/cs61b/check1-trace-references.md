---
id: check1-trace-references
title: "Checkpoint: follow the arrows"
area: cs61b
type: trace
topic: references
pattern: pass by value
difficulty: 2
minutes: 8
day: 7
runner: none
answers:
  - ["7"]
  - ["2"]
  - ["8"]
  - ["2"]
  - ["false", "no"]
---
## Prompt

Work on paper, without running anything.

```java
public static void change(int[] nums, int n) {
    nums[0] = n;
    n = 100;
    nums = new int[] {0, 0};
}
```

```java
int[] x = {5, 6};
int[] y = x;
x = new int[] {7, 8};
y[1] = x[0];
int k = 2;
change(x, k);
```

At the end, what is

1. `y[1]`
2. `x[0]`
3. `x[1]`
4. `k`
5. `x == y`

## Hint 1

How many arrays does this code create in total, including inside `change`? Which variables point to each one at the end?

## Hint 2

After the third line, `x` points to a new array and `y` still points to the old one. Inside `change`, `nums` starts with a copy of `x`'s arrow.

## Hint 3

Only the first line of `change` follows an arrow that the caller also has. The other two lines put something new in the method's own boxes.

## Solution

1. `7`
2. `2`
3. `8`
4. `2`
5. `false`

## Why it works

Three arrays are made. `y` keeps the first, `x` the second, and the third is lost when `change` returns. `nums[0] = n` reaches `x`'s array. Reassigning `n` or `nums` changes only the parameters.
