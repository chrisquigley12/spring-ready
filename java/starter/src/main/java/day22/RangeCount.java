package day22;

/** Day 22: questions about a binary search tree that let you skip parts of it. */
public class RangeCount {

    /** A node of a binary search tree. The empty tree is null. */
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

    /** Returns how many items in t are at least lo and at most hi. Skips sides that can't matter. */
    public static int countBetween(Node t, int lo, int hi) {
        throw new UnsupportedOperationException("TODO: countBetween");
    }

    /** Returns the sum of the items in t that are less than x. */
    public static long sumBelow(Node t, int x) {
        throw new UnsupportedOperationException("TODO: sumBelow");
    }
}
