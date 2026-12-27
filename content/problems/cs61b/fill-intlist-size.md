---
id: fill-intlist-size
title: Count the nodes two ways
area: cs61b
type: fill
topic: linked lists
pattern: walk a list
difficulty: 1
minutes: 8
day: 6
runner: none
answers:
  - ["list == null", "null == list"]
  - ["size(list.rest)"]
  - ["list"]
  - ["p != null", "null != p"]
  - ["p.rest"]
---
## Prompt

`IntList` is Java's version of the 61A `Link` class, and the empty list is `null`. Fill in both versions of `size`: one uses recursion, the other a loop.

## Starter

```java
/** Returns how many values are in list, using recursion. */
public static int size(IntList list) {
    if (__1__) {
        return 0;
    }
    return 1 + __2__;
}

/** Returns how many values are in list, using a loop. */
public static int sizeWithLoop(IntList list) {
    int count = 0;
    IntList p = __3__;
    while (__4__) {
        count += 1;
        p = __5__;
    }
    return count;
}
```

## Hint 1

What is the smallest list there is, and how does Java write it?

## Hint 2

Recursion: this node counts as 1, and the rest of the list is a smaller version of the same question. Loop: `p` is a finger pointing at one node. Move it forward until it falls off the end.

## Hint 3

In 61A Python the loop would be:

```python
def size_with_loop(lst):
    count = 0
    p = lst
    while p is not Link.empty:
        count += 1
        p = p.rest
    return count
```

What does Java use in place of `Link.empty`?

## Solution

```java
public static int size(IntList list) {
    if (list == null) {
        return 0;
    }
    return 1 + size(list.rest);
}

public static int sizeWithLoop(IntList list) {
    int count = 0;
    IntList p = list;
    while (p != null) {
        count += 1;
        p = p.rest;
    }
    return count;
}
```

## Why it works

Both versions visit each node once and stop at `null`. Moving `p` changes only the variable `p`. No node changes, so the list is the same afterward. These two shapes, "handle the first, recurse on the rest" and "walk a pointer until null", are how nearly every list method starts.
