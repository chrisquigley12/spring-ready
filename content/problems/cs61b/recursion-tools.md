---
id: recursion-tools
title: Recursion on numbers, arrays and strings
area: cs61b
type: write
topic: recursion
pattern: base case and smaller problem
difficulty: 2
minutes: 20
day: 6
runner: java
javaFile: day06/RecursionTools.java
javaTest: day06/RecursionToolsTest.java
compareWith:
  id: fill-intlist-size
  because: one item is handled here and the same method handles whatever is left
---
## Prompt

Write three methods in `day06/RecursionTools.java` with recursion and no loops.

- `repeat("ab", 3)` is `"ababab"`.
- `sumFrom(nums, start)` adds the values from position `start` to the end. It returns 0 when `start` is `nums.length`.
- `isPalindrome("level")` is `true`. You may add a private helper with more parameters.

## Starter

```java
package day06;

/** Day 6: use recursion for all three. No loops. */
public class RecursionTools {

    /** Returns s repeated n times. repeat("ab", 3) is "ababab", and repeat("ab", 0) is "". n is never negative. */
    public static String repeat(String s, int n) {
        throw new UnsupportedOperationException("TODO: repeat");
    }

    /**
     * Returns nums[start] + nums[start + 1] + ... up to the last value.
     * Returns 0 when start is nums.length.
     */
    public static int sumFrom(int[] nums, int start) {
        throw new UnsupportedOperationException("TODO: sumFrom");
    }

    /** Returns true if s reads the same forward and backward. The empty string does. */
    public static boolean isPalindrome(String s) {
        throw new UnsupportedOperationException("TODO: isPalindrome");
    }

    // You may add a private helper method here.
}
```

## Hint 1

For each method, what is the smallest input, and what is the answer for it? Write that `if` first.

## Hint 2

Suppose the method already works on a smaller input. How do you get from that answer to yours? For `sumFrom`, the smaller input is the same array with a larger `start`. For `isPalindrome`, a helper can carry two positions, one from each end.

## Hint 3

```java
private static boolean isPalindrome(String s, int left, int right) {
    if (left >= right) {
        return true;
    }
    // compare the two ends, then ask about the part between them
}
```

The public method makes one call to the helper with the starting positions.

## Solution

```java
package day06;

/** Day 6: use recursion for all three. No loops. */
public class RecursionTools {

    /** Returns s repeated n times. repeat("ab", 3) is "ababab", and repeat("ab", 0) is "". n is never negative. */
    public static String repeat(String s, int n) {
        if (n == 0) {
            return "";
        }
        return s + repeat(s, n - 1);
    }

    /**
     * Returns nums[start] + nums[start + 1] + ... up to the last value.
     * Returns 0 when start is nums.length.
     */
    public static int sumFrom(int[] nums, int start) {
        if (start == nums.length) {
            return 0;
        }
        return nums[start] + sumFrom(nums, start + 1);
    }

    /** Returns true if s reads the same forward and backward. The empty string does. */
    public static boolean isPalindrome(String s) {
        return isPalindrome(s, 0, s.length() - 1);
    }

    /** Returns true if the part of s from position left through position right is a palindrome. */
    private static boolean isPalindrome(String s, int left, int right) {
        if (left >= right) {
            return true;
        }
        if (s.charAt(left) != s.charAt(right)) {
            return false;
        }
        return isPalindrome(s, left + 1, right - 1);
    }
}
```

## Why it works

Each call handles one piece and passes on a smaller problem: `n - 1`, `start + 1`, or a shorter stretch of the string. The input always moves toward the base case, so the calls end. Two methods can share the name `isPalindrome` because their parameters differ. Java picks by the arguments.

Both this and `fill-intlist-size` are recursive in the same way because one item is handled here and the same method handles whatever is left.
