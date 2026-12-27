---
id: disjoint-sets
title: Disjoint sets
area: cs61b
day: 21
minutes: 18
summary: "Keep track of which things are connected, and make both connecting and checking fast."
links: [61b-textbook-ch15, 61b-lec14-slides-fa26, 61b-disc05-fa26, 61b-usfca-visualizations]
---
## Recall

Answer from memory. The lessons to check are "Interfaces" (Day 14) and "Recursion and amortized cost" (today).

1. Why can one interface have several implementations?
2. How many times can you double 1 before you pass N?

## The job

You have N items, numbered 0 to N - 1. At first nothing is connected. Two operations are allowed:

```java
interface DisjointSets {
    void connect(int p, int q);

    boolean isConnected(int p, int q);
}
```

Connections carry over: if 0 is connected to 1, and 1 to 2, then 0 is connected to 2. You don't need the path between them, only a yes or no. So don't store the lines that were drawn. Store which **group** each item is in.

## Version 1: quick find

Give every group a number, and keep an array `id`, where `id[p]` is the group of item `p`. Two items are connected when their ids match.

```java
int[] id = {0, 0, 2, 0, 2};
IO.println(id[1] == id[3]); // true
IO.println(id[1] == id[4]); // false
```

Checking is Θ(1). Connecting is Θ(N): one whole group must be renumbered, and you have to scan the array to find its members.

## Version 2: quick union

Give each item a **parent** instead. Following parents leads to the **root** of its group. A root has no parent, written -1. Two items are connected when they have the same root.

```java
static int find(int[] parent, int p) {
    while (parent[p] != -1) {
        p = parent[p];
    }
    return p;
}
```

```java
int[] parent = {-1, 0, 1, -1, 3};
IO.println(find(parent, 2)); // 0
IO.println(find(parent, 4)); // 3
```

To connect two groups, change one entry: make one root the child of the other. But the trees can become tall and thin. In the worst case `find` walks through N items.

## Version 3: weighted quick union

Always put the root of the **smaller** group under the root of the bigger one. Size means the number of items, not the height.

Why this helps: an item gets one step deeper only when its group joins one at least as big. So each time it goes deeper, its group at least doubles. A group can only double about log N times before it holds everything. So no tree is taller than log₂ N.

| Version | `connect` | `isConnected` |
|---|---|---|
| Quick find | Θ(N) | Θ(1) |
| Quick union | O(N) | O(N) |
| Weighted quick union | O(log N) | O(log N) |

One more improvement, **path compression**, points every item you pass during `find` straight at the root. After that, operations are close to constant on average.

## Worked example

**Task:** use weighted quick union on 5 items. Call `connect(0, 1)`, `connect(2, 3)`, `connect(4, 1)`, `connect(3, 4)`. If the sizes tie, the second item's root goes under the first item's root.

1. *connect(0, 1):* sizes 1 and 1, a tie. 1 goes under 0.
2. *connect(2, 3):* a tie. 3 goes under 2.
3. *connect(4, 1):* the roots are 4 (size 1) and 0 (size 2). The smaller goes under: 4 under 0.
4. *connect(3, 4):* the roots are 2 (size 2) and 0 (size 3). 2 goes under 0.

The parents are now `{-1, 0, 0, 2, 0}`. The deepest item is 3, two steps from the root.

Notice that `connect(3, 4)` never touched 3 or 4 themselves. Only roots move.

## Your turn

Do the same calls with plain quick union, where the first item's root always goes under the second item's root. How deep is the deepest item?

## Common mistakes

- **Linking the items and not their roots.** `parent[p] = q` cuts `p` off from the rest of its group.
- **Linking when they are already connected.** Both roots are the same, and the root becomes its own child. `find` never ends.
- **Comparing heights.** The course's version uses size. Follow what the question says, including the tie rule.
