---
id: nc-merge-two-sorted-lists
title: Merge Two Sorted Lists
area: interview
type: write
topic: linked lists
pattern: dummy node and tail
difficulty: 1
minutes: 15
day: 14
runner: python
neetcode: true
links: [nc-merge-two-sorted-lists]
---
## Prompt

`a` and `b` are the first nodes of two sorted linked lists. Either may be `None`. Join their nodes into one sorted list and return its first node. Reuse the nodes you are given.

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

def merge(a, b):
    pass
```

## Tests

```python
assert to_list(merge(build([1, 5, 8]), build([2, 5, 6, 9]))) == [1, 2, 5, 5, 6, 8, 9]
assert to_list(merge(build([1, 2]), build([7, 8, 9]))) == [1, 2, 7, 8, 9], "one list runs out early"
assert to_list(merge(build([4]), build([-3]))) == [-3, 4], "one node each"
assert merge(None, None) is None, "both empty"
b = build([0, 1])
assert merge(None, b) is b, "one empty: the other list is the answer"
assert to_list(merge(build([2]), None)) == [2]
```

## Hint 1

What makes the very first node awkward? What if there were always a node before it?

## Hint 2

Make a throwaway node and keep `tail` at the end of the merged part. Each time, attach the smaller front node and move along that list. When one list runs out, attach all of the other.

## Hint 3

```python
dummy = ListNode(0)
tail = dummy
while a and b:
    # attach the smaller of a and b, move that list, move tail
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

def merge(a, b):
    dummy = ListNode(0)
    tail = dummy
    while a and b:
        if a.val <= b.val:
            tail.next = a
            a = a.next
        else:
            tail.next = b
            b = b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next
```

## Why it works

Both lists are sorted, so the smallest node left is at the front of one of them. The dummy node means attaching the first node is no different from attaching any other, which is the idea behind a sentinel node in CS 61B. What remains of the longer list is already sorted, so one arrow attaches it all. O(n + m) time, O(1) space.
