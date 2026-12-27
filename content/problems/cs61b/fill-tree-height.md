---
id: fill-tree-height
title: Height and leaves
area: cs61b
type: fill
topic: trees
pattern: combine both sides
difficulty: 1
minutes: 8
day: 22
runner: none
answers:
  - ["-1"]
  - ["Math.max(height(t.left), height(t.right))", "Math.max(height(t.right), height(t.left))"]
  - ["t == null", "null == t"]
  - ["t.left == null && t.right == null", "t.right == null && t.left == null"]
  - ["1"]
  - ["countLeaves(t.left) + countLeaves(t.right)", "countLeaves(t.right) + countLeaves(t.left)"]
---
## Prompt

`height` counts links, so a single node has height 0. `countLeaves` returns how many nodes have no children. The empty tree has no leaves. Fill in the blanks.

## Starter

```java
public class TreeShape {
    static class Node {
        int item;
        Node left;
        Node right;
    }

    static int height(Node t) {
        if (t == null) {
            return __1__;
        }
        return 1 + __2__;
    }

    static int countLeaves(Node t) {
        if (__3__) {
            return 0;
        }
        if (__4__) {
            return __5__;
        }
        return __6__;
    }
}
```

## Hint 1

A leaf has two empty children. If a leaf's height must be 0, what does the formula `1 + ...` tell you about the empty tree?

## Hint 2

The height of a node is one more than the height of its *taller* side. For leaves, there are three kinds of tree: empty, a single leaf, and everything else. "Everything else" adds up both sides.

## Hint 3

```java
return 1 + Math.max(height(t.left), height(t.right));
```

Try this on one node. Which value for the empty tree makes the answer 0?

## Solution

```java
public class TreeShape {
    static class Node {
        int item;
        Node left;
        Node right;
    }

    static int height(Node t) {
        if (t == null) {
            return -1;
        }
        return 1 + Math.max(height(t.left), height(t.right));
    }

    static int countLeaves(Node t) {
        if (t == null) {
            return 0;
        }
        if (t.left == null && t.right == null) {
            return 1;
        }
        return countLeaves(t.left) + countLeaves(t.right);
    }
}
```

## Why it works

-1 looks odd, but it is the number that makes the formula right for a leaf: 1 + -1 is 0. Choosing the empty case to fit the formula saves you a separate case for leaves.

`countLeaves` needs both tests. Without the first, a node with one child calls the method on `null`. Without the second, no node would ever count, and every answer would be 0.
