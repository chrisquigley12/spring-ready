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
