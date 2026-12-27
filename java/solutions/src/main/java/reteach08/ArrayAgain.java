package reteach08;

/** Day 8, second look: arrays and what a method can change. Each step is a little harder than the last. */
public class ArrayAgain {

    /** Changes nums by adding amount to every value. Returns nothing. */
    public static void addToAll(int[] nums, int amount) {
        for (int i = 0; i < nums.length; i += 1) {
            nums[i] += amount;
        }
    }

    /** Returns a new array with amount added to every value. Does not change nums. */
    public static int[] plusAmount(int[] nums, int amount) {
        int[] result = new int[nums.length];
        for (int i = 0; i < nums.length; i += 1) {
            result[i] = nums[i] + amount;
        }
        return result;
    }

    /** Swaps the first and last values of nums, in place. Does nothing if nums is empty. */
    public static void swapEnds(int[] nums) {
        if (nums.length == 0) {
            return;
        }
        int saved = nums[0];
        nums[0] = nums[nums.length - 1];
        nums[nums.length - 1] = saved;
    }

    /** Returns the last position of x in nums, or -1 if x isn't there. */
    public static int lastIndexOf(int[] nums, int x) {
        for (int i = nums.length - 1; i >= 0; i -= 1) {
            if (nums[i] == x) {
                return i;
            }
        }
        return -1;
    }
}
