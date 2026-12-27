---
id: trace-alist-state
title: What is in the array?
area: cs61b
type: trace
topic: array lists
pattern: array plus size
difficulty: 1
minutes: 8
day: 12
runner: none
answers:
  - ["3"]
  - ["30"]
  - ["4", "four"]
  - ["50"]
  - ["8", "eight"]
links: [61b-textbook-ch07]
---
## Prompt

`NumList` starts with 4 boxes and doubles when it is full.

```java
class NumList {
    int[] items = new int[4];
    int size = 0;

    void addLast(int x) {
        if (size == items.length) {
            int[] bigger = new int[size * 2];
            for (int i = 0; i < size; i += 1) {
                bigger[i] = items[i];
            }
            items = bigger;
        }
        items[size] = x;
        size += 1;
    }

    int removeLast() {
        size -= 1;
        return items[size];
    }
}
```

This code runs:

```java
NumList a = new NumList();
a.addLast(10);
a.addLast(20);
a.addLast(30);
a.addLast(40);
a.removeLast();
int sizeA = a.size;
int popped = a.removeLast();
// POINT ONE
a.addLast(50);
a.addLast(60);
// POINT TWO
a.addLast(70);
// POINT THREE
```

1. What is `sizeA`?
2. What is `popped`?
3. At POINT ONE, what is `a.items.length`?
4. At POINT TWO, what is `a.items[2]`?
5. At POINT THREE, what is `a.items.length`?

## Hint 1

`removeLast` changes one of the two fields. Which one? What happens to the box itself?

## Hint 2

Draw four boxes. Keep an arrow under the box where the next item will go. That arrow is `size`. `addLast` writes at the arrow and moves it right. `removeLast` moves it left and reads.

## Hint 3

After the four adds the boxes hold 10, 20, 30, 40 and `size` is 4. The first `removeLast` makes `size` 3 and returns 40. No box was erased.

## Solution

1. `3`
2. `30`
3. `4`. Removing never shrinks the array here.
4. `50`. `size` was 2, so 50 goes in box 2, over the old 30.
5. `8`. 60 filled the fourth box, so adding 70 needs a resize.

## Why it works

`size` decides what counts as part of the list. The 30 and 40 were still sitting in their boxes after they were removed, but no method would hand them out, so they were gone as far as a user could tell. The next adds wrote over them. That is why "is the array full?" compares `size` with `items.length` and never looks inside a box.
