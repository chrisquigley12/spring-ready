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
        List<Integer> result = new ArrayList<>();
        addAtDepth(t, d, result);
        return result;
    }

    /** Returns the smallest item in the BST t that is greater than x, or null if there is none. */
    public static Integer nextLarger(Node t, int x) {
        Integer best = null;
        while (t != null) {
            if (t.item > x) {
                best = t.item;
                t = t.left;
            } else {
                t = t.right;
            }
        }
        return best;
    }

    private static void addAtDepth(Node t, int d, List<Integer> result) {
        if (t == null) {
            return;
        }
        if (d == 0) {
            result.add(t.item);
            return;
        }
        addAtDepth(t.left, d - 1, result);
        addAtDepth(t.right, d - 1, result);
    }
}
