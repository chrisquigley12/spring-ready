package reteach24;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import org.junit.jupiter.api.Test;
import reteach24.TreePractice.Node;

public class TreePracticeTest {

    private static Node leaf(int x) {
        return new Node(x, null, null);
    }

    /** Not a search tree: 4 over 9 and 1, with 7 under the right side of 9 and 2 under the left side of 1. */
    private static Node mixed() {
        return new Node(4, new Node(9, null, leaf(7)), new Node(1, leaf(2), null));
    }

    @Test
    public void sumAddsEveryItem() {
        assertThat(TreePractice.sum(null)).isEqualTo(0);
        assertThat(TreePractice.sum(leaf(-6))).isEqualTo(-6);
        assertThat(TreePractice.sum(mixed())).isEqualTo(23);
    }

    @Test
    public void containsLooksEverywhere() {
        for (int x : new int[] {4, 9, 1, 7, 2}) {
            assertWithMessage("contains %s", x).that(TreePractice.contains(mixed(), x)).isTrue();
        }
        assertThat(TreePractice.contains(mixed(), 5)).isFalse();
        assertThat(TreePractice.contains(null, 5)).isFalse();
        assertThat(TreePractice.contains(leaf(5), 5)).isTrue();
    }

    @Test
    public void largestInASearchTree() {
        Node bst = new Node(50, new Node(20, null, leaf(30)), new Node(70, leaf(60), null));
        assertThat(TreePractice.largest(bst)).isEqualTo(70);
        assertThat(TreePractice.largest(leaf(3))).isEqualTo(3);
        assertThat(TreePractice.largest(new Node(5, leaf(2), null))).isEqualTo(5);
        assertThat(TreePractice.largest(new Node(-9, null, new Node(-3, leaf(-4), null)))).isEqualTo(-3);
    }
}
