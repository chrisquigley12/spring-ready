---
id: java-exceptions
title: Exceptions
area: cs61b
day: 13
minutes: 12
summary: "Stop a method when it gets input it can't handle, read a stack trace, and test that an error happens."
links: [61b-truth, 61b-junit-current-guide]
---
## Recall

Answer from memory. The lesson to check is "Write the test first" (Day 8).

1. What does `assertThat(x).isEqualTo(3)` do when `x` is 4?
2. In Python, what does `raise ValueError("bad input")` do to the function it is in?

## throw is raise

An **exception** is an object that describes a problem. Throwing one stops the method at once, and then its caller, and so on, until something catches it or the program ends.

```python
def half(n):
    if n % 2 != 0:
        raise ValueError(f"n must be even, got {n}")
    return n // 2
```

```java
public static int half(int n) {
    if (n % 2 != 0) {
        throw new IllegalArgumentException("n must be even, got " + n);
    }
    return n / 2;
}
```

The Java version needs `new`, because you are creating an object. Checks like this go at the top, before the method changes anything.

## Four you will meet often

| Exception | It means |
|---|---|
| `IllegalArgumentException` | The caller passed a value the method doesn't accept |
| `NullPointerException` | You used `.` on a variable that holds `null` |
| `IndexOutOfBoundsException` | An index is too small or too big. Arrays throw a kind of it called `ArrayIndexOutOfBoundsException` |
| `NoSuchElementException` | You asked for an item when there are none left. Day 18 uses it |

The last one lives in `java.util`, so a normal class file has to import it.

## Read the trace from the top

```text
Exception in thread "main" java.lang.IllegalArgumentException: n must be even, got 7
    at Tools.half(Tools.java:6)
    at Tools.main(Tools.java:12)
```

Line one says what went wrong. The next line is where it was thrown. Each line below is the caller of the line above. Python prints the same information in the opposite order. Look for the first line that names a file you wrote.

## Catching

`try` and `catch` work like Python's `try` and `except`. Name the exact exception, so that other bugs still show up.

```java
public static int parseOrZero(String s) {
    try {
        return Integer.parseInt(s);
    } catch (NumberFormatException e) {
        return 0;
    }
}
```

Catch an exception only when you have something useful to do about it. In this course you will throw far more often than you catch.

## Worked example

**Task:** `average(int[] nums)` returns the mean. It rejects `null` and empty arrays.

1. *Which inputs have no sensible answer?* `null`, and an array of length 0. Without a check, the empty array would give `NaN`, a strange result a long way from its cause.
2. *In which order do I check?* `null` first. `nums.length` would crash if `nums` were `null`.
3. *What helps the person reading the message?* Say what was wrong.

```java
public static double average(int[] nums) {
    if (nums == null || nums.length == 0) {
        throw new IllegalArgumentException("average needs at least one number");
    }
    double total = 0;
    for (int n : nums) {
        total += n;
    }
    return total / nums.length;
}
```

4. *How do I test it?* JUnit's `assertThrows` takes the exception type and a small piece of code. It passes only if that code throws that type. The `() ->` means "a function with no arguments", like Python's `lambda:`.

```java
@Test
public void averageRejectsEmpty() {
    assertThrows(IllegalArgumentException.class, () -> average(new int[0]));
}
```

## Your turn

Write the first three lines of a method `repeat(String s, int times)` that rejects a negative `times`. Put the bad value in the message.

## Common mistakes

- **Printing instead of throwing.** The method carries on with bad data, and the real failure shows up somewhere else.
- **Forgetting `throw`.** `new IllegalArgumentException("...")` on its own creates an object and does nothing with it.
- **Checking after changing fields.** A failed call leaves the object half updated.
- **Catching `Exception`.** This hides your own bugs, such as a `NullPointerException`.
