---
id: fill-dllist-insert
title: Keep a doubly linked list in order
area: cs61b
type: fill
topic: doubly linked lists
pattern: four arrows per insert
difficulty: 3
minutes: 10
day: 11
runner: none
answers:
  - ["sentinel.next", "this.sentinel.next"]
  - ["p != sentinel", "sentinel != p", "p != this.sentinel"]
  - ["p"]
  - ["p.prev"]
  - ["p.prev.next", "added.prev.next"]
  - ["p.prev", "added.next.prev"]
---
## Prompt

`SortedRing` keeps its numbers in increasing order in a circular doubly linked list with a sentinel. Fill in `insert`.

## Starter

```java
public class SortedRing {
    private static class Node {
        int item;
        Node prev;
        Node next;
    }

    private Node sentinel;

    public SortedRing() {
        sentinel = new Node();
        sentinel.prev = sentinel;
        sentinel.next = sentinel;
    }

    /** Adds x so that the numbers stay in increasing order. */
    public void insert(int x) {
        // Find the first node that x should go in front of.
        Node p = __1__;
        while (__2__ && p.item < x) {
            p = p.next;
        }
        Node added = new Node();
        added.item = x;
        added.next = __3__;
        added.prev = __4__;
        __5__ = added;
        __6__ = added;
    }
}
```

## Hint 1

How do you know you have gone all the way around a circle? There is no `null` to find.

## Hint 2

The new node goes just before `p`. First point the new node's two arrows at its neighbors. Then point the two neighbors at the new node. If `x` is the largest, `p` ends up on the sentinel. Does "just before the sentinel" still make sense?

## Hint 3

The neighbors are `p` and `p.prev`. The last two blanks are the `next` of one and the `prev` of the other. Order matters: once `p.prev` has changed, it no longer leads to the old neighbor.

## Solution

```java
public void insert(int x) {
    Node p = sentinel.next;
    while (p != sentinel && p.item < x) {
        p = p.next;
    }
    Node added = new Node();
    added.item = x;
    added.next = p;
    added.prev = p.prev;
    p.prev.next = added;
    p.prev = added;
}
```

## Why it works

Every insert into a doubly linked list sets four arrows: two that leave the new node and two that lead to it. `p.prev` is changed last because the line above still needs it. In an empty list, `p` and `p.prev` are both the sentinel and the same four lines work. "Just before the sentinel" is the end of the list.
