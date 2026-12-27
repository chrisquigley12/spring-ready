package reteach24;

/** Day 24, second look: three methods on trees. The empty tree is null. */
public class TreePractice {

    public static class Node {
        public int item;
        public Node left;
        public Node right;

        public Node(int item, Node left, Node right) {
            this.item = item;
            this.left = left;
            this.right = right;
        }
    }

    /** Returns the sum of all items in t. */
    public static int sum(Node t) {
        throw new UnsupportedOperationException("TODO: sum");
    }

    /** Returns true if x is anywhere in t. The tree is in no special order. */
    public static boolean contains(Node t, int x) {
        throw new UnsupportedOperationException("TODO: contains");
    }

    /** Returns the biggest item in the binary search tree t. Assume t is not empty. */
    public static int largest(Node t) {
        throw new UnsupportedOperationException("TODO: largest");
    }
}
