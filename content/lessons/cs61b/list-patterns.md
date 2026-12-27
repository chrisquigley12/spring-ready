---
id: list-patterns
title: Five moves for list problems
area: cs61b
day: 17
minutes: 20
summary: "Most linked list and array problems use one of five moves. Learn to spot which one."
links: [61b-lab03-fa26, 61b-examprep03-sp26, 61b-examprep04-sp26]
---
## Recall

Answer from memory. The lessons to check are "Changing an IntList" (Day 9) and "Sentinel nodes" (Day 10).

1. What does a sentinel save you from writing?
2. Why does `p = p.rest` not change the list?
3. When you shift array items right, which end do you start from?

## The five moves

| Move | Use it when |
|---|---|
| Walk with one pointer | You only read, or you change values |
| Walk with the node *before* | You remove or insert nodes |
| Save the next node first | You are about to overwrite the arrow you need |
| Build a new list with recursion | The original must not change |
| Read index and write index | You remove items from an array in one pass |

The first question is always the same: **may I change the original?** Look for "returns a new list" or "in place" before you write anything.

The examples use the bare list from Day 6.

```java
class IntList {
    int first;
    IntList rest;

    IntList(int first, IntList rest) {
        this.first = first;
        this.rest = rest;
    }
}
```

## Stand on the node before

To remove a node, you change the arrow that points at it. That arrow lives in the node before, so stop there and look one ahead.

```java
static void removeSecondCopy(IntList list) {
    IntList p = list;
    while (p != null && p.rest != null) {
        if (p.rest.first == p.first) {
            p.rest = p.rest.rest;
            return;
        }
        p = p.rest;
    }
}
```

This removes the first value that equals the one just before it. The loop needs both halves of its condition: `p` could be `null`, and `p.rest` could be `null`.

## Save it before you lose it

Each assignment to `p.rest` drops an arrow. If you need what it pointed to, put it in a variable first. In Python, `a, b = b, a` hides this step. Java has no such shortcut.

```java
static void insertAfter(IntList p, int x) {
    IntList after = p.rest;
    p.rest = new IntList(x, after);
}
```

## Worked example

**Task:** `swapPairs(list)` changes the list so that each pair of neighbors trades places, and returns the new first node. `1 2 3 4 5` becomes `2 1 4 3 5`.

1. *May I change the original?* Yes. So there should be no `new`.
2. *What is the smallest case?* Zero or one node: nothing to swap, so return the list.
3. *What changes for one pair?* The second node goes first. The first node goes second and points at the rest, already fixed.
4. *What do I need to save?* The second node, because I am about to overwrite the only arrow to it.

```java
static IntList swapPairs(IntList list) {
    if (list == null || list.rest == null) {
        return list;
    }
    IntList second = list.rest;
    list.rest = swapPairs(second.rest);
    second.rest = list;
    return second;
}
```

```java
IntList a = new IntList(1, new IntList(2, new IntList(3, null)));
IO.println(show(swapPairs(a))); // 2 1 3 null
```

5. *Check the order.* `second.rest` is read before it is overwritten. Swap the last two assignments and the rest of the list is lost.

## Your turn

For each task, name the move before you think about code.

1. Return a new list with every value doubled.
2. Remove every node whose value is negative, in place.
3. Remove every 0 from an `int[]`, keeping the order.

## Common mistakes

- **Walking off the end.** `p.rest.first` when `p.rest` is `null` throws `NullPointerException`. Check the last node on paper.
- **Stepping forward after a removal.** With two unwanted nodes in a row, the second one stays.
- **Losing the front.** If the first node can change, the method has to return the new front, or the list needs a sentinel.
