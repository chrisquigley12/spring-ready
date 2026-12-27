---
id: final-blank-page
title: Blank page, a top list
area: cs61b
type: write
topic: mixed review
pattern: sorted array, comparator and iterator
difficulty: 3
minutes: 25
day: 24
runner: java
javaFile: day24/TopList.java
javaTest: day24/TopListTest.java
---
## Prompt

A game keeps only its best few results. Write `TopList<T>` in `day24/TopList.java`. It holds at most `capacity` items, always in order from best to worst.

- `TopList(capacity, order)` makes an empty list. The comparator puts **better items first**. Throw `IllegalArgumentException` if `capacity` is less than 1.
- `add(x)` puts `x` in its place. If the list is full, the worst item is dropped, and that may be `x` itself. It returns `true` if `x` is in the list afterwards. If `x` ties with items already there, it goes **after** them. Assume `x` is not `null`.
- `size()` returns how many items are held.
- `iterator()` goes from best to worst, so that a for-each loop works.

Store the items in an array of length `capacity`. Don't use `ArrayList`, and don't sort. The fields and the iterator class are up to you.

Before you write code, name the patterns you need. There are at least three.

## Starter

```java
package day24;

import java.util.Comparator;
import java.util.Iterator;
import java.util.NoSuchElementException;

/** Day 24: keeps the best few items, from best to worst. */
public class TopList<T> implements Iterable<T> {

    // Your fields go here.

    /** Makes an empty list. order puts better items first. Throws IllegalArgumentException if capacity < 1. */
    public TopList(int capacity, Comparator<T> order) {
        throw new UnsupportedOperationException("TODO: constructor");
    }

    /** Returns how many items are held. */
    public int size() {
        throw new UnsupportedOperationException("TODO: size");
    }

    /** Puts x in its place, after any ties. Drops the worst item if there is no room. Returns true if x stayed. */
    public boolean add(T x) {
        throw new UnsupportedOperationException("TODO: add");
    }

    /** Returns a new iterator from the best item to the worst. */
    @Override
    public Iterator<T> iterator() {
        throw new UnsupportedOperationException("TODO: iterator");
    }
}
```

## Hint 1

Where have you seen "make room in an array" before? Where have you seen "find the place in a sorted list"?

## Hint 2

`add` has three steps. Find the index where `x` belongs: move past every item that is better than `x` or ties with it. If that index is past the end of the array, `x` isn't good enough. Otherwise shift later items right, drop the last one if the array is full, and store. The iterator is the simplest kind: one index.

## Hint 3

```java
int place = 0;
while (place < size && order.compare(items[place], x) <= 0) {
    place += 1;
}
```

When the array is full, which index should the shifting loop start from, so that it doesn't run off the end?

## Solution

```java
package day24;

import java.util.Comparator;
import java.util.Iterator;
import java.util.NoSuchElementException;

/** Day 24: keeps the best few items, from best to worst. */
public class TopList<T> implements Iterable<T> {

    private T[] items;
    private int size;
    private Comparator<T> order;

    /** Makes an empty list. order puts better items first. Throws IllegalArgumentException if capacity < 1. */
    public TopList(int capacity, Comparator<T> order) {
        if (capacity < 1) {
            throw new IllegalArgumentException("capacity must be at least 1, got " + capacity);
        }
        this.items = (T[]) new Object[capacity];
        this.size = 0;
        this.order = order;
    }

    /** Returns how many items are held. */
    public int size() {
        return size;
    }

    /** Puts x in its place, after any ties. Drops the worst item if there is no room. Returns true if x stayed. */
    public boolean add(T x) {
        int place = 0;
        while (place < size && order.compare(items[place], x) <= 0) {
            place += 1;
        }
        if (place == items.length) {
            return false;
        }
        if (size < items.length) {
            size += 1;
        }
        for (int i = size - 1; i > place; i -= 1) {
            items[i] = items[i - 1];
        }
        items[place] = x;
        return true;
    }

    /** Returns a new iterator from the best item to the worst. */
    @Override
    public Iterator<T> iterator() {
        return new TopIterator();
    }

    private class TopIterator implements Iterator<T> {
        private int index = 0;

        @Override
        public boolean hasNext() {
            return index < size;
        }

        @Override
        public T next() {
            if (!hasNext()) {
                throw new NoSuchElementException();
            }
            T result = items[index];
            index += 1;
            return result;
        }
    }
}
```

## Why it works

The array is sorted before and after every `add`, so finding a place is one walk and making room is one shift. When the list is full, starting the shift one box earlier overwrites the worst item. That is all it takes to drop it.

The `<=` in the search is what puts a tie after the older items. With `<`, a new result would push an equal older one down.

You used an array with a size, a shift, a comparator, an exception and an iterator in one class. None of them was new. Choosing them was the exercise.
