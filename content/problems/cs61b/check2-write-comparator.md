---
id: check2-write-comparator
title: "Checkpoint 2: rank the trails"
area: cs61b
type: write
topic: comparators
pattern: compare, then break ties
difficulty: 2
minutes: 16
day: 16
runner: java
javaFile: check2/Trail.java
javaTest: check2/TrailTest.java
---
## Prompt

`Trail` in `check2/Trail.java` has a name, a length in km and a rating from 0 to 5. Finish the comparator and the method.

- `BestFirst.compare(a, b)`: the trail with the **higher rating** goes first. If the ratings are equal, the **shorter** trail goes first. If those are equal too, order by name.
- `pick(trails, maxKm, order)` returns the trail that comes first according to `order`, looking only at trails with a length of at most `maxKm`. Return `null` if there are none. Go through the list once and don't sort.

`pick` must work with any `Comparator<Trail>`, not just yours.

## Starter

```java
package check2;

import java.util.Comparator;
import java.util.List;

/** Checkpoint 2: a hiking trail, and ways to choose one. */
public class Trail {

    public final String name;
    public final double km;
    public final double rating;

    public Trail(String name, double km, double rating) {
        this.name = name;
        this.km = km;
        this.rating = rating;
    }

    @Override
    public String toString() {
        return name;
    }

    /** Higher ratings first, then shorter trails, then names from A to Z. */
    public static class BestFirst implements Comparator<Trail> {
        @Override
        public int compare(Trail a, Trail b) {
            throw new UnsupportedOperationException("TODO: compare");
        }
    }

    /** Returns the first trail according to order, among those at most maxKm long, or null if there are none. */
    public static Trail pick(List<Trail> trails, double maxKm, Comparator<Trail> order) {
        throw new UnsupportedOperationException("TODO: pick");
    }
}
```

## Hint 1

What sign should `compare(a, b)` give when `a` should come first?

## Hint 2

Write the three rules in order, and let each one decide only when the rule before it found a tie. For doubles, `Double.compare` does what `Integer.compare` does for ints. `pick` is "best so far" with an extra condition, and `best` can start as `null`.

## Hint 3

```java
if (a.rating != b.rating) {
    return Double.compare(b.rating, a.rating);
}
```

In `pick`, what must you check before you call `order.compare(trail, best)`?

## Solution

```java
package check2;

import java.util.Comparator;
import java.util.List;

/** Checkpoint 2: a hiking trail, and ways to choose one. */
public class Trail {

    public final String name;
    public final double km;
    public final double rating;

    public Trail(String name, double km, double rating) {
        this.name = name;
        this.km = km;
        this.rating = rating;
    }

    @Override
    public String toString() {
        return name;
    }

    /** Higher ratings first, then shorter trails, then names from A to Z. */
    public static class BestFirst implements Comparator<Trail> {
        @Override
        public int compare(Trail a, Trail b) {
            if (a.rating != b.rating) {
                return Double.compare(b.rating, a.rating);
            }
            if (a.km != b.km) {
                return Double.compare(a.km, b.km);
            }
            return a.name.compareTo(b.name);
        }
    }

    /** Returns the first trail according to order, among those at most maxKm long, or null if there are none. */
    public static Trail pick(List<Trail> trails, double maxKm, Comparator<Trail> order) {
        Trail best = null;
        for (Trail trail : trails) {
            if (trail.km <= maxKm) {
                if (best == null || order.compare(trail, best) < 0) {
                    best = trail;
                }
            }
        }
        return best;
    }
}
```

## Why it works

`(int) (b.rating - a.rating)` looks tempting, but 4.5 and 4.2 differ by 0.3, and the cast turns that into 0, a tie. `Double.compare` keeps the sign.

`pick` doesn't know what "first" means. The comparator does. That split is why the same loop can find the best-rated, the shortest or the last in the alphabet.
