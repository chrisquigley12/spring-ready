---
id: nc-validate-binary-search-tree
title: Validate Binary Search Tree
area: interview
type: write
topic: trees
pattern: pass limits down
difficulty: 2
minutes: 22
day: 22
runner: python
neetcode: true
links: [nc-validate-binary-search-tree]
compareWith:
  id: nc-lowest-common-ancestor-of-a-binary-search-tree
  because: "every value left of a node must be smaller than it and every value right of it larger"
---
## Prompt

Return `True` if the tree is a valid binary search tree: for every node, **all** values in its left subtree are smaller and **all** values in its right subtree are larger. Equal values are not allowed. An empty tree is valid.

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

def is_valid_bst(root):
    pass
```

## Tests

```python
assert is_valid_bst(build([8, 3, 10, 1, 6])) == True
assert is_valid_bst(build([8, 3, 10, None, None, 6, 14])) == False, "6 is right of 8 but smaller than it"
assert is_valid_bst(build([8, 3, 10, 1, 9])) == False, "9 is left of 8 but larger than it"
assert is_valid_bst(build([2, 2])) == False, "duplicate on the left"
assert is_valid_bst(build([2, None, 2])) == False, "duplicate on the right"
assert is_valid_bst(build([0, -5, 5])) == True, "zero and negatives"
assert is_valid_bst(build([1])) == True, "one leaf"
assert is_valid_bst(None) == True, "empty tree"
```

## Hint 1

Is it enough to compare each node with its own two children? Try to draw a tree where that check passes but the tree is wrong.

## Hint 2

Give each call a lower and an upper limit. A node must be strictly between them. Going left, the node's value becomes the upper limit. Going right, it becomes the lower one. The root has no limits.

## Hint 3

```python
def check(node, low, high):
    if node is None:
        return True
    if low is not None and node.val <= low:
        return False
    # the same for high, then both subtrees with new limits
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

def is_valid_bst(root):
    def check(node, low, high):
        if node is None:
            return True
        if low is not None and node.val <= low:
            return False
        if high is not None and node.val >= high:
            return False
        return check(node.left, low, node.val) and check(node.right, node.val, high)

    return check(root, None, None)
```

## Why it works

The limits carry down everything the ancestors require, so a node deep in the tree is checked against all of them, not only its parent. Writing `is not None` matters: a limit of 0 would otherwise count as "no limit". O(n) time, O(h) space. Both this and "Lowest Common Ancestor of a BST" are search tree problems because every value left of a node must be smaller than it and every value right of it larger.
