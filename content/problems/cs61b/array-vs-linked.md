---
id: array-vs-linked
title: Array or links?
area: cs61b
type: trace
topic: lists
pattern: choose a structure
difficulty: 2
minutes: 8
day: 17
runner: none
answers:
  - ["AList", "array", "array list", "arraylist", "a", "alist (array)"]
  - ["999", "999 links", "999 steps"]
  - ["1000", "1,000", "1000 items", "1,000 items"]
  - ["DLList", "linked", "linked list", "doubly linked list", "dll", "d", "dllist (linked)"]
  - ["AList", "array", "array list", "arraylist", "a", "alist (array)"]
  - ["DLList", "linked", "linked list", "doubly linked list", "dll", "d", "dllist (linked)"]
links: [61b-disc03-fa26]
---
## Prompt

You can choose between two structures. Neither has any extra tricks.

- **AList**: an array plus `size`. The first item is always in box 0.
- **DLList**: circular, doubly linked, with a sentinel.

Each holds 1,000 items. For questions 1, 4, 5 and 6, answer `AList` or `DLList`.

1. A program calls `get(i)` with random indexes all day. Which is faster?
2. In a **singly** linked list with a sentinel, you are standing on the first real node. How many `next` links do you follow to reach the last of the 1,000 items?
3. You insert a new item at index 0 of the AList. There is a free box at the end. How many existing items have to move?
4. A program adds at the front and removes from the back, over and over. Which is faster?
5. A program only adds at the end and reads by index. Which is faster?
6. A program already holds a reference to a node in the middle, and removes that node. Which kind of list can do this without moving or walking past any other item?

## Hint 1

For each question, ask what has to happen for one operation. Does anything get walked over or moved?

## Hint 2

An array finds any index in one step, but has to shift items when something changes near the front. A linked list changes a few arrows, but has to walk to get anywhere far from the ends.

## Hint 3

For question 2, try it with 3 items and count the links between them. Then with 1,000.

## Solution

1. `AList`. Index `i` is one step away. The DLList walks up to half the list.
2. `999`
3. `1000`. Every item moves one box right.
4. `DLList`. Both ends are next to the sentinel. The AList shifts everything on each add at the front.
5. `AList`. Adding at the end is cheap on average, and reading is one step.
6. `DLList`. The node knows both neighbors, so two arrows change.

## Why it works

The array keeps items in numbered boxes, so finding is free and moving is expensive. The linked list keeps items wherever they are, so moving is free and finding is expensive.

"Insert in the middle" costs about the same for both when you start with an index: the array finds the place at once and shifts, and the linked list walks and then changes arrows at once. The linked list wins only when you are already standing there.
