package check3;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;
import static java.time.Duration.ofSeconds;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;

import check3.TreeTasks.Node;
import org.junit.jupiter.api.Test;

public class TreeTasksTest {

    private static Node leaf(int x) {
        return new Node(x, null, null);
    }

    /** A BST: 50 over 20 and 70, then 30 under 20, and 60 and 80 under 70. */
    private static Node example() {
        return new Node(50, new Node(20, null, leaf(30)), new Node(70, leaf(60), leaf(80)));
    }

    private static Node bushy(int lo, int hi) {
        if (lo > hi) {
            return null;
        }
        int mid = (lo + hi) / 2;
        return new Node(mid, bushy(lo, mid - 1), bushy(mid + 1, hi));
    }

    @Test
    public void atDepthReadsOneLevel() {
        assertThat(TreeTasks.atDepth(example(), 0)).containsExactly(50);
        assertThat(TreeTasks.atDepth(example(), 1)).containsExactly(20, 70).inOrder();
        assertThat(TreeTasks.atDepth(example(), 2)).containsExactly(30, 60, 80).inOrder();
        assertThat(TreeTasks.atDepth(example(), 3)).isEmpty();
        assertThat(TreeTasks.atDepth(example(), 100)).isEmpty();
    }

    @Test
    public void atDepthOnEmptyAndLeaf() {
        assertThat(TreeTasks.atDepth(null, 0)).isEmpty();
        assertThat(TreeTasks.atDepth(null, 2)).isEmpty();
        assertThat(TreeTasks.atDepth(leaf(4), 0)).containsExactly(4);
        assertThat(TreeTasks.atDepth(leaf(4), 1)).isEmpty();
    }

    @Test
    public void atDepthWorksOnAnyTree() {
        Node t = new Node(1, new Node(9, leaf(9), null), new Node(3, null, leaf(0)));
        assertThat(TreeTasks.atDepth(t, 2)).containsExactly(9, 0).inOrder();
    }

    @Test
    public void nextLargerForItemsInTheTree() {
        assertThat(TreeTasks.nextLarger(example(), 20)).isEqualTo(30);
        assertWithMessage("the answer can be above x in the tree")
                .that(TreeTasks.nextLarger(example(), 30)).isEqualTo(50);
        assertThat(TreeTasks.nextLarger(example(), 50)).isEqualTo(60);
        assertThat(TreeTasks.nextLarger(example(), 70)).isEqualTo(80);
        assertThat(TreeTasks.nextLarger(example(), 80)).isNull();
    }

    @Test
    public void nextLargerForOtherNumbers() {
        assertThat(TreeTasks.nextLarger(example(), -5)).isEqualTo(20);
        assertThat(TreeTasks.nextLarger(example(), 55)).isEqualTo(60);
        assertThat(TreeTasks.nextLarger(example(), 99)).isNull();
        assertThat(TreeTasks.nextLarger(null, 1)).isNull();
        assertThat(TreeTasks.nextLarger(leaf(5), 4)).isEqualTo(5);
        assertThat(TreeTasks.nextLarger(leaf(5), 5)).isNull();
    }

    @Test
    public void nextLargerFollowsOnePath() {
        Node big = bushy(0, 1_000_000);
        assertTimeoutPreemptively(ofSeconds(4), () -> {
            for (int i = 0; i < 100_000; i += 1) {
                assertThat(TreeTasks.nextLarger(big, i)).isEqualTo(i + 1);
            }
        }, "nextLarger took too long. Does it look at both sides?");
    }
}
