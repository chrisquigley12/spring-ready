---
id: generic-pair
title: A pair of any two types
area: cs61b
type: write
topic: generics
pattern: type parameters
difficulty: 2
minutes: 12
day: 11
runner: java
javaFile: day11/Pair.java
javaTest: day11/PairTest.java
compareWith:
  id: fraction-class
  because: methods return a new object and never change this one
---
## Prompt

Finish the generic class in `day11/Pair.java`. `A` and `B` stand for whatever types the user of the class picks.

```java
Pair<String, Integer> p = new Pair<>("Oski", 7);
String name = p.first();
Pair<Integer, String> s = p.swapped();
```

A pair never changes, so `swapped` and `withFirst` return new pairs.

## Starter

```java
package day11;

/** Day 11: two values of any two types, kept together. A Pair never changes after it is made. */
public class Pair<A, B> {
    // Declare your instance variables here. Their types are A and B.

    /** Creates a pair that holds first and second. */
    public Pair(A first, B second) {
        throw new UnsupportedOperationException("TODO: Pair constructor");
    }

    /** Returns the first value. */
    public A first() {
        throw new UnsupportedOperationException("TODO: first");
    }

    /** Returns the second value. */
    public B second() {
        throw new UnsupportedOperationException("TODO: second");
    }

    /** Returns a new pair with the two values the other way around. */
    public Pair<B, A> swapped() {
        throw new UnsupportedOperationException("TODO: swapped");
    }

    /** Returns a new pair with a different first value and the same second value. */
    public Pair<A, B> withFirst(A newFirst) {
        throw new UnsupportedOperationException("TODO: withFirst");
    }
}
```

## Hint 1

If the class were only for a `String` and an `Integer`, what would the two variables look like? Which words do you replace?

## Hint 2

Use `A` and `B` wherever you would write a type. Look at the return type of `swapped`: the letters are the other way around. The arguments to `new` have to match.

## Hint 3

```java
private A first;

public A first() {
    return first;
}
```

A variable and a method can share a name in Java. The parentheses tell them apart.

## Solution

```java
package day11;

/** Day 11: two values of any two types, kept together. A Pair never changes after it is made. */
public class Pair<A, B> {
    private A first;
    private B second;

    /** Creates a pair that holds first and second. */
    public Pair(A first, B second) {
        this.first = first;
        this.second = second;
    }

    /** Returns the first value. */
    public A first() {
        return first;
    }

    /** Returns the second value. */
    public B second() {
        return second;
    }

    /** Returns a new pair with the two values the other way around. */
    public Pair<B, A> swapped() {
        return new Pair<>(second, first);
    }

    /** Returns a new pair with a different first value and the same second value. */
    public Pair<A, B> withFirst(A newFirst) {
        return new Pair<>(newFirst, second);
    }
}
```

## Why it works

`A` and `B` are placeholders that get filled in when someone writes `Pair<String, Integer>`. From then on the compiler knows that `first()` gives a `String`, so nobody has to check or convert. If you return `new Pair<>(first, second)` from `swapped`, it won't compile. The types catch the mistake before any test runs.

Both this and `fraction-class` are values that stay the same because methods return a new object and never change this one.
