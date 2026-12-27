---
id: trace-dllist-links
title: Links in both directions
area: cs61b
type: trace
topic: doubly linked lists
pattern: circular list with a sentinel
difficulty: 2
minutes: 8
day: 11
runner: none
answers:
  - ["B"]
  - ["S"]
  - ["S"]
  - ["B"]
  - ["true", "yes"]
---
## Prompt

`s` is the sentinel of a circular list. Draw three boxes, each with two arrows.

```java
public class Node {
    String item;
    Node prev;
    Node next;

    public Node(String item) {
        this.item = item;
    }
}
```

```java
Node s = new Node("S");
Node a = new Node("A");
Node b = new Node("B");
s.next = a;
a.prev = s;
a.next = b;
b.prev = a;
b.next = s;
s.prev = b;

a.prev.next = a.next;
a.next.prev = a.prev;
```

After all of these lines, what is

1. `s.next.item`
2. `b.prev.item`
3. `s.next.next.item`
4. `a.next.item`
5. `s.prev == s.next`

## Hint 1

After the first nine lines, start at `s` and follow `next` until you are back at `s`. Which nodes did you visit?

## Hint 2

In the last two lines, replace `a.prev` and `a.next` with the nodes they lead to. Then each line is a simple assignment to one arrow.

## Hint 3

The last two lines say: the node before `a` now points forward to the node after `a`, and the node after `a` points back to the node before it. Did either line change an arrow that **leaves** `a`?

## Solution

1. `B`
2. `S`
3. `S`
4. `B`
5. `true`

## Why it works

Two assignments take `A` out of the circle. `A`'s own arrows still point into the list, but nothing in the list points to `A`. With one real item left, that item is both the first and the last, so `s.next` and `s.prev` are the same node. No line needed to check for an end, because a circle has none.
