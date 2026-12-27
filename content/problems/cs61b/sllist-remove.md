---
id: sllist-remove
title: Remove from a linked list
area: cs61b
type: write
topic: singly linked lists
pattern: stop one node early
difficulty: 3
minutes: 20
day: 10
runner: java
javaFile: day10/ShrinkingList.java
javaTest: day10/ShrinkingListTest.java
compareWith:
  id: intlist-in-place
  because: removing a node means changing the arrow in the node before it
---
## Prompt

`day10/ShrinkingList.java` has a working list with a sentinel. Add two methods.

- `removeOne(x)`: removes the first `x` and returns `true`, or returns `false` if there isn't one.
- `removeEvery(x)`: removes every `x` and returns how many were removed.

You shouldn't need a special case for the first node or for an empty list. Keep `size` right.

## Starter

```java
package day10;

/** Day 10: removing from a list with a sentinel. The fields and the first few methods are written for you. */
public class ShrinkingList {

    private static class IntNode {
        int item;
        IntNode next;

        IntNode(int item, IntNode next) {
            this.item = item;
            this.next = next;
        }
    }

    /** The first real item is at sentinel.next. The sentinel is never null. */
    private IntNode sentinel;
    private int size;

    /** Creates a list with these values in order. new ShrinkingList() is empty. */
    public ShrinkingList(int... values) {
        sentinel = new IntNode(0, null);
        for (int i = values.length - 1; i >= 0; i -= 1) {
            sentinel.next = new IntNode(values[i], sentinel.next);
        }
        size = values.length;
    }

    /** Returns how many values are in this list. */
    public int size() {
        return size;
    }

    /** Returns the values as text, such as "5 6 2". The empty list is "". */
    public String asText() {
        String text = "";
        for (IntNode p = sentinel.next; p != null; p = p.next) {
            text += p.item + " ";
        }
        return text.trim();
    }

    /** Removes the first x from this list and returns true. Returns false if x isn't there. */
    public boolean removeOne(int x) {
        throw new UnsupportedOperationException("TODO: removeOne");
    }

    /** Removes every x from this list. Returns how many were removed. */
    public int removeEvery(int x) {
        throw new UnsupportedOperationException("TODO: removeEvery");
    }
}
```

## Hint 1

If `p` is on the node you want to remove, can you reach the arrow that has to change?

## Hint 2

Start `p` at the sentinel and always look at `p.next`, one node ahead. To remove that node, point `p.next` past it. In `removeEvery`, think about 5 -> 5: after a removal, `p.next` is a node you haven't looked at yet.

## Hint 3

```java
IntNode p = sentinel;
while (p.next != null) {
    if (p.next.item == x) {
        // skip that node. Should p move?
    }
    // ...
}
```

## Solution

```java
package day10;

/** Day 10: removing from a list with a sentinel. The fields and the first few methods are written for you. */
public class ShrinkingList {

    private static class IntNode {
        int item;
        IntNode next;

        IntNode(int item, IntNode next) {
            this.item = item;
            this.next = next;
        }
    }

    /** The first real item is at sentinel.next. The sentinel is never null. */
    private IntNode sentinel;
    private int size;

    /** Creates a list with these values in order. new ShrinkingList() is empty. */
    public ShrinkingList(int... values) {
        sentinel = new IntNode(0, null);
        for (int i = values.length - 1; i >= 0; i -= 1) {
            sentinel.next = new IntNode(values[i], sentinel.next);
        }
        size = values.length;
    }

    /** Returns how many values are in this list. */
    public int size() {
        return size;
    }

    /** Returns the values as text, such as "5 6 2". The empty list is "". */
    public String asText() {
        String text = "";
        for (IntNode p = sentinel.next; p != null; p = p.next) {
            text += p.item + " ";
        }
        return text.trim();
    }

    /** Removes the first x from this list and returns true. Returns false if x isn't there. */
    public boolean removeOne(int x) {
        IntNode p = sentinel;
        while (p.next != null) {
            if (p.next.item == x) {
                p.next = p.next.next;
                size -= 1;
                return true;
            }
            p = p.next;
        }
        return false;
    }

    /** Removes every x from this list. Returns how many were removed. */
    public int removeEvery(int x) {
        int removed = 0;
        IntNode p = sentinel;
        while (p.next != null) {
            if (p.next.item == x) {
                p.next = p.next.next;
                removed += 1;
            } else {
                p = p.next;
            }
        }
        size -= removed;
        return removed;
    }
}
```

## Why it works

Looking one node ahead keeps you on the node whose arrow must change. The sentinel gives even the first item a node before it, so it isn't special. In `removeEvery`, `p` moves only when nothing was removed. It's the same mistake as in `find-the-bug`: if you move after a removal, you skip whatever slid into the gap.

Both this and `intlist-in-place` skip nodes because removing a node means changing the arrow in the node before it.
