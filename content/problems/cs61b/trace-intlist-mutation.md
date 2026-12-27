---
id: trace-intlist-mutation
title: Three names, shared nodes
area: cs61b
type: trace
topic: linked lists
pattern: aliasing
difficulty: 2
minutes: 8
day: 9
runner: none
answers:
  - ["1 -> 7 -> 3 -> null", "1 -> 7 -> 3", "1, 7, 3", "1 7 3", "1->7->3->"]
  - ["1 -> 5 -> null", "1 -> 5", "1, 5", "1 5", "1->5->"]
  - ["7 -> 5 -> null", "7 -> 5", "7, 5", "7 5", "7->5->"]
  - ["9 -> 7 -> 5 -> null", "9 -> 7 -> 5", "9, 7, 5", "9 7 5", "9->7->5->"]
  - ["4", "four"]
compareWith:
  id: trace-aliasing
  because: a change made through one arrow shows up through every arrow to the same thing
---
## Prompt

Draw each node once. Move arrows as you go, and never draw a second copy of a node.

```java
IntList a = IntList.of(1, 2, 3);
IntList b = a.rest;
IntList c = new IntList(9, b);
b.first = 7;
String early = IntList.show(a);
a.rest = b.rest;
c.rest.rest.first = 5;
```

Write lists like `1 -> 2 -> null`.

1. What is `early`?
2. What is the list `a` at the end?
3. What is the list `b` at the end?
4. What is the list `c` at the end?
5. How many nodes were made in total?

## Hint 1

After the second line, are there three nodes or five? What does `b` point to?

## Hint 2

`c` is one new node whose `rest` arrow goes to the node `b` points to. `a.rest = b.rest` moves one arrow, the one that leaves `a`'s node. No node is erased.

## Hint 3

After `a.rest = b.rest`, `a`'s node points past the 7, straight to the node that holds 3. Both `b` and `c` still go through the 7. Which node is `c.rest.rest`?

## Solution

1. `1 -> 7 -> 3 -> null`
2. `1 -> 5 -> null`
3. `7 -> 5 -> null`
4. `9 -> 7 -> 5 -> null`
5. `4`

## Why it works

All three lists end in the same last node, so changing it once changes all three. "Removing" the 7 from `a` only means that `a` no longer leads to it. `b` and `c` still do.

Both this and `trace-aliasing` are about sharing because a change made through one arrow shows up through every arrow to the same thing.
