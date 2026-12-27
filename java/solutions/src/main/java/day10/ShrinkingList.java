package day10;

/** Day 10: removing from a list with a sentinel. The fields and the first few methods are written for you. */
public class ShrinkingList {

    private static class IntNode {
        int item;
        IntNode next;

        IntNode(int item, IntNode next) {
            this.item = item;
            this.next = next;
        }
    }

    /** The first real item is at sentinel.next. The sentinel is never null. */
    private IntNode sentinel;
    private int size;

    /** Creates a list with these values in order. new ShrinkingList() is empty. */
    public ShrinkingList(int... values) {
        sentinel = new IntNode(0, null);
        for (int i = values.length - 1; i >= 0; i -= 1) {
            sentinel.next = new IntNode(values[i], sentinel.next);
        }
        size = values.length;
    }

    /** Returns how many values are in this list. */
    public int size() {
        return size;
    }

    /** Returns the values as text, such as "5 6 2". The empty list is "". */
    public String asText() {
        String text = "";
        for (IntNode p = sentinel.next; p != null; p = p.next) {
            text += p.item + " ";
        }
        return text.trim();
    }

    /** Removes the first x from this list and returns true. Returns false if x isn't there. */
    public boolean removeOne(int x) {
        IntNode p = sentinel;
        while (p.next != null) {
            if (p.next.item == x) {
                p.next = p.next.next;
                size -= 1;
                return true;
            }
            p = p.next;
        }
        return false;
    }

    /** Removes every x from this list. Returns how many were removed. */
    public int removeEvery(int x) {
        int removed = 0;
        IntNode p = sentinel;
        while (p.next != null) {
            if (p.next.item == x) {
                p.next = p.next.next;
                removed += 1;
            } else {
                p = p.next;
            }
        }
        size -= removed;
        return removed;
    }
}
