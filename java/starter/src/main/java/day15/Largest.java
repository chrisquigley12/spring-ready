package day15;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

/** Day 15: methods that work for any type you can compare. */
public class Largest {

    /** Returns the biggest item by natural order, the last one if several tie, or null if items is empty. */
    public static <T extends Comparable<T>> T max(List<T> items) {
        throw new UnsupportedOperationException("TODO: max");
    }

    /** Returns every item that ties for biggest according to c, in their original order. */
    public static <T> List<T> allMax(List<T> items, Comparator<T> c) {
        throw new UnsupportedOperationException("TODO: allMax");
    }

    /** Returns true if no item is smaller than the one before it, according to c. */
    public static <T> boolean isSorted(List<T> items, Comparator<T> c) {
        throw new UnsupportedOperationException("TODO: isSorted");
    }
}
