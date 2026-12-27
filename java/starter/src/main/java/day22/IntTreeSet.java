package day22;

import java.util.ArrayList;
import java.util.List;

/** Day 22: a set of ints stored in a binary search tree. */
public class IntTreeSet {

    private static class Node {
        int item;
        Node left;
        Node right;

        Node(int item) {
            this.item = item;
        }
    }

    private Node root = null;
    private int size = 0;

    /** Returns true if x is in the set. Looks at one path only. */
    public boolean contains(int x) {
        throw new UnsupportedOperationException("TODO: contains");
    }

    /** Adds x. Returns true if x is new, or false if it was already in the set. */
    public boolean add(int x) {
        throw new UnsupportedOperationException("TODO: add");
    }

    /** Returns the number of items. Takes constant time. */
    public int size() {
        throw new UnsupportedOperationException("TODO: size");
    }

    /** Returns the items from smallest to largest in a new list. */
    public List<Integer> toList() {
        throw new UnsupportedOperationException("TODO: toList");
    }

    /** Returns the height of the tree, counting links. The empty tree has height -1. */
    public int height() {
        throw new UnsupportedOperationException("TODO: height");
    }
}
