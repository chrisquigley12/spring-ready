---
id: bag-interface
title: Two kinds of bag
area: cs61b
type: write
topic: interfaces
pattern: interface and implementation
difficulty: 2
minutes: 25
day: 14
runner: java
javaFile: day14/Bag.java
javaTest: day14/BagTest.java
links: [61b-textbook-ch09]
---
## Prompt

A **bag** holds items in no particular order, and the same item can be in it many times. The interface `Bag` is in `day14/Bag.java`. Write the bodies of its two default methods, then finish the two classes in `ListBag.java` and `CountBag.java`.

- `add(x)` puts one `x` in the bag.
- `count(x)` returns how many times `x` is in the bag.
- `size()` returns the total number of items, repeats included.
- `contains(x)` (default) says whether there is at least one `x`.
- `addCopies(x, n)` (default) adds `x` to the bag `n` times. Throw `IllegalArgumentException` if `n` is negative.

`ListBag` keeps every item in a `List<T>`. `CountBag` keeps a `Map<T, Integer>` from each item to its count. Items can be `null`: both `ArrayList` and `HashMap` allow it.

The same tests run on both classes. The box below shows all three files together. In the project they are separate.

## Starter

```java
// ---- Bag.java ----
package day14;

/** Day 14: a collection with no order, where an item can appear many times. */
public interface Bag<T> {

    /** Puts one x in the bag. */
    void add(T x);

    /** Returns how many times x is in the bag. */
    int count(T x);

    /** Returns the total number of items in the bag, repeats included. */
    int size();

    /** Returns true if the bag has at least one x. */
    default boolean contains(T x) {
        throw new UnsupportedOperationException("TODO: contains");
    }

    /** Adds x to the bag n times. Throws IllegalArgumentException if n is negative. */
    default void addCopies(T x, int n) {
        throw new UnsupportedOperationException("TODO: addCopies");
    }
}

// ---- ListBag.java ----
package day14;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

/** Day 14: a bag that keeps every item in a list. */
public class ListBag<T> implements Bag<T> {

    private List<T> items = new ArrayList<>();

    @Override
    public void add(T x) {
        throw new UnsupportedOperationException("TODO: add");
    }

    /** Objects.equals(a, b) is safe when a or b is null. */
    @Override
    public int count(T x) {
        throw new UnsupportedOperationException("TODO: count");
    }

    @Override
    public int size() {
        throw new UnsupportedOperationException("TODO: size");
    }
}

// ---- CountBag.java ----
package day14;

import java.util.HashMap;
import java.util.Map;

/** Day 14: a bag that keeps a count for each different item. */
public class CountBag<T> implements Bag<T> {

    private Map<T, Integer> counts = new HashMap<>();
    // Add another field if it helps.

    @Override
    public void add(T x) {
        throw new UnsupportedOperationException("TODO: add");
    }

    @Override
    public int count(T x) {
        throw new UnsupportedOperationException("TODO: count");
    }

    @Override
    public int size() {
        throw new UnsupportedOperationException("TODO: size");
    }
}
```

## Hint 1

What can a default method use, given that it can't see a list or a map?

## Hint 2

`contains` asks one of the other methods a question. `addCopies` calls one of them in a loop. In `ListBag`, `count` has to look at every item, and `Objects.equals(a, b)` compares safely when one of them is `null`. In `CountBag`, `add` is the counting pattern from Day 3. How will it know its total size?

## Hint 3

One line of `CountBag.add`:

```java
counts.put(x, counts.getOrDefault(x, 0) + 1);
```

A second field that holds the total saves you from adding up the whole map each time.

## Solution

`Bag.java`

```java
package day14;

/** Day 14: a collection with no order, where an item can appear many times. */
public interface Bag<T> {

    /** Puts one x in the bag. */
    void add(T x);

    /** Returns how many times x is in the bag. */
    int count(T x);

    /** Returns the total number of items in the bag, repeats included. */
    int size();

    /** Returns true if the bag has at least one x. */
    default boolean contains(T x) {
        return count(x) > 0;
    }

    /** Adds x to the bag n times. Throws IllegalArgumentException if n is negative. */
    default void addCopies(T x, int n) {
        if (n < 0) {
            throw new IllegalArgumentException("n can't be negative, got " + n);
        }
        for (int i = 0; i < n; i += 1) {
            add(x);
        }
    }
}
```

`ListBag.java`

```java
package day14;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

/** Day 14: a bag that keeps every item in a list. */
public class ListBag<T> implements Bag<T> {

    private List<T> items = new ArrayList<>();

    @Override
    public void add(T x) {
        items.add(x);
    }

    /** Objects.equals(a, b) is safe when a or b is null. */
    @Override
    public int count(T x) {
        int total = 0;
        for (T item : items) {
            if (Objects.equals(item, x)) {
                total += 1;
            }
        }
        return total;
    }

    @Override
    public int size() {
        return items.size();
    }
}
```

`CountBag.java`

```java
package day14;

import java.util.HashMap;
import java.util.Map;

/** Day 14: a bag that keeps a count for each different item. */
public class CountBag<T> implements Bag<T> {

    private Map<T, Integer> counts = new HashMap<>();
    private int size = 0;

    @Override
    public void add(T x) {
        counts.put(x, counts.getOrDefault(x, 0) + 1);
        size += 1;
    }

    @Override
    public int count(T x) {
        return counts.getOrDefault(x, 0);
    }

    @Override
    public int size() {
        return size;
    }
}
```

## Why it works

The two classes store completely different things, but they keep the same promises, so the same tests pass for both. The default methods are written once, in terms of those promises, and work for any bag anyone ever writes.

The difference is cost. `ListBag.count` looks at every item. `CountBag.count` does one map lookup, but `CountBag` can't give you back the order things were added. An interface lets you switch later without changing the code that uses the bag.
