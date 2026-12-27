---
id: list-structures-compared
title: "List structures compared"
area: cs61b
summary: "What each list is made of, what each operation costs, and which one to pick."
---
N is the number of items. "Amortized" means the average over a long run of calls.

## What each one is

| Structure | Made of | Remembers |
|---|---|---|
| IntList | Bare nodes: `first` and `rest` | Nothing. The empty list is `null` |
| SLList | Nodes with `next`, plus a sentinel | `sentinel`, `size` |
| DLList | Nodes with `prev` and `next`, in a circle through one sentinel | `sentinel`, `size` |
| AList | One array that grows | `items`, `size` |
| Circular array | One array that wraps around | `items`, `size`, and where the front is |

## Worst-case cost

| Operation | SLList | DLList | AList | Circular array |
|---|---|---|---|---|
| Get item `i` | Θ(N) | Θ(N) | Θ(1) | Θ(1) |
| Add at the front | Θ(1) | Θ(1) | Θ(N) | Θ(1) amortized |
| Add at the end | Θ(N) | Θ(1) | Θ(1) amortized | Θ(1) amortized |
| Remove the front | Θ(1) | Θ(1) | Θ(N) | Θ(1) |
| Remove the end | Θ(N) | Θ(1) | Θ(1) | Θ(1) |
| Insert at index `i` | Θ(N) | Θ(N) | Θ(N) | Θ(N) |
| Search for an item | Θ(N) | Θ(N) | Θ(N) | Θ(N) |
| `size()` | Θ(1) | Θ(1) | Θ(1) | Θ(1) |

- Costs for the arrays assume that they double when full. Growing by a fixed amount makes adding at the end Θ(N) on average. Shrinking the array now and then keeps removal at Θ(1) amortized.
- An SLList with an extra `last` pointer adds at the end in Θ(1). Removing the end is still Θ(N), because it needs the node before the last.

## Which one to pick

- **Read by index a lot:** an array.
- **Add and remove at both ends:** DLList or circular array.
- **Remove or insert where you are already standing:** DLList.
- **Never change it, build it recursively:** IntList style.
- **In real Java code:** `ArrayList`, unless you have a reason.

## Invariants to write at the top of your scratch paper

**AList.** The next item goes in `items[size]`. The last item is in `items[size - 1]`.

**SLList.** The first item is `sentinel.next`. The last node's `next` is `null`.

**DLList.** The first item is `sentinel.next` and the last is `sentinel.prev`. If the list is empty, both are the sentinel. For every node, `n.next.prev == n`.

**Circular array.** Item `i` is in box `(start + i) % items.length`.

## Code to know cold

Grow an array:

```java
void resize(int capacity) {
    Item[] bigger = (Item[]) new Object[capacity];
    for (int i = 0; i < size; i += 1) {
        bigger[i] = items[i];
    }
    items = bigger;
}
```

Remove the node after `p` in a singly linked list:

```java
p.next = p.next.next;
```

Take node `n` out of a circular doubly linked list:

```java
n.prev.next = n.next;
n.next.prev = n.prev;
```
