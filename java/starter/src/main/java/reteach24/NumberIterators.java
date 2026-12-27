package reteach24;

import java.util.Iterator;
import java.util.NoSuchElementException;

/** Day 24, second look: two iterators over an array of ints. Neither one changes the array. */
public class NumberIterators {

    /** Gives the sum of each pair of neighbors. {1, 4, 2} gives 5, then 6. */
    public static class NeighborSums implements Iterator<Integer> {
        private int[] nums;
        // Add a field.

        public NeighborSums(int[] nums) {
            this.nums = nums;
        }

        @Override
        public boolean hasNext() {
            throw new UnsupportedOperationException("TODO: NeighborSums.hasNext");
        }

        @Override
        public Integer next() {
            throw new UnsupportedOperationException("TODO: NeighborSums.next");
        }
    }

    /** Gives numbers from the start and stops before the first negative one. */
    public static class UntilNegative implements Iterator<Integer> {
        private int[] nums;
        // Add a field.

        public UntilNegative(int[] nums) {
            this.nums = nums;
        }

        @Override
        public boolean hasNext() {
            throw new UnsupportedOperationException("TODO: UntilNegative.hasNext");
        }

        @Override
        public Integer next() {
            throw new UnsupportedOperationException("TODO: UntilNegative.next");
        }
    }
}
