package day22;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;
import static java.time.Duration.ofSeconds;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;

import day22.RangeCount.Node;
import org.junit.jupiter.api.Test;

public class RangeCountTest {

    private static Node leaf(int x) {
        return new Node(x, null, null);
    }

    /** Items 20, 25, 30, 40, 60, 65, 90. */
    private static Node example() {
        Node left = new Node(20, null, new Node(30, leaf(25), null));
        Node right = new Node(90, new Node(60, null, leaf(65)), null);
        return new Node(40, left, right);
    }

    /** A bushy tree of lo to hi. */
    private static Node bushy(int lo, int hi) {
        if (lo > hi) {
            return null;
        }
        int mid = (lo + hi) / 2;
        return new Node(mid, bushy(lo, mid - 1), bushy(mid + 1, hi));
    }

    @Test
    public void countsInsideTheRange() {
        assertThat(RangeCount.countBetween(example(), 25, 60)).isEqualTo(4);
        assertThat(RangeCount.countBetween(example(), 26, 59)).isEqualTo(2);
        assertThat(RangeCount.countBetween(example(), 0, 100)).isEqualTo(7);
        assertThat(RangeCount.countBetween(example(), 65, 65)).isEqualTo(1);
        assertThat(RangeCount.countBetween(example(), 66, 89)).isEqualTo(0);
        assertThat(RangeCount.countBetween(example(), 91, 200)).isEqualTo(0);
    }

    @Test
    public void emptyTreesLeavesAndBackwardRanges() {
        assertThat(RangeCount.countBetween(null, 0, 10)).isEqualTo(0);
        assertThat(RangeCount.countBetween(leaf(5), 5, 5)).isEqualTo(1);
        assertThat(RangeCount.countBetween(leaf(5), 6, 9)).isEqualTo(0);
        assertThat(RangeCount.countBetween(example(), 60, 25)).isEqualTo(0);
    }

    @Test
    public void sumsBelow() {
        assertThat(RangeCount.sumBelow(example(), 40)).isEqualTo(75);
        assertWithMessage("40 is less than 41").that(RangeCount.sumBelow(example(), 41)).isEqualTo(115);
        assertThat(RangeCount.sumBelow(example(), 1000)).isEqualTo(330);
        assertThat(RangeCount.sumBelow(example(), 20)).isEqualTo(0);
        assertThat(RangeCount.sumBelow(null, 5)).isEqualTo(0);
        assertThat(RangeCount.sumBelow(leaf(-3), 0)).isEqualTo(-3);
    }

    @Test
    public void sumIsALong() {
        Node t = new Node(2_000_000_000, leaf(1_999_999_999), leaf(2_000_000_001));
        assertThat(RangeCount.sumBelow(t, Integer.MAX_VALUE)).isEqualTo(6_000_000_000L);
    }

    @Test
    public void skipsSidesThatCannotMatter() {
        Node big = bushy(0, 1_000_000);
        long total = assertTimeoutPreemptively(ofSeconds(4), () -> {
            long sum = 0;
            for (int i = 0; i < 20_000; i += 1) {
                sum += RangeCount.countBetween(big, i, i + 4);
                sum += RangeCount.countBetween(big, 1_000_000 - i - 4, 1_000_000 - i);
                sum += RangeCount.sumBelow(big, 3);
            }
            return sum;
        }, "This took too long. Does your method visit sides that can't hold an answer?");
        assertThat(total).isEqualTo(20_000 * 13);
    }
}
