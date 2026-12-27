---
id: check1-write-array
title: "Checkpoint: write two array methods"
area: cs61b
type: write
topic: arrays
pattern: neighbors, then count and copy
difficulty: 2
minutes: 15
day: 7
runner: java
javaFile: check1/ArrayCheck.java
javaTest: check1/ArrayCheckTest.java
compareWith:
  id: array-tools
  because: a single pass keeps one variable up to date, and results go into an array made with new
---
## Prompt

Write both methods on paper, then type them into `check1/ArrayCheck.java` exactly as you wrote them and run the tests.

- `largestStep({4, 9, 7})` is 5, the largest distance between two neighbors. With fewer than two values, return 0.
- `dropValue({3, 1, 3, 5}, 3)` is a new array `{1, 5}`.

Neither method may change `nums`.

## Starter

```java
package check1;

/** Checkpoint 1: arrays. Neither method may change nums. */
public class ArrayCheck {

    /**
     * Returns the largest distance between two values that sit next to each other.
     * For {4, 9, 7} the answer is 5. Returns 0 if there are fewer than two values.
     */
    public static int largestStep(int[] nums) {
        throw new UnsupportedOperationException("TODO: largestStep");
    }

    /** Returns a new array with every x left out and everything else in order. */
    public static int[] dropValue(int[] nums, int x) {
        throw new UnsupportedOperationException("TODO: dropValue");
    }
}
```

## Hint 1

`largestStep`: which index should the loop start at if each pass looks at a value and the one before it? `dropValue`: how long is the new array, and when do you know that?

## Hint 2

`Math.abs` gives a distance whichever way the step goes. For `dropValue`, make two passes. The first counts how many values stay. The second copies them.

## Hint 3

In the second pass, the position you read and the position you write aren't the same:

```java
int next = 0;
for (int value : nums) {
    // if this value stays, where does it go, and what happens to next?
}
```

## Solution

```java
package check1;

/** Checkpoint 1: arrays. Neither method may change nums. */
public class ArrayCheck {

    /**
     * Returns the largest distance between two values that sit next to each other.
     * For {4, 9, 7} the answer is 5. Returns 0 if there are fewer than two values.
     */
    public static int largestStep(int[] nums) {
        int best = 0;
        for (int i = 1; i < nums.length; i += 1) {
            int step = Math.abs(nums[i] - nums[i - 1]);
            if (step > best) {
                best = step;
            }
        }
        return best;
    }

    /** Returns a new array with every x left out and everything else in order. */
    public static int[] dropValue(int[] nums, int x) {
        int kept = 0;
        for (int value : nums) {
            if (value != x) {
                kept += 1;
            }
        }
        int[] result = new int[kept];
        int next = 0;
        for (int value : nums) {
            if (value != x) {
                result[next] = value;
                next += 1;
            }
        }
        return result;
    }
}
```

## Why it works

Starting at 1 means `nums[i - 1]` always exists, and arrays with 0 or 1 values skip the loop. An array's length is fixed when it is made, so `dropValue` has to count before it can allocate. `next` moves only when something is stored, so there are no gaps.

Both this and `array-tools` are one-pass array methods because a single pass keeps one variable up to date, and results go into an array made with new.
