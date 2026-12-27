---
id: trace-weighted-union
title: Who is the root?
area: cs61b
type: trace
topic: disjoint sets
pattern: weighted quick union
difficulty: 2
minutes: 10
day: 21
runner: none
answers:
  - ["2", "two"]
  - ["0", "zero"]
  - ["0", "zero"]
  - ["2", "two"]
  - ["true", "yes"]
  - ["2", "two"]
  - ["3", "three"]
links: [61b-disc05-fa26, 61b-textbook-ch15-6]
---
## Prompt

A weighted quick union structure without path compression holds items 0 to 7. The root of the smaller group goes under the root of the bigger group. **If the sizes tie, the second argument's root goes under the first argument's root.**

```text
connect(0, 1)
connect(2, 3)
connect(1, 3)
connect(4, 5)
connect(5, 6)
connect(6, 3)
```

Draw the trees as you go.

1. What is the parent of 3?
2. What is the root of 3?
3. What is the parent of 4?
4. How many links do you follow from 6 to reach its root?
5. What does `isConnected(5, 1)` return?
6. How many groups are there now?
7. With 8 items and any order of calls, what is the greatest possible number of links from an item to its root?

## Hint 1

Before each `connect`, find both roots and write down the size of both groups. What gets linked: the items you were given, or something else?

## Hint 2

Only a root ever gets a new parent, and it happens at most once in its life. Items that aren't roots keep the parent they have.

## Hint 3

After three calls there is one group {0, 1, 2, 3} with root 0. Item 3 still hangs from 2. After five calls the group {4, 5, 6} has root 4. Which of those two groups is smaller?

## Solution

1. `2`
2. `0`
3. `0`. The group of 4 has 3 items and the group of 0 has 4, so 4 goes under 0.
4. `2`: from 6 to 4 to 0.
5. `true`
6. `2`: item 7 is alone.
7. `3`, which is log₂ 8.

## Why it works

`connect(6, 3)` names two items deep in their trees, but the only thing that changes is the parent of 4. Moving one root moves its whole group.

For question 7: an item gets one link deeper only when its group at least doubles. Sizes can go 1, 2, 4, 8, so that can happen three times. To reach it, always connect groups of equal size.
