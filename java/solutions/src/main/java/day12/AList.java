package day12;

/** Day 12: a list of any type, stored in an array that grows. */
public class AList<T> {

    private T[] items;
    private int size;

    /** Makes an empty list with room for startingCapacity items. Assume startingCapacity is at least 1. */
    public AList(int startingCapacity) {
        items = (T[]) new Object[startingCapacity];
        size = 0;
    }

    /** Returns the number of boxes in the array, used or not. The tests use this. */
    public int capacity() {
        return items.length;
    }

    /** Returns the number of items in the list. */
    public int size() {
        return size;
    }

    /** Returns item i. Assume 0 <= i < size(). */
    public T get(int i) {
        return items[i];
    }

    /** Adds x to the end. If the array is full, doubles it first. */
    public void addLast(T x) {
        if (size == items.length) {
            resize(items.length * 2);
        }
        items[size] = x;
        size += 1;
    }

    /** Removes and returns the last item, or returns null if the list is empty. */
    public T removeLast() {
        if (size == 0) {
            return null;
        }
        T last = items[size - 1];
        items[size - 1] = null;
        size -= 1;
        return last;
    }

    /** Adds every item of xs to the end, in order. Makes at most one new array. */
    public void addAll(T[] xs) {
        int capacity = items.length;
        while (capacity < size + xs.length) {
            capacity *= 2;
        }
        if (capacity > items.length) {
            resize(capacity);
        }
        for (T x : xs) {
            items[size] = x;
            size += 1;
        }
    }

    /** Moves the items to a new array with the given number of boxes. */
    private void resize(int capacity) {
        T[] bigger = (T[]) new Object[capacity];
        for (int i = 0; i < size; i += 1) {
            bigger[i] = items[i];
        }
        items = bigger;
    }
}
