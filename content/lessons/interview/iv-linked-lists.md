---
id: iv-linked-lists
title: Linked list techniques
area: interview
day: 14
minutes: 10
summary: "Three tools that solve most linked list questions: save before you rewire, a dummy node, and two speeds."
links: [nc-roadmap]
---
## Recall

1. In a search for the first "yes", why is it `high = mid` and not `high = mid - 1`? (Day 12, Binary search.)
2. What problem does a sentinel node solve? (Day 10 Java lesson on sentinel nodes.)

## The same nodes as in CS 61B

An interview list is a chain of nodes with a value and a `next` arrow. It is the `IntList` from Day 6 with other names: `val` for `first`, `next` for `rest`, and `None` for `null`. You usually get only the first node, with no wrapper class.

```python
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def to_list(node):
    values = []
    while node:
        values.append(node.val)
        node = node.next
    return values

head = ListNode(3, ListNode(8, ListNode(3, ListNode(5))))
print(to_list(head))
```

```text
[3, 8, 3, 5]
```

`node = node.next` moves your name to another node. `node.next = other` changes the list itself. Keep those two apart and most problems get easier.

## Tool 1: save before you rewire

Changing `node.next` loses the rest of the list unless some name still points at it. Save it first, then change the arrow, then move.

## Tool 2: a dummy node

If the first node might change or go away, put a throwaway node in front and return `dummy.next`. Every real node then has a node before it, so the first one isn't special. This is the sentinel idea, used for one function.

## Tool 3: two speeds

Move one name one step at a time and another two steps. When the fast one reaches the end, the slow one is in the middle.

```python
def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow

print(middle(head).val)
```

```text
3
```

With 4 nodes this gives the third, the second of the two middle ones. Check which middle a problem wants.

## Worked example

**Task:** remove every node whose value is `target`. Return the first node.

1. *Can the first node go away?* Yes. Use a dummy.
2. *To remove a node, what do I need?* The one before it. So stand on `before` and look at `before.next`.
3. *When do I move?* Only if the next node stays. After a removal there is a new next node, which must be checked too.

```python
def remove_all(head, target):
    dummy = ListNode(0, head)
    before = dummy
    while before.next:
        if before.next.val == target:
            before.next = before.next.next
        else:
            before = before.next
    return dummy.next

print(to_list(remove_all(head, 3)))
print(remove_all(ListNode(3, ListNode(3)), 3))
```

```text
[8, 5]
None
```

4. *Edge cases:* the first node, two in a row, everything removed, an empty list. The dummy handles them all.

## Your turn

Draw three nodes for today's first problem. Cross out one arrow at a time and write down which name you needed to have saved first.

## Common mistakes

- **`'NoneType' object has no attribute 'next'`.** You read past the end. A loop that uses `fast.next.next` must check both `fast` and `fast.next`.
- **Returning `head` after the first node changed.** Return `dummy.next`.
- **Making a cycle by accident.** After a cut or a reversal, the last node must point to `None`. If it doesn't, printing the list never ends.
