package check3;

import java.util.ArrayList;
import java.util.List;

/** Checkpoint 3: one method for any tree, and one for a binary search tree. The empty tree is null. */
public class TreeTasks {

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

    /** Returns the items exactly d links below the root, from left to right. */
    public static List<Integer> atDepth(Node t, int d) {
        throw new UnsupportedOperationException("TODO: atDepth");
    }

    /** Returns the smallest item in the BST t that is greater than x, or null if there is none. */
    public static Integer nextLarger(Node t, int x) {
        throw new UnsupportedOperationException("TODO: nextLarger");
    }
}
