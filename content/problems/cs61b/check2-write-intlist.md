---
id: check2-write-intlist
title: "Checkpoint 2: IntList methods"
area: cs61b
type: write
topic: linked lists
pattern: build new or change links
difficulty: 2
minutes: 18
day: 16
runner: java
javaFile: check2/IntListTasks.java
javaTest: check2/IntListTasksTest.java
---
## Prompt

Write two static methods in `check2/IntListTasks.java`. Plan on paper first. The empty list is `null`.

- `neighborSums(list)` returns a **new** list with the sum of each pair of neighbors. `1 -> 2 -> 3 -> 4` gives `3 -> 5 -> 7`. A list with fewer than two values gives the empty list. Don't change the original.
- `insertBetween(list, x)` **changes** the list so that `x` sits between every two neighbors. `4 -> 5 -> 6` with 0 becomes `4 -> 0 -> 5 -> 0 -> 6`. Nothing goes before the first value or after the last. It returns nothing.

You can use recursion or loops.

## Starter

```java
package check2;

/** Checkpoint 2: one method that builds a new list, and one that changes a list. The empty list is null. */
public class IntListTasks {

    /** Returns a new list of the sums of neighbors. 1 -> 2 -> 3 gives 3 -> 5. Doesn't change list. */
    public static IntList neighborSums(IntList list) {
        throw new UnsupportedOperationException("TODO: neighborSums");
    }

    /** Changes list so that x sits between every two neighbors. 4 -> 5 with x = 0 becomes 4 -> 0 -> 5. */
    public static void insertBetween(IntList list, int x) {
        throw new UnsupportedOperationException("TODO: insertBetween");
    }
}
```

## Hint 1

For each method, how short can the list be before there is nothing to do?

## Hint 2

`neighborSums` is easiest with recursion: one sum from the first two nodes, then the same question about `rest`. In `insertBetween`, walk along the list. At each node that has a node after it, make a new node and link it in. Then be careful how far you step.

## Hint 3

```java
while (p != null && p.rest != null) {
    IntList old = p.rest;
    // link in a new node, then move p
}
```

Where should `p` go, to avoid putting an `x` next to the `x` you just added?

## Solution

```java
package check2;

/** Checkpoint 2: one method that builds a new list, and one that changes a list. The empty list is null. */
public class IntListTasks {

    /** Returns a new list of the sums of neighbors. 1 -> 2 -> 3 gives 3 -> 5. Doesn't change list. */
    public static IntList neighborSums(IntList list) {
        if (list == null || list.rest == null) {
            return null;
        }
        return new IntList(list.first + list.rest.first, neighborSums(list.rest));
    }

    /** Changes list so that x sits between every two neighbors. 4 -> 5 with x = 0 becomes 4 -> 0 -> 5. */
    public static void insertBetween(IntList list, int x) {
        IntList p = list;
        while (p != null && p.rest != null) {
            IntList old = p.rest;
            p.rest = new IntList(x, old);
            p = old;
        }
    }
}
```

## Why it works

Both methods need two nodes to do anything, so both begin with the same test: is there a node here, and is there one after it? The order matters, because `list.rest` crashes when `list` is `null`.

`neighborSums` moves on by one node, since each middle value is used in two sums. `insertBetween` jumps to the old next node. A step of one would land on the new node, and the loop would add `x` forever.
