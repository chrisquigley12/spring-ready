---
id: nc-subtree-of-another-tree
title: Subtree of Another Tree
area: interview
type: write
topic: trees
pattern: a tree check at every node
difficulty: 2
minutes: 20
day: 20
runner: python
neetcode: true
links: [nc-subtree-of-another-tree]
compareWith:
  id: nc-same-tree
  because: "two trees match only if their roots match and both pairs of subtrees match"
---
## Prompt

Return `True` if some node of `root`, taken with **everything** below it, is identical to the tree `sub`. `sub` has at least one node. `root` may be `None`.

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

def is_subtree(root, sub):
    pass
```

## Tests

```python
big = build([3, 4, 5, 1, 2])
assert is_subtree(big, build([4, 1, 2])) == True
assert is_subtree(big, build([4, 1])) == False, "the node 4 has another child, so it isn't identical"
assert is_subtree(big, build([3, 4, 5, 1, 2])) == True, "a tree is a subtree of itself"
assert is_subtree(big, build([2])) == True, "a leaf"
assert is_subtree(big, build([9])) == False
assert is_subtree(build([1, 1]), build([1])) == True, "the first match on the value may not be the right one"
assert is_subtree(None, build([1])) == False, "empty tree"
```

## Hint 1

You can already check whether two trees are identical. At which nodes should you run that check?

## Hint 2

Write `same_tree` as a helper. At each node of `root`: if it matches `sub`, you are done. Otherwise look in the left subtree, then in the right.

## Hint 3

```python
def is_subtree(root, sub):
    if root is None:
        return False
    # match here, or somewhere on the left, or on the right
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

def is_subtree(root, sub):
    if root is None:
        return False
    if same_tree(root, sub):
        return True
    return is_subtree(root.left, sub) or is_subtree(root.right, sub)
```

## Why it works

There are two recursions with different jobs: one moves the starting point, the other compares from a fixed start. With n nodes in `root` and m in `sub`, the worst case is O(n × m) time. Space is O(h), where h is the height of `root`. Both this and "Same Tree" are tree comparisons because two trees match only if their roots match and both pairs of subtrees match.
