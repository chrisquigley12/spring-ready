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
        if (t == null) {
            return 0;
        }
        return t.item + sum(t.left) + sum(t.right);
    }

    /** Returns true if x is anywhere in t. The tree is in no special order. */
    public static boolean contains(Node t, int x) {
        if (t == null) {
            return false;
        }
        return t.item == x || contains(t.left, x) || contains(t.right, x);
    }

    /** Returns the biggest item in the binary search tree t. Assume t is not empty. */
    public static int largest(Node t) {
        while (t.right != null) {
            t = t.right;
        }
        return t.item;
    }
}
