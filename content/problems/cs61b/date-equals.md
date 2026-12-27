---
id: date-equals
title: Equal dates
area: cs61b
type: write
topic: equals
pattern: instanceof, then compare fields
difficulty: 1
minutes: 15
day: 19
runner: java
javaFile: day19/ShortDate.java
javaTest: day19/ShortDateTest.java
compareWith:
  id: fill-equals-method
  because: "equals must check what it was given before it reads any fields"
---
## Prompt

`ShortDate` in `day19/ShortDate.java` holds a month and a day, such as January 7.

- `toString()` returns the month, a slash and the day with two digits: `1/07` for January 7 and `12/25` for December 25.
- `equals(o)` returns true when `o` is a `ShortDate` with the same month and day. It returns false for `null` and for any other type.
- `countSame(dates, d)` returns how many dates in the list equal `d`. The list may contain `null`, and `d` is never `null`.

`hashCode` is given. It uses the same two fields as `equals`, because equal objects must have equal hash codes.

The stub has `toString` only. **You write the whole `equals` method, including its header.**

## Starter

```java
package day19;

import java.util.List;
import java.util.Objects;

/** Day 19: a month and a day. */
public class ShortDate {

    private int month;
    private int day;

    public ShortDate(int month, int day) {
        this.month = month;
        this.day = day;
    }

    /** Returns the month, a slash and a two-digit day, such as 1/07 or 12/25. */
    @Override
    public String toString() {
        throw new UnsupportedOperationException("TODO: toString");
    }

    // TODO: write equals here, with its header and @Override.

    /** Returns how many of the dates equal d. The list may contain null. Assume d is not null. */
    public static int countSame(List<ShortDate> dates, ShortDate d) {
        throw new UnsupportedOperationException("TODO: countSame");
    }

    /** Equal dates must have equal hash codes. You don't need to change this. */
    @Override
    public int hashCode() {
        return Objects.hash(month, day);
    }
}
```

## Hint 1

What is the exact type of the parameter of `equals` in `Object`? What will `@Override` tell you if yours is different?

## Hint 2

For `toString`, a day below 10 needs a `0` in front. For `equals`, test the type and get a variable in one step, compare both fields, and return false otherwise. In `countSame`, think about which object you call `equals` on when the list has a `null`.

## Hint 3

```java
if (o instanceof ShortDate other) {
    // compare two fields
}
```

`d.equals(date)` and `date.equals(d)` should give the same answer. Which one is safe when `date` is `null`?

## Solution

```java
package day19;

import java.util.List;
import java.util.Objects;

/** Day 19: a month and a day. */
public class ShortDate {

    private int month;
    private int day;

    public ShortDate(int month, int day) {
        this.month = month;
        this.day = day;
    }

    /** Returns the month, a slash and a two-digit day, such as 1/07 or 12/25. */
    @Override
    public String toString() {
        if (day < 10) {
            return month + "/0" + day;
        }
        return month + "/" + day;
    }

    @Override
    public boolean equals(Object o) {
        if (o instanceof ShortDate other) {
            return month == other.month && day == other.day;
        }
        return false;
    }

    /** Returns how many of the dates equal d. The list may contain null. Assume d is not null. */
    public static int countSame(List<ShortDate> dates, ShortDate d) {
        int count = 0;
        for (ShortDate date : dates) {
            if (d.equals(date)) {
                count += 1;
            }
        }
        return count;
    }

    /** Equal dates must have equal hash codes. You don't need to change this. */
    @Override
    public int hashCode() {
        return Objects.hash(month, day);
    }
}
```

## Why it works

Because `d` is never `null`, calling `d.equals(date)` is always safe, and `instanceof` takes care of a `null` argument. The other way around crashes on the first empty spot.

If the header were `equals(ShortDate other)`, `countSame` would still work, but `List.contains` wouldn't.

Compare with "Equal playing cards". Both are type-first problems because equals must check what it was given before it reads any fields. Here a second method depends on it.
