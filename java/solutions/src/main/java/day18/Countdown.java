package day18;

import java.util.Iterator;
import java.util.NoSuchElementException;

/** Day 18: the numbers from start down to 1. You can use it in a for-each loop. */
public class Countdown implements Iterable<Integer> {

    private int start;

    /** Throws IllegalArgumentException if start is negative. */
    public Countdown(int start) {
        if (start < 0) {
            throw new IllegalArgumentException("start can't be negative, got " + start);
        }
        this.start = start;
    }

    /** Returns a new iterator that begins at start. Write its class as a private inner class below. */
    @Override
    public Iterator<Integer> iterator() {
        return new DownIterator();
    }

    /** Returns the sum of all the numbers. Uses a for-each loop over this object. */
    public int sum() {
        int total = 0;
        for (int n : this) {
            total += n;
        }
        return total;
    }

    private class DownIterator implements Iterator<Integer> {
        private int current = start;

        @Override
        public boolean hasNext() {
            return current > 0;
        }

        @Override
        public Integer next() {
            if (!hasNext()) {
                throw new NoSuchElementException();
            }
            int result = current;
            current -= 1;
            return result;
        }
    }
}
