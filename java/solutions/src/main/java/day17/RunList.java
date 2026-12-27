package day17;

/** Day 17: a list of ints with a sentinel, and two ways to clean up repeated values. */
public class RunList {

    private static class Node {
        int item;
        Node next;

        Node(int item, Node next) {
            this.item = item;
            this.next = next;
        }
    }

    /** The first real item is at sentinel.next. */
    private Node sentinel = new Node(0, null);
    private int size = 0;

    /** Makes a list that holds these values in order. */
    public RunList(int... values) {
        for (int i = values.length - 1; i >= 0; i -= 1) {
            sentinel.next = new Node(values[i], sentinel.next);
            size += 1;
        }
    }

    public int size() {
        return size;
    }

    /** Returns the values as text, such as "4 6 4". The empty list is "". */
    public String asText() {
        String text = "";
        for (Node p = sentinel.next; p != null; p = p.next) {
            text += p.item + " ";
        }
        return text.trim();
    }

    /** Keeps one value from each group of equal neighbors. */
    public void collapseRuns() {
        Node p = sentinel.next;
        while (p != null && p.next != null) {
            if (p.item == p.next.item) {
                p.next = p.next.next;
                size -= 1;
            } else {
                p = p.next;
            }
        }
    }

    /** Removes every group of two or more equal neighbors completely. */
    public void dropRuns() {
        Node before = sentinel;
        while (before.next != null && before.next.next != null) {
            if (before.next.item == before.next.next.item) {
                int value = before.next.item;
                while (before.next != null && before.next.item == value) {
                    before.next = before.next.next;
                    size -= 1;
                }
            } else {
                before = before.next;
            }
        }
    }
}
