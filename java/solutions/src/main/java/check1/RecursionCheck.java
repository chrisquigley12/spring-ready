package check1;

/** Checkpoint 1: recursion. No loops. */
public class RecursionCheck {

    /**
     * Counts the steps to get from n down to 0. Each step halves an even number or subtracts 1 from an odd one.
     * From 6 the steps are 6, 3, 2, 1, 0, so the answer is 4. n is never negative.
     */
    public static int stepsToZero(int n) {
        if (n == 0) {
            return 0;
        }
        if (n % 2 == 0) {
            return 1 + stepsToZero(n / 2);
        }
        return 1 + stepsToZero(n - 1);
    }

    /**
     * Returns first - second + third - fourth, and so on.
     * For 7 -> 2 -> 5 -> null the answer is 10. Returns 0 for the empty list (null).
     */
    public static int alternatingSum(IntList list) {
        if (list == null) {
            return 0;
        }
        return list.first - alternatingSum(list.rest);
    }
}
