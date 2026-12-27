package day08;

import java.util.Arrays;

/** Day 8: write your own tests in MyMedianTest first, then write this method. */
public class Median {

    /**
     * Returns the middle value of nums once it is put in order.
     * With an even number of values, returns the average of the two middle ones.
     * nums is in any order, has at least one value, and must not be changed.
     */
    public static double median(int[] nums) {
        int[] sorted = Arrays.copyOf(nums, nums.length);
        Arrays.sort(sorted);
        int middle = sorted.length / 2;
        if (sorted.length % 2 == 1) {
            return sorted[middle];
        }
        return (sorted[middle - 1] + sorted[middle]) / 2.0;
    }
}
