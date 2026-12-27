package day03;

/** Day 3: four array patterns. The first three must not change the array they are given. */
public class ArrayTools {

    /** Returns how many values in nums are greater than limit. */
    public static int countAbove(int[] nums, int limit) {
        int count = 0;
        for (int x : nums) {
            if (x > limit) {
                count += 1;
            }
        }
        return count;
    }

    /** Returns the first position of x in nums, or -1 if x isn't there. */
    public static int indexOf(int[] nums, int x) {
        for (int i = 0; i < nums.length; i += 1) {
            if (nums[i] == x) {
                return i;
            }
        }
        return -1;
    }

    /**
     * Returns a new array where position i holds nums[0] + ... + nums[i].
     * runningTotals of {3, 1, 4} is {3, 4, 8}.
     */
    public static int[] runningTotals(int[] nums) {
        int[] totals = new int[nums.length];
        int soFar = 0;
        for (int i = 0; i < nums.length; i += 1) {
            soFar += nums[i];
            totals[i] = soFar;
        }
        return totals;
    }

    /** Reverses nums in place. Changes the array it is given and returns nothing. */
    public static void reverseInPlace(int[] nums) {
        int left = 0;
        int right = nums.length - 1;
        while (left < right) {
            int saved = nums[left];
            nums[left] = nums[right];
            nums[right] = saved;
            left += 1;
            right -= 1;
        }
    }
}
