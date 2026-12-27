package day10;

/** Day 10: a list of ints that hides its nodes. size() must take the same time however long the list is. */
public class SLList {
    private static class IntNode {
        int item;
        IntNode next;

        IntNode(int item, IntNode next) {
            this.item = item;
            this.next = next;
        }
    }

    /** The first node, or null if the list is empty. */
    private IntNode first;
    private int size;

    /** Creates an empty list. */
    public SLList() {
        first = null;
        size = 0;
    }

    /** Adds x to the front of this list. */
    public void addFirst(int x) {
        first = new IntNode(x, first);
        size += 1;
    }

    /** Returns how many values are in this list. */
    public int size() {
        return size;
    }

    /** Returns the value at position i, counting from 0. i is always a real position. */
    public int get(int i) {
        IntNode p = first;
        while (i > 0) {
            p = p.next;
            i -= 1;
        }
        return p.item;
    }

    /** Returns the position of the first x, or -1 if x isn't in this list. */
    public int indexOf(int x) {
        int i = 0;
        for (IntNode p = first; p != null; p = p.next) {
            if (p.item == x) {
                return i;
            }
            i += 1;
        }
        return -1;
    }

    /**
     * Adds every value of other to the end of this list, in order.
     * other keeps its own values, unless other is this same list.
     */
    public void addAllFrom(SLList other) {
        IntNode last = first;
        while (last != null && last.next != null) {
            last = last.next;
        }
        int count = other.size;
        IntNode from = other.first;
        for (int i = 0; i < count; i += 1) {
            IntNode added = new IntNode(from.item, null);
            if (last == null) {
                first = added;
            } else {
                last.next = added;
            }
            last = added;
            from = from.next;
        }
        size += count;
    }
}
