---
id: intlist-mutation
title: Change the list or build a new one
area: cs61b
day: 9
minutes: 12
summary: "Two ways to answer the same question about a linked list: move arrows, or call new."
links: [61b-textbook-ch04, 61b-lec04-slides-fa26, 61b-examprep03-sp26]
---
## Recall

Answer from memory. The lessons to check are "Boxes, arrows and the golden rule" (Day 5) and "From Link to IntList" (Day 6).

1. How is the empty list written in Java?
2. What does `p = p.rest` change: a variable or a node?
3. If a method does `list = list.rest`, does the caller's variable move?

## Two families

A **destructive** method changes the nodes it is given. A **non-destructive** one leaves them alone and builds new nodes. 61A called the first kind mutation. CS 61B uses both words, and exam questions say which one they want.

You can tell which kind you have written by looking at the code:

- `something.rest = ...` or `something.first = ...` on an old node: destructive.
- Only `new IntList(...)` and reading: non-destructive.

`p = p.rest` is neither. It moves a variable.

This lesson uses the `IntList` class from Day 6, with a helper that shows a list as text. The practice project's version has it too:

```java
public class IntList {
    public int first;
    public IntList rest;

    public IntList(int first, IntList rest) {
        this.first = first;
        this.rest = rest;
    }

    public static String show(IntList list) {
        String text = "";
        for (IntList p = list; p != null; p = p.rest) {
            text += p.first + " -> ";
        }
        return text + "null";
    }
}
```

## Moving one arrow

To take the second node out of a list, change the first node's arrow:

```java
IntList a = new IntList(3, new IntList(8, new IntList(5, null)));
IntList eight = a.rest;
a.rest = a.rest.rest;
IO.println(IntList.show(a)); // 3 -> 5 -> null
IO.println(IntList.show(eight)); // 8 -> 5 -> null
```

```text
before:  a --> [ 3 | --]--> [ 8 | --]--> [ 5 | / ]

after:   a --> [ 3 | --]---------------> [ 5 | / ]
                            [ 8 | --]-----^
```

The node with 8 isn't erased. Nothing in `a` leads to it anymore, but `eight` still does. When no variable leads to a node, Java cleans it up on its own.

Read `a.rest = a.rest.rest` in two parts. The left side names a box: the `rest` of the first node. The right side says which arrow to copy into it.

## Worked example

**Task:** keep only the values that come before the first `x`. For 3 -> 8 -> 5 -> 2 and `x` = 5, that is 3 -> 8. Do it both ways.

**Non-destructive.** Say the sentence: "If someone gave me the answer for the rest, I would put a new node with my first value in front."

1. *When is the answer empty?* When the list is empty, or its first value is `x`.
2. Otherwise build one node.

```java
public static IntList before(IntList list, int x) {
    if (list == null || list.first == x) {
        return null;
    }
    return new IntList(list.first, before(list.rest, x));
}
```

**Destructive.** Which arrow has to change? The one in the last node we keep.

1. Walk `p` until the **next** node holds `x`, or there is no next node.
2. Set `p.rest` to `null`.
3. *What if the first node holds `x`?* A `void` method can't fix that, because it can't move the caller's arrow. So here the first value is never `x`, and the comment has to say so.

```java
/** Cuts list just before the first x. list isn't null, and its first value isn't x. */
public static void cutBefore(IntList list, int x) {
    IntList p = list;
    while (p.rest != null && p.rest.first != x) {
        p = p.rest;
    }
    p.rest = null;
}
```

```java
IntList a = new IntList(3, new IntList(8, new IntList(5, new IntList(2, null))));
IO.println(IntList.show(before(a, 5))); // 3 -> 8 -> null
IO.println(IntList.show(a)); // 3 -> 8 -> 5 -> 2 -> null
cutBefore(a, 5);
IO.println(IntList.show(a)); // 3 -> 8 -> null
```

The recursive one stops **on** the node with `x`. The loop stops **one before** it. That difference is the usual one: to change an arrow, you must be standing on the node it leaves.

## Your turn

Take 1 -> 2 -> 3 -> 4. Write the single assignment that turns it into 1 -> 2 -> 4. Then write the lines that put a 9 between the 1 and the 2. How many arrows change each time?

## Common mistakes

- **`p = p.rest.rest` to remove a node.** Only the variable moves. The list is the same afterward.
- **Losing the tail.** If you write `p.rest = added;` before `added.rest = p.rest;`, the new node points to itself. Printing the list never ends.
- **Sharing by accident.** A "new" list that ends in one of the old nodes changes when the old list does. If the task says new list, every node must come from `new`.
