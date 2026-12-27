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
