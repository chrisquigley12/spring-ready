package day09;

/** Day 9: every method returns a brand new list and leaves its arguments alone. The empty list is null. */
public class IntListCopying {

    /** Returns a copy of list. No node of the copy is a node of the original. */
    public static IntList copy(IntList list) {
        throw new UnsupportedOperationException("TODO: copy");
    }

    /** Returns a new list with the first n values, or all of them if there are fewer than n. n is never negative. */
    public static IntList takeFirst(IntList list, int n) {
        throw new UnsupportedOperationException("TODO: takeFirst");
    }

    /** Returns a new list with every x left out. */
    public static IntList without(IntList list, int x) {
        throw new UnsupportedOperationException("TODO: without");
    }

    /**
     * Returns a new list that adds a and b position by position.
     * If one list is longer, its extra values are copied to the end.
     * addLists of 1 -> 2 -> 3 and 10 -> 20 is 11 -> 22 -> 3.
     */
    public static IntList addLists(IntList a, IntList b) {
        throw new UnsupportedOperationException("TODO: addLists");
    }
}
