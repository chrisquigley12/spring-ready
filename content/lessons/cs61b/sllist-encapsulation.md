---
id: sllist-encapsulation
title: Hide the nodes
area: cs61b
day: 10
minutes: 12
summary: "Wrap the bare nodes in a list class that keeps its own size and protects its own rules."
links: [61b-textbook-ch06, 61b-lec06-slides-fa26, 61b-lec06-video]
---
## Recall

Answer from memory. The lessons to check are "Writing a class" (Day 4) and "Change the list or build a new one" (Day 9).

1. Why are instance variables usually `private`?
2. Why did `dropAll` have to return a node instead of being `void`?
3. How many steps does it take to count the nodes of an `IntList`?

## What is wrong with bare nodes

`IntList` works, but whoever uses it has to think about nodes. The empty list is `null`, so you can't call a method on it. Adding to the front means writing `list = new IntList(7, list)`. If two variables point to the front and you do that to one, the other misses it.

The fix is a second class. The **node** class holds one item and an arrow. The **list** class holds an arrow to the first node, and it's the only thing anyone else sees.

```text
IntList:   list --> [ 5 | --]--> [ 9 | / ]

SLList:    list --> +----------+
                    | first: --|--> [ 5 | --]--> [ 9 | / ]
                    | size: 2  |
                    +----------+
```

The course calls this an `SLList`, for singly linked list. An empty one is a real object whose `first` is `null`, so you can call methods on it.

## A class inside a class

Nobody outside the list needs the node class, so put it inside and make it private. That is a **nested class**.

```java
public class NameList {
    private static class Node {
        String item;
        Node next;

        Node(String item, Node next) {
            this.item = item;
            this.next = next;
        }
    }

    private Node first;
    private int size;

    public NameList() {
        first = null;
        size = 0;
    }

    public void addFirst(String name) {
        first = new Node(name, first);
        size += 1;
    }

    public int size() {
        return size;
    }
}
```

```java
NameList list = new NameList();
IO.println(list.size()); // 0
list.addFirst("Lin");
list.addFirst("Ada");
IO.println(list.size()); // 2
```

`static` on a nested class means its objects don't need to know which list they belong to. If the node class uses nothing from the outer class, make it static. The code also works without it.

In `first = new Node(name, first)`, the right side runs first. It reads the old front, puts it behind the new node, and only then does `first` move.

## Remember the size

Counting nodes takes longer as the list grows. Storing the count in a variable makes `size()` one step. The price is that every method that adds or removes has to update it.

A rule that is always true between method calls is called an **invariant**. Here there are two:

- `first` is the first node, or `null` when the list is empty.
- `size` is the number of nodes.

`private` is what lets you promise them. If outside code could write `list.first = null`, `size` would be wrong and you couldn't stop it.

## Worked example

**Task:** add a method `removeFirst()` to `NameList`. It removes the first name and returns it, or returns `null` if the list is empty.

1. *Draw it.* `first` should end up on the second node.
2. *What will I lose?* Once `first` moves, I can't reach the old name. Save it before.
3. *Which invariants did I touch?* Both. `first` moves and `size` drops by 1.
4. *Empty list?* `first.item` would crash, so check that before anything else.

```text
public String removeFirst() {
    if (first == null) {
        return null;
    }
    String removed = first.item;
    first = first.next;
    size -= 1;
    return removed;
}
```

5. *One item?* `first.next` is `null`, so the list becomes empty. No special case.

## Your turn

Without looking, write the nested node class and the two instance variables for a list of `int` values. Then do the pointer trace, and write the whole class from nothing.

## Common mistakes

- **Forgetting the size.** The list looks right when you print it, but `size()` is off. Ask "did I add or remove?" at the end of each method.
- **Moving `first` to walk the list.** `while (first != null) { first = first.next; }` empties your list for good. Walk with a separate `p`.
- **Making `first` or `size` static.** All lists then share one chain. Adding to one adds to all.
