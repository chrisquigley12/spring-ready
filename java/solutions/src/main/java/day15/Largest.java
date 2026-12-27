package day15;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

/** Day 15: methods that work for any type you can compare. */
public class Largest {

    /** Returns the biggest item by natural order, the last one if several tie, or null if items is empty. */
    public static <T extends Comparable<T>> T max(List<T> items) {
        if (items.isEmpty()) {
            return null;
        }
        T best = items.get(0);
        for (T item : items) {
            if (item.compareTo(best) >= 0) {
                best = item;
            }
        }
        return best;
    }

    /** Returns every item that ties for biggest according to c, in their original order. */
    public static <T> List<T> allMax(List<T> items, Comparator<T> c) {
        List<T> best = new ArrayList<>();
        for (T item : items) {
            if (best.isEmpty()) {
                best.add(item);
            } else {
                int result = c.compare(item, best.get(0));
                if (result > 0) {
                    best.clear();
                }
                if (result >= 0) {
                    best.add(item);
                }
            }
        }
        return best;
    }

    /** Returns true if no item is smaller than the one before it, according to c. */
    public static <T> boolean isSorted(List<T> items, Comparator<T> c) {
        for (int i = 1; i < items.size(); i += 1) {
            if (c.compare(items.get(i - 1), items.get(i)) > 0) {
                return false;
            }
        }
        return true;
    }
}
