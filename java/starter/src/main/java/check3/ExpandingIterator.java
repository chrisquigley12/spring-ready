package check3;

import java.util.Iterator;
import java.util.NoSuchElementException;

/** Checkpoint 3: hands out counts[i] copies of words[i], for each i in order. */
public class ExpandingIterator implements Iterator<String> {

    // Add your fields.

    /** Assume the arrays have the same length and no count is negative. Doesn't change them. */
    public ExpandingIterator(int[] counts, String[] words) {
        throw new UnsupportedOperationException("TODO: constructor");
    }

    /** Returns true if there is a word left. Safe to call many times. */
    @Override
    public boolean hasNext() {
        throw new UnsupportedOperationException("TODO: hasNext");
    }

    /** Returns the next word. Throws NoSuchElementException if there is none. */
    @Override
    public String next() {
        throw new UnsupportedOperationException("TODO: next");
    }
}
