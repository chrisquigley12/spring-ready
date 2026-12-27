---
id: reteach-list-insert
title: Insert into a sorted list
area: cs61b
type: write
topic: linked lists
pattern: stand on the node before
difficulty: 1
minutes: 20
day: 17
runner: java
javaFile: reteach17/SortedList.java
javaTest: reteach17/SortedListTest.java
---
## Prompt

`SortedList` in `reteach17/SortedList.java` is a singly linked list with a sentinel. Its values always go from small to large. Write three short methods, in this order.

- `addAfter(p, x)` puts a new node holding `x` right after node `p`, and adds 1 to `size`.
- `lastBelow(x)` returns the last node whose value is less than `x`. If there isn't one, it returns the sentinel.
- `add(x)` inserts `x` so that the list stays sorted. Use the two methods above.

## Starter

```java
package reteach17;

/** Day 17, second look: a list of ints that stays sorted from small to large. */
public class SortedList {

    static class Node {
        int item;
        Node next;

        Node(int item, Node next) {
            this.item = item;
            this.next = next;
        }
    }

    /** The first real item is at sentinel.next. The sentinel's own item means nothing. */
    Node sentinel = new Node(0, null);
    private int size = 0;

    public int size() {
        return size;
    }

    /** Returns the values as text, such as "3 8 10". The empty list is "". */
    public String asText() {
        String text = "";
        for (Node p = sentinel.next; p != null; p = p.next) {
            text += p.item + " ";
        }
        return text.trim();
    }

    /** Puts a new node holding x right after p. */
    void addAfter(Node p, int x) {
        throw new UnsupportedOperationException("TODO: addAfter");
    }

    /** Returns the last node whose value is less than x, or the sentinel if there isn't one. */
    Node lastBelow(int x) {
        throw new UnsupportedOperationException("TODO: lastBelow");
    }

    /** Inserts x so that the list stays sorted. */
    public void add(int x) {
        throw new UnsupportedOperationException("TODO: add");
    }
}
```

## Hint 1

If you add 9 to `3 8 10`, which node's arrow has to change?

## Hint 2

`addAfter` changes two arrows, and the new node's own arrow comes first. `lastBelow` starts at the sentinel and steps forward while the *next* node exists and is still less than `x`. Then `add` is one line.

## Hint 3

```java
while (p.next != null && p.next.item < x) {
    p = p.next;
}
```

What does this loop do on an empty list?

## Solution

```java
package reteach17;

/** Day 17, second look: a list of ints that stays sorted from small to large. */
public class SortedList {

    static class Node {
        int item;
        Node next;

        Node(int item, Node next) {
            this.item = item;
            this.next = next;
        }
    }

    /** The first real item is at sentinel.next. The sentinel's own item means nothing. */
    Node sentinel = new Node(0, null);
    private int size = 0;

    public int size() {
        return size;
    }

    /** Returns the values as text, such as "3 8 10". The empty list is "". */
    public String asText() {
        String text = "";
        for (Node p = sentinel.next; p != null; p = p.next) {
            text += p.item + " ";
        }
        return text.trim();
    }

    /** Puts a new node holding x right after p. */
    void addAfter(Node p, int x) {
        p.next = new Node(x, p.next);
        size += 1;
    }

    /** Returns the last node whose value is less than x, or the sentinel if there isn't one. */
    Node lastBelow(int x) {
        Node p = sentinel;
        while (p.next != null && p.next.item < x) {
            p = p.next;
        }
        return p;
    }

    /** Inserts x so that the list stays sorted. */
    public void add(int x) {
        addAfter(lastBelow(x), x);
    }
}
```

## Why it works

`lastBelow` looks one node ahead, so it stops on the node whose arrow has to change. It can't walk off the end, because it checks `p.next` before it uses it.

The sentinel is a real node with an arrow, so "insert at the front" and "insert into an empty list" are both just "insert after the sentinel".
