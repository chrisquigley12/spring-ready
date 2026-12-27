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
        Node t = root;
        while (t != null) {
            if (x == t.item) {
                return true;
            }
            if (x < t.item) {
                t = t.left;
            } else {
                t = t.right;
            }
        }
        return false;
    }

    /** Adds x. Returns true if x is new, or false if it was already in the set. */
    public boolean add(int x) {
        if (contains(x)) {
            return false;
        }
        root = insert(root, x);
        size += 1;
        return true;
    }

    /** Returns the number of items. Takes constant time. */
    public int size() {
        return size;
    }

    /** Returns the items from smallest to largest in a new list. */
    public List<Integer> toList() {
        List<Integer> result = new ArrayList<>();
        addInOrder(root, result);
        return result;
    }

    /** Returns the height of the tree, counting links. The empty tree has height -1. */
    public int height() {
        return height(root);
    }

    /** Puts x in the tree t and returns the root of the changed tree. */
    private Node insert(Node t, int x) {
        if (t == null) {
            return new Node(x);
        }
        if (x < t.item) {
            t.left = insert(t.left, x);
        } else if (x > t.item) {
            t.right = insert(t.right, x);
        }
        return t;
    }

    private void addInOrder(Node t, List<Integer> result) {
        if (t == null) {
            return;
        }
        addInOrder(t.left, result);
        result.add(t.item);
        addInOrder(t.right, result);
    }

    private int height(Node t) {
        if (t == null) {
            return -1;
        }
        return 1 + Math.max(height(t.left), height(t.right));
    }
}
