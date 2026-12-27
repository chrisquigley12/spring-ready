---
id: fraction-class
title: Write a Fraction class
area: cs61b
type: write
topic: classes
pattern: objects that never change
difficulty: 3
minutes: 20
day: 4
runner: java
javaFile: day04/Fraction.java
javaTest: day04/FractionTest.java
compareWith:
  id: playlist-class
  because: the constructor sets up everything the other methods rely on
---
## Prompt

Write the class in `day04/Fraction.java`. A fraction never changes after it is made. `times` and `plus` return new ones.

A fraction is always stored in lowest terms, and the bottom is always positive:

- `new Fraction(6, 8).asText()` is `"3/4"`.
- `new Fraction(2, -4).asText()` is `"-1/2"`.
- `new Fraction(0, 5).asText()` is `"0/1"`.

`gcd` is written for you. It returns the largest number that divides both of its arguments.

## Starter

```java
package day04;

/**
 * Day 4: a fraction that never changes after it is made.
 * It is always stored in lowest terms with a positive bottom, so 2/-4 is stored as -1/2 and 0/5 as 0/1.
 */
public class Fraction {
    // Declare your instance variables here.

    /** Creates top/bottom in lowest terms. bottom is never 0. */
    public Fraction(int top, int bottom) {
        throw new UnsupportedOperationException("TODO: Fraction constructor");
    }

    /** Returns the largest number that divides both a and b. Given: use it in the constructor. */
    private static int gcd(int a, int b) {
        if (b == 0) {
            return a;
        }
        return gcd(b, a % b);
    }

    /** Returns this fraction as text, such as "-1/2". */
    public String asText() {
        throw new UnsupportedOperationException("TODO: asText");
    }

    /** Returns a new Fraction equal to this one times other. */
    public Fraction times(Fraction other) {
        throw new UnsupportedOperationException("TODO: times");
    }

    /** Returns a new Fraction equal to this one plus other. */
    public Fraction plus(Fraction other) {
        throw new UnsupportedOperationException("TODO: plus");
    }

    /** Returns true if this fraction is greater than other. */
    public boolean isGreaterThan(Fraction other) {
        throw new UnsupportedOperationException("TODO: isGreaterThan");
    }
}
```

## Hint 1

`times` and `plus` can both produce fractions that aren't in lowest terms. Where could you put the reducing code so that you write it only once?

## Hint 2

Do all the cleanup in the constructor: find the gcd of the two numbers without their signs, divide both by it, and flip both signs if the bottom is negative. Then `times` can hand its raw products to `new Fraction(...)` and trust the result. To compare a/b with c/d without decimals, compare a * d with c * b.

## Hint 3

```java
public Fraction times(Fraction other) {
    return new Fraction(top * other.top, bottom * other.bottom);
}
```

`plus` needs a shared bottom. What is 1/6 + 1/3 before you reduce it, if the bottom is 6 * 3?

## Solution

```java
package day04;

/**
 * Day 4: a fraction that never changes after it is made.
 * It is always stored in lowest terms with a positive bottom, so 2/-4 is stored as -1/2 and 0/5 as 0/1.
 */
public class Fraction {
    private int top;
    private int bottom;

    /** Creates top/bottom in lowest terms. bottom is never 0. */
    public Fraction(int top, int bottom) {
        int divisor = gcd(Math.abs(top), Math.abs(bottom));
        if (bottom < 0) {
            divisor = -divisor;
        }
        this.top = top / divisor;
        this.bottom = bottom / divisor;
    }

    /** Returns the largest number that divides both a and b. Given: use it in the constructor. */
    private static int gcd(int a, int b) {
        if (b == 0) {
            return a;
        }
        return gcd(b, a % b);
    }

    /** Returns this fraction as text, such as "-1/2". */
    public String asText() {
        return top + "/" + bottom;
    }

    /** Returns a new Fraction equal to this one times other. */
    public Fraction times(Fraction other) {
        return new Fraction(top * other.top, bottom * other.bottom);
    }

    /** Returns a new Fraction equal to this one plus other. */
    public Fraction plus(Fraction other) {
        return new Fraction(top * other.bottom + other.top * bottom, bottom * other.bottom);
    }

    /** Returns true if this fraction is greater than other. */
    public boolean isGreaterThan(Fraction other) {
        return top * other.bottom > other.top * bottom;
    }
}
```

## Why it works

A rule that is always true about an object is called an invariant. Here it is "lowest terms, positive bottom". The constructor makes it true and nothing changes the fields later, so every method can rely on it. Multiplying both sides of a comparison by a positive bottom keeps the order, so `isGreaterThan` is right for negative fractions too.

A method can read `other.top` even though `top` is private. `private` means private to the class, not to one object.

Both this and `playlist-class` are class designs because the constructor sets up everything the other methods rely on.
