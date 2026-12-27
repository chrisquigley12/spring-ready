package day13;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;

public class RecentHistoryTest {

    @Test
    public void emptyHistory() {
        RecentHistory<String> h = new RecentHistory<>(3);
        assertThat(h.size()).isEqualTo(0);
        assertThat(h.newest()).isNull();
        assertThat(h.toList()).isEmpty();
    }

    @Test
    public void keepsEverythingUntilFull() {
        RecentHistory<String> h = new RecentHistory<>(3);
        h.record("a");
        assertThat(h.toList()).containsExactly("a");
        assertThat(h.newest()).isEqualTo("a");
        h.record("b");
        h.record("c");
        assertThat(h.size()).isEqualTo(3);
        assertThat(h.toList()).containsExactly("a", "b", "c").inOrder();
    }

    @Test
    public void dropsTheOldestWhenFull() {
        RecentHistory<String> h = new RecentHistory<>(3);
        h.record("a");
        h.record("b");
        h.record("c");
        h.record("d");
        assertWithMessage("size never passes the capacity").that(h.size()).isEqualTo(3);
        assertThat(h.toList()).containsExactly("b", "c", "d").inOrder();
        assertThat(h.get(0)).isEqualTo("b");
        assertThat(h.get(2)).isEqualTo("d");
        assertThat(h.newest()).isEqualTo("d");
    }

    @Test
    public void wrapsManyTimes() {
        for (int capacity = 1; capacity <= 5; capacity += 1) {
            RecentHistory<Integer> h = new RecentHistory<>(capacity);
            List<Integer> expected = new ArrayList<>();
            for (int i = 0; i < 23; i += 1) {
                h.record(i);
                expected.add(i);
                if (expected.size() > capacity) {
                    expected.remove(0);
                }
                assertWithMessage("capacity %s after recording 0 to %s", capacity, i)
                        .that(h.toList()).isEqualTo(expected);
                assertThat(h.newest()).isEqualTo(i);
            }
        }
    }

    @Test
    public void capacityOfOne() {
        RecentHistory<String> h = new RecentHistory<>(1);
        h.record("a");
        h.record("b");
        assertThat(h.size()).isEqualTo(1);
        assertThat(h.get(0)).isEqualTo("b");
    }

    @Test
    public void nullIsAnItem() {
        RecentHistory<String> h = new RecentHistory<>(2);
        h.record(null);
        assertThat(h.size()).isEqualTo(1);
        h.record("b");
        h.record(null);
        assertThat(h.toList()).containsExactly("b", null).inOrder();
    }

    @Test
    public void toListMakesASeparateList() {
        RecentHistory<String> h = new RecentHistory<>(2);
        h.record("a");
        h.toList().clear();
        assertThat(h.toList()).containsExactly("a");
    }
}
