package day09;

/** Day 9: every method changes the list it is given by moving arrows. The empty list is null. */
public class IntListInPlace {

    /** Cuts list so that only its first n values are left. n is at least 1. Does nothing if list is short or null. */
    public static void truncate(IntList list, int n) {
        IntList p = list;
        int position = 1;
        while (p != null && position < n) {
            p = p.rest;
            position += 1;
        }
        if (p != null) {
            p.rest = null;
        }
    }

    /** Removes the 2nd, 4th, 6th, ... nodes. 1 -> 2 -> 3 -> 4 -> 5 becomes 1 -> 3 -> 5. */
    public static void keepEveryOther(IntList list) {
        IntList p = list;
        while (p != null && p.rest != null) {
            p.rest = p.rest.rest;
            p = p.rest;
        }
    }

    /** Puts a second copy of each value right after it. 4 -> 7 becomes 4 -> 4 -> 7 -> 7. */
    public static void duplicateEach(IntList list) {
        IntList p = list;
        while (p != null) {
            p.rest = new IntList(p.first, p.rest);
            p = p.rest.rest;
        }
    }

    /**
     * Removes every x and returns the first node that is left, or null if nothing is.
     * Reuses the nodes that are already there. Don't use "new".
     */
    public static IntList dropAll(IntList list, int x) {
        if (list == null) {
            return null;
        }
        list.rest = dropAll(list.rest, x);
        if (list.first == x) {
            return list.rest;
        }
        return list;
    }
}
