---
id: trace-sllist-pointers
title: Two pointers, one chain
area: cs61b
type: trace
topic: singly linked lists
pattern: walk to the last node
difficulty: 2
minutes: 8
day: 10
runner: none
answers:
  - ["4"]
  - ["2"]
  - ["2", "2 times", "two"]
  - ["2 4 8", "2 -> 4 -> 8", "2, 4, 8", "2 -> 4 -> 8 -> null"]
  - ["3", "three"]
---
## Prompt

`first` always holds the front of the list. `p` is a second pointer that moves around.

```java
public class IntNode {
    int item;
    IntNode next;

    public IntNode(int item, IntNode next) {
        this.item = item;
        this.next = next;
    }
}
```

```java
IntNode first = new IntNode(4, null);
IntNode p = first;
first = new IntNode(2, first);
int early = p.item;
int front = first.item;
p.next = new IntNode(6, null);
p = first;
int moves = 0;
while (p.next != null) {
    p = p.next;
    moves += 1;
}
p.item = 8;
```

1. What is `early`?
2. What is `front`?
3. What is `moves`?
4. What are the items in the list at the end, in order?
5. How many nodes were made in total?

## Hint 1

In the third line, the right side runs first. What does the new node's `next` point to?

## Hint 2

`p` keeps pointing at the same node, even when another node goes in front of it. Changing `first` doesn't change `p`.

## Hint 3

Before the loop the chain is 2, 4, 6, and `p` is back at the front. The loop stops when `p` is on the node that has nothing after it. Which node does the last line change?

## Solution

1. `4`
2. `2`
3. `2`
4. `2 4 8`
5. `3`

## Why it works

`new IntNode(2, first)` reads the old `first` before the assignment stores the new one, so nothing gets lost. That one line is the whole trick behind adding to the front. The loop tests `p.next`, not `p`, so it stops **on** the last node instead of past it. That is where you need to be to change the last item or add after it.
