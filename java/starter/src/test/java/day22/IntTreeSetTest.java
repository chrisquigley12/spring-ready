package day22;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;
import static java.time.Duration.ofSeconds;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Random;
import java.util.TreeSet;
import org.junit.jupiter.api.Test;

public class IntTreeSetTest {

    private static IntTreeSet setOf(int... items) {
        IntTreeSet s = new IntTreeSet();
        for (int x : items) {
            s.add(x);
        }
        return s;
    }

    @Test
    public void emptySet() {
        IntTreeSet s = new IntTreeSet();
        assertThat(s.size()).isEqualTo(0);
        assertThat(s.contains(0)).isFalse();
        assertThat(s.toList()).isEmpty();
        assertThat(s.height()).isEqualTo(-1);
    }

    @Test
    public void oneItem() {
        IntTreeSet s = new IntTreeSet();
        assertThat(s.add(5)).isTrue();
        assertThat(s.contains(5)).isTrue();
        assertThat(s.contains(4)).isFalse();
        assertThat(s.size()).isEqualTo(1);
        assertThat(s.height()).isEqualTo(0);
    }

    @Test
    public void addingTwiceChangesNothing() {
        IntTreeSet s = setOf(5, 2, 9);
        assertThat(s.add(2)).isFalse();
        assertThat(s.add(5)).isFalse();
        assertThat(s.size()).isEqualTo(3);
        assertThat(s.toList()).containsExactly(2, 5, 9).inOrder();
    }

    @Test
    public void containsFindsEveryItem() {
        IntTreeSet s = setOf(40, 20, 90, 30, 60, 25, 65, -7);
        for (int x : new int[] {40, 20, 90, 30, 60, 25, 65, -7}) {
            assertWithMessage("contains(%s)", x).that(s.contains(x)).isTrue();
        }
        for (int x : new int[] {41, 0, 100, 61, -8}) {
            assertWithMessage("contains(%s)", x).that(s.contains(x)).isFalse();
        }
    }

    @Test
    public void toListIsSortedForAnyOrder() {
        List<Integer> items = new ArrayList<>();
        for (int i = 0; i < 100; i += 1) {
            items.add(i * 7 % 101);
        }
        Collections.shuffle(items, new Random(61));
        IntTreeSet s = new IntTreeSet();
        for (int x : items) {
            s.add(x);
        }
        assertThat(s.toList()).isEqualTo(new ArrayList<>(new TreeSet<>(items)));
        assertThat(s.size()).isEqualTo(100);
    }

    @Test
    public void heightDependsOnTheOrder() {
        assertThat(setOf(40, 20, 90, 30, 60, 25, 65).height()).isEqualTo(3);
        assertThat(setOf(4, 2, 6, 1, 3, 5, 7).height()).isEqualTo(2);
        assertThat(setOf(1, 2, 3, 4, 5).height()).isEqualTo(4);
        assertThat(setOf(5, 4, 3).height()).isEqualTo(2);
    }

    @Test
    public void searchFollowsOnePath() {
        IntTreeSet s = new IntTreeSet();
        fill(s, 0, (1 << 16) - 2);
        assertTimeoutPreemptively(ofSeconds(4), () -> {
            for (int i = 0; i < 200_000; i += 1) {
                s.contains(i);
            }
        }, "contains took too long. Does it look at both sides?");
    }

    /** Adds lo to hi in an order that makes a bushy tree. */
    private static void fill(IntTreeSet s, int lo, int hi) {
        if (lo > hi) {
            return;
        }
        int mid = (lo + hi) / 2;
        s.add(mid);
        fill(s, lo, mid - 1);
        fill(s, mid + 1, hi);
    }
}
