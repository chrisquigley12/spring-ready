---
id: faster-duplicates
title: Stop checking every pair
area: cs61b
type: write
topic: asymptotics
pattern: remember what you have seen
difficulty: 2
minutes: 20
day: 20
runner: java
javaFile: day20/Repeats.java
javaTest: day20/RepeatsTest.java
links: [61b-textbook-ch12, 61b-api-hashmap]
---
## Prompt

`slowFirstRepeat` in `day20/Repeats.java` works, but it takes Θ(N²) time. Write faster code.

- `firstRepeat(a)` returns the **index** of the first item that already appeared earlier in the array, or -1 if there is none. For `{5, 3, 9, 3, 5}` the answer is 3, because the second 3 comes before the second 5. It must take Θ(N) time. Go through the array once and use a `HashSet`.
- `countDistinct(sorted)` returns how many different values a **sorted** array holds. It must take Θ(N) time and may not create any collection or array.

Assume that `add` and `contains` on a `HashSet` take constant time. One test uses 300,000 items and gives up after a few seconds.

## Starter

```java
package day20;

import java.util.HashSet;
import java.util.Set;

/** Day 20: find repeated values without comparing every pair. */
public class Repeats {

    /** Takes Theta(N^2) time in the worst case. Use it to check your answers on small arrays. */
    public static int slowFirstRepeat(int[] a) {
        for (int i = 0; i < a.length; i += 1) {
            for (int j = 0; j < i; j += 1) {
                if (a[j] == a[i]) {
                    return i;
                }
            }
        }
        return -1;
    }

    /** Returns the index of the first item that appeared earlier, or -1. Takes Theta(N) time. */
    public static int firstRepeat(int[] a) {
        throw new UnsupportedOperationException("TODO: firstRepeat");
    }

    /** Returns how many different values a sorted array holds. Takes Theta(N) time and no extra collection. */
    public static int countDistinct(int[] sorted) {
        throw new UnsupportedOperationException("TODO: countDistinct");
    }
}
```

## Hint 1

What question does the inner loop of the slow version answer? Could you answer it without a loop?

## Hint 2

The inner loop asks "have I seen this value before?" Keep a set of everything seen so far. For the sorted array, equal values are next to each other, so an item is new exactly when it differs from the one before it.

## Hint 3

```java
Set<Integer> seen = new HashSet<>();
for (int i = 0; i < a.length; i += 1) {
    // two things to do with a[i], in the right order
}
```

In `countDistinct`, which item has nothing before it?

## Solution

```java
package day20;

import java.util.HashSet;
import java.util.Set;

/** Day 20: find repeated values without comparing every pair. */
public class Repeats {

    /** Takes Theta(N^2) time in the worst case. Use it to check your answers on small arrays. */
    public static int slowFirstRepeat(int[] a) {
        for (int i = 0; i < a.length; i += 1) {
            for (int j = 0; j < i; j += 1) {
                if (a[j] == a[i]) {
                    return i;
                }
            }
        }
        return -1;
    }

    /** Returns the index of the first item that appeared earlier, or -1. Takes Theta(N) time. */
    public static int firstRepeat(int[] a) {
        Set<Integer> seen = new HashSet<>();
        for (int i = 0; i < a.length; i += 1) {
            if (seen.contains(a[i])) {
                return i;
            }
            seen.add(a[i]);
        }
        return -1;
    }

    /** Returns how many different values a sorted array holds. Takes Theta(N) time and no extra collection. */
    public static int countDistinct(int[] sorted) {
        int count = 0;
        for (int i = 0; i < sorted.length; i += 1) {
            if (i == 0 || sorted[i] != sorted[i - 1]) {
                count += 1;
            }
        }
        return count;
    }
}
```

## Why it works

The slow version finds out the same facts again and again. The set remembers them, so each item costs one lookup and one add. That is N constant steps: Θ(N). The price is memory for up to N items.

In the sorted array, the order already does the remembering. The only thing you need to know about the past is the previous item, so no extra memory is used.
