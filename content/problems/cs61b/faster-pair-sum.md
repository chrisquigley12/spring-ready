---
id: faster-pair-sum
title: Count pairs in one pass
area: cs61b
type: write
topic: asymptotics
pattern: two pointers
difficulty: 3
minutes: 20
day: 20
runner: java
javaFile: day20/PairCounter.java
javaTest: day20/PairCounterTest.java
compareWith:
  id: faster-duplicates
  because: "something already known replaces the inner loop"
---
## Prompt

`slowCount` in `day20/PairCounter.java` counts pairs in Θ(N²) time. The array is **sorted** from small to large. Use that.

- `countAtMost(sorted, limit)` returns how many pairs of positions `i < j` have `sorted[i] + sorted[j] <= limit`. For `{1, 2, 4, 7}` and 6 the answer is 3: 1 + 2, 1 + 4 and 2 + 4.

It must take Θ(N) time and create no collection. The answer is a `long`, because 300,000 items have about 45 billion pairs, too many for an `int`. The values can be very large, so be careful how you add two of them.

## Starter

```java
package day20;

/** Day 20: count pairs in a sorted array without looking at every pair. */
public class PairCounter {

    /** Takes Theta(N^2) time. Use it to check your answers on small arrays. */
    public static long slowCount(int[] sorted, int limit) {
        long count = 0;
        for (int i = 0; i < sorted.length; i += 1) {
            for (int j = i + 1; j < sorted.length; j += 1) {
                if ((long) sorted[i] + sorted[j] <= limit) {
                    count += 1;
                }
            }
        }
        return count;
    }

    /** Returns how many pairs i < j have sorted[i] + sorted[j] <= limit. Takes Theta(N) time. */
    public static long countAtMost(int[] sorted, int limit) {
        throw new UnsupportedOperationException("TODO: countAtMost");
    }
}
```

## Hint 1

Add the smallest and the largest item. If even that sum is small enough, what do you know about the smallest item paired with everything else?

## Hint 2

Put one index at each end. If the sum is too big, the item on the right is too big for every partner that is left, so move the right index in. If the sum is fine, the left item works with every item from there up to the right index. Count them all at once and move the left index in.

## Hint 3

```java
long sum = (long) sorted[lo] + sorted[hi];
if (sum <= limit) {
    // how many pairs does this settle?
}
```

Between `lo` and `hi`, how many partners does `lo` have?

## Solution

```java
package day20;

/** Day 20: count pairs in a sorted array without looking at every pair. */
public class PairCounter {

    /** Takes Theta(N^2) time. Use it to check your answers on small arrays. */
    public static long slowCount(int[] sorted, int limit) {
        long count = 0;
        for (int i = 0; i < sorted.length; i += 1) {
            for (int j = i + 1; j < sorted.length; j += 1) {
                if ((long) sorted[i] + sorted[j] <= limit) {
                    count += 1;
                }
            }
        }
        return count;
    }

    /** Returns how many pairs i < j have sorted[i] + sorted[j] <= limit. Takes Theta(N) time. */
    public static long countAtMost(int[] sorted, int limit) {
        long count = 0;
        int lo = 0;
        int hi = sorted.length - 1;
        while (lo < hi) {
            long sum = (long) sorted[lo] + sorted[hi];
            if (sum <= limit) {
                count += hi - lo;
                lo += 1;
            } else {
                hi -= 1;
            }
        }
        return count;
    }
}
```

## Why it works

Each step settles one item for good, so there are at most N - 1 steps: Θ(N). You count billions of pairs without visiting them, because one comparison tells you about a whole group.

The cast to `long` comes before the addition. `(long) (a + b)` would add two ints first, and the sum could already have wrapped around.

Compare with "Stop checking every pair". Both are one-pass problems because something already known replaces the inner loop. Here it is the sorted order, and there it is a set.
