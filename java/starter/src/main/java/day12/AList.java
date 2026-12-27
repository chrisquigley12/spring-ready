package day12;

/** Day 12: a list of any type, stored in an array that grows. */
public class AList<T> {

    private T[] items;
    private int size;

    /** Makes an empty list with room for startingCapacity items. Assume startingCapacity is at least 1. */
    public AList(int startingCapacity) {
        throw new UnsupportedOperationException("TODO: constructor");
    }

    /** Returns the number of boxes in the array, used or not. The tests use this. */
    public int capacity() {
        return items.length;
    }

    /** Returns the number of items in the list. */
    public int size() {
        throw new UnsupportedOperationException("TODO: size");
    }

    /** Returns item i. Assume 0 <= i < size(). */
    public T get(int i) {
        throw new UnsupportedOperationException("TODO: get");
    }

    /** Adds x to the end. If the array is full, doubles it first. */
    public void addLast(T x) {
        throw new UnsupportedOperationException("TODO: addLast");
    }

    /** Removes and returns the last item, or returns null if the list is empty. */
    public T removeLast() {
        throw new UnsupportedOperationException("TODO: removeLast");
    }

    /** Adds every item of xs to the end, in order. Makes at most one new array. */
    public void addAll(T[] xs) {
        throw new UnsupportedOperationException("TODO: addAll");
    }
}
