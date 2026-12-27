package check2;

/** Checkpoint 2: one method that builds a new list, and one that changes a list. The empty list is null. */
public class IntListTasks {

    /** Returns a new list of the sums of neighbors. 1 -> 2 -> 3 gives 3 -> 5. Doesn't change list. */
    public static IntList neighborSums(IntList list) {
        if (list == null || list.rest == null) {
            return null;
        }
        return new IntList(list.first + list.rest.first, neighborSums(list.rest));
    }

    /** Changes list so that x sits between every two neighbors. 4 -> 5 with x = 0 becomes 4 -> 0 -> 5. */
    public static void insertBetween(IntList list, int x) {
        IntList p = list;
        while (p != null && p.rest != null) {
            IntList old = p.rest;
            p.rest = new IntList(x, old);
            p = old;
        }
    }
}
