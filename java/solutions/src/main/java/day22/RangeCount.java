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
        if (t == null || lo > hi) {
            return 0;
        }
        if (t.item < lo) {
            return countBetween(t.right, lo, hi);
        }
        if (t.item > hi) {
            return countBetween(t.left, lo, hi);
        }
        return 1 + countBetween(t.left, lo, hi) + countBetween(t.right, lo, hi);
    }

    /** Returns the sum of the items in t that are less than x. */
    public static long sumBelow(Node t, int x) {
        if (t == null) {
            return 0;
        }
        if (t.item >= x) {
            return sumBelow(t.left, x);
        }
        return t.item + sumBelow(t.left, x) + sumBelow(t.right, x);
    }
}
