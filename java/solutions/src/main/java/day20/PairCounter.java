package day20;

/** Day 20: count pairs in a sorted array without looking at every pair. */
public class PairCounter {

    /** Takes Theta(N^2) time. Use it to check your answers on small arrays. */
    public static long slowCount(int[] sorted, int limit) {
        long count = 0;
        for (int i = 0; i < sorted.length; i += 1) {
            for (int j = i + 1; j < sorted.length; j += 1) {
                if ((long) sorted[i] + sorted[j] <= limit) {
                    count += 1;
                }
            }
        }
        return count;
    }

    /** Returns how many pairs i < j have sorted[i] + sorted[j] <= limit. Takes Theta(N) time. */
    public static long countAtMost(int[] sorted, int limit) {
        long count = 0;
        int lo = 0;
        int hi = sorted.length - 1;
        while (lo < hi) {
            long sum = (long) sorted[lo] + sorted[hi];
            if (sum <= limit) {
                count += hi - lo;
                lo += 1;
            } else {
                hi -= 1;
            }
        }
        return count;
    }
}
