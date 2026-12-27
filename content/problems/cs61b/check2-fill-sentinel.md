---
id: check2-fill-sentinel
title: "Checkpoint 2: move to the front"
area: cs61b
type: fill
topic: doubly linked lists
pattern: relink around a sentinel
difficulty: 3
minutes: 8
day: 16
runner: none
answers:
  - ["n.next", "(n.next)"]
  - ["n.prev", "(n.prev)"]
  - ["sentinel", "this.sentinel"]
  - ["sentinel.next", "this.sentinel.next"]
  - ["n"]
  - ["n"]
links: [61b-disc03-fa26]
---
## Prompt

`Recent` is a circular doubly linked list with a sentinel. When an item is used again, its node moves to the front. No node is created or thrown away.

`moveToFront(n)` is given a node that is in the list. It has to work even when `n` is already first, last or the only node. Fill in the blanks. Lines run in the order shown.

## Starter

```java
public class Recent {
    static class Node {
        String item;
        Node prev;
        Node next;
    }

    Node sentinel;

    void moveToFront(Node n) {
        // Take n out of the list.
        n.prev.next = __1__;
        n.next.prev = __2__;

        // Put n between the sentinel and the first node.
        n.prev = __3__;
        n.next = __4__;
        sentinel.next.prev = __5__;
        sentinel.next = __6__;
    }
}
```

## Hint 1

Draw the sentinel and three nodes, and move the last one. How many arrows change?

## Hint 2

The first half makes `n`'s two neighbors point at each other. `n` still remembers them, because its own arrows haven't changed yet. In the second half, `n`'s own arrows are set first, while `sentinel.next` still means the old first node.

## Hint 3

```java
n.prev.next = n.next;
```

Write the mirror image for the other direction. For the second half, say out loud: "the node after the sentinel is the old front".

## Solution

```java
public class Recent {
    static class Node {
        String item;
        Node prev;
        Node next;
    }

    Node sentinel;

    void moveToFront(Node n) {
        // Take n out of the list.
        n.prev.next = n.next;
        n.next.prev = n.prev;

        // Put n between the sentinel and the first node.
        n.prev = sentinel;
        n.next = sentinel.next;
        sentinel.next.prev = n;
        sentinel.next = n;
    }
}
```

## Why it works

Because the list is a circle with a sentinel, `n` always has a node on both sides, so no case needs an `if`. If `n` was already first, the first half takes it out completely and the second half puts it back in the same place.

The order of the last two lines matters. If `sentinel.next = n` ran first, then `sentinel.next.prev = n` would make `n` point at itself.
