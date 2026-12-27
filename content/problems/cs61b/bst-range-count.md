---
id: bst-range-count
title: Count a range in a BST
area: cs61b
type: write
topic: binary search trees
pattern: skip a side
difficulty: 3
minutes: 25
day: 22
runner: java
javaFile: day22/RangeCount.java
javaTest: day22/RangeCountTest.java
compareWith:
  id: faster-pair-sum
  because: "sorted order lets one comparison rule out a whole group"
---
## Prompt

`RangeCount` in `day22/RangeCount.java` has a `Node` class for a binary search tree of ints. The empty tree is `null`. Write two static methods.

- `countBetween(t, lo, hi)` returns how many items are at least `lo` and at most `hi`. If `lo` is greater than `hi`, the answer is 0.
- `sumBelow(t, x)` returns the sum of all items **less than** `x`. The sum is a `long`.

Use the order of the tree. Don't visit a side that can't hold anything you want. One test asks for a tiny range in a tree of a million items, many times.

## Starter

```java
package day22;

/** Day 22: questions about a binary search tree that let you skip parts of it. */
public class RangeCount {

    /** A node of a binary search tree. The empty tree is null. */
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

    /** Returns how many items in t are at least lo and at most hi. Skips sides that can't matter. */
    public static int countBetween(Node t, int lo, int hi) {
        throw new UnsupportedOperationException("TODO: countBetween");
    }

    /** Returns the sum of the items in t that are less than x. */
    public static long sumBelow(Node t, int x) {
        throw new UnsupportedOperationException("TODO: sumBelow");
    }
}
```

## Hint 1

You are at a node that holds 50, and the range is 60 to 80. Which side can you ignore, and why?

## Hint 2

Compare the node with the range first. There are three cases: the node is too small, too big, or inside. In the first two, only one side is worth visiting. Inside the range, the node counts and either side may have more. `sumBelow` has only two cases.

## Hint 3

```java
if (t.item < lo) {
    return countBetween(t.right, lo, hi);
}
```

What is the mirror image of this for `hi`? What is left when neither applies?

## Solution

```java
package day22;

/** Day 22: questions about a binary search tree that let you skip parts of it. */
public class RangeCount {

    /** A node of a binary search tree. The empty tree is null. */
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

    /** Returns how many items in t are at least lo and at most hi. Skips sides that can't matter. */
    public static int countBetween(Node t, int lo, int hi) {
        if (t == null || lo > hi) {
            return 0;
        }
        if (t.item < lo) {
            return countBetween(t.right, lo, hi);
        }
        if (t.item > hi) {
            return countBetween(t.left, lo, hi);
        }
        return 1 + countBetween(t.left, lo, hi) + countBetween(t.right, lo, hi);
    }

    /** Returns the sum of the items in t that are less than x. */
    public static long sumBelow(Node t, int x) {
        if (t == null) {
            return 0;
        }
        if (t.item >= x) {
            return sumBelow(t.left, x);
        }
        return t.item + sumBelow(t.left, x) + sumBelow(t.right, x);
    }
}
```

## Why it works

If a node is below `lo`, so is everything on its left. One comparison throws away that whole side. The work is about the height plus the number of items counted, instead of all N.

In `sumBelow`, a node that is too big sends you left. A node that fits brings its whole left side with it, and the right side may still have some.

Compare with "Count pairs in one pass". Both are skipping problems because sorted order lets one comparison rule out a whole group.
