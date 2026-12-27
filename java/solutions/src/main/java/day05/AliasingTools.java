package day05;

/** Day 5: some of these return a new array and some change the one they are given. Read each comment carefully. */
public class AliasingTools {

    /** Returns a new array with the same values as nums. Changing one must not change the other. */
    public static int[] copy(int[] nums) {
        int[] result = new int[nums.length];
        for (int i = 0; i < nums.length; i += 1) {
            result[i] = nums[i];
        }
        return result;
    }

    /** Returns a new array with all of nums followed by x. Does not change nums. */
    public static int[] withAppended(int[] nums, int x) {
        int[] result = new int[nums.length + 1];
        for (int i = 0; i < nums.length; i += 1) {
            result[i] = nums[i];
        }
        result[nums.length] = x;
        return result;
    }

    /** Changes nums so that every value above max becomes max. Returns nothing. */
    public static void capInPlace(int[] nums, int max) {
        for (int i = 0; i < nums.length; i += 1) {
            if (nums[i] > max) {
                nums[i] = max;
            }
        }
    }

    /**
     * Returns true if a and b hold the same values in the same order, even if they are different arrays.
     * Either one may be null. Two nulls count as the same. A null and an array do not.
     */
    public static boolean sameContents(int[] a, int[] b) {
        if (a == null || b == null) {
            return a == b;
        }
        if (a.length != b.length) {
            return false;
        }
        for (int i = 0; i < a.length; i += 1) {
            if (a[i] != b[i]) {
                return false;
            }
        }
        return true;
    }
}
