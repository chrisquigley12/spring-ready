package day14;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;

public class BagTest {

    /** A third bag, to check that the default methods only use the interface. */
    private static class RecordingBag implements Bag<String> {
        private final List<String> added = new ArrayList<>();

        @Override
        public void add(String x) {
            added.add(x);
        }

        @Override
        public int count(String x) {
            return added.contains(x) ? 1 : 0;
        }

        @Override
        public int size() {
            return added.size();
        }
    }

    private static void checkBag(Bag<String> bag) {
        String name = bag.getClass().getSimpleName();
        assertWithMessage("%s: a new bag is empty", name).that(bag.size()).isEqualTo(0);
        assertWithMessage("%s: count in an empty bag", name).that(bag.count("a")).isEqualTo(0);
        assertThat(bag.contains("a")).isFalse();

        bag.add("a");
        bag.add("b");
        bag.add(new String("a"));
        assertWithMessage("%s: size counts repeats", name).that(bag.size()).isEqualTo(3);
        assertWithMessage("%s: two equal strings", name).that(bag.count("a")).isEqualTo(2);
        assertThat(bag.count("b")).isEqualTo(1);
        assertThat(bag.count("c")).isEqualTo(0);
        assertThat(bag.contains("b")).isTrue();
        assertThat(bag.contains("c")).isFalse();
        assertWithMessage("%s: asking questions must not change the bag", name).that(bag.size()).isEqualTo(3);

        bag.addCopies("c", 3);
        bag.addCopies("d", 0);
        assertThat(bag.count("c")).isEqualTo(3);
        assertThat(bag.contains("d")).isFalse();
        assertThat(bag.size()).isEqualTo(6);
        assertThrows(IllegalArgumentException.class, () -> bag.addCopies("a", -1));

        assertThat(bag.contains(null)).isFalse();
        bag.add(null);
        assertWithMessage("%s: null is an item", name).that(bag.count(null)).isEqualTo(1);
        assertThat(bag.size()).isEqualTo(7);
    }

    @Test
    public void listBagKeepsThePromises() {
        checkBag(new ListBag<>());
    }

    @Test
    public void countBagKeepsThePromises() {
        checkBag(new CountBag<>());
    }

    @Test
    public void defaultMethodsWorkForAnyBag() {
        RecordingBag bag = new RecordingBag();
        bag.addCopies("x", 2);
        assertThat(bag.added).containsExactly("x", "x");
        assertThat(bag.contains("x")).isTrue();
        assertThat(bag.contains("y")).isFalse();
    }
}
