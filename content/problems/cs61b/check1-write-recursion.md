---
id: check1-write-recursion
title: "Checkpoint: write two recursive methods"
area: cs61b
type: write
topic: recursion
pattern: base case and smaller problem
difficulty: 2
minutes: 17
day: 7
runner: java
javaFile: check1/RecursionCheck.java
javaTest: check1/RecursionCheckTest.java
compareWith:
  id: recursion-tools
  because: the answer for a smaller input is all you need to finish this one
---
## Prompt

Write both methods on paper with no loops, then type them into `check1/RecursionCheck.java` and run the tests.

- `stepsToZero(6)` is 4. Even numbers are halved and odd numbers drop by 1: 6, 3, 2, 1, 0.
- `alternatingSum` of 7 -> 2 -> 5 -> null is 7 - 2 + 5 = 10. The empty list gives 0.

## Starter

```java
package check1;

/** Checkpoint 1: recursion. No loops. */
public class RecursionCheck {

    /**
     * Counts the steps to get from n down to 0. Each step halves an even number or subtracts 1 from an odd one.
     * From 6 the steps are 6, 3, 2, 1, 0, so the answer is 4. n is never negative.
     */
    public static int stepsToZero(int n) {
        throw new UnsupportedOperationException("TODO: stepsToZero");
    }

    /**
     * Returns first - second + third - fourth, and so on.
     * For 7 -> 2 -> 5 -> null the answer is 10. Returns 0 for the empty list (null).
     */
    public static int alternatingSum(IntList list) {
        throw new UnsupportedOperationException("TODO: alternatingSum");
    }
}
```

## Hint 1

`stepsToZero`: which input needs no steps at all? `alternatingSum`: what would the method return for just 2 -> 5 -> null?

## Hint 2

Each step in `stepsToZero` counts as 1, plus however many steps the next number needs. For `alternatingSum`, compare 7 - 2 + 5 with the alternating sum of the rest, 2 - 5. How do you get the first from 7 and the second?

## Hint 3

7 - 2 + 5 is the same as 7 - (2 - 5). For the other method:

```java
if (n % 2 == 0) {
    return 1 + stepsToZero(n / 2);
}
```

What is the odd case, and which case has to come before both?

## Solution

```java
package check1;

/** Checkpoint 1: recursion. No loops. */
public class RecursionCheck {

    /**
     * Counts the steps to get from n down to 0. Each step halves an even number or subtracts 1 from an odd one.
     * From 6 the steps are 6, 3, 2, 1, 0, so the answer is 4. n is never negative.
     */
    public static int stepsToZero(int n) {
        if (n == 0) {
            return 0;
        }
        if (n % 2 == 0) {
            return 1 + stepsToZero(n / 2);
        }
        return 1 + stepsToZero(n - 1);
    }

    /**
     * Returns first - second + third - fourth, and so on.
     * For 7 -> 2 -> 5 -> null the answer is 10. Returns 0 for the empty list (null).
     */
    public static int alternatingSum(IntList list) {
        if (list == null) {
            return 0;
        }
        return list.first - alternatingSum(list.rest);
    }
}
```

## Why it works

0 is even and 0 / 2 is 0, so without the base case first, `stepsToZero(0)` would call itself forever. In `alternatingSum`, subtracting the whole answer for the rest flips every sign in it. That is exactly what moving one place along the list should do. No extra variable for "plus or minus" is needed.

Both this and `recursion-tools` are recursive because the answer for a smaller input is all you need to finish this one.
