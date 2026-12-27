package reteach17;

/** Day 17, second look: a list of ints that stays sorted from small to large. */
public class SortedList {

    static class Node {
        int item;
        Node next;

        Node(int item, Node next) {
            this.item = item;
            this.next = next;
        }
    }

    /** The first real item is at sentinel.next. The sentinel's own item means nothing. */
    Node sentinel = new Node(0, null);
    private int size = 0;

    public int size() {
        return size;
    }

    /** Returns the values as text, such as "3 8 10". The empty list is "". */
    public String asText() {
        String text = "";
        for (Node p = sentinel.next; p != null; p = p.next) {
            text += p.item + " ";
        }
        return text.trim();
    }

    /** Puts a new node holding x right after p. */
    void addAfter(Node p, int x) {
        throw new UnsupportedOperationException("TODO: addAfter");
    }

    /** Returns the last node whose value is less than x, or the sentinel if there isn't one. */
    Node lastBelow(int x) {
        throw new UnsupportedOperationException("TODO: lastBelow");
    }

    /** Inserts x so that the list stays sorted. */
    public void add(int x) {
        throw new UnsupportedOperationException("TODO: add");
    }
}
