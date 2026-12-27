---
id: interview-patterns
title: Interview patterns by signal
area: interview
summary: What in the question points to each pattern, the skeleton to start from, and what it costs.
---
Start from the signal, not from the code. Say what stays true after each step before you write the loop.

## Signals

| The question says | Think of | Usual cost |
|---|---|---|
| Sorted input and a pair; compare both ends; O(1) space | Two pointers | O(n) time, O(1) space |
| Longest or shortest stretch of neighbors | Sliding window | O(n) time |
| Nested or matching; most recent; next larger item | Stack | O(n) time, O(n) space |
| Sorted input; O(log n); smallest number that works | Binary search | O(log n) steps |
| Nodes with `next`; middle, cycle, n-th from the end | Linked list pointers | O(n) time, O(1) space |
| Nodes with `left` and `right` | Recursion on both children | O(n) time, O(h) space |

Here n is the size of the input and h is the height of the tree.

## Two pointers

```text
left, right = 0, len(items) - 1
while left < right:
    record an answer, or
    move the end that can be ruled out
```

**Ask:** what does this step rule out for good?

Practiced in: Valid Palindrome, Two Sum II, 3Sum, Container With Most Water.

## Sliding window

```text
left = 0
for right in range(len(items)):
    add items[right]
    while the window breaks the rule:
        remove items[left]; left += 1
    best = max(best, right - left + 1)
```

**Ask:** what is the rule, and what must I track to check it quickly? For "shortest", update inside the `while` instead.

Practiced in: Best Time to Buy and Sell Stock, Longest Substring Without Repeating Characters, Longest Repeating Character Replacement.

## Stack

```text
stack = []
for each item:
    while stack and the item settles stack[-1]:
        stack.pop()
    stack.append(item)
```

**Ask:** the stack holds everything that is still ___.

Practiced in: Valid Parentheses, Min Stack, Evaluate Reverse Polish Notation, Daily Temperatures.

## Binary search

| | Exact value | First that works |
|---|---|---|
| Loop | `while low <= high` | `while low < high` |
| Too small | `low = mid + 1` | `low = mid + 1` |
| Otherwise | `high = mid - 1` | `high = mid` |
| End | Return -1 | Return `low` |

**Ask:** which yes or no question switches only once?

Practiced in: Binary Search, Search a 2D Matrix, Koko Eating Bananas.

## Linked lists

| Tool | Use it when |
|---|---|
| Save `next` before changing it | You turn an arrow around |
| Dummy node, return `dummy.next` | The first node might change |
| Slow and fast | You need the middle, or to detect a cycle |
| Two pointers with a gap | You count from the end |

Practiced in: Reverse Linked List, Merge Two Sorted Lists, Linked List Cycle, Remove Nth Node From End of List, Reorder List.

## Trees

```text
def solve(node):
    if node is None:
        return the answer for an empty tree
    left, right = solve(node.left), solve(node.right)
    return left, right and node.val combined
```

**Ask:** does information come up (return values) or go down (extra parameters)? In a search tree, can one comparison rule out a side?

Practiced in: Invert Binary Tree, Maximum Depth, Diameter, Same Tree, Subtree of Another Tree, Lowest Common Ancestor of a BST, Validate Binary Search Tree.

## Before you say "done"

1. Empty input, one element, duplicates, negative numbers, `None`.
2. Does every branch move something, so the loop ends?
3. State time and space, and say why.
