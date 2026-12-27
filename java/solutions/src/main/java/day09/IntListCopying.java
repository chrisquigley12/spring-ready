package day09;

/** Day 9: every method returns a brand new list and leaves its arguments alone. The empty list is null. */
public class IntListCopying {

    /** Returns a copy of list. No node of the copy is a node of the original. */
    public static IntList copy(IntList list) {
        if (list == null) {
            return null;
        }
        return new IntList(list.first, copy(list.rest));
    }

    /** Returns a new list with the first n values, or all of them if there are fewer than n. n is never negative. */
    public static IntList takeFirst(IntList list, int n) {
        if (list == null || n == 0) {
            return null;
        }
        return new IntList(list.first, takeFirst(list.rest, n - 1));
    }

    /** Returns a new list with every x left out. */
    public static IntList without(IntList list, int x) {
        if (list == null) {
            return null;
        }
        if (list.first == x) {
            return without(list.rest, x);
        }
        return new IntList(list.first, without(list.rest, x));
    }

    /**
     * Returns a new list that adds a and b position by position.
     * If one list is longer, its extra values are copied to the end.
     * addLists of 1 -> 2 -> 3 and 10 -> 20 is 11 -> 22 -> 3.
     */
    public static IntList addLists(IntList a, IntList b) {
        if (a == null) {
            return copy(b);
        }
        if (b == null) {
            return copy(a);
        }
        return new IntList(a.first + b.first, addLists(a.rest, b.rest));
    }
}
