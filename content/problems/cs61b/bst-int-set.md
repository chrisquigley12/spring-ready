---
id: bst-int-set
title: A set of ints in a BST
area: cs61b
type: write
topic: binary search trees
pattern: search, then change
difficulty: 2
minutes: 25
day: 22
runner: java
javaFile: day22/IntTreeSet.java
javaTest: day22/IntTreeSetTest.java
links: [61b-textbook-ch16]
---
## Prompt

`IntTreeSet` in `day22/IntTreeSet.java` is a set of ints stored in a binary search tree. The `Node` class and two fields are given.

- `contains(x)` returns whether `x` is in the set. Follow one path only.
- `add(x)` puts `x` in the set. It returns `true` if `x` is new and `false` if it was already there, in which case nothing changes.
- `size()` returns the number of items. It takes constant time.
- `toList()` returns the items from smallest to largest in a new list. Don't sort.
- `height()` returns the height, counting links. The empty tree has height -1.

You will want private helper methods that take a `Node`.

## Starter

```java
package day22;

import java.util.ArrayList;
import java.util.List;

/** Day 22: a set of ints stored in a binary search tree. */
public class IntTreeSet {

    private static class Node {
        int item;
        Node left;
        Node right;

        Node(int item) {
            this.item = item;
        }
    }

    private Node root = null;
    private int size = 0;

    /** Returns true if x is in the set. Looks at one path only. */
    public boolean contains(int x) {
        throw new UnsupportedOperationException("TODO: contains");
    }

    /** Adds x. Returns true if x is new, or false if it was already in the set. */
    public boolean add(int x) {
        throw new UnsupportedOperationException("TODO: add");
    }

    /** Returns the number of items. Takes constant time. */
    public int size() {
        throw new UnsupportedOperationException("TODO: size");
    }

    /** Returns the items from smallest to largest in a new list. */
    public List<Integer> toList() {
        throw new UnsupportedOperationException("TODO: toList");
    }

    /** Returns the height of the tree, counting links. The empty tree has height -1. */
    public int height() {
        throw new UnsupportedOperationException("TODO: height");
    }
}
```

## Hint 1

`add` has to report whether something changed. How can you find that out before you change the tree?

## Hint 2

Use the insert from the lesson: a helper that returns the root of the changed subtree. `add` checks `contains` first, then calls the helper and stores the result in `root`. For `toList`, write a helper that takes a node and a list, and adds the left side, the node, then the right side.

## Hint 3

```java
private void addInOrder(Node t, List<Integer> result) {
    if (t == null) {
        return;
    }
    // three lines: left side, this item, right side
}
```

After `root = insert(root, x)`, what else has to change?

## Solution

```java
package day22;

import java.util.ArrayList;
import java.util.List;

/** Day 22: a set of ints stored in a binary search tree. */
public class IntTreeSet {

    private static class Node {
        int item;
        Node left;
        Node right;

        Node(int item) {
            this.item = item;
        }
    }

    private Node root = null;
    private int size = 0;

    /** Returns true if x is in the set. Looks at one path only. */
    public boolean contains(int x) {
        Node t = root;
        while (t != null) {
            if (x == t.item) {
                return true;
            }
            if (x < t.item) {
                t = t.left;
            } else {
                t = t.right;
            }
        }
        return false;
    }

    /** Adds x. Returns true if x is new, or false if it was already in the set. */
    public boolean add(int x) {
        if (contains(x)) {
            return false;
        }
        root = insert(root, x);
        size += 1;
        return true;
    }

    /** Returns the number of items. Takes constant time. */
    public int size() {
        return size;
    }

    /** Returns the items from smallest to largest in a new list. */
    public List<Integer> toList() {
        List<Integer> result = new ArrayList<>();
        addInOrder(root, result);
        return result;
    }

    /** Returns the height of the tree, counting links. The empty tree has height -1. */
    public int height() {
        return height(root);
    }

    /** Puts x in the tree t and returns the root of the changed tree. */
    private Node insert(Node t, int x) {
        if (t == null) {
            return new Node(x);
        }
        if (x < t.item) {
            t.left = insert(t.left, x);
        } else if (x > t.item) {
            t.right = insert(t.right, x);
        }
        return t;
    }

    private void addInOrder(Node t, List<Integer> result) {
        if (t == null) {
            return;
        }
        addInOrder(t.left, result);
        result.add(t.item);
        addInOrder(t.right, result);
    }

    private int height(Node t) {
        if (t == null) {
            return -1;
        }
        return 1 + Math.max(height(t.left), height(t.right));
    }
}
```

## Why it works

`root = insert(root, x)` works for the empty tree too. The helper returns the new node, and it becomes the root. No method needs to ask whether the set is empty.

Searching before inserting walks the path twice, but twice the height has the same order of growth as the height. It keeps each method simple.
