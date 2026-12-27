---
id: sllist-core
title: Write a linked list from nothing
area: cs61b
type: write
topic: singly linked lists
pattern: wrapper class
difficulty: 3
minutes: 25
day: 10
runner: java
javaFile: day10/SLList.java
javaTest: day10/SLListTest.java
compareWith:
  id: intlist-basics
  because: every method is a walk along the nodes until null
---
## Prompt

Write the whole class in `day10/SLList.java`: the private nested node class, the instance variables, the constructor, and five methods. The tests use only the public methods, so the inside is up to you.

- `addFirst(x)`, `size()`, `get(i)`, `indexOf(x)`
- `addAllFrom(other)`: adds all of `other`'s values to the end of this list. Make a new node for each value, so the two lists stay separate.

`size()` must not walk the list. One test adds a list to itself, so think about what your loop does when `other` is `this`.

Write the first four methods and run the tests before you start on `addAllFrom`.

## Starter

```java
package day10;

/** Day 10: a list of ints that hides its nodes. size() must take the same time however long the list is. */
public class SLList {
    // Declare a private nested node class and your instance variables here.

    /** Creates an empty list. */
    public SLList() {
        throw new UnsupportedOperationException("TODO: SLList constructor");
    }

    /** Adds x to the front of this list. */
    public void addFirst(int x) {
        throw new UnsupportedOperationException("TODO: addFirst");
    }

    /** Returns how many values are in this list. */
    public int size() {
        throw new UnsupportedOperationException("TODO: size");
    }

    /** Returns the value at position i, counting from 0. i is always a real position. */
    public int get(int i) {
        throw new UnsupportedOperationException("TODO: get");
    }

    /** Returns the position of the first x, or -1 if x isn't in this list. */
    public int indexOf(int x) {
        throw new UnsupportedOperationException("TODO: indexOf");
    }

    /**
     * Adds every value of other to the end of this list, in order.
     * other keeps its own values, unless other is this same list.
     */
    public void addAllFrom(SLList other) {
        throw new UnsupportedOperationException("TODO: addAllFrom");
    }
}
```

## Hint 1

Draw an empty list first. What are the values of your variables before anyone adds anything? Then draw a list with two items and label every box.

## Hint 2

You need a node class with `item` and `next`, a variable for the first node, and one for the size. `addFirst` changes the first two of those and nothing else. For `addAllFrom`, find the last node, then hook on one new node per value. An empty list has no last node, so that case needs its own line. And if you stop when `other` runs out of nodes, will that ever happen when `other` is this list?

## Hint 3

```java
private static class IntNode {
    int item;
    IntNode next;
    // constructor
}

private IntNode first;
private int size;
```

In `addAllFrom`, save `other.size` in a variable before you add anything, and copy exactly that many values.

## Solution

```java
package day10;

/** Day 10: a list of ints that hides its nodes. size() must take the same time however long the list is. */
public class SLList {
    private static class IntNode {
        int item;
        IntNode next;

        IntNode(int item, IntNode next) {
            this.item = item;
            this.next = next;
        }
    }

    /** The first node, or null if the list is empty. */
    private IntNode first;
    private int size;

    /** Creates an empty list. */
    public SLList() {
        first = null;
        size = 0;
    }

    /** Adds x to the front of this list. */
    public void addFirst(int x) {
        first = new IntNode(x, first);
        size += 1;
    }

    /** Returns how many values are in this list. */
    public int size() {
        return size;
    }

    /** Returns the value at position i, counting from 0. i is always a real position. */
    public int get(int i) {
        IntNode p = first;
        while (i > 0) {
            p = p.next;
            i -= 1;
        }
        return p.item;
    }

    /** Returns the position of the first x, or -1 if x isn't in this list. */
    public int indexOf(int x) {
        int i = 0;
        for (IntNode p = first; p != null; p = p.next) {
            if (p.item == x) {
                return i;
            }
            i += 1;
        }
        return -1;
    }

    /**
     * Adds every value of other to the end of this list, in order.
     * other keeps its own values, unless other is this same list.
     */
    public void addAllFrom(SLList other) {
        IntNode last = first;
        while (last != null && last.next != null) {
            last = last.next;
        }
        int count = other.size;
        IntNode from = other.first;
        for (int i = 0; i < count; i += 1) {
            IntNode added = new IntNode(from.item, null);
            if (last == null) {
                first = added;
            } else {
                last.next = added;
            }
            last = added;
            from = from.next;
        }
        size += count;
    }
}
```

## Why it works

Two things are always true: `first` is the first node or `null`, and `size` equals the number of nodes. Every method can rely on them, and every method that changes the list has to keep them true. `size` is stored, so asking for it takes one step.

When a list is added to itself, the end keeps moving away as you add to it. Deciding the count first makes the loop finite.

The `if (last == null)` in `addAllFrom` is there only for the empty list. The next lesson shows a way to get rid of it.

Both this and `intlist-basics` use the same loop because every method is a walk along the nodes until null.
