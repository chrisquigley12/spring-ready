---
id: intlist-copying
title: Build new lists
area: cs61b
type: write
topic: linked lists
pattern: build new nodes
difficulty: 2
minutes: 25
day: 9
runner: java
javaFile: day09/IntListCopying.java
javaTest: day09/IntListCopyingTest.java
compareWith:
  id: aliasing-tools
  because: a result made only with new shares nothing with its input
---
## Prompt

Write four methods in `day09/IntListCopying.java`. All of them return new lists and leave their arguments alone. The empty list is `null`.

- `copy(list)`: the same values in all new nodes.
- `takeFirst(list, n)`: the first `n` values, or fewer if the list runs out.
- `without(list, x)`: everything except `x`.
- `addLists(a, b)`: adds position by position. 1 -> 2 -> 3 and 10 -> 20 give 11 -> 22 -> 3.

Recursion is shorter for all four.

## Starter

```java
package day09;

/** Day 9: every method returns a brand new list and leaves its arguments alone. The empty list is null. */
public class IntListCopying {

    /** Returns a copy of list. No node of the copy is a node of the original. */
    public static IntList copy(IntList list) {
        throw new UnsupportedOperationException("TODO: copy");
    }

    /** Returns a new list with the first n values, or all of them if there are fewer than n. n is never negative. */
    public static IntList takeFirst(IntList list, int n) {
        throw new UnsupportedOperationException("TODO: takeFirst");
    }

    /** Returns a new list with every x left out. */
    public static IntList without(IntList list, int x) {
        throw new UnsupportedOperationException("TODO: without");
    }

    /**
     * Returns a new list that adds a and b position by position.
     * If one list is longer, its extra values are copied to the end.
     * addLists of 1 -> 2 -> 3 and 10 -> 20 is 11 -> 22 -> 3.
     */
    public static IntList addLists(IntList a, IntList b) {
        throw new UnsupportedOperationException("TODO: addLists");
    }
}
```

## Hint 1

For `copy`: if someone hands you a copy of `list.rest`, what one thing is left to do?

## Hint 2

The common shape is `return new IntList(value, callOnTheRest)`. `takeFirst` has two ways to stop: no list left, or no more to take. In `without`, a match makes no node and just passes along the answer for the rest. `addLists` has to deal with either list ending first.

## Hint 3

```java
if (a == null) {
    return copy(b);
}
```

Why `copy(b)` and not `b`? A test changes the original afterward and checks that your answer didn't move.

## Solution

```java
package day09;

/** Day 9: every method returns a brand new list and leaves its arguments alone. The empty list is null. */
public class IntListCopying {

    /** Returns a copy of list. No node of the copy is a node of the original. */
    public static IntList copy(IntList list) {
        if (list == null) {
            return null;
        }
        return new IntList(list.first, copy(list.rest));
    }

    /** Returns a new list with the first n values, or all of them if there are fewer than n. n is never negative. */
    public static IntList takeFirst(IntList list, int n) {
        if (list == null || n == 0) {
            return null;
        }
        return new IntList(list.first, takeFirst(list.rest, n - 1));
    }

    /** Returns a new list with every x left out. */
    public static IntList without(IntList list, int x) {
        if (list == null) {
            return null;
        }
        if (list.first == x) {
            return without(list.rest, x);
        }
        return new IntList(list.first, without(list.rest, x));
    }

    /**
     * Returns a new list that adds a and b position by position.
     * If one list is longer, its extra values are copied to the end.
     * addLists of 1 -> 2 -> 3 and 10 -> 20 is 11 -> 22 -> 3.
     */
    public static IntList addLists(IntList a, IntList b) {
        if (a == null) {
            return copy(b);
        }
        if (b == null) {
            return copy(a);
        }
        return new IntList(a.first + b.first, addLists(a.rest, b.rest));
    }
}
```

## Why it works

None of these methods ever assigns to `first` or `rest` of an existing node, so they can't change their input. Returning `b` itself in `addLists` would give the right values today, but the result would share nodes with `b`. Order matters in `takeFirst` as well: both stopping conditions come before anything reads `list.first`.

Both this and `aliasing-tools` keep the caller's data safe because a result made only with new shares nothing with its input.
