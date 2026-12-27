---
id: fill-array-max
title: Find the largest value
area: cs61b
type: fill
topic: arrays
pattern: best so far
difficulty: 1
minutes: 8
day: 3
runner: none
answers:
  - ["nums[0]"]
  - ["i < nums.length", "nums.length > i", "i <= nums.length - 1", "i != nums.length"]
  - ["i++", "i += 1", "i = i + 1", "++i"]
  - ["nums[i]"]
---
## Prompt

Fill in the blanks so that `max` returns the largest value in a non-empty array.

## Starter

```java
public static int max(int[] nums) {
    int best = __1__;
    for (int i = 1; __2__; __3__) {
        if (nums[i] > best) {
            best = __4__;
        }
    }
    return best;
}
```

## Hint 1

The loop starts at 1, not 0. What must already be true about index 0 for that to be safe?

## Hint 2

`best` always holds the largest value seen so far. Before the loop you have seen exactly one value. Arrays use `.length` with no parentheses.

## Hint 3

```java
int best = nums[0];
```

The loop has to visit the last index, which is `nums.length - 1`, and stop there.

## Solution

```java
public static int max(int[] nums) {
    int best = nums[0];
    for (int i = 1; i < nums.length; i++) {
        if (nums[i] > best) {
            best = nums[i];
        }
    }
    return best;
}
```

## Why it works

After each pass, `best` is the largest value in positions 0 through `i`. Starting `best` at 0 looks fine but breaks when every number is negative: the answer would be 0, which isn't in the array.
