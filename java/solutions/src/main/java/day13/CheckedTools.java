package day13;

/** Day 13: methods that check their input before they use it. */
public class CheckedTools {

    /** Returns part as a percentage of whole. Throws IllegalArgumentException if whole <= 0. */
    public static double percent(int part, int whole) {
        if (whole <= 0) {
            throw new IllegalArgumentException("whole must be positive, got " + whole);
        }
        return 100.0 * part / whole;
    }

    /** Returns the first character of name. Throws IllegalArgumentException if name is null or empty. */
    public static char initial(String name) {
        if (name == null || name.isEmpty()) {
            throw new IllegalArgumentException("name must have at least one character");
        }
        return name.charAt(0);
    }

    /** Returns nums[i]. Throws IndexOutOfBoundsException, with i in the message, if i is out of range. */
    public static int itemAt(int[] nums, int i) {
        if (i < 0 || i >= nums.length) {
            throw new IndexOutOfBoundsException("no item at index " + i + ", length is " + nums.length);
        }
        return nums[i];
    }

    /** Returns s as an int, or fallback if s is not a whole number. */
    public static int parseOr(String s, int fallback) {
        try {
            return Integer.parseInt(s);
        } catch (NumberFormatException e) {
            return fallback;
        }
    }
}
