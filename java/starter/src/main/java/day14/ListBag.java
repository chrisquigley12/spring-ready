package day14;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

/** Day 14: a bag that keeps every item in a list. */
public class ListBag<T> implements Bag<T> {

    private List<T> items = new ArrayList<>();

    @Override
    public void add(T x) {
        throw new UnsupportedOperationException("TODO: add");
    }

    /** Objects.equals(a, b) is safe when a or b is null. */
    @Override
    public int count(T x) {
        throw new UnsupportedOperationException("TODO: count");
    }

    @Override
    public int size() {
        throw new UnsupportedOperationException("TODO: size");
    }
}
