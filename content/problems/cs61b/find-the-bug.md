---
id: find-the-bug
title: Three methods, three bugs
area: cs61b
type: write
topic: debugging
pattern: reproduce, locate, fix
difficulty: 2
minutes: 20
day: 8
runner: java
javaFile: day08/FindTheBug.java
javaTest: day08/FindTheBugTest.java
---
## Prompt

The code in `day08/FindTheBug.java` compiles, but every method has exactly one bug. For each one:

1. Run the tests and read the failing message.
2. Set a breakpoint in the method and debug that one test. Predict each value before you step.
3. Say what is wrong in one sentence. Then make the smallest change that fixes it.

Don't rewrite a method from scratch. Each fix is one line, or a small change to the loop.

## Starter

```java
package day08;

import java.util.List;

/** Day 8: each method has exactly one bug. Find it with a test and the debugger, then make the smallest fix. */
public class FindTheBug {

    /** Returns the average of nums. For {1, 2} the average is 1.5. nums has at least one value. */
    public static double average(int[] nums) {
        int total = 0;
        for (int x : nums) {
            total += x;
        }
        return total / nums.length;
    }

    /** Returns the position of the smallest value. The first one wins a tie. nums has at least one value. */
    public static int indexOfSmallest(int[] nums) {
        int best = 0;
        for (int i = 1; i < nums.length; i += 1) {
            if (nums[i] < best) {
                best = i;
            }
        }
        return best;
    }

    /** Removes every negative number from list, in place. */
    public static void removeNegatives(List<Integer> list) {
        for (int i = 0; i < list.size(); i += 1) {
            if (list.get(i) < 0) {
                list.remove(i);
            }
        }
    }
}
```

## Hint 1

`average`: what are the types on each side of `/`? `indexOfSmallest`: is `best` a value or a position? `removeNegatives`: after you remove the item at position 1, what is at position 1 now?

## Hint 2

`average` drops the fraction before it is turned into a `double`. `indexOfSmallest` compares a value with a position. `removeNegatives` moves on after a removal, so it skips the item that slid into the gap. That only matters when two negatives sit next to each other.

## Hint 3

In `removeNegatives`, move forward only when nothing was removed:

```java
int i = 0;
while (i < list.size()) {
    // if you remove, leave i alone. Otherwise, move on.
}
```

## Solution

```java
package day08;

import java.util.List;

/** Day 8: each method has exactly one bug. Find it with a test and the debugger, then make the smallest fix. */
public class FindTheBug {

    /** Returns the average of nums. For {1, 2} the average is 1.5. nums has at least one value. */
    public static double average(int[] nums) {
        int total = 0;
        for (int x : nums) {
            total += x;
        }
        return (double) total / nums.length;
    }

    /** Returns the position of the smallest value. The first one wins a tie. nums has at least one value. */
    public static int indexOfSmallest(int[] nums) {
        int best = 0;
        for (int i = 1; i < nums.length; i += 1) {
            if (nums[i] < nums[best]) {
                best = i;
            }
        }
        return best;
    }

    /** Removes every negative number from list, in place. */
    public static void removeNegatives(List<Integer> list) {
        int i = 0;
        while (i < list.size()) {
            if (list.get(i) < 0) {
                list.remove(i);
            } else {
                i += 1;
            }
        }
    }
}
```

## Why it works

All three bugs pass some tests, and that is how real bugs get through. `average` works when the division comes out even. `removeNegatives` works until two negatives are neighbors. The failing input tells you which case to step through.

The cast in `(double) total / nums.length` applies to `total` before the division. `(double) (total / nums.length)` would be too late.
