---
id: nc-remove-nth-node-from-end-of-list
title: Remove Nth Node From End of List
area: interview
type: write
topic: linked lists
pattern: two pointers with a gap
difficulty: 2
minutes: 20
day: 15
runner: python
neetcode: true
links: [nc-remove-nth-node-from-end-of-list]
compareWith:
  id: nc-linked-list-cycle
  because: "two pointers move through one list, and the distance between them carries the information"
---
## Prompt

Remove the `n`-th node counting from the end of a linked list, where the last node is number 1. Return the first node of the result. `n` is from 1 to the length of the list. Try to do it in one pass.

## Starter

```python
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def build(values):
    head = None
    for value in reversed(values):
        head = ListNode(value, head)
    return head

def to_list(node):
    values = []
    while node:
        values.append(node.val)
        node = node.next
    return values

def remove_from_end(head, n):
    pass
```

## Tests

```python
assert to_list(remove_from_end(build([10, 20, 30, 40]), 2)) == [10, 20, 40]
assert to_list(remove_from_end(build([10, 20, 30, 40]), 1)) == [10, 20, 30], "the last node"
assert to_list(remove_from_end(build([10, 20, 30, 40]), 4)) == [20, 30, 40], "the first node"
assert remove_from_end(build([5]), 1) is None, "the only node"
assert to_list(remove_from_end(build([1, 2]), 2)) == [2]
assert to_list(remove_from_end(build([6, 6, 6]), 2)) == [6, 6], "duplicates"
```

## Hint 1

If one pointer is `n` nodes ahead of another, where is the back one when the front one reaches the end?

## Hint 2

To remove a node you need the one before it. Put a dummy node in front, so even the first node has one before it. Send `ahead` n steps forward. Then move both until `ahead` is on the last node.

## Hint 3

```python
dummy = ListNode(0, head)
ahead = behind = dummy
for _ in range(n):
    ahead = ahead.next
# move both until ahead.next is None; where is behind now?
```

## Solution

```python
class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def build(values):
    head = None
    for value in reversed(values):
        head = ListNode(value, head)
    return head

def to_list(node):
    values = []
    while node:
        values.append(node.val)
        node = node.next
    return values

def remove_from_end(head, n):
    dummy = ListNode(0, head)
    ahead = behind = dummy
    for _ in range(n):
        ahead = ahead.next
    while ahead.next:
        ahead = ahead.next
        behind = behind.next
    behind.next = behind.next.next
    return dummy.next
```

## Why it works

The gap stays at `n`. When `ahead` is on the last node, `behind` is just before the node to remove. The dummy covers removing the first node with no special case. O(n) time, O(1) space. Both this and "Linked List Cycle" are two-pointer list problems because two pointers move through one list, and the distance between them carries the information.
