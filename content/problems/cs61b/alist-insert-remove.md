---
id: alist-insert-remove
title: Insert and remove in the middle
area: cs61b
type: write
topic: array lists
pattern: shift items
difficulty: 2
minutes: 25
day: 12
runner: java
javaFile: day12/EditableList.java
javaTest: day12/EditableListTest.java
compareWith:
  id: list-dedupe
  because: "removed items must leave no hole"
---
## Prompt

`EditableList` in `day12/EditableList.java` already has a working `addLast`, `resize` and `same`. Write three methods that change the middle of the list.

- `insertAt(i, x)` puts `x` at index `i` and moves later items one place right. `i` can be `size`, which means the end. Assume `0 <= i <= size`.
- `removeAt(i)` removes and returns item `i` and moves later items one place left. Assume `0 <= i < size`.
- `removeEvery(x)` removes every item equal to `x`, keeps the others in order, and returns how many it removed. Go through the array **once**. Don't call `removeAt`.

Items can be `null`. Use `same(a, b)` to compare. Boxes past the end of the list must be `null` when you finish.

## Starter

```java
package day12;

/** Day 12: an array list that can change in the middle. */
public class EditableList<T> {

    private T[] items = (T[]) new Object[2];
    private int size = 0;

    public int size() {
        return size;
    }

    public T get(int i) {
        return items[i];
    }

    public void addLast(T x) {
        if (size == items.length) {
            resize(size * 2);
        }
        items[size] = x;
        size += 1;
    }

    private void resize(int capacity) {
        T[] bigger = (T[]) new Object[capacity];
        for (int i = 0; i < size; i += 1) {
            bigger[i] = items[i];
        }
        items = bigger;
    }

    /** Returns true if a and b are equal, or both null. */
    private boolean same(T a, T b) {
        if (a == null) {
            return b == null;
        }
        return a.equals(b);
    }

    /** Puts x at index i and moves later items one place right. Assume 0 <= i <= size. */
    public void insertAt(int i, T x) {
        throw new UnsupportedOperationException("TODO: insertAt");
    }

    /** Removes and returns item i, and moves later items one place left. Assume 0 <= i < size. */
    public T removeAt(int i) {
        throw new UnsupportedOperationException("TODO: removeAt");
    }

    /** Removes every item equal to x in one pass. Returns how many were removed. */
    public int removeEvery(T x) {
        throw new UnsupportedOperationException("TODO: removeEvery");
    }
}
```

## Hint 1

When you shift items right, which one has to move first so that nothing gets overwritten? What about shifting left?

## Hint 2

`insertAt` makes room by working from the end back to `i`. `removeAt` closes the gap by working from `i` forward. For `removeEvery`, use two indexes: one reads every item, and the other marks where the next kept item goes. The second one only moves when you keep something.

## Hint 3

The right shift in `insertAt`, after checking for a full array:

```java
for (int j = size; j > i; j -= 1) {
    items[j] = items[j - 1];
}
```

In `removeEvery`, when the loop ends, the write index equals the new size. What is still in the boxes after it?

## Solution

```java
package day12;

/** Day 12: an array list that can change in the middle. */
public class EditableList<T> {

    private T[] items = (T[]) new Object[2];
    private int size = 0;

    public int size() {
        return size;
    }

    public T get(int i) {
        return items[i];
    }

    public void addLast(T x) {
        if (size == items.length) {
            resize(size * 2);
        }
        items[size] = x;
        size += 1;
    }

    private void resize(int capacity) {
        T[] bigger = (T[]) new Object[capacity];
        for (int i = 0; i < size; i += 1) {
            bigger[i] = items[i];
        }
        items = bigger;
    }

    /** Returns true if a and b are equal, or both null. */
    private boolean same(T a, T b) {
        if (a == null) {
            return b == null;
        }
        return a.equals(b);
    }

    /** Puts x at index i and moves later items one place right. Assume 0 <= i <= size. */
    public void insertAt(int i, T x) {
        if (size == items.length) {
            resize(size * 2);
        }
        for (int j = size; j > i; j -= 1) {
            items[j] = items[j - 1];
        }
        items[i] = x;
        size += 1;
    }

    /** Removes and returns item i, and moves later items one place left. Assume 0 <= i < size. */
    public T removeAt(int i) {
        T removed = items[i];
        for (int j = i; j < size - 1; j += 1) {
            items[j] = items[j + 1];
        }
        items[size - 1] = null;
        size -= 1;
        return removed;
    }

    /** Removes every item equal to x in one pass. Returns how many were removed. */
    public int removeEvery(T x) {
        int keep = 0;
        for (int i = 0; i < size; i += 1) {
            if (!same(items[i], x)) {
                items[keep] = items[i];
                keep += 1;
            }
        }
        int removed = size - keep;
        for (int i = keep; i < size; i += 1) {
            items[i] = null;
        }
        size = keep;
        return removed;
    }
}
```

## Why it works

The direction of each loop comes from one rule: write into a box only after its old value has been copied somewhere else. Going right, the last box is free first. Going left, the box at `i` is free first.

`removeEvery` keeps this true: boxes 0 to `keep - 1` hold the kept items seen so far. `keep` never passes the read index, so it never overwrites an item you still need. Calling `removeAt` for each match would shift the same items again and again.

Compare with "Clean up repeats". Both are gap-closing problems because removed items must leave no hole. An array moves the items, and a linked list moves one arrow.
