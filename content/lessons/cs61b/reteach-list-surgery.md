---
id: reteach-list-surgery
title: List surgery, slower
area: cs61b
day: 17
minutes: 15
summary: "Insert and remove in linked lists and arrays, one arrow or one box at a time."
links: [61b-textbook-ch06, 61b-textbook-ch08, 61b-usfca-visualizations]
---
## Recall

Answer from memory. The lessons to check are "Sentinel nodes" (Day 10) and "Lists backed by an array" (Day 12).

1. In a list with a sentinel, where is the first real item?
2. In an AList, which box does the next item go in?

## One rule for both

**Don't overwrite something until you have saved it or copied it.** In a linked list the thing you can lose is an arrow. In an array it is a value in a box.

## Linked list: two arrows

To put a new node after node `p`, two arrows change. The new node's arrow comes first.

```java
class Node {
    int item;
    Node next;

    Node(int item, Node next) {
        this.item = item;
        this.next = next;
    }
}
```

```java
Node p = new Node(5, new Node(9, null));
Node added = new Node(7, p.next);
p.next = added;
IO.println(p.next.item); // 7
IO.println(p.next.next.item); // 9
```

Before the last line, both `p` and `added` point at 9. Nothing is lost at any moment. To remove the node after `p`, one arrow changes: `p.next = p.next.next`.

## Array: make a gap, then fill it

To insert, move items right starting from the **end**. To remove, move items left starting from the **gap**.

```java
int[] a = {1, 2, 4, 0};
int size = 3;
for (int j = size; j > 2; j -= 1) {
    a[j] = a[j - 1];
}
a[2] = 3;
IO.println(Arrays.toString(a)); // [1, 2, 3, 4]
```

If the loop ran left to right, box 2 would be copied into box 3, then box 3 into box 4, and so on. You would get the same value over and over.

## Worked example

**Task:** a list has a sentinel. Remove the last item, if there is one.

1. *Which arrow changes?* The one in the node **before** the last.
2. *Where do I stop?* At the node whose `next.next` is `null`.
3. *What if the list is empty?* Then `sentinel.next` is `null`, and `sentinel.next.next` would crash. Check first.

```java
static void removeLast(Node sentinel) {
    if (sentinel.next == null) {
        return;
    }
    Node p = sentinel;
    while (p.next.next != null) {
        p = p.next;
    }
    p.next = null;
}
```

4. *Try one item.* `p` starts at the sentinel, `p.next.next` is already `null`, so the loop doesn't run, and the sentinel's arrow becomes `null`. The list is empty. Correct.

## Your turn

Draw a sentinel and the items 3, 8, 8, 10. Mark the arrow that changes when you insert 9 so that the list stays sorted. Which node were you standing on?

## Common mistakes

- **Setting `p.next` first.** `p.next = added; added.next = p.next;` makes the new node point at itself, and the next walk never ends.
- **Stopping on the node instead of before it.** You find the right place but can't reach the arrow you need.
- **Forgetting `size`.** The list looks right when printed, but the next add lands in the wrong box.
