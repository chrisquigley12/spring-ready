---
id: fill-loop-headers
title: Three loop headers
area: cs61b
type: fill
topic: java basics
pattern: loop headers
difficulty: 1
minutes: 8
day: 2
runner: none
answers:
  - ["n"]
  - ["i >= 1", "i > 0", "1 <= i", "0 < i", "i != 0"]
  - ["i -= 1", "i--", "i = i - 1", "--i", "i += -1"]
  - ["i < limit", "limit > i", "i <= limit - 1"]
  - ["i += 3", "i = i + 3", "i = 3 + i"]
  - ["n > 0", "n >= 1", "n != 0", "0 < n", "1 <= n", "0 != n"]
  - ["steps += 1", "steps++", "steps = steps + 1", "++steps", "steps = 1 + steps"]
---
## Prompt

Fill in the blanks. Each method shows what it should return. `n` is never negative.

## Starter

```java
/** countdown(3) returns "3 2 1 " and countdown(0) returns "". */
public static String countdown(int n) {
    String result = "";
    for (int i = __1__; __2__; __3__) {
        result += i + " ";
    }
    return result;
}

/** Adds 0, 3, 6, ... stopping before limit. sumOfThrees(9) returns 0 + 3 + 6 = 9. */
public static int sumOfThrees(int limit) {
    int total = 0;
    for (int i = 0; __4__; __5__) {
        total += i;
    }
    return total;
}

/** How many times can n be halved before it is 0? 10, 5, 2, 1, 0: halvings(10) returns 4. */
public static int halvings(int n) {
    int steps = 0;
    while (__6__) {
        n = n / 2;
        __7__;
    }
    return steps;
}
```

## Hint 1

For each loop, write the values the loop variable should take. Which is first? Which is last? What is the first value that should **not** get in?

## Hint 2

The middle part of a `for` header says when to keep going, not when to stop. `countdown` keeps going while there is still a number of 1 or more to write.

## Hint 3

In Python, `countdown` would use `range(n, 0, -1)` and `sumOfThrees` would use `range(0, limit, 3)`. The three arguments of `range` match the three parts of the header.

## Solution

```java
public static String countdown(int n) {
    String result = "";
    for (int i = n; i >= 1; i -= 1) {
        result += i + " ";
    }
    return result;
}

public static int sumOfThrees(int limit) {
    int total = 0;
    for (int i = 0; i < limit; i += 3) {
        total += i;
    }
    return total;
}

public static int halvings(int n) {
    int steps = 0;
    while (n > 0) {
        n = n / 2;
        steps += 1;
    }
    return steps;
}
```

## Why it works

A `for` header is a `while` loop with its three moving parts on one line: start, keep going, step. Use `for` when you know the values in advance. `halvings` uses `while` because the number of passes depends on what happens to `n`. It ends because int division takes 1 to 0.
