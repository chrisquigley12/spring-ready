---
id: sentinel-nodes
title: Sentinel nodes
area: cs61b
day: 10
minutes: 12
summary: "One extra node that is always there removes the special case for the empty list."
links: [61b-textbook-ch06, 61b-lec06-slides-fa26, 61b-lec06-video]
---
## Recall

Answer from memory. The lesson to check is "Hide the nodes" (Day 10).

1. What are the two invariants of the list class in that lesson?
2. To remove a node, on which node do you have to be standing?
3. In your own `addAllFrom`, which line was there only for the empty list?

## The special case

Here is a method that adds to the end when `first` is a plain arrow:

```text
public void addLast(int x) {
    size += 1;
    if (first == null) {
        first = new IntNode(x, null);
        return;
    }
    IntNode p = first;
    while (p.next != null) {
        p = p.next;
    }
    p.next = new IntNode(x, null);
}
```

The `if` is there because an empty list has no node to hang the new one from. Every method that changes the list needs a check like it, and it's easy to forget one.

## A node that is always there

Add one node at the front that holds no real item. It's called a **sentinel**. The first real item, if there is one, is at `sentinel.next`.

```text
empty:     sentinel --> [ ? | / ]

5, 9:      sentinel --> [ ? | --]--> [ 5 | --]--> [ 9 | / ]
```

What is in the sentinel's own box doesn't matter. Never read it.

```java
public class ScoreList {
    private static class IntNode {
        int item;
        IntNode next;

        IntNode(int item, IntNode next) {
            this.item = item;
            this.next = next;
        }
    }

    private IntNode sentinel;
    private int size;

    public ScoreList() {
        sentinel = new IntNode(0, null);
        size = 0;
    }

    public void addFirst(int x) {
        sentinel.next = new IntNode(x, sentinel.next);
        size += 1;
    }

    /** Removes the last item. Does nothing if the list is empty. */
    public void removeLast() {
        if (size == 0) {
            return;
        }
        IntNode p = sentinel;
        while (p.next.next != null) {
            p = p.next;
        }
        p.next = null;
        size -= 1;
    }

    public int first() {
        return sentinel.next.item;
    }

    public int size() {
        return size;
    }
}
```

`addFirst` now changes the sentinel's arrow. The variable `sentinel` itself never changes after the constructor. New invariants:

- `sentinel` is never `null`.
- The first real item is at `sentinel.next`.
- `size` counts the real items, not the sentinel.

## Where to start and where to stop

This choice decides most methods:

| You want to | Start `p` at | Go on while |
|---|---|---|
| read every item | `sentinel.next` | `p != null` |
| change the arrow **into** some node | `sentinel` | `p.next != null` |

In the second row you stand on one node and look at the next. Because the sentinel exists, even the first item has a node in front of it.

## Worked example

**Task:** follow `removeLast` above on the list 5, then on 5 -> 9.

1. *One item.* `p` is the sentinel. `p.next` is the 5, and `p.next.next` is `null`, so the loop doesn't run. `p.next = null` cuts the 5 off. The list is empty, and there was no special line for it.
2. *Two items.* `p.next.next` is the 9, so `p` moves to the 5. Now `p.next.next` is `null`. Cut after the 5.
3. *Why look two ahead?* The arrow to change is in the second-to-last node. You have to stop there.
4. *Why keep the size check?* With no items, `p.next` is `null`, so `p.next.next` would crash. There is nothing to remove, which is a real case and not an accident of the drawing.

```java
ScoreList s = new ScoreList();
s.addFirst(9);
s.addFirst(5);
s.removeLast();
IO.println(s.size() + " " + s.first()); // 1 5
s.removeLast();
s.removeLast();
IO.println(s.size()); // 0
```

## Your turn

Rewrite the `addLast` at the top for a list with a sentinel. Which four lines disappear? The fill-in problem checks your answer.

## Common mistakes

- **Reading the sentinel's item.** A search that starts at `sentinel` finds a 0 that nobody added.
- **Creating the sentinel as `null`.** Then `sentinel.next` throws a `NullPointerException` in the first method you call.
- **Assigning to `sentinel` later.** `sentinel = sentinel.next` turns a real item into the sentinel, and that item disappears from the list.
