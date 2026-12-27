---
id: reteach-recursion-write
title: "Second look: recursion, one step at a time"
area: cs61b
type: write
topic: recursion
pattern: base case and smaller problem
difficulty: 1
minutes: 20
day: 8
runner: java
javaFile: reteach08/RecursionAgain.java
javaTest: reteach08/RecursionAgainTest.java
compareWith:
  id: recursion-tools
  because: the first item is handled here and the call handles everything else
---
## Prompt

Write four methods in `reteach08/RecursionAgain.java` with no loops. For each one, write two comments before any code: "The smallest input is ... and its answer is ..." and "If I had the answer for a smaller input, I would ...".

1. `sumOfSquares(3)` is 1 + 4 + 9 = 14.
2. `removeSpaces("go bears")` is `"gobears"`.
3. `product` of 2 -> 5 -> 3 -> null is 30. The product of `null` is 1.
4. `last` of 2 -> 5 -> 3 -> null is 3.

## Starter

```java
package reteach08;

/** Day 8, second look: recursion on a number, then a string, then a list. No loops. */
public class RecursionAgain {

    /** Returns 1*1 + 2*2 + ... + n*n. Returns 0 when n is 0. n is never negative. */
    public static int sumOfSquares(int n) {
        throw new UnsupportedOperationException("TODO: sumOfSquares");
    }

    /** Returns s with every space removed. */
    public static String removeSpaces(String s) {
        throw new UnsupportedOperationException("TODO: removeSpaces");
    }

    /** Returns the product of the values in list. The product of the empty list (null) is 1. */
    public static int product(IntList list) {
        throw new UnsupportedOperationException("TODO: product");
    }

    /** Returns the last value in list. The list has at least one value. */
    public static int last(IntList list) {
        throw new UnsupportedOperationException("TODO: last");
    }
}
```

## Hint 1

For `sumOfSquares(3)`, pretend someone hands you `sumOfSquares(2)`, which is 5. What do you do with it?

## Hint 2

The smaller input is `n - 1` for a number, `s.substring(1)` for a string, and `list.rest` for a list. `last` is different: its smallest input is a list with one node, not `null`.

## Hint 3

```java
if (s.isEmpty()) {
    return "";
}
String rest = removeSpaces(s.substring(1));
// rest is already clean. Does the first character belong in front of it?
```

## Solution

```java
package reteach08;

/** Day 8, second look: recursion on a number, then a string, then a list. No loops. */
public class RecursionAgain {

    /** Returns 1*1 + 2*2 + ... + n*n. Returns 0 when n is 0. n is never negative. */
    public static int sumOfSquares(int n) {
        if (n == 0) {
            return 0;
        }
        return n * n + sumOfSquares(n - 1);
    }

    /** Returns s with every space removed. */
    public static String removeSpaces(String s) {
        if (s.isEmpty()) {
            return "";
        }
        String rest = removeSpaces(s.substring(1));
        if (s.charAt(0) == ' ') {
            return rest;
        }
        return s.charAt(0) + rest;
    }

    /** Returns the product of the values in list. The product of the empty list (null) is 1. */
    public static int product(IntList list) {
        if (list == null) {
            return 1;
        }
        return list.first * product(list.rest);
    }

    /** Returns the last value in list. The list has at least one value. */
    public static int last(IntList list) {
        if (list.rest == null) {
            return list.first;
        }
        return last(list.rest);
    }
}
```

## Why it works

You never follow all the calls to write these. You trust the call on the smaller input and add one step. The base case gives the value that changes nothing: 0 for adding, 1 for multiplying, `""` for joining strings. If `product(null)` were 0, every product would be 0.

Both this and `recursion-tools` split the problem the same way because the first item is handled here and the call handles everything else.
