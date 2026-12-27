---
id: intlist-in-place
title: Change a list by moving arrows
area: cs61b
type: write
topic: linked lists
pattern: change arrows
difficulty: 3
minutes: 25
day: 9
runner: java
javaFile: day09/IntListInPlace.java
javaTest: day09/IntListInPlaceTest.java
compareWith:
  id: intlist-copying
  because: they answer the same kind of question, but this one assigns to rest and that one calls new
---
## Prompt

Write four methods in `day09/IntListInPlace.java`. Draw the boxes and arrows before each one.

- `truncate(list, n)`: cut the list after its first `n` values. `n` is at least 1.
- `keepEveryOther(list)`: 1 -> 2 -> 3 -> 4 -> 5 becomes 1 -> 3 -> 5.
- `duplicateEach(list)`: 4 -> 7 becomes 4 -> 4 -> 7 -> 7.
- `dropAll(list, x)`: remove every `x` and return the first node that is left. No `new` here.

## Starter

```java
package day09;

/** Day 9: every method changes the list it is given by moving arrows. The empty list is null. */
public class IntListInPlace {

    /** Cuts list so that only its first n values are left. n is at least 1. Does nothing if list is short or null. */
    public static void truncate(IntList list, int n) {
        throw new UnsupportedOperationException("TODO: truncate");
    }

    /** Removes the 2nd, 4th, 6th, ... nodes. 1 -> 2 -> 3 -> 4 -> 5 becomes 1 -> 3 -> 5. */
    public static void keepEveryOther(IntList list) {
        throw new UnsupportedOperationException("TODO: keepEveryOther");
    }

    /** Puts a second copy of each value right after it. 4 -> 7 becomes 4 -> 4 -> 7 -> 7. */
    public static void duplicateEach(IntList list) {
        throw new UnsupportedOperationException("TODO: duplicateEach");
    }

    /**
     * Removes every x and returns the first node that is left, or null if nothing is.
     * Reuses the nodes that are already there. Don't use "new".
     */
    public static IntList dropAll(IntList list, int x) {
        throw new UnsupportedOperationException("TODO: dropAll");
    }
}
```

## Hint 1

In 1 -> 2 -> 3, which node's arrow must change to skip the 2? Why can't you do it while standing on the 2?

## Hint 2

Walk a pointer `p`. To skip the next node, point `p.rest` at the one after it. To add a node, make one whose `rest` is the old `p.rest`. Watch how far `p` should move afterward, or `duplicateEach` never ends. `dropAll` returns a node, because the first node itself may have to go.

## Hint 3

```java
while (p != null && p.rest != null) {
    p.rest = p.rest.rest;
    // where should p go now?
}
```

For `dropAll`, fix the rest first: `list.rest = dropAll(list.rest, x);`. Then decide about this one node.

## Solution

```java
package day09;

/** Day 9: every method changes the list it is given by moving arrows. The empty list is null. */
public class IntListInPlace {

    /** Cuts list so that only its first n values are left. n is at least 1. Does nothing if list is short or null. */
    public static void truncate(IntList list, int n) {
        IntList p = list;
        int position = 1;
        while (p != null && position < n) {
            p = p.rest;
            position += 1;
        }
        if (p != null) {
            p.rest = null;
        }
    }

    /** Removes the 2nd, 4th, 6th, ... nodes. 1 -> 2 -> 3 -> 4 -> 5 becomes 1 -> 3 -> 5. */
    public static void keepEveryOther(IntList list) {
        IntList p = list;
        while (p != null && p.rest != null) {
            p.rest = p.rest.rest;
            p = p.rest;
        }
    }

    /** Puts a second copy of each value right after it. 4 -> 7 becomes 4 -> 4 -> 7 -> 7. */
    public static void duplicateEach(IntList list) {
        IntList p = list;
        while (p != null) {
            p.rest = new IntList(p.first, p.rest);
            p = p.rest.rest;
        }
    }

    /**
     * Removes every x and returns the first node that is left, or null if nothing is.
     * Reuses the nodes that are already there. Don't use "new".
     */
    public static IntList dropAll(IntList list, int x) {
        if (list == null) {
            return null;
        }
        list.rest = dropAll(list.rest, x);
        if (list.first == x) {
            return list.rest;
        }
        return list;
    }
}
```

## Why it works

Every change is an assignment to some node's `rest`. The first three can be `void` because the first node never changes, so the caller's variable still points to the right place. `dropAll` may remove the first node, and a method can't move its caller's arrow. It returns the new start instead, and the caller writes `list = dropAll(list, 5)`. You will see tomorrow how a wrapper class removes that burden.

Both this and `intlist-copying` work node by node because they answer the same kind of question, but this one assigns to rest and that one calls new.
