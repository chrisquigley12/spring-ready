---
id: nc-same-tree
title: Same Tree
area: interview
type: write
topic: trees
pattern: walk two trees together
difficulty: 1
minutes: 10
day: 20
runner: python
neetcode: true
links: [nc-same-tree]
---
## Prompt

Return `True` if two binary trees have the same shape and the same values in the same places. Either may be `None`.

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

def same_tree(p, q):
    pass
```

## Tests

```python
assert same_tree(build([1, 2, 3]), build([1, 2, 3])) == True
assert same_tree(build([1, 2]), build([1, None, 2])) == False, "same values, different shape"
assert same_tree(build([1, 2, 3]), build([1, 3, 2])) == False, "values swapped"
assert same_tree(build([1, 2, 3, 4]), build([1, 2, 3])) == False, "one tree has an extra node"
assert same_tree(None, None) == True, "two empty trees are the same"
assert same_tree(None, build([0])) == False, "one empty tree"
assert same_tree(build([5]), build([5])) == True, "one leaf each"
```

## Hint 1

What are the possible cases when at least one of the two nodes is missing?

## Hint 2

Both missing: the same. Only one missing: different. Both present: the values must match, and so must the left subtrees and the right subtrees.

## Hint 3

```python
if p is None and q is None:
    return True
# next: exactly one is missing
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

def same_tree(p, q):
    if p is None and q is None:
        return True
    if p is None or q is None:
        return False
    return p.val == q.val and same_tree(p.left, q.left) and same_tree(p.right, q.right)
```

## Why it works

The two base cases come first, so `.val` is only read when both nodes exist. `and` stops at the first difference. O(n) time and O(h) space, where n and h belong to the smaller tree.
