---
id: nc-lowest-common-ancestor-of-a-binary-search-tree
title: Lowest Common Ancestor of a BST
area: interview
type: write
topic: trees
pattern: use the order to pick a side
difficulty: 2
minutes: 20
day: 21
runner: python
neetcode: true
links: [nc-lowest-common-ancestor-of-a-binary-search-tree]
compareWith:
  id: nc-binary-search
  because: "one comparison tells you which side can be ignored"
---
## Prompt

In a binary **search** tree, everything in a node's left subtree is smaller than it and everything in its right subtree is larger. Given the root and two different values `p` and `q` that are both in the tree, return the **value** of the lowest node that has both at or below it. A node counts as being at or below itself.

`build` makes a tree from a list, row by row, with `None` where there is no node. An empty tree is `None`.

## Starter

```python
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build(values):
    """Row by row, left to right. None means no node there."""
    if not values:
        return None
    root = TreeNode(values[0])
    row, i = [root], 1
    while i < len(values):
        node = row.pop(0)
        if values[i] is not None:
            node.left = TreeNode(values[i])
            row.append(node.left)
        if i + 1 < len(values) and values[i + 1] is not None:
            node.right = TreeNode(values[i + 1])
            row.append(node.right)
        i += 2
    return root

def lowest_common(root, p, q):
    pass
```

## Tests

```python
tree = build([20, 10, 30, 5, 15, 25, 40, None, None, 12, 17])
assert lowest_common(tree, 5, 17) == 10
assert lowest_common(tree, 12, 17) == 15
assert lowest_common(tree, 5, 40) == 20, "on different sides of the root"
assert lowest_common(tree, 40, 5) == 20, "p may be the larger one"
assert lowest_common(tree, 10, 12) == 10, "one of them can be the answer"
assert lowest_common(tree, 25, 40) == 30
assert lowest_common(build([2, 1]), 1, 2) == 2, "two nodes"
assert lowest_common(build([0, -4, 3]), -4, 3) == 0, "negative values"
```

## Hint 1

If both values are smaller than the root, on which side must the answer be?

## Hint 2

Start at the root. While both values are on the same side, move to that side. The first node where they aren't is the answer.

## Hint 3

```python
node = root
while True:
    if p < node.val and q < node.val:
        node = node.left
    # the mirror case, and when to stop
```

## Solution

```python
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build(values):
    """Row by row, left to right. None means no node there."""
    if not values:
        return None
    root = TreeNode(values[0])
    row, i = [root], 1
    while i < len(values):
        node = row.pop(0)
        if values[i] is not None:
            node.left = TreeNode(values[i])
            row.append(node.left)
        if i + 1 < len(values) and values[i + 1] is not None:
            node.right = TreeNode(values[i + 1])
            row.append(node.right)
        i += 2
    return root

def lowest_common(root, p, q):
    node = root
    while True:
        if p < node.val and q < node.val:
            node = node.left
        elif p > node.val and q > node.val:
            node = node.right
        else:
            return node.val
```

## Why it works

When `p` and `q` split, or one equals the node, no lower node can have both below it. Before that point, both are on one side, so the other side can be ignored. One path down: O(h) time, O(1) space. In a balanced tree, h is about log n. The same choice of side drives `contains` in a CS 61B search tree. Both this and "Binary Search" are ordered searches because one comparison tells you which side can be ignored.
