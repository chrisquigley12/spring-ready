---
id: nc-reverse-linked-list
title: Reverse Linked List
area: interview
type: write
topic: linked lists
pattern: rewire with prev and current
difficulty: 1
minutes: 12
day: 14
runner: python
neetcode: true
links: [nc-reverse-linked-list]
---
## Prompt

Reverse a linked list by changing its arrows, and return the new first node. `head` is the first node, or `None` for an empty list. Don't create any nodes. `ListNode` and the two helpers are written for you.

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

def reverse_list(head):
    pass
```

## Tests

```python
head = build([1, 2, 3, 4])
last = head.next.next.next
result = reverse_list(head)
assert result is last, "reuse the nodes; the old last node becomes the first"
assert to_list(result) == [4, 3, 2, 1]
assert head.next is None, "the old first node must end the list"
assert to_list(reverse_list(build([7, 7, -1]))) == [-1, 7, 7], "duplicates and negatives"
assert to_list(reverse_list(build([5]))) == [5], "one node"
assert reverse_list(None) is None, "empty list"
```

## Hint 1

If you point a node back at the one before it, what have you lost?

## Hint 2

Walk with two names: `prev` for the part already reversed and `current` for the node you are on. Save the next node, turn the arrow around, then move both names forward.

## Hint 3

```python
prev = None
current = head
while current:
    following = current.next
    # turn the arrow, then move prev and current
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

def reverse_list(head):
    prev = None
    current = head
    while current:
        following = current.next
        current.next = prev
        prev = current
        current = following
    return prev
```

## Why it works

Before each pass, `prev` is the first node of a correctly reversed front part and `current` is the first node not yet touched. When `current` runs out, `prev` is the whole list reversed. Starting `prev` at `None` makes the old first node end the list. O(n) time, O(1) space.
