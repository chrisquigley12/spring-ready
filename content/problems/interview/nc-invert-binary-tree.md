---
id: nc-invert-binary-tree
title: Invert Binary Tree
area: interview
type: write
topic: trees
pattern: recurse on both children
difficulty: 1
minutes: 12
day: 18
runner: python
neetcode: true
links: [nc-invert-binary-tree]
---
## Prompt

Flip a binary tree left to right, as in a mirror: every node swaps its left and right subtrees. Return the root.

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

def invert(root):
    pass
```

## Tests

```python
def rows(root):
    """The tree as nested tuples, to compare shapes."""
    return None if root is None else (root.val, rows(root.left), rows(root.right))

assert rows(invert(build([5, 2, 8, 1, 3]))) == rows(build([5, 8, 2, None, None, 3, 1]))
assert rows(invert(build([1, 2]))) == rows(build([1, None, 2])), "a missing child moves too"
assert rows(invert(build([4, 4, 4]))) == rows(build([4, 4, 4])), "symmetric tree"
assert rows(invert(build([7]))) == rows(build([7])), "one leaf"
assert invert(None) is None, "empty tree"
```

## Hint 1

If both subtrees were already flipped for you, what would be left to do at the root?

## Hint 2

The empty tree is the base case. Otherwise flip each subtree with a recursive call, and swap the two results.

## Hint 3

```python
if root is None:
    return None
# flip both sides, then put each on the other side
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

def invert(root):
    if root is None:
        return None
    root.left, root.right = invert(root.right), invert(root.left)
    return root
```

## Why it works

Trust that the call works on smaller trees; then one swap finishes the job. Python works out both right-hand values before assigning either, so nothing is overwritten. In Java you would need a temporary variable. Each node is visited once: O(n) time. Space is O(h) for the waiting calls, where h is the height.
