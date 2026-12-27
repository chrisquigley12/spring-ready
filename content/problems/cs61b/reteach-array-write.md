---
id: reteach-array-write
title: "Second look: arrays and what methods change"
area: cs61b
type: write
topic: arrays
pattern: copy vs. change in place
difficulty: 1
minutes: 20
day: 8
runner: java
javaFile: reteach08/ArrayAgain.java
javaTest: reteach08/ArrayAgainTest.java
compareWith:
  id: aliasing-tools
  because: the word new decides whether the caller's array changes
---
## Prompt

Write four short methods in `reteach08/ArrayAgain.java`. Do them in order and run the tests after each one.

1. `addToAll(nums, amount)`: changes `nums`.
2. `plusAmount(nums, amount)`: the same arithmetic, but in a new array.
3. `swapEnds(nums)`: swaps the first and last values in place.
4. `lastIndexOf(nums, x)`: the last position of `x`, or -1.

## Starter

```java
package reteach08;

/** Day 8, second look: arrays and what a method can change. Each step is a little harder than the last. */
public class ArrayAgain {

    /** Changes nums by adding amount to every value. Returns nothing. */
    public static void addToAll(int[] nums, int amount) {
        throw new UnsupportedOperationException("TODO: addToAll");
    }

    /** Returns a new array with amount added to every value. Does not change nums. */
    public static int[] plusAmount(int[] nums, int amount) {
        throw new UnsupportedOperationException("TODO: plusAmount");
    }

    /** Swaps the first and last values of nums, in place. Does nothing if nums is empty. */
    public static void swapEnds(int[] nums) {
        throw new UnsupportedOperationException("TODO: swapEnds");
    }

    /** Returns the last position of x in nums, or -1 if x isn't there. */
    public static int lastIndexOf(int[] nums, int x) {
        throw new UnsupportedOperationException("TODO: lastIndexOf");
    }
}
```

## Hint 1

The first two do the same arithmetic. What is different about where the answer is written?

## Hint 2

`addToAll` stores into `nums[i]`. `plusAmount` makes an array of the same length and stores into that. `swapEnds` needs a third variable and a check for the empty array. `lastIndexOf` is easiest if the loop runs backward from `nums.length - 1`.

## Hint 3

```java
for (int i = nums.length - 1; i >= 0; i -= 1) {
    // the first match you meet here is the last one in the array
}
```

A `for (int x : nums)` loop can't do `addToAll`. Changing `x` changes only a copy.

## Solution

```java
package reteach08;

/** Day 8, second look: arrays and what a method can change. Each step is a little harder than the last. */
public class ArrayAgain {

    /** Changes nums by adding amount to every value. Returns nothing. */
    public static void addToAll(int[] nums, int amount) {
        for (int i = 0; i < nums.length; i += 1) {
            nums[i] += amount;
        }
    }

    /** Returns a new array with amount added to every value. Does not change nums. */
    public static int[] plusAmount(int[] nums, int amount) {
        int[] result = new int[nums.length];
        for (int i = 0; i < nums.length; i += 1) {
            result[i] = nums[i] + amount;
        }
        return result;
    }

    /** Swaps the first and last values of nums, in place. Does nothing if nums is empty. */
    public static void swapEnds(int[] nums) {
        if (nums.length == 0) {
            return;
        }
        int saved = nums[0];
        nums[0] = nums[nums.length - 1];
        nums[nums.length - 1] = saved;
    }

    /** Returns the last position of x in nums, or -1 if x isn't there. */
    public static int lastIndexOf(int[] nums, int x) {
        for (int i = nums.length - 1; i >= 0; i -= 1) {
            if (nums[i] == x) {
                return i;
            }
        }
        return -1;
    }
}
```

## Why it works

If a method writes to `nums[i]`, the caller sees it. If it writes to an array it made, the caller sees it only through the return value. The empty array needs its own check in `swapEnds` because `nums[0]` doesn't exist. In `lastIndexOf`, an empty array starts `i` at -1 and the loop never runs.

Both this and `aliasing-tools` turn on one choice because the word new decides whether the caller's array changes.
