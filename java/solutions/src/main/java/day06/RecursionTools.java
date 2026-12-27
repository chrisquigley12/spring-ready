package day06;

/** Day 6: use recursion for all three. No loops. */
public class RecursionTools {

    /** Returns s repeated n times. repeat("ab", 3) is "ababab", and repeat("ab", 0) is "". n is never negative. */
    public static String repeat(String s, int n) {
        if (n == 0) {
            return "";
        }
        return s + repeat(s, n - 1);
    }

    /**
     * Returns nums[start] + nums[start + 1] + ... up to the last value.
     * Returns 0 when start is nums.length.
     */
    public static int sumFrom(int[] nums, int start) {
        if (start == nums.length) {
            return 0;
        }
        return nums[start] + sumFrom(nums, start + 1);
    }

    /** Returns true if s reads the same forward and backward. The empty string does. */
    public static boolean isPalindrome(String s) {
        return isPalindrome(s, 0, s.length() - 1);
    }

    /** Returns true if the part of s from position left through position right is a palindrome. */
    private static boolean isPalindrome(String s, int left, int right) {
        if (left >= right) {
            return true;
        }
        if (s.charAt(left) != s.charAt(right)) {
            return false;
        }
        return isPalindrome(s, left + 1, right - 1);
    }
}
