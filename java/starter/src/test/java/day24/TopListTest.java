package day24;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.Iterator;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Random;
import org.junit.jupiter.api.Test;

public class TopListTest {

    /** Bigger numbers are better. */
    private static class BigFirst implements Comparator<Integer> {
        @Override
        public int compare(Integer a, Integer b) {
            return Integer.compare(b, a);
        }
    }

    /** Shorter words are better. Words of the same length tie. */
    private static class ShortFirst implements Comparator<String> {
        @Override
        public int compare(String a, String b) {
            return Integer.compare(a.length(), b.length());
        }
    }

    @Test
    public void newListIsEmpty() {
        TopList<Integer> top = new TopList<>(3, new BigFirst());
        assertThat(top.size()).isEqualTo(0);
        assertThat(top).isEmpty();
        assertThrows(NoSuchElementException.class, () -> top.iterator().next());
    }

    @Test
    public void capacityMustBePositive() {
        assertThrows(IllegalArgumentException.class, () -> new TopList<>(0, new BigFirst()));
        assertThrows(IllegalArgumentException.class, () -> new TopList<>(-2, new BigFirst()));
    }

    @Test
    public void keepsItemsInOrder() {
        TopList<Integer> top = new TopList<>(5, new BigFirst());
        assertThat(top.add(40)).isTrue();
        assertThat(top.add(90)).isTrue();
        assertThat(top.add(10)).isTrue();
        assertThat(top.add(60)).isTrue();
        assertThat(top).containsExactly(90, 60, 40, 10).inOrder();
        assertThat(top.size()).isEqualTo(4);
    }

    @Test
    public void dropsTheWorstWhenFull() {
        TopList<Integer> top = new TopList<>(3, new BigFirst());
        top.add(40);
        top.add(90);
        top.add(10);
        assertThat(top.add(60)).isTrue();
        assertThat(top).containsExactly(90, 60, 40).inOrder();
        assertWithMessage("5 is worse than everything in a full list").that(top.add(5)).isFalse();
        assertThat(top).containsExactly(90, 60, 40).inOrder();
        assertThat(top.size()).isEqualTo(3);
    }

    @Test
    public void capacityOfOne() {
        TopList<Integer> top = new TopList<>(1, new BigFirst());
        assertThat(top.add(3)).isTrue();
        assertThat(top.add(2)).isFalse();
        assertThat(top.add(8)).isTrue();
        assertThat(top).containsExactly(8);
    }

    @Test
    public void tiesGoAfterOlderItems() {
        TopList<String> top = new TopList<>(3, new ShortFirst());
        top.add("cat");
        top.add("dog");
        top.add("ox");
        assertThat(top).containsExactly("ox", "cat", "dog").inOrder();
        assertWithMessage("a tie with the worst item of a full list doesn't get in").that(top.add("pig")).isFalse();
        assertThat(top.add("ant eater")).isFalse();
        assertThat(top).containsExactly("ox", "cat", "dog").inOrder();
    }

    @Test
    public void iteratorsAreIndependentAndSafe() {
        TopList<Integer> top = new TopList<>(4, new BigFirst());
        top.add(1);
        top.add(2);
        Iterator<Integer> first = top.iterator();
        first.hasNext();
        first.hasNext();
        assertThat(first.next()).isEqualTo(2);
        assertThat(top.iterator().next()).isEqualTo(2);
        assertThat(first.next()).isEqualTo(1);
        assertThat(first.hasNext()).isFalse();
        assertThrows(NoSuchElementException.class, first::next);
    }

    @Test
    public void matchesASimpleVersion() {
        Random random = new Random(61);
        for (int trial = 0; trial < 100; trial += 1) {
            int capacity = 1 + random.nextInt(5);
            TopList<Integer> top = new TopList<>(capacity, new BigFirst());
            List<Integer> all = new ArrayList<>();
            for (int i = 0; i < 12; i += 1) {
                int x = random.nextInt(20);
                top.add(x);
                all.add(x);
                all.sort(new BigFirst());
                List<Integer> expected = all.subList(0, Math.min(capacity, all.size()));
                assertThat(top).containsExactlyElementsIn(expected).inOrder();
            }
        }
    }
}
