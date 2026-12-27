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
    /** The next accepted item. Means nothing unless ready is true. */
    private T waiting;
    private boolean ready;

    public FilteringIterator(Iterator<T> source, Rule<T> rule) {
        this.source = source;
        this.rule = rule;
        findNext();
    }

    /** Returns true if there is an accepted item left. Safe to call many times. */
    @Override
    public boolean hasNext() {
        return ready;
    }

    /** Returns the next accepted item. Throws NoSuchElementException if there is none. */
    @Override
    public T next() {
        if (!hasNext()) {
            throw new NoSuchElementException();
        }
        T result = waiting;
        findNext();
        return result;
    }

    /** Returns how many items of source the rule accepts. */
    public static <T> int count(Iterator<T> source, Rule<T> rule) {
        FilteringIterator<T> kept = new FilteringIterator<>(source, rule);
        int total = 0;
        while (kept.hasNext()) {
            kept.next();
            total += 1;
        }
        return total;
    }

    /** Takes items from source until the rule accepts one or source runs out. */
    private void findNext() {
        ready = false;
        while (source.hasNext() && !ready) {
            waiting = source.next();
            ready = rule.accepts(waiting);
        }
    }
}
