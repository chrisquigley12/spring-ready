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
        return new NodeIterator();
    }

    /** Returns the items as one string, with separator between them. */
    public String join(String separator) {
        String result = "";
        boolean first = true;
        for (T item : this) {
            if (!first) {
                result += separator;
            }
            result += item;
            first = false;
        }
        return result;
    }

    /** Returns true if both lists have equal items in the same order. Objects.equals(a, b) is safe with null. */
    public boolean sameItems(LinkedBag<T> other) {
        Iterator<T> mine = iterator();
        Iterator<T> theirs = other.iterator();
        while (mine.hasNext() && theirs.hasNext()) {
            if (!Objects.equals(mine.next(), theirs.next())) {
                return false;
            }
        }
        return !mine.hasNext() && !theirs.hasNext();
    }

    private class NodeIterator implements Iterator<T> {
        private Node current = sentinel.next;

        @Override
        public boolean hasNext() {
            return current != null;
        }

        @Override
        public T next() {
            if (!hasNext()) {
                throw new NoSuchElementException();
            }
            T result = current.item;
            current = current.next;
            return result;
        }
    }
}
