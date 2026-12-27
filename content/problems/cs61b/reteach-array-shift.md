---
id: reteach-array-shift
title: Shift without losing anything
area: cs61b
type: write
topic: array lists
pattern: shift items
difficulty: 1
minutes: 20
day: 17
runner: java
javaFile: reteach17/ArrayShift.java
javaTest: reteach17/ArrayShiftTest.java
---
## Prompt

These methods in `reteach17/ArrayShift.java` treat an array as a list: the first `size` boxes hold items, and the rest are spare. Write them in this order.

- `insertAt(a, size, i, x)` puts `x` at index `i` and moves later items right. Assume there is a spare box and `0 <= i <= size`.
- `removeAt(a, size, i)` removes item `i`, moves later items left, puts 0 in the box that becomes spare, and returns the removed item. Assume `0 <= i < size`.
- `frontToBack(a, size)` moves the first item to the end of the list. `5 6 7` becomes `6 7 5`. Do nothing if `size` is 0.

## Starter

```java
package reteach17;

/** Day 17, second look: move items inside an array. The first size boxes are the list. */
public class ArrayShift {

    /** Puts x at index i and moves later items right. Assume there is a spare box and 0 <= i <= size. */
    public static void insertAt(int[] a, int size, int i, int x) {
        throw new UnsupportedOperationException("TODO: insertAt");
    }

    /** Removes and returns item i, moves later items left, and puts 0 in the spare box. Assume 0 <= i < size. */
    public static int removeAt(int[] a, int size, int i) {
        throw new UnsupportedOperationException("TODO: removeAt");
    }

    /** Moves the first item to the end of the list. Does nothing if size is 0. */
    public static void frontToBack(int[] a, int size) {
        throw new UnsupportedOperationException("TODO: frontToBack");
    }
}
```

## Hint 1

For `insertAt`, write the boxes `1 2 4 _` on paper and insert 3 at index 2. Which item did you move first?

## Hint 2

Moving right: start at the first spare box and work down. Moving left: start at `i` and work up. `frontToBack` is a remove followed by a store. What must you save first?

## Hint 3

```java
for (int j = i; j < size - 1; j += 1) {
    a[j] = a[j + 1];
}
```

Why does this loop stop at `size - 1` and not `size`?

## Solution

```java
package reteach17;

/** Day 17, second look: move items inside an array. The first size boxes are the list. */
public class ArrayShift {

    /** Puts x at index i and moves later items right. Assume there is a spare box and 0 <= i <= size. */
    public static void insertAt(int[] a, int size, int i, int x) {
        for (int j = size; j > i; j -= 1) {
            a[j] = a[j - 1];
        }
        a[i] = x;
    }

    /** Removes and returns item i, moves later items left, and puts 0 in the spare box. Assume 0 <= i < size. */
    public static int removeAt(int[] a, int size, int i) {
        int removed = a[i];
        for (int j = i; j < size - 1; j += 1) {
            a[j] = a[j + 1];
        }
        a[size - 1] = 0;
        return removed;
    }

    /** Moves the first item to the end of the list. Does nothing if size is 0. */
    public static void frontToBack(int[] a, int size) {
        if (size == 0) {
            return;
        }
        int front = removeAt(a, size, 0);
        a[size - 1] = front;
    }
}
```

## Why it works

Each loop copies a value into a box whose old value is already safe somewhere else. That fixes the direction: right shifts run from the end, left shifts run toward the end.

`frontToBack` saves the first item in a variable, because the first copy of the loop overwrites it.
