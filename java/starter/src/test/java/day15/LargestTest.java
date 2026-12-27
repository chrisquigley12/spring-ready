package day15;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import java.util.Comparator;
import java.util.List;
import org.junit.jupiter.api.Test;

public class LargestTest {

    /** Orders strings by length only. Returns numbers other than -1, 0 and 1 on purpose. */
    private static class ByLength implements Comparator<String> {
        @Override
        public int compare(String a, String b) {
            return 10 * Integer.compare(a.length(), b.length());
        }
    }

    /** Orders by laps only, so two different runners can tie. */
    private static class Runner implements Comparable<Runner> {
        private final String name;
        private final int laps;

        Runner(String name, int laps) {
            this.name = name;
            this.laps = laps;
        }

        @Override
        public int compareTo(Runner other) {
            return Integer.compare(laps, other.laps);
        }

        @Override
        public String toString() {
            return name;
        }
    }

    @Test
    public void maxOfNumbersAndStrings() {
        assertThat(Largest.max(List.of(3, 9, 2))).isEqualTo(9);
        assertThat(Largest.max(List.of(-5, -2, -9))).isEqualTo(-2);
        assertThat(Largest.max(List.of("fig", "pear", "apple"))).isEqualTo("pear");
        assertThat(Largest.max(List.of(4))).isEqualTo(4);
    }

    @Test
    public void maxOfEmptyIsNull() {
        List<Integer> empty = List.of();
        assertThat(Largest.max(empty)).isNull();
    }

    @Test
    public void maxReturnsTheLastOfATie() {
        Runner a = new Runner("a", 5);
        Runner b = new Runner("b", 7);
        Runner c = new Runner("c", 7);
        Runner d = new Runner("d", 1);
        assertThat(Largest.max(List.of(a, b, c, d))).isSameInstanceAs(c);
    }

    @Test
    public void allMaxKeepsEveryTieInOrder() {
        List<String> words = List.of("to", "tree", "it", "frog", "bee", "moss");
        assertThat(Largest.allMax(words, new ByLength())).containsExactly("tree", "frog", "moss").inOrder();
    }

    @Test
    public void allMaxHandlesEmptyOneAndAllEqual() {
        assertThat(Largest.allMax(List.of(), new ByLength())).isEmpty();
        assertThat(Largest.allMax(List.of("x"), new ByLength())).containsExactly("x");
        assertThat(Largest.allMax(List.of("a", "b", "a"), new ByLength()))
                .containsExactly("a", "b", "a").inOrder();
    }

    @Test
    public void allMaxUsesTheComparatorNotTheNaturalOrder() {
        assertWithMessage("zz is last in the alphabet, but the comparator only looks at length")
                .that(Largest.allMax(List.of("zz", "aaa"), new ByLength())).containsExactly("aaa");
    }

    @Test
    public void isSortedChecksEveryNeighbor() {
        ByLength c = new ByLength();
        assertThat(Largest.isSorted(List.of("a", "bb", "cc", "ddd"), c)).isTrue();
        assertThat(Largest.isSorted(List.of("a", "bbb", "cc"), c)).isFalse();
        assertThat(Largest.isSorted(List.of("bb", "a", "ccc"), c)).isFalse();
        assertThat(Largest.isSorted(List.of("a"), c)).isTrue();
        assertThat(Largest.isSorted(List.of(), c)).isTrue();
    }
}
