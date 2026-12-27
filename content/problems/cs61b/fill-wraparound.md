---
id: fill-wraparound
title: Seats at a round table
area: cs61b
type: fill
topic: circular arrays
pattern: wrap with remainder
difficulty: 1
minutes: 8
day: 13
runner: none
answers:
  - ["(seat + 1) % n", "(1 + seat) % n", "Math.floorMod(seat + 1, n)"]
  - ["(seat - 1 + n) % n", "(seat + n - 1) % n", "(n + seat - 1) % n", "(seat + (n - 1)) % n", "Math.floorMod(seat - 1, n)"]
  - ["(to - from + n) % n", "(to + n - from) % n", "(n + to - from) % n", "(n - from + to) % n", "Math.floorMod(to - from, n)"]
  - ["(first + i) % names.length", "(i + first) % names.length", "Math.floorMod(first + i, names.length)"]
---
## Prompt

A round table has `n` seats numbered 0 to `n - 1` going clockwise. Seat 0 comes after seat `n - 1`. Fill in each blank with one expression. No `if` is allowed.

- `next` and `previous` return the neighbor on each side.
- `steps` returns how many seats you pass going clockwise from `from` to `to`. It is 0 when they are the same seat.
- `seatingOrder` lists everyone clockwise, beginning with the person in seat `first`.

## Starter

```java
public class RoundTable {
    public static int next(int seat, int n) {
        return __1__;
    }

    public static int previous(int seat, int n) {
        return __2__;
    }

    public static int steps(int from, int to, int n) {
        return __3__;
    }

    public static String seatingOrder(String[] names, int first) {
        String result = "";
        for (int i = 0; i < names.length; i += 1) {
            result += names[__4__] + " ";
        }
        return result;
    }
}
```

## Hint 1

What should `next(4, 5)` and `previous(0, 5)` return? What does plain `seat + 1` or `seat - 1` give there?

## Hint 2

Each answer is "do the arithmetic, then wrap". The remainder operator wraps numbers that are too big. For numbers that might be negative, add one full trip around the table before you wrap.

## Hint 3

```java
return (seat + 1) % n;
```

For `steps`, start from `to - from`. When is that negative?

## Solution

```java
public class RoundTable {
    public static int next(int seat, int n) {
        return (seat + 1) % n;
    }

    public static int previous(int seat, int n) {
        return (seat - 1 + n) % n;
    }

    public static int steps(int from, int to, int n) {
        return (to - from + n) % n;
    }

    public static String seatingOrder(String[] names, int first) {
        String result = "";
        for (int i = 0; i < names.length; i += 1) {
            result += names[(first + i) % names.length] + " ";
        }
        return result;
    }
}
```

## Why it works

Going once around a circle brings you back to the same seat, so adding `n` never changes which seat you mean. It only makes the number positive, which is what Java's `%` needs. When the number was already positive, the extra `n` is removed by the remainder.

`seatingOrder` is the loop that reads a circular array in list order: `i` counts how many people you have listed, and the expression turns that into a seat.
