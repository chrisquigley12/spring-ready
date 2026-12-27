---
id: nc-linked-list-cycle
title: Linked List Cycle
area: interview
type: write
topic: linked lists
pattern: slow and fast pointers
difficulty: 1
minutes: 12
day: 15
runner: python
neetcode: true
links: [nc-linked-list-cycle]
---
## Prompt

Return `True` if following `next` from `head` would go around forever, and `False` if it reaches `None`. Use O(1) extra space, so don't store the nodes you have seen.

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

def has_cycle(head):
    pass
```

## Tests

```python
def with_cycle(size, back_to):
    nodes = [ListNode(i) for i in range(size)]
    for i in range(size - 1):
        nodes[i].next = nodes[i + 1]
    nodes[-1].next = nodes[back_to]
    return nodes[0]

assert has_cycle(None) == False, "empty list"
assert has_cycle(build([1])) == False, "one node, no cycle"
assert has_cycle(with_cycle(1, 0)) == True, "one node that points to itself"
assert has_cycle(build([1, 2])) == False
assert has_cycle(build([3, 3, 3, 3])) == False, "equal values are not the same node"
for size in range(2, 8):
    for back_to in range(size):
        assert has_cycle(with_cycle(size, back_to)) == True, "a cycle can start anywhere"
```

## Hint 1

Two people run on a track at different speeds. What happens if it's a loop? What if it's a straight road?

## Hint 2

Move `slow` one node at a time and `fast` two. If `fast` reaches the end, there is no cycle. If they ever stand on the same node, there is.

## Hint 3

```python
slow = fast = head
while fast and fast.next:
    # move both, then compare them with `is`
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

def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False
```

## Why it works

Once both are inside the cycle, the gap from `fast` to `slow` shrinks by exactly one each step, so `fast` can't jump past. They meet within one trip around. Checking `fast` and `fast.next` makes the double step safe. `is` asks whether it's the same node; comparing values would be fooled by duplicates. O(n) time, O(1) space.
