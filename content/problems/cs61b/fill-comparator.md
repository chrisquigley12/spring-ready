---
id: fill-comparator
title: Order the words
area: cs61b
type: fill
topic: comparators
pattern: compare, then break ties
difficulty: 1
minutes: 8
day: 15
runner: none
answers:
  - ["Comparator<String>"]
  - ["int"]
  - ["a.length() != b.length()", "b.length() != a.length()", "!(a.length() == b.length())"]
  - ["Integer.compare(a.length(), b.length())", "a.length() - b.length()"]
  - ["a.compareTo(b)"]
  - ["c.compare(x, y) < 0", "c.compare(y, x) > 0", "0 > c.compare(x, y)", "0 < c.compare(y, x)"]
  - ["new ShortFirst()"]
links: [61b-textbook-ch10-2]
---
## Prompt

`ShortFirst` puts shorter words before longer ones. Words of the same length go in alphabetical order. `comesFirst` answers "does `x` come strictly before `y`?" using any comparator. Fill in the blanks.

## Starter

```java
public class ShortFirst implements __1__ {
    @Override
    public __2__ compare(String a, String b) {
        if (__3__) {
            return __4__;
        }
        return __5__;
    }

    public static boolean comesFirst(String x, String y, Comparator<String> c) {
        return __6__;
    }

    public static void sortWords(List<String> words) {
        words.sort(__7__);
    }
}
```

## Hint 1

`compare` has two rules. When does the second rule get a say?

## Hint 2

The method returns a negative number when `a` goes first, a positive number when `b` goes first, and 0 for a tie. For the first rule you compare two numbers. For the second, strings already know how to compare themselves. `sort` needs an object, not a class name.

## Hint 3

```java
return Integer.compare(a.length(), b.length());
```

For `comesFirst`, "x is before y" is a question about the sign of one call.

## Solution

```java
public class ShortFirst implements Comparator<String> {
    @Override
    public int compare(String a, String b) {
        if (a.length() != b.length()) {
            return Integer.compare(a.length(), b.length());
        }
        return a.compareTo(b);
    }

    public static boolean comesFirst(String x, String y, Comparator<String> c) {
        return c.compare(x, y) < 0;
    }

    public static void sortWords(List<String> words) {
        words.sort(new ShortFirst());
    }
}
```

## Why it works

The `if` lets the first rule decide whenever it can. Only a tie reaches the last line. You can stack as many rules as you like this way.

Subtracting the lengths is safe here, because a length is never negative, so the result can't go out of range. With numbers that can be negative it isn't safe.
