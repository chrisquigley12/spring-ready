---
id: checked-arguments
title: Reject bad input
area: cs61b
type: write
topic: exceptions
pattern: check first
difficulty: 1
minutes: 15
day: 13
runner: java
javaFile: day13/CheckedTools.java
javaTest: day13/CheckedToolsTest.java
---
## Prompt

Write four small methods in `day13/CheckedTools.java`. Each one throws the right exception when its input makes no sense.

- `percent(part, whole)` returns `part` as a percentage of `whole`. `percent(1, 4)` is `25.0`. Throw `IllegalArgumentException` if `whole` is 0 or less.
- `initial(name)` returns the first character. Throw `IllegalArgumentException` if `name` is `null` or empty.
- `itemAt(nums, i)` returns `nums[i]`. If `i` is out of range, throw an `IndexOutOfBoundsException` whose message contains the bad index.
- `parseOr(s, fallback)` turns a string such as `"42"` into an `int`. If the string isn't a number, return `fallback`. Let `Integer.parseInt` do the work.

## Starter

```java
package day13;

/** Day 13: methods that check their input before they use it. */
public class CheckedTools {

    /** Returns part as a percentage of whole. Throws IllegalArgumentException if whole <= 0. */
    public static double percent(int part, int whole) {
        throw new UnsupportedOperationException("TODO: percent");
    }

    /** Returns the first character of name. Throws IllegalArgumentException if name is null or empty. */
    public static char initial(String name) {
        throw new UnsupportedOperationException("TODO: initial");
    }

    /** Returns nums[i]. Throws IndexOutOfBoundsException, with i in the message, if i is out of range. */
    public static int itemAt(int[] nums, int i) {
        throw new UnsupportedOperationException("TODO: itemAt");
    }

    /** Returns s as an int, or fallback if s is not a whole number. */
    public static int parseOr(String s, int fallback) {
        throw new UnsupportedOperationException("TODO: parseOr");
    }
}
```

## Hint 1

For each method, what is the first line that would go wrong or give nonsense if the input were bad? Your check goes before it.

## Hint 2

The first three have the same shape: an `if` that throws, then the normal answer. In `initial`, the order of the two tests matters. In `parseOr`, the exception is thrown *for* you, so you catch it. Watch out for integer division in `percent`.

## Hint 3

```java
try {
    return Integer.parseInt(s);
} catch (NumberFormatException e) {
    // what goes here?
}
```

Java's own array error is already an `IndexOutOfBoundsException`. Does its message contain the index? The exercise is to write the check yourself.

## Solution

```java
package day13;

/** Day 13: methods that check their input before they use it. */
public class CheckedTools {

    /** Returns part as a percentage of whole. Throws IllegalArgumentException if whole <= 0. */
    public static double percent(int part, int whole) {
        if (whole <= 0) {
            throw new IllegalArgumentException("whole must be positive, got " + whole);
        }
        return 100.0 * part / whole;
    }

    /** Returns the first character of name. Throws IllegalArgumentException if name is null or empty. */
    public static char initial(String name) {
        if (name == null || name.isEmpty()) {
            throw new IllegalArgumentException("name must have at least one character");
        }
        return name.charAt(0);
    }

    /** Returns nums[i]. Throws IndexOutOfBoundsException, with i in the message, if i is out of range. */
    public static int itemAt(int[] nums, int i) {
        if (i < 0 || i >= nums.length) {
            throw new IndexOutOfBoundsException("no item at index " + i + ", length is " + nums.length);
        }
        return nums[i];
    }

    /** Returns s as an int, or fallback if s is not a whole number. */
    public static int parseOr(String s, int fallback) {
        try {
            return Integer.parseInt(s);
        } catch (NumberFormatException e) {
            return fallback;
        }
    }
}
```

## Why it works

Each check sits before the line it protects. `name == null || name.isEmpty()` is safe because `||` stops as soon as the left side is true, so `isEmpty` is never called on `null`. Swap the two and you get a `NullPointerException` from inside the check.

`parseOr` is the opposite case. Finding out whether a string is a valid number is as much work as reading it, so you let `parseInt` try and handle the one failure you expect.
