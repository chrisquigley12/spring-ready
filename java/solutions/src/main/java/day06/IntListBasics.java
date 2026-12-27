package day06;

/** Day 6: questions about an IntList. None of these change the list. Remember that the empty list is null. */
public class IntListBasics {

    /** Returns true if x is somewhere in list. */
    public static boolean contains(IntList list, int x) {
        if (list == null) {
            return false;
        }
        if (list.first == x) {
            return true;
        }
        return contains(list.rest, x);
    }

    /** Returns how many values in list are greater than limit. */
    public static int countAbove(IntList list, int limit) {
        if (list == null) {
            return 0;
        }
        int inRest = countAbove(list.rest, limit);
        if (list.first > limit) {
            return 1 + inRest;
        }
        return inRest;
    }

    /** Returns the largest value in list. The list has at least one value. */
    public static int largest(IntList list) {
        int best = list.first;
        for (IntList p = list.rest; p != null; p = p.rest) {
            if (p.first > best) {
                best = p.first;
            }
        }
        return best;
    }

    /** Returns true if no value is smaller than the one before it. Lists with 0 or 1 values are sorted. */
    public static boolean isSorted(IntList list) {
        if (list == null || list.rest == null) {
            return true;
        }
        if (list.first > list.rest.first) {
            return false;
        }
        return isSorted(list.rest);
    }
}
