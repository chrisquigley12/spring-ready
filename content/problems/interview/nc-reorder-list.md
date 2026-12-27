---
id: nc-reorder-list
title: Reorder List
area: interview
type: write
topic: linked lists
pattern: find middle, reverse, merge
difficulty: 3
minutes: 25
day: 17
runner: python
neetcode: true
links: [nc-reorder-list]
compareWith:
  id: nc-reverse-linked-list
  because: "a list with one-way arrows can only be read from the back after its arrows are turned around"
---
## Prompt

Rearrange a linked list so it takes nodes from the two ends in turn: first, last, second, second to last, and so on. Change the arrows, not the values, and create no nodes. Return nothing: `head` stays the first node. `head` may be `None`.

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

def reorder(head):
    pass
```

## Tests

```python
def after(values):
    head = build(values)
    reorder(head)
    return to_list(head)

assert after([1, 2, 3, 4, 5, 6]) == [1, 6, 2, 5, 3, 4], "even length"
assert after([1, 2, 3, 4, 5]) == [1, 5, 2, 4, 3], "odd length"
assert after([1, 2, 3]) == [1, 3, 2]
assert after([1, 2]) == [1, 2], "two nodes stay as they are"
assert after([9]) == [9], "one node"
assert after([]) == [], "empty list"
head = build([1, 2, 3])
last = head.next.next
reorder(head)
assert head.next is last, "move the nodes, don't copy values"
```

## Hint 1

You need the second half from back to front. Which problem that you have solved gives you that?

## Hint 2

Three steps: find the middle with slow and fast pointers, cut the list there and reverse the second half, then weave the halves together one node at a time.

## Hint 3

```python
slow = fast = head
while fast.next and fast.next.next:
    slow = slow.next
    fast = fast.next.next
second = slow.next
slow.next = None
# reverse `second`, then weave it into the first half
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

def reorder(head):
    if head is None:
        return
    slow = fast = head
    while fast.next and fast.next.next:
        slow = slow.next
        fast = fast.next.next
    current = slow.next
    slow.next = None

    prev = None
    while current:
        following = current.next
        current.next = prev
        prev = current
        current = following

    first, second = head, prev
    while second:
        first_next, second_next = first.next, second.next
        first.next = second
        second.next = first_next
        first, second = first_next, second_next
```

## Why it works

`slow` stops at the end of the first half, which is the longer half when the length is odd. So the second half always runs out first or at the same time, and the weaving loop only checks `second`. Cutting with `slow.next = None` prevents a cycle. Three passes: O(n) time, O(1) space. Both this and "Reverse Linked List" are rewiring problems because a list with one-way arrows can only be read from the back after its arrows are turned around.
