package check3;

import java.util.Iterator;
import java.util.NoSuchElementException;

/** Checkpoint 3: hands out counts[i] copies of words[i], for each i in order. */
public class ExpandingIterator implements Iterator<String> {

    private int[] counts;
    private String[] words;
    private int index = 0;
    /** How many copies of words[index] have been handed out. */
    private int used = 0;

    /** Assume the arrays have the same length and no count is negative. Doesn't change them. */
    public ExpandingIterator(int[] counts, String[] words) {
        this.counts = counts;
        this.words = words;
        skipFinished();
    }

    /** Returns true if there is a word left. Safe to call many times. */
    @Override
    public boolean hasNext() {
        return index < counts.length;
    }

    /** Returns the next word. Throws NoSuchElementException if there is none. */
    @Override
    public String next() {
        if (!hasNext()) {
            throw new NoSuchElementException();
        }
        String result = words[index];
        used += 1;
        skipFinished();
        return result;
    }

    /** Moves past every word that has no copies left. */
    private void skipFinished() {
        while (index < counts.length && used == counts[index]) {
            index += 1;
            used = 0;
        }
    }
}
