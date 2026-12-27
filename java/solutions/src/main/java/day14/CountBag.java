package day14;

import java.util.HashMap;
import java.util.Map;

/** Day 14: a bag that keeps a count for each different item. */
public class CountBag<T> implements Bag<T> {

    private Map<T, Integer> counts = new HashMap<>();
    private int size = 0;

    @Override
    public void add(T x) {
        counts.put(x, counts.getOrDefault(x, 0) + 1);
        size += 1;
    }

    @Override
    public int count(T x) {
        return counts.getOrDefault(x, 0);
    }

    @Override
    public int size() {
        return size;
    }
}
