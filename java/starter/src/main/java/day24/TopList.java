package day24;

import java.util.Comparator;
import java.util.Iterator;
import java.util.NoSuchElementException;

/** Day 24: keeps the best few items, from best to worst. */
public class TopList<T> implements Iterable<T> {

    // Your fields go here.

    /** Makes an empty list. order puts better items first. Throws IllegalArgumentException if capacity < 1. */
    public TopList(int capacity, Comparator<T> order) {
        throw new UnsupportedOperationException("TODO: constructor");
    }

    /** Returns how many items are held. */
    public int size() {
        throw new UnsupportedOperationException("TODO: size");
    }

    /** Puts x in its place, after any ties. Drops the worst item if there is no room. Returns true if x stayed. */
    public boolean add(T x) {
        throw new UnsupportedOperationException("TODO: add");
    }

    /** Returns a new iterator from the best item to the worst. */
    @Override
    public Iterator<T> iterator() {
        throw new UnsupportedOperationException("TODO: iterator");
    }
}
