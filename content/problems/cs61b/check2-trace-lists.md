---
id: check2-trace-lists
title: "Checkpoint 2: arrows and boxes"
area: cs61b
type: trace
topic: lists
pattern: box-and-pointer
difficulty: 2
minutes: 8
day: 16
runner: none
answers:
  - ["1 7 5", "1,7,5", "1 -> 7 -> 5", "1 -> 7 -> 5 -> null", "[1, 7, 5]", "1->7->5->null"]
  - ["9 7 5", "9,7,5", "9 -> 7 -> 5", "9 -> 7 -> 5 -> null", "[9, 7, 5]"]
  - ["3 4", "3,4", "3 -> 4", "3 -> 4 -> null", "[3, 4]"]
  - ["8", "eight"]
  - ["3", "three"]
  - ["60"]
---
## Prompt

Draw the boxes before you answer. `IntList(first, rest)` is the bare linked list from Day 6.

```java
IntList a = new IntList(1, new IntList(2, new IntList(3, new IntList(4, null))));
IntList b = new IntList(9, a.rest);
IntList c = a.rest.rest;
b.rest.first = 7;
a.rest.rest = new IntList(5, null);
```

Write the values of each list in order, with spaces between them.

1. `a`
2. `b`
3. `c`

An AList starts with 2 boxes and doubles when it is full. These calls run on it:

```text
addLast(10), addLast(20), addLast(30), addLast(40), addLast(50),
removeLast(), removeLast(), addLast(60), removeLast()
```

4. How many boxes does the array have now?
5. What is `size` now?
6. What did the last `removeLast()` return?

## Hint 1

How many `IntList` nodes exist at the end? Which ones have more than one arrow pointing at them?

## Hint 2

`b.rest` and `a.rest` are the same node. `c` is an arrow to a node, not to a variable, so changing `a.rest.rest` doesn't move `c`. For the AList, keep two numbers: the number of boxes and `size`.

## Hint 3

After the third line, `a` is 1, 2, 3, 4, `b` is 9, 2, 3, 4 and `c` is 3, 4. Now do the last two lines on your drawing.

## Solution

1. `1 7 5`
2. `9 7 5`
3. `3 4`
4. `8`. It grew from 2 to 4 at the third add, and from 4 to 8 at the fifth.
5. `3`
6. `60`

## Why it works

`a` and `b` share every node after their first, so a change to a shared node shows up in both. `c` holds its own copy of an arrow. Cutting the link between node 7 and node 3 takes them out of `a` and `b`, but `c` still leads to them.

In the AList, removing never gives boxes back. Only adds can change the length.
