---
id: digit-tools
title: Take a number apart
area: cs61b
type: write
topic: java basics
pattern: peel off the last digit
difficulty: 2
minutes: 25
day: 2
runner: java
javaFile: day02/DigitTools.java
javaTest: day02/DigitToolsTest.java
compareWith:
  id: first-methods
  because: a result starts at a known value and one line in the loop updates it
---
## Prompt

Write four methods in `day02/DigitTools.java`. Use `/`, `%` and a `while` loop, not strings.

- `digitSum(407)` is 11.
- `largestDigit(2861)` is 8.
- `countDigit(1511, 1)` is 3.
- `isClimbing(1359)` is `true`, because each digit is larger than the one to its left. `isClimbing(1335)` is `false`.

Ignore a minus sign. Decide what 0 should do in each method before you run the tests.

## Starter

```java
package day02;

/** Day 2: take a number apart one digit at a time. A minus sign is never counted as a digit. */
public class DigitTools {

    /** Returns the sum of the digits of n. digitSum(407) is 11, and digitSum(-23) is 5. */
    public static int digitSum(int n) {
        throw new UnsupportedOperationException("TODO: digitSum");
    }

    /** Returns the largest digit of n. largestDigit(2861) is 8, and largestDigit(0) is 0. */
    public static int largestDigit(int n) {
        throw new UnsupportedOperationException("TODO: largestDigit");
    }

    /** Returns how many times digit appears in n. countDigit(1511, 1) is 3, and countDigit(0, 0) is 1. */
    public static int countDigit(int n, int digit) {
        throw new UnsupportedOperationException("TODO: countDigit");
    }

    /**
     * Returns true if every digit of n is larger than the digit to its left.
     * isClimbing(1359) is true. isClimbing(1335) is false. Any one-digit number is climbing.
     */
    public static boolean isClimbing(int n) {
        throw new UnsupportedOperationException("TODO: isClimbing");
    }
}
```

## Hint 1

What is `407 % 10`? What is `407 / 10`? If you do both again and again, when should you stop?

## Hint 2

All four share a loop: while there are digits left, take the last one with `% 10`, use it, then drop it with `/ 10`. `Math.abs(n)` removes a minus sign. For `countDigit`, 0 is special: the loop never runs, but the number 0 does contain one digit. For `isClimbing`, you meet the digits from right to left, so each new one must be smaller than the one you just saw.

## Hint 3

```java
int left = Math.abs(n);
while (left > 0) {
    int digit = left % 10;
    // use digit here
    left = left / 10;
}
```

For `isClimbing`, keep a variable with the digit you saw on the previous pass. What starting value lets any first digit through?

## Solution

```java
package day02;

/** Day 2: take a number apart one digit at a time. A minus sign is never counted as a digit. */
public class DigitTools {

    /** Returns the sum of the digits of n. digitSum(407) is 11, and digitSum(-23) is 5. */
    public static int digitSum(int n) {
        int left = Math.abs(n);
        int total = 0;
        while (left > 0) {
            total += left % 10;
            left = left / 10;
        }
        return total;
    }

    /** Returns the largest digit of n. largestDigit(2861) is 8, and largestDigit(0) is 0. */
    public static int largestDigit(int n) {
        int left = Math.abs(n);
        int best = 0;
        while (left > 0) {
            int digit = left % 10;
            if (digit > best) {
                best = digit;
            }
            left = left / 10;
        }
        return best;
    }

    /** Returns how many times digit appears in n. countDigit(1511, 1) is 3, and countDigit(0, 0) is 1. */
    public static int countDigit(int n, int digit) {
        int left = Math.abs(n);
        if (left == 0 && digit == 0) {
            return 1;
        }
        int count = 0;
        while (left > 0) {
            if (left % 10 == digit) {
                count += 1;
            }
            left = left / 10;
        }
        return count;
    }

    /**
     * Returns true if every digit of n is larger than the digit to its left.
     * isClimbing(1359) is true. isClimbing(1335) is false. Any one-digit number is climbing.
     */
    public static boolean isClimbing(int n) {
        int left = Math.abs(n);
        int digitToTheRight = 10;
        while (left > 0) {
            int digit = left % 10;
            if (digit >= digitToTheRight) {
                return false;
            }
            digitToTheRight = digit;
            left = left / 10;
        }
        return true;
    }
}
```

## Why it works

`% 10` reads the last digit and `/ 10` removes it, so each pass makes the number one digit shorter and the loop must end. Int division dropping the fraction is what makes this work. `isClimbing` can return `false` as soon as it finds one bad pair, but it can only return `true` after checking them all.

Both this and `first-methods` are loop-and-accumulate because a result starts at a known value and one line in the loop updates it.
