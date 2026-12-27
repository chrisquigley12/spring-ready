---
id: iv-trees
title: Binary trees
area: interview
day: 18
minutes: 10
summary: Trust the recursive call, combine two answers, and decide what information goes up and what goes down.
links: [nc-roadmap]
---
## Recall

1. What two parts does every recursive method need? (Day 6 Java lesson on recursion.)
2. When does a linked list problem need a dummy node? (Day 14, Linked list techniques.)

## What a binary tree is

A linked list node has one arrow. A binary tree node has two: `left` and `right`. The top node is the **root**. A node with no children is a **leaf**. A missing child is `None`.

```python
class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

#       5
#      / \
#     2   9
#    /
#   1
root = TreeNode(5, TreeNode(2, TreeNode(1)), TreeNode(9))
```

Each child is the root of a smaller tree. So a function on a tree can call itself on `left` and `right`.

You will write search trees in Java on Day 22. The recursion there has the same shape.

## The template

1. **Empty tree:** what is the answer for `None`?
2. **Trust:** assume the call works on both subtrees.
3. **Combine:** build this node's answer from its value and the two results.

```python
def total(node):
    if node is None:
        return 0
    return node.val + total(node.left) + total(node.right)

print(total(root), total(None))
```

```text
17 0
```

Don't follow every call in your head. Check the empty tree, check a leaf, and check that the combining step is right for one node.

## Up or down?

- **Information comes up** through return values: depth, sum, count. Most problems are like this.
- **Information goes down** through extra parameters: what is left of a target, or the limits a value must stay within.

If a node needs to know something about its **ancestors**, add a parameter.

## Worked example

**Task:** return `True` if some path from the root down to a **leaf** adds up to `goal`.

1. *Up or down?* A leaf must know what the nodes above it added up to. That goes down. Pass along what is still needed.
2. *Empty tree?* There is no path, so `False`.
3. *At a leaf?* The path ends here. Is its value exactly what is still needed?
4. *Otherwise?* Subtract this value and ask either child.

```python
def has_path(node, goal):
    if node is None:
        return False
    if node.left is None and node.right is None:
        return node.val == goal
    rest = goal - node.val
    return has_path(node.left, rest) or has_path(node.right, rest)

print(has_path(root, 8), has_path(root, 14), has_path(root, 7), has_path(None, 0))
```

```text
True True False False
```

5. *Check the trap.* 5 + 2 = 7, but node 2 isn't a leaf, so the answer for 7 is `False`. Without step 3's leaf test, that would go wrong.

## What it costs

Visiting each node once is O(n) time. The unfinished calls pile up as deep as the tree is tall, so space is O(h), where h is the height. In a balanced tree h is about log n. In a tree that is one long line it is n.

## Your turn

Fill in the template for today's two problems before you code: what `None` returns, and how a node combines its two results.

## Common mistakes

- **Reading `.val` before the `None` check.** You get `'NoneType' object has no attribute 'val'`. The empty case goes first.
- **Making the recursive call but not using its result.** Then the work is lost. Return it or store it.
- **Writing special code for leaves when `None` is enough.** Use a leaf test only when the problem is about leaves.
