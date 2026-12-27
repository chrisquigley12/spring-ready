---
id: aliasing-tools
title: New array or same array?
area: cs61b
type: write
topic: references
pattern: copy vs. change in place
difficulty: 2
minutes: 25
day: 5
runner: java
javaFile: day05/AliasingTools.java
javaTest: day05/AliasingToolsTest.java
compareWith:
  id: trace-swap
  because: a caller only sees changes made through its own arrow
---
## Prompt

Write four methods in `day05/AliasingTools.java`. For each one, decide first: does it need `new`?

- `copy(nums)`: a separate array with the same values. Write the loop yourself.
- `withAppended(nums, x)`: a new array with `x` added at the end.
- `capInPlace(nums, max)`: changes `nums` so nothing is above `max`.
- `sameContents(a, b)`: `true` if the values match, even in different arrays. Either one may be `null`.

## Starter

```java
package day05;

/** Day 5: some of these return a new array and some change the one they are given. Read each comment carefully. */
public class AliasingTools {

    /** Returns a new array with the same values as nums. Changing one must not change the other. */
    public static int[] copy(int[] nums) {
        throw new UnsupportedOperationException("TODO: copy");
    }

    /** Returns a new array with all of nums followed by x. Does not change nums. */
    public static int[] withAppended(int[] nums, int x) {
        throw new UnsupportedOperationException("TODO: withAppended");
    }

    /** Changes nums so that every value above max becomes max. Returns nothing. */
    public static void capInPlace(int[] nums, int max) {
        throw new UnsupportedOperationException("TODO: capInPlace");
    }

    /**
     * Returns true if a and b hold the same values in the same order, even if they are different arrays.
     * Either one may be null. Two nulls count as the same. A null and an array do not.
     */
    public static boolean sameContents(int[] a, int[] b) {
        throw new UnsupportedOperationException("TODO: sameContents");
    }
}
```

## Hint 1

If `copy` were just `return nums;`, which test would fail? Draw the arrows.

## Hint 2

An array can't grow, so `withAppended` makes one that is one longer and copies the old values over. For `sameContents`, go in this order: nulls, lengths, then values one by one. Return `false` at the first difference and `true` only after the loop.

## Hint 3

If at least one of `a` and `b` is `null`, they are the same only when both are. This is a rare good use of `==` on arrays:

```java
if (a == null || b == null) {
    return a == b;
}
```

## Solution

```java
package day05;

/** Day 5: some of these return a new array and some change the one they are given. Read each comment carefully. */
public class AliasingTools {

    /** Returns a new array with the same values as nums. Changing one must not change the other. */
    public static int[] copy(int[] nums) {
        int[] result = new int[nums.length];
        for (int i = 0; i < nums.length; i += 1) {
            result[i] = nums[i];
        }
        return result;
    }

    /** Returns a new array with all of nums followed by x. Does not change nums. */
    public static int[] withAppended(int[] nums, int x) {
        int[] result = new int[nums.length + 1];
        for (int i = 0; i < nums.length; i += 1) {
            result[i] = nums[i];
        }
        result[nums.length] = x;
        return result;
    }

    /** Changes nums so that every value above max becomes max. Returns nothing. */
    public static void capInPlace(int[] nums, int max) {
        for (int i = 0; i < nums.length; i += 1) {
            if (nums[i] > max) {
                nums[i] = max;
            }
        }
    }

    /**
     * Returns true if a and b hold the same values in the same order, even if they are different arrays.
     * Either one may be null. Two nulls count as the same. A null and an array do not.
     */
    public static boolean sameContents(int[] a, int[] b) {
        if (a == null || b == null) {
            return a == b;
        }
        if (a.length != b.length) {
            return false;
        }
        for (int i = 0; i < a.length; i += 1) {
            if (a[i] != b[i]) {
                return false;
            }
        }
        return true;
    }
}
```

## Why it works

`new` is the only thing that makes another array. `copy` and `withAppended` use it, so the caller's array is safe. `capInPlace` writes through the arrow it was given, so every variable that points to that array sees the change. Checking lengths before values stops the loop from running off the end of the shorter array.

Both this and `trace-swap` are about who shares an array because a caller only sees changes made through its own arrow.
