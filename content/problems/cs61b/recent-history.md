---
id: recent-history
title: Remember the last few
area: cs61b
type: write
topic: circular arrays
pattern: circular buffer
difficulty: 2
minutes: 30
day: 13
runner: java
javaFile: day13/RecentHistory.java
javaTest: day13/RecentHistoryTest.java
---
## Prompt

A browser wants to remember only the last few pages. `RecentHistory` in `day13/RecentHistory.java` holds at most `capacity` items. When it is full, recording a new item drops the oldest one. The array **never grows**.

- `RecentHistory(capacity)` makes an empty history. Assume `capacity` is at least 1.
- `size()` returns how many items are remembered now.
- `record(x)` adds `x` as the newest item and drops the oldest if there is no room.
- `get(i)` returns item `i`, where 0 is the **oldest** one remembered. Assume `0 <= i < size()`.
- `newest()` returns the most recent item, or `null` if nothing has been recorded.
- `toList()` returns the items from oldest to newest in a new `ArrayList`.

`record`, `get` and `newest` may not use a loop. You choose the extra fields. Items can be `null`.

With capacity 3, recording a, b, c, d leaves b, c, d.

## Starter

```java
package day13;

import java.util.ArrayList;
import java.util.List;

/** Day 13: remembers the last few items recorded, and drops the oldest when full. */
public class RecentHistory<T> {

    private T[] items;
    // Add the other fields you need.

    /** Makes an empty history that remembers at most capacity items. Assume capacity is at least 1. */
    public RecentHistory(int capacity) {
        throw new UnsupportedOperationException("TODO: constructor");
    }

    /** Returns how many items are remembered now. */
    public int size() {
        throw new UnsupportedOperationException("TODO: size");
    }

    /** Adds x as the newest item. If there is no room, drops the oldest item. */
    public void record(T x) {
        throw new UnsupportedOperationException("TODO: record");
    }

    /** Returns item i, where 0 is the oldest remembered. Assume 0 <= i < size(). */
    public T get(int i) {
        throw new UnsupportedOperationException("TODO: get");
    }

    /** Returns the most recent item, or null if nothing has been recorded. */
    public T newest() {
        throw new UnsupportedOperationException("TODO: newest");
    }

    /** Returns the items from oldest to newest. */
    public List<T> toList() {
        throw new UnsupportedOperationException("TODO: toList");
    }
}
```

## Hint 1

When the buffer is full, where is the oldest item, and where should the newest one go? Draw 3 boxes and record 4 items.

## Hint 2

Keep the box of the oldest item and the number of items. Write one private method that turns a list index into a box. When there is room, `record` stores one place past the last item and the count goes up. When there is no room, the count stays the same and the oldest item's box changes.

## Hint 3

```java
private int boxOf(int i) {
    return (oldest + i) % items.length;
}
```

If the history is full, `boxOf(size)` and `oldest` are the same box. That lets both cases store the item in the same way.

## Solution

```java
package day13;

import java.util.ArrayList;
import java.util.List;

/** Day 13: remembers the last few items recorded, and drops the oldest when full. */
public class RecentHistory<T> {

    private T[] items;
    /** The box that holds the oldest item. */
    private int oldest;
    private int size;

    /** Makes an empty history that remembers at most capacity items. Assume capacity is at least 1. */
    public RecentHistory(int capacity) {
        items = (T[]) new Object[capacity];
        oldest = 0;
        size = 0;
    }

    /** Returns how many items are remembered now. */
    public int size() {
        return size;
    }

    /** Adds x as the newest item. If there is no room, drops the oldest item. */
    public void record(T x) {
        items[boxOf(size)] = x;
        if (size == items.length) {
            oldest = boxOf(1);
        } else {
            size += 1;
        }
    }

    /** Returns item i, where 0 is the oldest remembered. Assume 0 <= i < size(). */
    public T get(int i) {
        return items[boxOf(i)];
    }

    /** Returns the most recent item, or null if nothing has been recorded. */
    public T newest() {
        if (size == 0) {
            return null;
        }
        return get(size - 1);
    }

    /** Returns the items from oldest to newest. */
    public List<T> toList() {
        List<T> result = new ArrayList<>();
        for (int i = 0; i < size; i += 1) {
            result.add(get(i));
        }
        return result;
    }

    /** Turns a list index into a box in the array. */
    private int boxOf(int i) {
        return (oldest + i) % items.length;
    }
}
```

## Why it works

When the array is full, the box after the newest item is the oldest item's box. So storing at `boxOf(size)` does the right thing in both cases: it fills a free box or replaces the oldest item. The only question left is which number to change, `size` or `oldest`.

Everything else goes through `boxOf`, so only one line in the class knows that the array wraps.
