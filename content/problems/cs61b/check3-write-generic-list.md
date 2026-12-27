---
id: check3-write-generic-list
title: "Checkpoint 3: a generic list"
area: cs61b
type: write
topic: generics
pattern: stand on the node before
difficulty: 3
minutes: 20
day: 23
runner: java
javaFile: check3/Shelf.java
javaTest: check3/ShelfTest.java
---
## Prompt

`Shelf<T>` in `check3/Shelf.java` is a singly linked list with a sentinel. The constructor and `toList` are given. Write two methods.

- `moveToBack(x)` finds the **first** item equal to `x` and moves it to the end. The others keep their order. It returns `true` if it found one and `false` otherwise. Move the node itself: no `new`. Items can be `null`, and so can `x`.
- `first(order)` returns the item that comes first according to a comparator. If several tie, return the earliest on the shelf. Return `null` if the shelf is empty. Assume no item is `null` for this method.

There is no `last` pointer and no `size`.

## Starter

```java
package check3;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Objects;

/** Checkpoint 3: a singly linked list of any type, with a sentinel. */
public class Shelf<T> {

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

    /** Makes a shelf that holds these items in order. */
    public Shelf(List<T> items) {
        for (int i = items.size() - 1; i >= 0; i -= 1) {
            sentinel.next = new Node(items.get(i), sentinel.next);
        }
    }

    /** Returns the items in order. Throws IllegalStateException if the links form a loop. */
    public List<T> toList() {
        List<T> result = new ArrayList<>();
        for (Node p = sentinel.next; p != null; p = p.next) {
            result.add(p.item);
            if (result.size() > 1000) {
                throw new IllegalStateException("the links form a loop");
            }
        }
        return result;
    }

    /** Moves the first item equal to x to the end. Returns false if there is none. Creates no nodes. */
    public boolean moveToBack(T x) {
        throw new UnsupportedOperationException("TODO: moveToBack");
    }

    /** Returns the item that comes first according to order, or null if the shelf is empty. */
    public T first(Comparator<T> order) {
        throw new UnsupportedOperationException("TODO: first");
    }
}
```

## Hint 1

To take a node out, which node do you need to be standing on?

## Hint 2

`moveToBack` has three parts: stop on the node before the match, unlink the match, then walk on to the end and attach it. Its own `next` has to become `null` at some point. `Objects.equals(a, b)` handles `null`. `first` is "best so far" over nodes.

## Hint 3

```java
Node before = sentinel;
while (before.next != null && !Objects.equals(before.next.item, x)) {
    before = before.next;
}
```

What are the two reasons this loop can stop, and how do you tell them apart?

## Solution

```java
package check3;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Objects;

/** Checkpoint 3: a singly linked list of any type, with a sentinel. */
public class Shelf<T> {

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

    /** Makes a shelf that holds these items in order. */
    public Shelf(List<T> items) {
        for (int i = items.size() - 1; i >= 0; i -= 1) {
            sentinel.next = new Node(items.get(i), sentinel.next);
        }
    }

    /** Returns the items in order. Throws IllegalStateException if the links form a loop. */
    public List<T> toList() {
        List<T> result = new ArrayList<>();
        for (Node p = sentinel.next; p != null; p = p.next) {
            result.add(p.item);
            if (result.size() > 1000) {
                throw new IllegalStateException("the links form a loop");
            }
        }
        return result;
    }

    /** Moves the first item equal to x to the end. Returns false if there is none. Creates no nodes. */
    public boolean moveToBack(T x) {
        Node before = sentinel;
        while (before.next != null && !Objects.equals(before.next.item, x)) {
            before = before.next;
        }
        if (before.next == null) {
            return false;
        }
        Node moved = before.next;
        before.next = moved.next;
        moved.next = null;
        Node p = before;
        while (p.next != null) {
            p = p.next;
        }
        p.next = moved;
        return true;
    }

    /** Returns the item that comes first according to order, or null if the shelf is empty. */
    public T first(Comparator<T> order) {
        if (sentinel.next == null) {
            return null;
        }
        T best = sentinel.next.item;
        for (Node p = sentinel.next; p != null; p = p.next) {
            if (order.compare(p.item, best) < 0) {
                best = p.item;
            }
        }
        return best;
    }
}
```

## Why it works

If the match is already last, it is unlinked and then attached to the node before it, so nothing changes and no special case is needed. If it is the only item, the node before is the sentinel, and the same lines work.

Forgetting `moved.next = null` leaves the moved node pointing at its old neighbor. The list then becomes a loop, and the next walk never ends.
