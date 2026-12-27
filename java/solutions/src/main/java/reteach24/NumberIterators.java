package reteach24;

import java.util.Iterator;
import java.util.NoSuchElementException;

/** Day 24, second look: two iterators over an array of ints. Neither one changes the array. */
public class NumberIterators {

    /** Gives the sum of each pair of neighbors. {1, 4, 2} gives 5, then 6. */
    public static class NeighborSums implements Iterator<Integer> {
        private int[] nums;
        private int index = 0;

        public NeighborSums(int[] nums) {
            this.nums = nums;
        }

        @Override
        public boolean hasNext() {
            return index + 1 < nums.length;
        }

        @Override
        public Integer next() {
            if (!hasNext()) {
                throw new NoSuchElementException();
            }
            int result = nums[index] + nums[index + 1];
            index += 1;
            return result;
        }
    }

    /** Gives numbers from the start and stops before the first negative one. */
    public static class UntilNegative implements Iterator<Integer> {
        private int[] nums;
        private int index = 0;

        public UntilNegative(int[] nums) {
            this.nums = nums;
        }

        @Override
        public boolean hasNext() {
            return index < nums.length && nums[index] >= 0;
        }

        @Override
        public Integer next() {
            if (!hasNext()) {
                throw new NoSuchElementException();
            }
            int result = nums[index];
            index += 1;
            return result;
        }
    }
}
