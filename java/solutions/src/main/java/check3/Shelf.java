package check3;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Objects;

/** Checkpoint 3: a singly linked list of any type, with a sentinel. */
public class Shelf<T> {

    private class Node {
        T item;
        Node next;

        Node(T item, Node next) {
            this.item = item;
            this.next = next;
        }
    }

    /** The first real item is at sentinel.next. */
    private Node sentinel = new Node(null, null);

    /** Makes a shelf that holds these items in order. */
    public Shelf(List<T> items) {
        for (int i = items.size() - 1; i >= 0; i -= 1) {
            sentinel.next = new Node(items.get(i), sentinel.next);
        }
    }

    /** Returns the items in order. Throws IllegalStateException if the links form a loop. */
    public List<T> toList() {
        List<T> result = new ArrayList<>();
        for (Node p = sentinel.next; p != null; p = p.next) {
            result.add(p.item);
            if (result.size() > 1000) {
                throw new IllegalStateException("the links form a loop");
            }
        }
        return result;
    }

    /** Moves the first item equal to x to the end. Returns false if there is none. Creates no nodes. */
    public boolean moveToBack(T x) {
        Node before = sentinel;
        while (before.next != null && !Objects.equals(before.next.item, x)) {
            before = before.next;
        }
        if (before.next == null) {
            return false;
        }
        Node moved = before.next;
        before.next = moved.next;
        moved.next = null;
        Node p = before;
        while (p.next != null) {
            p = p.next;
        }
        p.next = moved;
        return true;
    }

    /** Returns the item that comes first according to order, or null if the shelf is empty. */
    public T first(Comparator<T> order) {
        if (sentinel.next == null) {
            return null;
        }
        T best = sentinel.next.item;
        for (Node p = sentinel.next; p != null; p = p.next) {
            if (order.compare(p.item, best) < 0) {
                best = p.item;
            }
        }
        return best;
    }
}
