---
id: sllist-iterator
title: Loop over a linked list
area: cs61b
type: write
topic: iterators
pattern: iterator over nodes
difficulty: 2
minutes: 25
day: 18
runner: java
javaFile: day18/LinkedBag.java
javaTest: day18/LinkedBagTest.java
---
## Prompt

`LinkedBag<T>` in `day18/LinkedBag.java` is a singly linked list with a sentinel. It can add items, but nobody can read them yet. Make it iterable, then use your own for-each loop.

- `iterator()` returns a new iterator that goes from the first item to the last. `next()` throws `NoSuchElementException` when nothing is left. Items can be `null`.
- `join(separator)` returns the items as one string with `separator` between them. The items 3, 8, 5 with `"-"` give `"3-8-5"`. An empty list gives `""`.
- `sameItems(other)` returns whether both lists have equal items in the same order. Use two iterators at once. Don't use `size` or indexes.

`join` and `sameItems` must take a single walk through each list. The class has no `get`, and you shouldn't add one.

## Starter

```java
package day18;

import java.util.Iterator;
import java.util.NoSuchElementException;
import java.util.Objects;

/** Day 18: a singly linked list that you can use in a for-each loop. */
public class LinkedBag<T> implements Iterable<T> {

    private class Node {
        T item;
        Node next;

        Node(T item, Node next) {
            this.item = item;
            this.next = next;
        }
    }

    /** The first real item is at sentinel.next. */
    private Node sentinel = new Node(null, null);
    private Node last = sentinel;

    /** Adds x to the end. */
    public void addLast(T x) {
        last.next = new Node(x, null);
        last = last.next;
    }

    /** Returns a new iterator from the first item to the last. Write its class as a private inner class below. */
    @Override
    public Iterator<T> iterator() {
        throw new UnsupportedOperationException("TODO: iterator");
    }

    /** Returns the items as one string, with separator between them. */
    public String join(String separator) {
        throw new UnsupportedOperationException("TODO: join");
    }

    /** Returns true if both lists have equal items in the same order. Objects.equals(a, b) is safe with null. */
    public boolean sameItems(LinkedBag<T> other) {
        throw new UnsupportedOperationException("TODO: sameItems");
    }
}
```

## Hint 1

In the array version, the bookmark was an index. What is the natural bookmark in a linked list?

## Hint 2

The iterator holds the node whose item comes next. It is done when that node is `null`. Note that this is not the same as the *item* being `null`. In `join`, decide when a separator is needed. In `sameItems`, step both iterators together while both have more. Then look at how the loop ended.

## Hint 3

```java
private class NodeIterator implements Iterator<T> {
    private Node current = sentinel.next;

    // hasNext and next go here
}
```

After the loop in `sameItems`, what must be true about both iterators if the lists are the same?

## Solution

```java
package day18;

import java.util.Iterator;
import java.util.NoSuchElementException;
import java.util.Objects;

/** Day 18: a singly linked list that you can use in a for-each loop. */
public class LinkedBag<T> implements Iterable<T> {

    private class Node {
        T item;
        Node next;

        Node(T item, Node next) {
            this.item = item;
            this.next = next;
        }
    }

    /** The first real item is at sentinel.next. */
    private Node sentinel = new Node(null, null);
    private Node last = sentinel;

    /** Adds x to the end. */
    public void addLast(T x) {
        last.next = new Node(x, null);
        last = last.next;
    }

    /** Returns a new iterator from the first item to the last. Write its class as a private inner class below. */
    @Override
    public Iterator<T> iterator() {
        return new NodeIterator();
    }

    /** Returns the items as one string, with separator between them. */
    public String join(String separator) {
        String result = "";
        boolean first = true;
        for (T item : this) {
            if (!first) {
                result += separator;
            }
            result += item;
            first = false;
        }
        return result;
    }

    /** Returns true if both lists have equal items in the same order. Objects.equals(a, b) is safe with null. */
    public boolean sameItems(LinkedBag<T> other) {
        Iterator<T> mine = iterator();
        Iterator<T> theirs = other.iterator();
        while (mine.hasNext() && theirs.hasNext()) {
            if (!Objects.equals(mine.next(), theirs.next())) {
                return false;
            }
        }
        return !mine.hasNext() && !theirs.hasNext();
    }

    private class NodeIterator implements Iterator<T> {
        private Node current = sentinel.next;

        @Override
        public boolean hasNext() {
            return current != null;
        }

        @Override
        public T next() {
            if (!hasNext()) {
                throw new NoSuchElementException();
            }
            T result = current.item;
            current = current.next;
            return result;
        }
    }
}
```

## Why it works

An outside class can't see `Node`, so before today a user of this list had no fast way to read it. A `get(i)` method would walk from the front for every item. The iterator remembers the node, so the whole list takes one walk.

`sameItems` has to check both ends after the loop. If only one iterator is finished, one list is a longer version of the other.
