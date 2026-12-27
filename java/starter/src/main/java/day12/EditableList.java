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
