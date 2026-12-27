package reteach08;

/** Day 8, second look: recursion on a number, then a string, then a list. No loops. */
public class RecursionAgain {

    /** Returns 1*1 + 2*2 + ... + n*n. Returns 0 when n is 0. n is never negative. */
    public static int sumOfSquares(int n) {
        if (n == 0) {
            return 0;
        }
        return n * n + sumOfSquares(n - 1);
    }

    /** Returns s with every space removed. */
    public static String removeSpaces(String s) {
        if (s.isEmpty()) {
            return "";
        }
        String rest = removeSpaces(s.substring(1));
        if (s.charAt(0) == ' ') {
            return rest;
        }
        return s.charAt(0) + rest;
    }

    /** Returns the product of the values in list. The product of the empty list (null) is 1. */
    public static int product(IntList list) {
        if (list == null) {
            return 1;
        }
        return list.first * product(list.rest);
    }

    /** Returns the last value in list. The list has at least one value. */
    public static int last(IntList list) {
        if (list.rest == null) {
            return list.first;
        }
        return last(list.rest);
    }
}
