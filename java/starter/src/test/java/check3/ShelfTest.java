package check3;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import java.util.Arrays;
import java.util.Comparator;
import java.util.List;
import org.junit.jupiter.api.Test;

public class ShelfTest {

    private static class ByLength implements Comparator<String> {
        @Override
        public int compare(String a, String b) {
            return Integer.compare(a.length(), b.length());
        }
    }

    @Test
    public void movesFromTheFrontAndTheMiddle() {
        Shelf<String> s = new Shelf<>(List.of("a", "b", "c", "d"));
        assertThat(s.moveToBack("a")).isTrue();
        assertThat(s.toList()).containsExactly("b", "c", "d", "a").inOrder();
        assertThat(s.moveToBack("c")).isTrue();
        assertThat(s.toList()).containsExactly("b", "d", "a", "c").inOrder();
    }

    @Test
    public void movingTheLastOrOnlyItemChangesNothing() {
        Shelf<String> s = new Shelf<>(List.of("a", "b"));
        assertThat(s.moveToBack("b")).isTrue();
        assertThat(s.toList()).containsExactly("a", "b").inOrder();
        Shelf<String> one = new Shelf<>(List.of("a"));
        assertThat(one.moveToBack("a")).isTrue();
        assertThat(one.toList()).containsExactly("a");
    }

    @Test
    public void missingItemsReturnFalse() {
        Shelf<String> s = new Shelf<>(List.of("a", "b"));
        assertThat(s.moveToBack("z")).isFalse();
        assertThat(s.moveToBack(null)).isFalse();
        assertThat(s.toList()).containsExactly("a", "b").inOrder();
        assertThat(new Shelf<String>(List.of()).moveToBack("a")).isFalse();
        assertWithMessage("the sentinel is not an item")
                .that(new Shelf<String>(List.of()).moveToBack(null)).isFalse();
    }

    @Test
    public void onlyTheFirstMatchMoves() {
        Shelf<Integer> s = new Shelf<>(List.of(7, 1, 7, 2));
        assertThat(s.moveToBack(7)).isTrue();
        assertThat(s.toList()).containsExactly(1, 7, 2, 7).inOrder();
    }

    @Test
    public void nullItemsAndEqualStrings() {
        Shelf<String> s = new Shelf<>(Arrays.asList("a", null, "b"));
        assertThat(s.moveToBack(null)).isTrue();
        assertThat(s.toList()).containsExactly("a", "b", null).inOrder();
        assertWithMessage("compare with equals, not ==").that(s.moveToBack(new String("a"))).isTrue();
        assertThat(s.toList()).containsExactly("b", null, "a").inOrder();
    }

    @Test
    public void firstUsesTheComparator() {
        assertThat(new Shelf<>(List.of("pear", "fig", "banana", "kiwi")).first(new ByLength())).isEqualTo("fig");
        assertWithMessage("the earliest of a tie")
                .that(new Shelf<>(List.of("pear", "fig", "bee")).first(new ByLength())).isEqualTo("fig");
        assertThat(new Shelf<>(List.of("x")).first(new ByLength())).isEqualTo("x");
        assertThat(new Shelf<String>(List.of()).first(new ByLength())).isNull();
    }
}
