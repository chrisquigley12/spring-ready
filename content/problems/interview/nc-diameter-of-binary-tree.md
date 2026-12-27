---
id: nc-diameter-of-binary-tree
title: Diameter of Binary Tree
area: interview
type: write
topic: trees
pattern: return one thing, record another
difficulty: 2
minutes: 20
day: 19
runner: python
neetcode: true
links: [nc-diameter-of-binary-tree]
compareWith:
  id: nc-maximum-depth-of-binary-tree
  because: "each node needs the depths of its two subtrees before it can answer"
---
## Prompt

Return the length of the longest path between any two nodes, counted in **edges** (the lines between nodes). The path may or may not pass through the root. An empty tree or a single node gives 0.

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

def diameter(root):
    pass
```

## Tests

```python
assert diameter(build([1, 2, 3, 4, 5])) == 3, "for example 4, 2, 1, 3"
assert diameter(build([1, 2, None, 3, 4, 5, None, None, 6])) == 4, "the longest path misses the root"
assert diameter(build([1, 2, None, 3])) == 2, "a straight line"
assert diameter(build([1])) == 0, "one node has no edges"
assert diameter(None) == 0, "empty tree"
assert diameter(build([9, 9, 9])) == 2
```

## Hint 1

Take the highest node on the longest path. How is the path length related to the depths of its two subtrees?

## Hint 2

Write a helper that returns the depth of a subtree. While it is at a node, it also knows left depth plus right depth, which is the longest path that turns at that node. Record the best one seen.

## Hint 3

```python
best = 0
def depth(node):
    nonlocal best
    if node is None:
        return 0
    left, right = depth(node.left), depth(node.right)
    # record something, return something else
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

def diameter(root):
    best = 0

    def depth(node):
        nonlocal best
        if node is None:
            return 0
        left, right = depth(node.left), depth(node.right)
        best = max(best, left + right)
        return 1 + max(left, right)

    depth(root)
    return best
```

## Why it works

Every path has one highest node, and the best path turning there uses the deepest route on each side: `left + right` edges. Checking every node covers every path. The helper returns what the parent needs (depth) and records what the question asks for. O(n) time, O(h) space. Calling a separate depth function at every node would also work, but takes O(n²) on a tree that is one long line. Both this and "Maximum Depth of Binary Tree" are depth recursions because each node needs the depths of its two subtrees before it can answer.
