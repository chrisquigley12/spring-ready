---
id: dllist-circular-sentinel
title: Links both ways, in a circle
area: cs61b
day: 11
minutes: 12
summary: "Add prev links and join the ends, so both ends are one step away and no step can reach null."
links: [61b-textbook-ch07, 61b-lec07-slides-fa26, 61b-lec07-video-fa26, 61b-disc03-fa26]
---
## Recall

Answer from memory. The lessons to check are both from Day 10.

1. With a sentinel, where is the first real item?
2. To remove the last item of a singly linked list, how many nodes do you visit?
3. Why must you stand on the node **before** the one you remove?

## Two problems with one-way links

In a singly linked list, reaching the end means walking the whole list. Remembering the last node helps you add there, but not remove. To remove the last node you need the one before it, and nothing points backward.

So give every node a second arrow, `prev`. This is a **doubly linked list**, or DLList.

## Make it a circle

The two ends would still be special: `null` before the first node and `null` after the last. Use one sentinel for both ends and join them up:

```text
two items, A and B:

   +--> [ sentinel ] <--> [ A ] <--> [ B ] <--+
   |                                          |
   +------------------------------------------+

empty:

   sentinel.next is the sentinel itself
   sentinel.prev is the sentinel itself
```

- The first item is `sentinel.next`.
- The last item is `sentinel.prev`.
- No `next` or `prev` is ever `null`.

To visit every item, start at `sentinel.next` and stop when you are back at the sentinel.

```java
public class Ring {
    static class Node {
        String item;
        Node prev;
        Node next;
    }

    Node sentinel;

    Ring() {
        sentinel = new Node();
        sentinel.next = sentinel;
        sentinel.prev = sentinel;
    }

    int count() {
        int count = 0;
        for (Node p = sentinel.next; p != sentinel; p = p.next) {
            count += 1;
        }
        return count;
    }
}
```

```java
Ring r = new Ring();
IO.println(r.count()); // 0
IO.println(r.sentinel.next == r.sentinel); // true
```

## Counting arrows

**Putting a node between two neighbors takes four assignments.** Two set the new node's own arrows. Two make the neighbors point to it. Do the new node's arrows first, because they only read the old links and break nothing.

**Taking a node out takes two.** Its neighbors need to point past it, one in each direction.

If text comes out right forward and wrong backward, you missed a `prev`.

## Worked example

**Task:** given a node `p` that is in the list and isn't the sentinel, take it out.

1. *Draw three boxes:* left neighbor, `p`, right neighbor. Give them names: `p.prev` and `p.next`.
2. *Which arrow leads into `p` from the left?* The `next` of `p.prev`. It should go to `p.next`.
3. *Which one leads in from the right?* The `prev` of `p.next`. It should go to `p.prev`.

```java
static void remove(Ring.Node p) {
    p.prev.next = p.next;
    p.next.prev = p.prev;
}
```

4. *What if `p` is the only item?* Both neighbors are the sentinel. The first line makes `sentinel.next` the sentinel, and the second does the same for `prev`. That is the empty list. Nothing special was needed.
5. *First or last item?* One neighbor is the sentinel, and the same lines work.

Try it on a list with one item, linked by hand:

```java
Ring r = new Ring();
Ring.Node only = new Ring.Node();
only.item = "A";
only.prev = r.sentinel;
only.next = r.sentinel;
r.sentinel.next = only;
r.sentinel.prev = only;
IO.println(r.count()); // 1
remove(only);
IO.println(r.count()); // 0
```

With a singly linked list you would have needed to walk from the front to find the node before `p`. Here it's one step away.

## Your turn

Draw a list with items A and B. You want to put X between them. Write the four assignments, using only `a`, `b` and `x` as names. Then swap the order of any two lines and check whether it still works.

## Common mistakes

- **Stopping at `null`.** `while (p != null)` never ends in a circle. The condition is `p != sentinel`.
- **Leaving the sentinel's arrows unset.** A new `Node` starts with `null` in both. The first method you call throws `NullPointerException`.
- **Overwriting a link you still need.** After `p.prev = x;`, `p.prev` no longer leads to the old neighbor. Change it last, or save the neighbor in a variable first.
