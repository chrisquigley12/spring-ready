---
id: nc-maximum-depth-of-binary-tree
title: Maximum Depth of Binary Tree
area: interview
type: write
topic: trees
pattern: combine answers from both children
difficulty: 1
minutes: 12
day: 18
runner: python
neetcode: true
links: [nc-maximum-depth-of-binary-tree]
compareWith:
  id: nc-invert-binary-tree
  because: "the answer for a node is built from the answers for its two subtrees"
---
## Prompt

Return the number of **nodes** on the longest path from the root down to a leaf. An empty tree has depth 0.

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

def max_depth(root):
    pass
```

## Tests

```python
assert max_depth(build([1, 2, 3, None, None, 4])) == 3
assert max_depth(build([1, 2, None, 3, None, 4])) == 4, "a tree that is one long line"
assert max_depth(build([6])) == 1, "one leaf"
assert max_depth(None) == 0, "empty tree"
assert max_depth(build([0, -1, -1])) == 2, "values don't matter, only the shape"
```

## Hint 1

If you knew the depth of the left subtree and of the right one, how would you get the depth of the whole tree?

## Hint 2

An empty tree gives 0. Otherwise take the larger of the two subtree depths and add 1 for this node.

## Hint 3

```python
if root is None:
    return 0
left = max_depth(root.left)
# and the right side; then combine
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

def max_depth(root):
    if root is None:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))
```

## Why it works

The longest path from a node goes through its deeper child, plus the node itself. Using the empty tree as the base case means leaves need no special code: a leaf is 1 + max(0, 0). O(n) time, O(h) space for the calls. Both this and "Invert Binary Tree" are tree recursions because the answer for a node is built from the answers for its two subtrees.
