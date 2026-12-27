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
