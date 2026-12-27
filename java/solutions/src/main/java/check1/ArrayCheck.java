package check1;

/** Checkpoint 1: arrays. Neither method may change nums. */
public class ArrayCheck {

    /**
     * Returns the largest distance between two values that sit next to each other.
     * For {4, 9, 7} the answer is 5. Returns 0 if there are fewer than two values.
     */
    public static int largestStep(int[] nums) {
        int best = 0;
        for (int i = 1; i < nums.length; i += 1) {
            int step = Math.abs(nums[i] - nums[i - 1]);
            if (step > best) {
                best = step;
            }
        }
        return best;
    }

    /** Returns a new array with every x left out and everything else in order. */
    public static int[] dropValue(int[] nums, int x) {
        int kept = 0;
        for (int value : nums) {
            if (value != x) {
                kept += 1;
            }
        }
        int[] result = new int[kept];
        int next = 0;
        for (int value : nums) {
            if (value != x) {
                result[next] = value;
                next += 1;
            }
        }
        return result;
    }
}
