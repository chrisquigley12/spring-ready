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
