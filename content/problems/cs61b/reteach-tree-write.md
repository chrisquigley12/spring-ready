---
id: reteach-tree-write
title: Three tree methods
area: cs61b
type: write
topic: trees
pattern: combine both sides
difficulty: 1
minutes: 20
day: 24
runner: java
javaFile: reteach24/TreePractice.java
javaTest: reteach24/TreePracticeTest.java
---
## Prompt

`TreePractice` in `reteach24/TreePractice.java` has a `Node` class for a tree of ints. The empty tree is `null`. Write three static methods, in order.

- `sum(t)` returns the sum of all items. The empty tree gives 0.
- `contains(t, x)` returns whether `x` is anywhere in the tree. The tree is in **no special order**.
- `largest(t)` returns the biggest item of a **binary search tree** that isn't empty. Don't look at more nodes than you need.

## Starter

```java
package reteach24;

/** Day 24, second look: three methods on trees. The empty tree is null. */
public class TreePractice {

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

    /** Returns the sum of all items in t. */
    public static int sum(Node t) {
        throw new UnsupportedOperationException("TODO: sum");
    }

    /** Returns true if x is anywhere in t. The tree is in no special order. */
    public static boolean contains(Node t, int x) {
        throw new UnsupportedOperationException("TODO: contains");
    }

    /** Returns the biggest item in the binary search tree t. Assume t is not empty. */
    public static int largest(Node t) {
        throw new UnsupportedOperationException("TODO: largest");
    }
}
```

## Hint 1

For each method, say the answer for the empty tree out loud. For which one is there no answer?

## Hint 2

`sum` adds this item to both sides' sums. `contains` is true if this item matches, or the left side has it, or the right side has it. `largest` doesn't need both sides, because in a BST everything bigger is to the right.

## Hint 3

```java
return t.item + sum(t.left) + sum(t.right);
```

What has to come before this line? For `contains`, which operator joins the three possibilities?

## Solution

```java
package reteach24;

/** Day 24, second look: three methods on trees. The empty tree is null. */
public class TreePractice {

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

    /** Returns the sum of all items in t. */
    public static int sum(Node t) {
        if (t == null) {
            return 0;
        }
        return t.item + sum(t.left) + sum(t.right);
    }

    /** Returns true if x is anywhere in t. The tree is in no special order. */
    public static boolean contains(Node t, int x) {
        if (t == null) {
            return false;
        }
        return t.item == x || contains(t.left, x) || contains(t.right, x);
    }

    /** Returns the biggest item in the binary search tree t. Assume t is not empty. */
    public static int largest(Node t) {
        while (t.right != null) {
            t = t.right;
        }
        return t.item;
    }
}
```

## Why it works

`sum` and `contains` have the same skeleton: an answer for `null`, then a line that combines this node with both sides. Only the combining changes, from `+` to `||`.

`contains` has to try both sides, because nothing says where `x` could be. `largest` can go straight right. The order of a BST is information, and using it turns N steps into the height.
