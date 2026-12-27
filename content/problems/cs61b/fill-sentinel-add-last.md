---
id: fill-sentinel-add-last
title: Add to the end with a sentinel
area: cs61b
type: fill
topic: singly linked lists
pattern: walk to the last node
difficulty: 1
minutes: 8
day: 10
runner: none
answers:
  - ["sentinel", "this.sentinel"]
  - ["p.next != null", "null != p.next"]
  - ["p.next"]
  - ["new IntNode(x, null)"]
  - ["size += 1", "size++", "size = size + 1", "++size", "this.size += 1", "this.size++", "this.size = this.size + 1", "this.size = size + 1", "++this.size", "size = 1 + size"]
compareWith:
  id: fill-intlist-append
  because: the loop has to stop on the last node so that its arrow can be changed
---
## Prompt

Fill in `addLast`. It has to work on an empty list with no special case.

## Starter

```java
public class SLList {
    private static class IntNode {
        int item;
        IntNode next;

        IntNode(int item, IntNode next) {
            this.item = item;
            this.next = next;
        }
    }

    private IntNode sentinel = new IntNode(0, null);
    private int size = 0;

    /** Adds x to the end of this list. */
    public void addLast(int x) {
        IntNode p = __1__;
        while (__2__) {
            p = __3__;
        }
        p.next = __4__;
        __5__;
    }
}
```

## Hint 1

In an empty list, which node should the new one hang from?

## Hint 2

Start on a node that always exists. Move forward while there is a next node. When you stop, you are on the last node, or on the sentinel if the list is empty. Then hook on the new node. One more thing about the list has changed too.

## Hint 3

```java
while (p.next != null) {
    // move p one node forward
}
```

If `p` started at `sentinel.next` instead, what would `p.next` do on an empty list?

## Solution

```java
public void addLast(int x) {
    IntNode p = sentinel;
    while (p.next != null) {
        p = p.next;
    }
    p.next = new IntNode(x, null);
    size += 1;
}
```

## Why it works

The sentinel makes the empty list look like every other list: there is always a node to hang the new one from. Starting at `sentinel.next` would crash on an empty list, because `p` would be `null`.

Both this and `fill-intlist-append` stop one node early because the loop has to stop on the last node so that its arrow can be changed.
