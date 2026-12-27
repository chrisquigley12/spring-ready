package day24;

import java.util.Comparator;
import java.util.Iterator;
import java.util.NoSuchElementException;

/** Day 24: keeps the best few items, from best to worst. */
public class TopList<T> implements Iterable<T> {

    private T[] items;
    private int size;
    private Comparator<T> order;

    /** Makes an empty list. order puts better items first. Throws IllegalArgumentException if capacity < 1. */
    public TopList(int capacity, Comparator<T> order) {
        if (capacity < 1) {
            throw new IllegalArgumentException("capacity must be at least 1, got " + capacity);
        }
        this.items = (T[]) new Object[capacity];
        this.size = 0;
        this.order = order;
    }

    /** Returns how many items are held. */
    public int size() {
        return size;
    }

    /** Puts x in its place, after any ties. Drops the worst item if there is no room. Returns true if x stayed. */
    public boolean add(T x) {
        int place = 0;
        while (place < size && order.compare(items[place], x) <= 0) {
            place += 1;
        }
        if (place == items.length) {
            return false;
        }
        if (size < items.length) {
            size += 1;
        }
        for (int i = size - 1; i > place; i -= 1) {
            items[i] = items[i - 1];
        }
        items[place] = x;
        return true;
    }

    /** Returns a new iterator from the best item to the worst. */
    @Override
    public Iterator<T> iterator() {
        return new TopIterator();
    }

    private class TopIterator implements Iterator<T> {
        private int index = 0;

        @Override
        public boolean hasNext() {
            return index < size;
        }

        @Override
        public T next() {
            if (!hasNext()) {
                throw new NoSuchElementException();
            }
            T result = items[index];
            index += 1;
            return result;
        }
    }
}
