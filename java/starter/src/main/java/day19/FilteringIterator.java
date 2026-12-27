package day19;

import java.util.Iterator;
import java.util.NoSuchElementException;

/** Day 19: passes on only the items of another iterator that a rule accepts. */
public class FilteringIterator<T> implements Iterator<T> {

    /** Decides whether to keep an item. */
    public interface Rule<T> {
        boolean accepts(T x);
    }

    private Iterator<T> source;
    private Rule<T> rule;
    // Add the other fields you need.

    public FilteringIterator(Iterator<T> source, Rule<T> rule) {
        throw new UnsupportedOperationException("TODO: constructor");
    }

    /** Returns true if there is an accepted item left. Safe to call many times. */
    @Override
    public boolean hasNext() {
        throw new UnsupportedOperationException("TODO: hasNext");
    }

    /** Returns the next accepted item. Throws NoSuchElementException if there is none. */
    @Override
    public T next() {
        throw new UnsupportedOperationException("TODO: next");
    }

    /** Returns how many items of source the rule accepts. */
    public static <T> int count(Iterator<T> source, Rule<T> rule) {
        throw new UnsupportedOperationException("TODO: count");
    }
}
