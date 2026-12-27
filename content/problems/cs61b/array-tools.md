---
id: array-tools
title: Four array patterns
area: cs61b
type: write
topic: arrays
pattern: count, search, build, two ends
difficulty: 2
minutes: 25
day: 3
runner: java
javaFile: day03/ArrayTools.java
javaTest: day03/ArrayToolsTest.java
compareWith:
  id: fill-array-max
  because: one pass over the array keeps a variable that is true for everything seen so far
---
## Prompt

Write four methods in `day03/ArrayTools.java`. Each one uses a different pattern you will see all term.

- `countAbove(nums, limit)`: how many values are greater than `limit`.
- `indexOf(nums, x)`: the first position of `x`, or -1.
- `runningTotals(nums)`: a **new** array. {3, 1, 4} gives {3, 4, 8}.
- `reverseInPlace(nums)`: changes `nums` itself and returns nothing.

## Starter

```java
package day03;

/** Day 3: four array patterns. The first three must not change the array they are given. */
public class ArrayTools {

    /** Returns how many values in nums are greater than limit. */
    public static int countAbove(int[] nums, int limit) {
        throw new UnsupportedOperationException("TODO: countAbove");
    }

    /** Returns the first position of x in nums, or -1 if x isn't there. */
    public static int indexOf(int[] nums, int x) {
        throw new UnsupportedOperationException("TODO: indexOf");
    }

    /**
     * Returns a new array where position i holds nums[0] + ... + nums[i].
     * runningTotals of {3, 1, 4} is {3, 4, 8}.
     */
    public static int[] runningTotals(int[] nums) {
        throw new UnsupportedOperationException("TODO: runningTotals");
    }

    /** Reverses nums in place. Changes the array it is given and returns nothing. */
    public static void reverseInPlace(int[] nums) {
        throw new UnsupportedOperationException("TODO: reverseInPlace");
    }
}
```

## Hint 1

Which methods need the position of each value, and which only need the value? Which ones need `new`?

## Hint 2

`indexOf` can return in the middle of the loop, but it can only say -1 after the loop. `runningTotals` needs an array the same length as `nums` and a variable for the total so far. For `reverseInPlace`, swap the two ends and move both indexes inward until they meet.

## Hint 3

A swap needs a third variable, because the first assignment erases a value:

```java
int saved = nums[left];
nums[left] = nums[right];
// what goes into nums[right]?
```

## Solution

```java
package day03;

/** Day 3: four array patterns. The first three must not change the array they are given. */
public class ArrayTools {

    /** Returns how many values in nums are greater than limit. */
    public static int countAbove(int[] nums, int limit) {
        int count = 0;
        for (int x : nums) {
            if (x > limit) {
                count += 1;
            }
        }
        return count;
    }

    /** Returns the first position of x in nums, or -1 if x isn't there. */
    public static int indexOf(int[] nums, int x) {
        for (int i = 0; i < nums.length; i += 1) {
            if (nums[i] == x) {
                return i;
            }
        }
        return -1;
    }

    /**
     * Returns a new array where position i holds nums[0] + ... + nums[i].
     * runningTotals of {3, 1, 4} is {3, 4, 8}.
     */
    public static int[] runningTotals(int[] nums) {
        int[] totals = new int[nums.length];
        int soFar = 0;
        for (int i = 0; i < nums.length; i += 1) {
            soFar += nums[i];
            totals[i] = soFar;
        }
        return totals;
    }

    /** Reverses nums in place. Changes the array it is given and returns nothing. */
    public static void reverseInPlace(int[] nums) {
        int left = 0;
        int right = nums.length - 1;
        while (left < right) {
            int saved = nums[left];
            nums[left] = nums[right];
            nums[right] = saved;
            left += 1;
            right -= 1;
        }
    }
}
```

## Why it works

`runningTotals` allocates its own array, so the caller's stays as it was. `reverseInPlace` writes through the array it was handed, so the caller sees the change with nothing returned. `left < right` stops the swapping when the ends meet or cross. That handles empty and one-item arrays too.

Both this and `fill-array-max` are single-pass because one pass over the array keeps a variable that is true for everything seen so far.
