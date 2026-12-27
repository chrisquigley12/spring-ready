---
id: check2-write-alist
title: "Checkpoint 2: AList methods"
area: cs61b
type: write
topic: array lists
pattern: shift items
difficulty: 2
minutes: 20
day: 16
runner: java
javaFile: check2/NumberList.java
javaTest: check2/NumberListTest.java
---
## Prompt

`NumberList` in `check2/NumberList.java` is an AList of ints. The fields, constructor and `addLast` are given. Write two methods.

- `removeRange(from, to)` removes the items at indexes `from` up to but not including `to`, like Python's `del a[from:to]`. Later items move left. If `from` is negative, `to` is more than `size`, or `from` is greater than `to`, throw `IllegalArgumentException` and change nothing.
- `repeatEach()` puts a second copy of every item right after it. `[4, 7]` becomes `[4, 4, 7, 7]`. The array has to grow if there isn't room.

Don't make a `List` or an `ArrayList`.

## Starter

```java
package check2;

/** Checkpoint 2: a list of ints stored in an array that grows. */
public class NumberList {

    private int[] items = new int[2];
    private int size = 0;

    /** Makes a list that holds the given numbers. */
    public NumberList(int... numbers) {
        for (int n : numbers) {
            addLast(n);
        }
    }

    public int size() {
        return size;
    }

    /** Returns item i. Assume 0 <= i < size(). */
    public int get(int i) {
        return items[i];
    }

    public void addLast(int x) {
        if (size == items.length) {
            resize(size * 2);
        }
        items[size] = x;
        size += 1;
    }

    /** Moves the items to a new array with the given number of boxes. */
    private void resize(int capacity) {
        int[] bigger = new int[capacity];
        for (int i = 0; i < size; i += 1) {
            bigger[i] = items[i];
        }
        items = bigger;
    }

    /**
     * Removes the items at indexes from (included) to to (not included).
     * Throws IllegalArgumentException if from < 0, to > size, or from > to.
     */
    public void removeRange(int from, int to) {
        throw new UnsupportedOperationException("TODO: removeRange");
    }

    /** Puts a second copy of every item right after it. */
    public void repeatEach() {
        throw new UnsupportedOperationException("TODO: repeatEach");
    }
}
```

## Hint 1

In `removeRange`, how far does each later item move? It is the same distance for all of them.

## Hint 2

`removeRange`: check the arguments, move each item from `to` onward left by `to - from`, then fix `size`. `repeatEach`: make sure there are `size * 2` boxes, then place the copies. If you work inside the same array, think about which end to start from, so you don't overwrite items you still need.

## Hint 3

```java
for (int i = to; i < size; i += 1) {
    items[i - (to - from)] = items[i];
}
```

In `repeatEach`, item `i` ends up at which two indexes?

## Solution

```java
package check2;

/** Checkpoint 2: a list of ints stored in an array that grows. */
public class NumberList {

    private int[] items = new int[2];
    private int size = 0;

    /** Makes a list that holds the given numbers. */
    public NumberList(int... numbers) {
        for (int n : numbers) {
            addLast(n);
        }
    }

    public int size() {
        return size;
    }

    /** Returns item i. Assume 0 <= i < size(). */
    public int get(int i) {
        return items[i];
    }

    public void addLast(int x) {
        if (size == items.length) {
            resize(size * 2);
        }
        items[size] = x;
        size += 1;
    }

    /** Moves the items to a new array with the given number of boxes. */
    private void resize(int capacity) {
        int[] bigger = new int[capacity];
        for (int i = 0; i < size; i += 1) {
            bigger[i] = items[i];
        }
        items = bigger;
    }

    /**
     * Removes the items at indexes from (included) to to (not included).
     * Throws IllegalArgumentException if from < 0, to > size, or from > to.
     */
    public void removeRange(int from, int to) {
        if (from < 0 || to > size || from > to) {
            throw new IllegalArgumentException("bad range " + from + " to " + to);
        }
        int distance = to - from;
        for (int i = to; i < size; i += 1) {
            items[i - distance] = items[i];
        }
        size -= distance;
    }

    /** Puts a second copy of every item right after it. */
    public void repeatEach() {
        if (size * 2 > items.length) {
            resize(size * 2);
        }
        for (int i = size - 1; i >= 0; i -= 1) {
            items[2 * i] = items[i];
            items[2 * i + 1] = items[i];
        }
        size *= 2;
    }
}
```

## Why it works

In `removeRange` items move left, so the loop goes left to right: each box is copied before something else lands in it. When `from` equals `to`, the distance is 0 and nothing changes.

In `repeatEach` items move right, so the loop goes from the last item down to the first. Going the other way would write the second copy of item 0 over item 1 before you had read it.
