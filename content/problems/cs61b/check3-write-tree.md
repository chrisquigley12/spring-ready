---
id: check3-write-tree
title: "Checkpoint 3: tree methods"
area: cs61b
type: write
topic: trees
pattern: combine both sides or follow one path
difficulty: 2
minutes: 20
day: 23
runner: java
javaFile: check3/TreeTasks.java
javaTest: check3/TreeTasksTest.java
---
## Prompt

`TreeTasks` in `check3/TreeTasks.java` has a `Node` class for a tree of ints. The empty tree is `null`. Write two static methods.

- `atDepth(t, d)` returns a list of the items that are exactly `d` links below the root, from left to right. Depth 0 is the root itself. Return an empty list if there are none. Assume `d` is not negative. This works on **any** binary tree.
- `nextLarger(t, x)` takes a **binary search tree** and returns the smallest item that is greater than `x`, or `null` if there isn't one. `x` doesn't have to be in the tree. Follow a single path.

## Starter

```java
package check3;

import java.util.ArrayList;
import java.util.List;

/** Checkpoint 3: one method for any tree, and one for a binary search tree. The empty tree is null. */
public class TreeTasks {

    public static class Node {
        public int item;
        public Node left;
        public Node right;

        public Node(int item, Node left, Node right) {
            this.item = item;
            this.left = left;
            this.right = right;
        }
    }

    /** Returns the items exactly d links below the root, from left to right. */
    public static List<Integer> atDepth(Node t, int d) {
        throw new UnsupportedOperationException("TODO: atDepth");
    }

    /** Returns the smallest item in the BST t that is greater than x, or null if there is none. */
    public static Integer nextLarger(Node t, int x) {
        throw new UnsupportedOperationException("TODO: nextLarger");
    }
}
```

## Hint 1

An item 3 links below the root is how far below the root's child?

## Hint 2

`atDepth`: a helper that adds to one list is simpler than joining lists. The depth goes down by one for each call. `nextLarger`: at each node, ask whether it could be the answer. If it could, remember it and look for a smaller one that still works. If not, go the other way.

## Hint 3

```java
if (t.item > x) {
    best = t.item;
    t = t.left;
}
```

What do you do when `t.item` is equal to `x`?

## Solution

```java
package check3;

import java.util.ArrayList;
import java.util.List;

/** Checkpoint 3: one method for any tree, and one for a binary search tree. The empty tree is null. */
public class TreeTasks {

    public static class Node {
        public int item;
        public Node left;
        public Node right;

        public Node(int item, Node left, Node right) {
            this.item = item;
            this.left = left;
            this.right = right;
        }
    }

    /** Returns the items exactly d links below the root, from left to right. */
    public static List<Integer> atDepth(Node t, int d) {
        List<Integer> result = new ArrayList<>();
        addAtDepth(t, d, result);
        return result;
    }

    /** Returns the smallest item in the BST t that is greater than x, or null if there is none. */
    public static Integer nextLarger(Node t, int x) {
        Integer best = null;
        while (t != null) {
            if (t.item > x) {
                best = t.item;
                t = t.left;
            } else {
                t = t.right;
            }
        }
        return best;
    }

    private static void addAtDepth(Node t, int d, List<Integer> result) {
        if (t == null) {
            return;
        }
        if (d == 0) {
            result.add(t.item);
            return;
        }
        addAtDepth(t.left, d - 1, result);
        addAtDepth(t.right, d - 1, result);
    }
}
```

## Why it works

`atDepth` turns "d links below here" into "d - 1 links below each child". Going left before right gives the order you want.

In `nextLarger`, everything left of a candidate is smaller than it, so any better answer must be on that side. A node that is equal to `x` isn't an answer, and nothing on its left can be either. `best` has type `Integer`, not `int`, so that it can be `null`.
