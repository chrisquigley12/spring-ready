package reteach17;

/** Day 17, second look: move items inside an array. The first size boxes are the list. */
public class ArrayShift {

    /** Puts x at index i and moves later items right. Assume there is a spare box and 0 <= i <= size. */
    public static void insertAt(int[] a, int size, int i, int x) {
        for (int j = size; j > i; j -= 1) {
            a[j] = a[j - 1];
        }
        a[i] = x;
    }

    /** Removes and returns item i, moves later items left, and puts 0 in the spare box. Assume 0 <= i < size. */
    public static int removeAt(int[] a, int size, int i) {
        int removed = a[i];
        for (int j = i; j < size - 1; j += 1) {
            a[j] = a[j + 1];
        }
        a[size - 1] = 0;
        return removed;
    }

    /** Moves the first item to the end of the list. Does nothing if size is 0. */
    public static void frontToBack(int[] a, int size) {
        if (size == 0) {
            return;
        }
        int front = removeAt(a, size, 0);
        a[size - 1] = front;
    }
}
