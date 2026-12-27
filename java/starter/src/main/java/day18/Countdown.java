package day18;

import java.util.Iterator;
import java.util.NoSuchElementException;

/** Day 18: the numbers from start down to 1. You can use it in a for-each loop. */
public class Countdown implements Iterable<Integer> {

    private int start;

    /** Throws IllegalArgumentException if start is negative. */
    public Countdown(int start) {
        throw new UnsupportedOperationException("TODO: constructor");
    }

    /** Returns a new iterator that begins at start. Write its class as a private inner class below. */
    @Override
    public Iterator<Integer> iterator() {
        throw new UnsupportedOperationException("TODO: iterator");
    }

    /** Returns the sum of all the numbers. Uses a for-each loop over this object. */
    public int sum() {
        throw new UnsupportedOperationException("TODO: sum");
    }
}
