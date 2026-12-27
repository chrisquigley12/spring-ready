package day17;

/** Day 17: two lists take turns. The empty list is null. */
public class Interleave {

    /** Returns a new list that takes turns between a and b. Shares no nodes with a or b. */
    public static IntList interleaveNew(IntList a, IntList b) {
        if (a == null && b == null) {
            return null;
        }
        if (a == null) {
            return new IntList(b.first, interleaveNew(null, b.rest));
        }
        return new IntList(a.first, interleaveNew(b, a.rest));
    }

    /** Relinks the nodes of a and b so that they take turns. Returns the first node. Doesn't use new. */
    public static IntList interleaveInPlace(IntList a, IntList b) {
        if (a == null) {
            return b;
        }
        a.rest = interleaveInPlace(b, a.rest);
        return a;
    }
}
