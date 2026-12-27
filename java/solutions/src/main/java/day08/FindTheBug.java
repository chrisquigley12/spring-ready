package day08;

import java.util.List;

/** Day 8: each method has exactly one bug. Find it with a test and the debugger, then make the smallest fix. */
public class FindTheBug {

    /** Returns the average of nums. For {1, 2} the average is 1.5. nums has at least one value. */
    public static double average(int[] nums) {
        int total = 0;
        for (int x : nums) {
            total += x;
        }
        return (double) total / nums.length;
    }

    /** Returns the position of the smallest value. The first one wins a tie. nums has at least one value. */
    public static int indexOfSmallest(int[] nums) {
        int best = 0;
        for (int i = 1; i < nums.length; i += 1) {
            if (nums[i] < nums[best]) {
                best = i;
            }
        }
        return best;
    }

    /** Removes every negative number from list, in place. */
    public static void removeNegatives(List<Integer> list) {
        int i = 0;
        while (i < list.size()) {
            if (list.get(i) < 0) {
                list.remove(i);
            } else {
                i += 1;
            }
        }
    }
}
