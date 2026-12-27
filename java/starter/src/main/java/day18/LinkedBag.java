package day18;

import java.util.Iterator;
import java.util.NoSuchElementException;
import java.util.Objects;

/** Day 18: a singly linked list that you can use in a for-each loop. */
public class LinkedBag<T> implements Iterable<T> {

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
    private Node last = sentinel;

    /** Adds x to the end. */
    public void addLast(T x) {
        last.next = new Node(x, null);
        last = last.next;
    }

    /** Returns a new iterator from the first item to the last. Write its class as a private inner class below. */
    @Override
    public Iterator<T> iterator() {
        throw new UnsupportedOperationException("TODO: iterator");
    }

    /** Returns the items as one string, with separator between them. */
    public String join(String separator) {
        throw new UnsupportedOperationException("TODO: join");
    }

    /** Returns true if both lists have equal items in the same order. Objects.equals(a, b) is safe with null. */
    public boolean sameItems(LinkedBag<T> other) {
        throw new UnsupportedOperationException("TODO: sameItems");
    }
}
