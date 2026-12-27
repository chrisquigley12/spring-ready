---
id: tree-recursion-review
title: Tree recursion, Python then Java
area: cs61b
day: 22
minutes: 12
summary: "One pattern solves most tree problems. Ask both children, then combine."
links: [61b-textbook-ch16]
---
## Recall

Answer from memory. The lesson to check is "Recursion in Java" (Day 6).

1. What two parts does every recursive method need?
2. For an `IntList`, what is the empty list?

## A tree is a node and two smaller trees

A **binary tree** node holds an item and two links, `left` and `right`. Each link leads to another tree or to nothing. A node with no children is a **leaf**. The top node is the **root**.

Here is one in Python. `None` is the empty tree.

```python
class Node:
    def __init__(self, item, left=None, right=None):
        self.item = item
        self.left = left
        self.right = right

def size(t):
    if t is None:
        return 0
    return 1 + size(t.left) + size(t.right)

tree = Node(5, Node(2), Node(9, Node(7)))
print(size(tree))  # 4
```

The same in Java:

```java
class Node {
    int item;
    Node left;
    Node right;

    Node(int item, Node left, Node right) {
        this.item = item;
        this.left = left;
        this.right = right;
    }
}
```

```java
static int size(Node t) {
    if (t == null) {
        return 0;
    }
    return 1 + size(t.left) + size(t.right);
}
```

```java
Node tree = new Node(5, new Node(2, null, null), new Node(9, new Node(7, null, null), null));
IO.println(size(tree)); // 4
```

## Three questions

1. What is the answer for the **empty tree**?
2. If someone hands you the answers for `left` and `right`, how do you get the answer for this node?
3. Do you need both sides, or only one?

Don't follow the calls all the way down in your head. Trust that the calls on the smaller trees are right, and check only the step you are writing.

## Worked example

**Task:** return the biggest item in a tree that isn't empty.

1. *Empty tree?* There is no biggest item. But the children may be empty, so the method needs a plan for them.
2. *Combine?* Start with this node's item. If a child exists, compare with the biggest item on that side.
3. *Both sides?* Yes. This tree is in no special order.

```java
static int biggest(Node t) {
    int best = t.item;
    if (t.left != null) {
        best = Math.max(best, biggest(t.left));
    }
    if (t.right != null) {
        best = Math.max(best, biggest(t.right));
    }
    return best;
}
```

```java
IO.println(biggest(new Node(5, new Node(2, null, null), new Node(9, null, null)))); // 9
```

4. *Check a leaf.* Both `if`s are skipped, and it returns its own item. Correct.

Each node is visited once, so this takes Θ(N) time.

## Your turn

Write `contains(t, x)` for a tree in no special order. What should the empty tree return? How do you combine the two sides?

## Common mistakes

- **Testing for a leaf as the only base case.** A node with one child then calls the method on `null` and crashes with `NullPointerException`.
- **Throwing away the answer.** `size(t.left);` on its own line does the work and forgets the result.
- **Returning too early.** `return contains(t.left, x);` never looks at the right side.
