---
id: intlist-basics
title: Questions about an IntList
area: cs61b
type: write
topic: linked lists
pattern: walk a list
difficulty: 2
minutes: 25
day: 6
runner: java
javaFile: day06/IntListBasics.java
javaTest: day06/IntListBasicsTest.java
compareWith:
  id: array-tools
  because: the patterns are the same and only the way to reach the next value changes
---
## Prompt

Write four methods in `day06/IntListBasics.java`. Use recursion for at least two and a loop for at least one. The empty list is `null`.

- `contains(list, x)`
- `countAbove(list, limit)`: how many values are greater than `limit`.
- `largest(list)`: the list has at least one value.
- `isSorted(list)`: `true` if no value is smaller than the one before it.

`IntList.of(4, 8, 15)` builds a list for you, and `IntList.show(list)` turns one into text.

## Starter

```java
package day06;

/** Day 6: questions about an IntList. None of these change the list. Remember that the empty list is null. */
public class IntListBasics {

    /** Returns true if x is somewhere in list. */
    public static boolean contains(IntList list, int x) {
        throw new UnsupportedOperationException("TODO: contains");
    }

    /** Returns how many values in list are greater than limit. */
    public static int countAbove(IntList list, int limit) {
        throw new UnsupportedOperationException("TODO: countAbove");
    }

    /** Returns the largest value in list. The list has at least one value. */
    public static int largest(IntList list) {
        throw new UnsupportedOperationException("TODO: largest");
    }

    /** Returns true if no value is smaller than the one before it. Lists with 0 or 1 values are sorted. */
    public static boolean isSorted(IntList list) {
        throw new UnsupportedOperationException("TODO: isSorted");
    }
}
```

## Hint 1

Draw 4 -> 8 -> 15 -> null. What do you look at in the first node? What question do you ask about the rest?

## Hint 2

Start each recursive method with "if the list is `null`, return ...". For `largest`, `null` never comes in, so start the best at `list.first` and walk from `list.rest`. `isSorted` compares a node with the next one, so both must exist before you look.

## Hint 3

```java
if (list == null || list.rest == null) {
    return true;
}
// now list.first and list.rest.first are both safe to read
```

## Solution

```java
package day06;

/** Day 6: questions about an IntList. None of these change the list. Remember that the empty list is null. */
public class IntListBasics {

    /** Returns true if x is somewhere in list. */
    public static boolean contains(IntList list, int x) {
        if (list == null) {
            return false;
        }
        if (list.first == x) {
            return true;
        }
        return contains(list.rest, x);
    }

    /** Returns how many values in list are greater than limit. */
    public static int countAbove(IntList list, int limit) {
        if (list == null) {
            return 0;
        }
        int inRest = countAbove(list.rest, limit);
        if (list.first > limit) {
            return 1 + inRest;
        }
        return inRest;
    }

    /** Returns the largest value in list. The list has at least one value. */
    public static int largest(IntList list) {
        int best = list.first;
        for (IntList p = list.rest; p != null; p = p.rest) {
            if (p.first > best) {
                best = p.first;
            }
        }
        return best;
    }

    /** Returns true if no value is smaller than the one before it. Lists with 0 or 1 values are sorted. */
    public static boolean isSorted(IntList list) {
        if (list == null || list.rest == null) {
            return true;
        }
        if (list.first > list.rest.first) {
            return false;
        }
        return isSorted(list.rest);
    }
}
```

## Why it works

`contains` can stop early with `true`. It says `false` only when it runs out of nodes. `isSorted` checks one neighboring pair and leaves the rest of the pairs to the next call. The order of the two checks in its `if` matters: `list.rest` is only safe once `list` isn't `null`.

Both this and `array-tools` are searches and counts because the patterns are the same and only the way to reach the next value changes.
