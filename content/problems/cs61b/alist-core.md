---
id: alist-core
title: Build an array list
area: cs61b
type: write
topic: array lists
pattern: array plus size
difficulty: 2
minutes: 25
day: 12
runner: java
javaFile: day12/AList.java
javaTest: day12/AListTest.java
links: [61b-textbook-ch08]
---
## Prompt

Write the core of a generic array list in `day12/AList.java`. The fields and `capacity()` are given.

- `AList(startingCapacity)` makes an empty list with that many boxes. Assume it is at least 1.
- `size()` returns the number of items.
- `get(i)` returns item `i`. Assume `i` is valid.
- `addLast(x)` adds to the end. If the array is full, it doubles first.
- `removeLast()` removes and returns the last item, or returns `null` if the list is empty. It must not keep the removed item in the array.
- `addAll(xs)` adds every item of an array, in order. It may make **at most one** new array, however long `xs` is. If the items don't fit, double the capacity until they do, then copy once.

`null` is allowed as an item.

## Starter

```java
package day12;

/** Day 12: a list of any type, stored in an array that grows. */
public class AList<T> {

    private T[] items;
    private int size;

    /** Makes an empty list with room for startingCapacity items. Assume startingCapacity is at least 1. */
    public AList(int startingCapacity) {
        throw new UnsupportedOperationException("TODO: constructor");
    }

    /** Returns the number of boxes in the array, used or not. The tests use this. */
    public int capacity() {
        return items.length;
    }

    /** Returns the number of items in the list. */
    public int size() {
        throw new UnsupportedOperationException("TODO: size");
    }

    /** Returns item i. Assume 0 <= i < size(). */
    public T get(int i) {
        throw new UnsupportedOperationException("TODO: get");
    }

    /** Adds x to the end. If the array is full, doubles it first. */
    public void addLast(T x) {
        throw new UnsupportedOperationException("TODO: addLast");
    }

    /** Removes and returns the last item, or returns null if the list is empty. */
    public T removeLast() {
        throw new UnsupportedOperationException("TODO: removeLast");
    }

    /** Adds every item of xs to the end, in order. Makes at most one new array. */
    public void addAll(T[] xs) {
        throw new UnsupportedOperationException("TODO: addAll");
    }
}
```

## Hint 1

Which two methods need to copy the array? Could one private method serve both?

## Hint 2

Write `private void resize(int capacity)` first. `addLast` checks for a full array, calls `resize`, then stores at `items[size]`. For `addAll`, work out the final capacity in a loop using only an `int`. Don't touch the array until you know the answer.

## Hint 3

The capacity part of `addAll`:

```java
int capacity = items.length;
while (capacity < size + xs.length) {
    capacity *= 2;
}
```

What should happen when `capacity` comes out of this loop unchanged?

## Solution

```java
package day12;

/** Day 12: a list of any type, stored in an array that grows. */
public class AList<T> {

    private T[] items;
    private int size;

    /** Makes an empty list with room for startingCapacity items. Assume startingCapacity is at least 1. */
    public AList(int startingCapacity) {
        items = (T[]) new Object[startingCapacity];
        size = 0;
    }

    /** Returns the number of boxes in the array, used or not. The tests use this. */
    public int capacity() {
        return items.length;
    }

    /** Returns the number of items in the list. */
    public int size() {
        return size;
    }

    /** Returns item i. Assume 0 <= i < size(). */
    public T get(int i) {
        return items[i];
    }

    /** Adds x to the end. If the array is full, doubles it first. */
    public void addLast(T x) {
        if (size == items.length) {
            resize(items.length * 2);
        }
        items[size] = x;
        size += 1;
    }

    /** Removes and returns the last item, or returns null if the list is empty. */
    public T removeLast() {
        if (size == 0) {
            return null;
        }
        T last = items[size - 1];
        items[size - 1] = null;
        size -= 1;
        return last;
    }

    /** Adds every item of xs to the end, in order. Makes at most one new array. */
    public void addAll(T[] xs) {
        int capacity = items.length;
        while (capacity < size + xs.length) {
            capacity *= 2;
        }
        if (capacity > items.length) {
            resize(capacity);
        }
        for (T x : xs) {
            items[size] = x;
            size += 1;
        }
    }

    /** Moves the items to a new array with the given number of boxes. */
    private void resize(int capacity) {
        T[] bigger = (T[]) new Object[capacity];
        for (int i = 0; i < size; i += 1) {
            bigger[i] = items[i];
        }
        items = bigger;
    }
}
```

## Why it works

Every method keeps the same promise: the real items are in boxes 0 through `size - 1`, in order. `addLast` can rely on it and has to restore it. `removeLast` sets the box to `null` so the array doesn't keep an unused object alive.

Finding the capacity before copying is what makes `addAll` cheap. Calling `addLast` in a loop would give the right list, but it could copy the early items several times.
