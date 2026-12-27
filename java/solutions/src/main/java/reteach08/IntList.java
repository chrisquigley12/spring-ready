package reteach08;

/**
 * A linked list of ints. The list 3 -> 1 -> null is new IntList(3, new IntList(1, null)).
 * The empty list is null. You don't need to change this file.
 */
public class IntList {
    public int first;
    public IntList rest;

    public IntList(int first, IntList rest) {
        this.first = first;
        this.rest = rest;
    }

    /** Builds a list from its arguments. IntList.of(3, 1) is 3 -> 1 -> null, and IntList.of() is null. */
    public static IntList of(int... values) {
        IntList result = null;
        for (int i = values.length - 1; i >= 0; i -= 1) {
            result = new IntList(values[i], result);
        }
        return result;
    }

    /** Returns the list as text, such as "3 -> 1 -> null". Gives up after 50 items in case the list is a loop. */
    public static String show(IntList list) {
        String text = "";
        int shown = 0;
        for (IntList p = list; p != null; p = p.rest) {
            if (shown == 50) {
                return text + "... (is this list a loop?)";
            }
            text += p.first + " -> ";
            shown += 1;
        }
        return text + "null";
    }
}
