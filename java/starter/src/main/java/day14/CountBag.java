package day14;

import java.util.HashMap;
import java.util.Map;

/** Day 14: a bag that keeps a count for each different item. */
public class CountBag<T> implements Bag<T> {

    private Map<T, Integer> counts = new HashMap<>();
    // Add another field if it helps.

    @Override
    public void add(T x) {
        throw new UnsupportedOperationException("TODO: add");
    }

    @Override
    public int count(T x) {
        throw new UnsupportedOperationException("TODO: count");
    }

    @Override
    public int size() {
        throw new UnsupportedOperationException("TODO: size");
    }
}
