---
id: first-methods
title: Three first methods
area: cs61b
type: write
topic: java basics
pattern: loop and accumulate
difficulty: 1
minutes: 25
day: 1
runner: java
javaFile: day01/FirstMethods.java
javaTest: day01/FirstMethodsTest.java
---
## Prompt

Write three methods in `day01/FirstMethods.java`.

- `larger(a, b)` returns the larger number.
- `sumTo(n)` returns 1 + 2 + ... + n, or 0 when `n` is 0 or negative.
- `countChar(s, c)` returns how many times the character `c` appears in `s`.

Use a loop for the last two. Don't look for a built-in method that does the job.

## Starter

```java
package day01;

/** Day 1: your first Java methods. Replace each throw with your own code. */
public class FirstMethods {

    /** Returns the larger of a and b. If they are equal, returns either one. */
    public static int larger(int a, int b) {
        throw new UnsupportedOperationException("TODO: larger");
    }

    /** Returns 1 + 2 + ... + n. Returns 0 when n is 0 or negative. */
    public static int sumTo(int n) {
        throw new UnsupportedOperationException("TODO: sumTo");
    }

    /** Returns how many times c appears in s. */
    public static int countChar(String s, char c) {
        throw new UnsupportedOperationException("TODO: countChar");
    }
}
```

## Hint 1

Write `sumTo` in Python first. Which variable starts at 0 and grows? Which one counts up?

## Hint 2

`sumTo` and `countChar` have the same shape: start a result at 0, visit each item once, update the result, return it after the loop. For a string, the items are the positions from 0 up to `s.length() - 1`, and `s.charAt(i)` gives the character at position `i`.

## Hint 3

The loop header for `sumTo` is below. The one for `countChar` starts at 0 and stops before `s.length()`.

```java
for (int i = 1; i <= n; i += 1) {
    // add i to your total
}
```

## Solution

```java
package day01;

public class FirstMethods {

    public static int larger(int a, int b) {
        if (a > b) {
            return a;
        }
        return b;
    }

    public static int sumTo(int n) {
        int total = 0;
        for (int i = 1; i <= n; i += 1) {
            total += i;
        }
        return total;
    }

    public static int countChar(String s, char c) {
        int count = 0;
        for (int i = 0; i < s.length(); i += 1) {
            if (s.charAt(i) == c) {
                count += 1;
            }
        }
        return count;
    }
}
```

## Why it works

When `n` is 0 or negative, the condition `i <= n` is false right away, so the loop never runs and `total` stays 0. The empty string works the same way in `countChar`. You don't need a special case for either one.

`char` values can be compared with `==`. Strings can't, which you will see on Day 5.
