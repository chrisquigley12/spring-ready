---
id: reteach-iterators-and-trees
title: Iterators and trees, slower
area: cs61b
day: 24
minutes: 15
summary: "Two short recipes. One for an iterator, one for a method on a tree."
links: [61b-textbook-ch11-3, 61b-textbook-ch16, 61b-usfca-visualizations]
---
## Recall

Answer from memory. The lessons to check are "Iterators and Iterable" (Day 18) and "Tree recursion" (Day 22).

1. Which method of an iterator is allowed to change its fields?
2. What does `size(null)` return, for a tree?

## An iterator is a paused loop

Write the loop first. Then cut it into pieces.

```java
int[] nums = {4, 7, 9};
for (int i = 0; i < nums.length; i += 1) {
    IO.println(nums[i]);
}
```

| Piece of the loop | Where it goes |
|---|---|
| `int i = 0` | a field |
| `i < nums.length` | `hasNext` |
| `nums[i]` | the value `next` returns |
| `i += 1` | inside `next`, after you save the value |

```java
class ArrayWalk implements Iterator<Integer> {
    private int[] nums;
    private int i = 0;

    ArrayWalk(int[] nums) {
        this.nums = nums;
    }

    @Override
    public boolean hasNext() {
        return i < nums.length;
    }

    @Override
    public Integer next() {
        if (!hasNext()) {
            throw new NoSuchElementException();
        }
        int result = nums[i];
        i += 1;
        return result;
    }
}
```

If the loop has an `if` that skips items, the skipping has to happen before anyone asks. Do it at the end of `next` and once in the constructor.

## A tree method is two answers and one step

Fill in these three lines before you write any code:

- Empty tree: the answer is ____.
- The left side gives me ____, and the right side gives me ____.
- This node's answer is ____.

For "how many items are above 10?" the lines read: 0; the count on the left and the count on the right; both added together, plus 1 if this item is above 10.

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
static int countAbove(Node t, int limit) {
    if (t == null) {
        return 0;
    }
    int both = countAbove(t.left, limit) + countAbove(t.right, limit);
    if (t.item > limit) {
        return both + 1;
    }
    return both;
}
```

## Worked example

**Task:** count the nodes whose item is equal to their parent's item. The tree is in no special order.

1. *Empty tree:* 0.
2. *What does a node need to know?* Its parent's item. A node can't look up, so pass it down as an argument.
3. *Combine:* left count plus right count, plus 1 if this item equals the parent's.
4. *What about the root?* It has no parent, so start from its two children.

```java
static int matches(Node t, int parentItem) {
    if (t == null) {
        return 0;
    }
    int both = matches(t.left, t.item) + matches(t.right, t.item);
    if (t.item == parentItem) {
        return both + 1;
    }
    return both;
}

static int sameAsParent(Node root) {
    if (root == null) {
        return 0;
    }
    return matches(root.left, root.item) + matches(root.right, root.item);
}
```

```java
Node t = new Node(5, new Node(5, new Node(5, null, null), null), new Node(3, null, null));
IO.println(sameAsParent(t)); // 2
```

When a method needs extra information, write a helper with an extra parameter. That is a normal move, not a trick.

## Your turn

Write the three lines for "the sum of all items in a tree". Then write the loop that prints the sums of neighbors in an array, and mark its four pieces.

## Common mistakes

- **Moving in `hasNext`.** Calling it twice skips an item.
- **Reading `t.item` before checking for `null`.** It crashes at the first empty side.
- **Following every call by hand.** Trust the smaller answers. Check the empty tree, a leaf, and one bigger case.
