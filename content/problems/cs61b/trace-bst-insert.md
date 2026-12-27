---
id: trace-bst-insert
title: Grow a BST
area: cs61b
type: trace
topic: binary search trees
pattern: insert at a leaf
difficulty: 1
minutes: 8
day: 22
runner: none
answers:
  - ["20"]
  - ["25"]
  - ["4", "four"]
  - ["3", "three"]
  - ["20 25 30 40 60 65 90", "20,25,30,40,60,65,90", "[20, 25, 30, 40, 60, 65, 90]"]
  - ["6", "six"]
links: [61b-disc07-fa26, 61b-textbook-ch16-8]
---
## Prompt

These numbers are inserted into an empty BST, in this order:

```text
40, 20, 90, 30, 60, 25, 65
```

Draw the tree. Height counts links, so a tree with one node has height 0.

1. What is the left child of 40?
2. What is the left child of 30?
3. How many nodes does a search for 25 look at, including 25 itself?
4. What is the height of the tree?
5. Print the left side, then the node, then the right side, at every node. What comes out? Separate the numbers with spaces.
6. The same seven numbers are inserted into a new tree from smallest to largest. What is its height?

## Hint 1

Every insert is a search that fails. Where does the search for each number fall off the tree?

## Hint 2

Start at 40 each time. Smaller goes left, bigger goes right, until you reach an empty spot. Nodes that are already there never move.

## Hint 3

25 is less than 40, bigger than 20, and less than 30. Write down the nodes on that path.

## Solution

1. `20`
2. `25`
3. `4`: 40, 20, 30 and 25.
4. `3`
5. `20 25 30 40 60 65 90`
6. `6`. Every node has only a right child.

## Why it works

Question 5 comes out sorted for any BST. At each node, everything smaller is printed first and everything bigger comes after, and the same is true inside each side.

Questions 4 and 6 use the same seven numbers. The order of insertion decides the shape, and the shape decides how long a search takes.
