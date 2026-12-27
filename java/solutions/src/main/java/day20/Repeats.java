package day20;

import java.util.HashSet;
import java.util.Set;

/** Day 20: find repeated values without comparing every pair. */
public class Repeats {

    /** Takes Theta(N^2) time in the worst case. Use it to check your answers on small arrays. */
    public static int slowFirstRepeat(int[] a) {
        for (int i = 0; i < a.length; i += 1) {
            for (int j = 0; j < i; j += 1) {
                if (a[j] == a[i]) {
                    return i;
                }
            }
        }
        return -1;
    }

    /** Returns the index of the first item that appeared earlier, or -1. Takes Theta(N) time. */
    public static int firstRepeat(int[] a) {
        Set<Integer> seen = new HashSet<>();
        for (int i = 0; i < a.length; i += 1) {
            if (seen.contains(a[i])) {
                return i;
            }
            seen.add(a[i]);
        }
        return -1;
    }

    /** Returns how many different values a sorted array holds. Takes Theta(N) time and no extra collection. */
    public static int countDistinct(int[] sorted) {
        int count = 0;
        for (int i = 0; i < sorted.length; i += 1) {
            if (i == 0 || sorted[i] != sorted[i - 1]) {
                count += 1;
            }
        }
        return count;
    }
}
