---
id: bst-basics
title: Binary search trees
area: cs61b
day: 22
minutes: 18
summary: "Keep smaller items on the left and bigger ones on the right, and searching takes one path instead of the whole tree."
links: [61b-textbook-ch16, 61b-lec17-slides-fa26, 61b-usfca-visualizations]
---
## Recall

Answer from memory. The lessons to check are "Tree recursion" (today) and "Counting work as N grows" (Day 20).

1. What is the answer to most tree questions when the tree is `null`?
2. What is the order of growth of halving N until you reach 1?

## One rule

A **binary search tree** (BST) is a binary tree with a promise. For **every** node, all items in its left subtree are smaller, and all items in its right subtree are bigger. There are no repeats.

```text
        50
      /    \
    20      70
      \    /  \
      30  60  80
```

"All items in the subtree", not only the child. If 55 were the right child of 30, each parent and child would look fine, but 55 would be on the wrong side of 50.

## Searching follows one path

At each node, compare. You always know which side to try, so you never look at the other.

```java
class Node {
    int item;
    Node left;
    Node right;

    Node(int item) {
        this.item = item;
    }
}
```

```java
static boolean contains(Node t, int x) {
    if (t == null) {
        return false;
    }
    if (x == t.item) {
        return true;
    }
    if (x < t.item) {
        return contains(t.left, x);
    }
    return contains(t.right, x);
}
```

This is binary search in the shape of a tree.

## Inserting always adds a leaf

Search for the item. Where you fall off the tree is where it belongs.

The method returns the root of the changed subtree, and the caller stores it. That way you never need to know whether you came from the left or the right.

```java
static Node insert(Node t, int x) {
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
```

If `x` is already there, neither branch runs and nothing changes.

```java
Node root = null;
for (int x : new int[] {50, 20, 70, 30}) {
    root = insert(root, x);
}
IO.println(root.left.right.item); // 30
IO.println(contains(root, 60)); // false
```

## Shape decides the cost

The **depth** of a node is how many links it is from the root. The **height** of a tree is the depth of its deepest node. So a tree with one node has height 0. Some books count nodes instead of links, so check which one a question uses.

A search takes at most height + 1 comparisons.

- Bushy tree: height is Θ(log N).
- Items inserted in sorted order: every node has only a right child, the height is N - 1, and the tree is a slow linked list.

Later the course fixes this with trees that keep themselves balanced.

## Worked example

**Task:** return the smallest item in a BST that isn't empty.

1. *Do I need both sides?* No. Everything on the right is bigger.
2. *When am I done?* When there is nothing further left.

```java
static int smallest(Node t) {
    while (t.left != null) {
        t = t.left;
    }
    return t.item;
}
```

3. *Compare with the last lesson.* In a tree with no order you visit all N nodes. Here you follow one path. The promise lets you skip the rest.

## Your turn

Insert 5, 8, 2, 6, 9, 7 into an empty BST on paper. What is the height? Then write the items in order: left side, node, right side, at every node.

## Common mistakes

- **Ignoring what `insert` returns.** `insert(t.left, x);` makes a new node that nothing points at. The item disappears.
- **Checking only the children.** A test for "is this a BST?" that compares parent and child accepts trees that break the rule further down.
- **Searching both sides.** It gives the right answer in Θ(N) time and wastes the promise.
