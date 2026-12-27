---
id: generic-max
title: The biggest of anything
area: cs61b
type: write
topic: generic methods
pattern: best so far
difficulty: 2
minutes: 20
day: 15
runner: java
javaFile: day15/Largest.java
javaTest: day15/LargestTest.java
compareWith:
  id: fill-array-max
  because: "one pass keeps the biggest item seen"
links: [61b-textbook-ch10-3]
---
## Prompt

Write three generic methods in `day15/Largest.java`. Use loops. Don't call `Collections.max` or sort anything.

- `max(items)` uses the items' natural order and returns the biggest. If several tie, return the **last** of them.
- `allMax(items, c)` uses the comparator `c` and returns a new list of **every** item that ties for biggest, in their original order. Go through `items` once.
- `isSorted(items, c)` returns whether the items never go down according to `c`. Equal neighbors are fine. Empty lists and lists of one are sorted.

For `max` and `allMax`, the list may be empty: `max` returns `null` and `allMax` returns an empty list. Items are never `null`.

## Starter

```java
package day15;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

/** Day 15: methods that work for any type you can compare. */
public class Largest {

    /** Returns the biggest item by natural order, the last one if several tie, or null if items is empty. */
    public static <T extends Comparable<T>> T max(List<T> items) {
        throw new UnsupportedOperationException("TODO: max");
    }

    /** Returns every item that ties for biggest according to c, in their original order. */
    public static <T> List<T> allMax(List<T> items, Comparator<T> c) {
        throw new UnsupportedOperationException("TODO: allMax");
    }

    /** Returns true if no item is smaller than the one before it, according to c. */
    public static <T> boolean isSorted(List<T> items, Comparator<T> c) {
        throw new UnsupportedOperationException("TODO: isSorted");
    }
}
```

## Hint 1

You wrote `best` for an `int[]` on Day 3. Which single line of that method can't be used for a `T`?

## Hint 2

`max` keeps the best so far. Which of `>` and `>=` gives the last tied item? `allMax` keeps a list of the best so far. For each new item there are three cases: bigger than the ones in your list, equal to them, or smaller. `isSorted` looks at neighbors and can stop early.

## Hint 3

Two of the three cases in `allMax`, where `best` is the list so far:

```java
int result = c.compare(item, best.get(0));
if (result > 0) {
    best.clear();
}
// when should item be added?
```

This assumes `best` isn't empty yet. What do you do for the first item?

## Solution

```java
package day15;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

/** Day 15: methods that work for any type you can compare. */
public class Largest {

    /** Returns the biggest item by natural order, the last one if several tie, or null if items is empty. */
    public static <T extends Comparable<T>> T max(List<T> items) {
        if (items.isEmpty()) {
            return null;
        }
        T best = items.get(0);
        for (T item : items) {
            if (item.compareTo(best) >= 0) {
                best = item;
            }
        }
        return best;
    }

    /** Returns every item that ties for biggest according to c, in their original order. */
    public static <T> List<T> allMax(List<T> items, Comparator<T> c) {
        List<T> best = new ArrayList<>();
        for (T item : items) {
            if (best.isEmpty()) {
                best.add(item);
            } else {
                int result = c.compare(item, best.get(0));
                if (result > 0) {
                    best.clear();
                }
                if (result >= 0) {
                    best.add(item);
                }
            }
        }
        return best;
    }

    /** Returns true if no item is smaller than the one before it, according to c. */
    public static <T> boolean isSorted(List<T> items, Comparator<T> c) {
        for (int i = 1; i < items.size(); i += 1) {
            if (c.compare(items.get(i - 1), items.get(i)) > 0) {
                return false;
            }
        }
        return true;
    }
}
```

## Why it works

Every item in `best` ties with every other, so comparing with `best.get(0)` is enough. A bigger item makes the whole list out of date at once, so it is cleared. A smaller one is ignored.

None of these methods knows what a `T` is. `max` relies on the promise `T extends Comparable<T>`, and the others on the comparator they are given.

Compare with "Find the largest value". Both are best-so-far problems because one pass keeps the biggest item seen. Only the way of comparing has changed.
