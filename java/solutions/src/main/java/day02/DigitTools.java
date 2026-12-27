package day02;

/** Day 2: take a number apart one digit at a time. A minus sign is never counted as a digit. */
public class DigitTools {

    /** Returns the sum of the digits of n. digitSum(407) is 11, and digitSum(-23) is 5. */
    public static int digitSum(int n) {
        int left = Math.abs(n);
        int total = 0;
        while (left > 0) {
            total += left % 10;
            left = left / 10;
        }
        return total;
    }

    /** Returns the largest digit of n. largestDigit(2861) is 8, and largestDigit(0) is 0. */
    public static int largestDigit(int n) {
        int left = Math.abs(n);
        int best = 0;
        while (left > 0) {
            int digit = left % 10;
            if (digit > best) {
                best = digit;
            }
            left = left / 10;
        }
        return best;
    }

    /** Returns how many times digit appears in n. countDigit(1511, 1) is 3, and countDigit(0, 0) is 1. */
    public static int countDigit(int n, int digit) {
        int left = Math.abs(n);
        if (left == 0 && digit == 0) {
            return 1;
        }
        int count = 0;
        while (left > 0) {
            if (left % 10 == digit) {
                count += 1;
            }
            left = left / 10;
        }
        return count;
    }

    /**
     * Returns true if every digit of n is larger than the digit to its left.
     * isClimbing(1359) is true. isClimbing(1335) is false. Any one-digit number is climbing.
     */
    public static boolean isClimbing(int n) {
        int left = Math.abs(n);
        int digitToTheRight = 10;
        while (left > 0) {
            int digit = left % 10;
            if (digit >= digitToTheRight) {
                return false;
            }
            digitToTheRight = digit;
            left = left / 10;
        }
        return true;
    }
}
