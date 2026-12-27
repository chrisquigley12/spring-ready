---
id: list-dedupe
title: Clean up repeats
area: cs61b
type: write
topic: linked lists
pattern: stand on the node before
difficulty: 3
minutes: 20
day: 17
runner: java
javaFile: day17/RunList.java
javaTest: day17/RunListTest.java
compareWith:
  id: alist-insert-remove
  because: "removed items must leave no hole"
---
## Prompt

A **run** is a group of equal values next to each other. In `4 4 4 6 4 1 1`, the runs of two or more are `4 4 4` and `1 1`.

`RunList` in `day17/RunList.java` is a singly linked list with a sentinel. Write two methods that change it in place. Neither may create a node, and both must keep `size` correct.

- `collapseRuns()` keeps one value from each run. The example becomes `4 6 4 1`.
- `dropRuns()` removes every run of two or more completely. The example becomes `6 4`.

## Starter

```java
package day17;

/** Day 17: a list of ints with a sentinel, and two ways to clean up repeated values. */
public class RunList {

    private static class Node {
        int item;
        Node next;

        Node(int item, Node next) {
            this.item = item;
            this.next = next;
        }
    }

    /** The first real item is at sentinel.next. */
    private Node sentinel = new Node(0, null);
    private int size = 0;

    /** Makes a list that holds these values in order. */
    public RunList(int... values) {
        for (int i = values.length - 1; i >= 0; i -= 1) {
            sentinel.next = new Node(values[i], sentinel.next);
            size += 1;
        }
    }

    public int size() {
        return size;
    }

    /** Returns the values as text, such as "4 6 4". The empty list is "". */
    public String asText() {
        String text = "";
        for (Node p = sentinel.next; p != null; p = p.next) {
            text += p.item + " ";
        }
        return text.trim();
    }

    /** Keeps one value from each group of equal neighbors. */
    public void collapseRuns() {
        throw new UnsupportedOperationException("TODO: collapseRuns");
    }

    /** Removes every group of two or more equal neighbors completely. */
    public void dropRuns() {
        throw new UnsupportedOperationException("TODO: dropRuns");
    }
}
```

## Hint 1

In which of the two methods can the first real node disappear? Where should your pointer start in each one?

## Hint 2

`collapseRuns`: stand on a real node and look at the next one. If they are equal, remove the next one and **stay**. Otherwise step forward. `dropRuns`: stand on the node *before* a run. Find out whether the next two nodes are equal. If they are, remember the value and remove nodes until it changes.

## Hint 3

The start of `dropRuns`:

```java
Node before = sentinel;
while (before.next != null && before.next.next != null) {
    if (before.next.item == before.next.next.item) {
        int value = before.next.item;
        // remove every node after before that holds value
    }
    // otherwise?
}
```

## Solution

```java
package day17;

/** Day 17: a list of ints with a sentinel, and two ways to clean up repeated values. */
public class RunList {

    private static class Node {
        int item;
        Node next;

        Node(int item, Node next) {
            this.item = item;
            this.next = next;
        }
    }

    /** The first real item is at sentinel.next. */
    private Node sentinel = new Node(0, null);
    private int size = 0;

    /** Makes a list that holds these values in order. */
    public RunList(int... values) {
        for (int i = values.length - 1; i >= 0; i -= 1) {
            sentinel.next = new Node(values[i], sentinel.next);
            size += 1;
        }
    }

    public int size() {
        return size;
    }

    /** Returns the values as text, such as "4 6 4". The empty list is "". */
    public String asText() {
        String text = "";
        for (Node p = sentinel.next; p != null; p = p.next) {
            text += p.item + " ";
        }
        return text.trim();
    }

    /** Keeps one value from each group of equal neighbors. */
    public void collapseRuns() {
        Node p = sentinel.next;
        while (p != null && p.next != null) {
            if (p.item == p.next.item) {
                p.next = p.next.next;
                size -= 1;
            } else {
                p = p.next;
            }
        }
    }

    /** Removes every group of two or more equal neighbors completely. */
    public void dropRuns() {
        Node before = sentinel;
        while (before.next != null && before.next.next != null) {
            if (before.next.item == before.next.next.item) {
                int value = before.next.item;
                while (before.next != null && before.next.item == value) {
                    before.next = before.next.next;
                    size -= 1;
                }
            } else {
                before = before.next;
            }
        }
    }
}
```

## Why it works

Staying put after a removal is what handles runs longer than two: the new neighbor hasn't been checked yet.

`dropRuns` has to know the value of the run, because once the first copies are gone there is nothing left to compare with. It starts at the sentinel, so removing the first real node is no different from removing any other.

Compare with "Insert and remove in the middle". Both are gap-closing problems because removed items must leave no hole. A linked list moves one arrow, and an array moves the items.
