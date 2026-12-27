package day11;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import org.junit.jupiter.api.Test;

public class PairTest {

    @Test
    public void holdsTwoDifferentTypes() {
        Pair<String, Integer> p = new Pair<>("Oski", 7);
        String name = p.first();
        int number = p.second();
        assertThat(name).isEqualTo("Oski");
        assertThat(number).isEqualTo(7);
    }

    @Test
    public void swappedSwitchesValuesAndTypes() {
        Pair<String, Integer> p = new Pair<>("Oski", 7);
        Pair<Integer, String> s = p.swapped();
        assertThat(s.first()).isEqualTo(7);
        assertThat(s.second()).isEqualTo("Oski");
        assertWithMessage("swapped must not change the original").that(p.first()).isEqualTo("Oski");
    }

    @Test
    public void withFirstReplacesOneValue() {
        Pair<String, Integer> p = new Pair<>("Oski", 7);
        Pair<String, Integer> q = p.withFirst("Bear");
        assertThat(q.first()).isEqualTo("Bear");
        assertThat(q.second()).isEqualTo(7);
        assertWithMessage("withFirst must not change the original").that(p.first()).isEqualTo("Oski");
    }

    @Test
    public void canHoldNull() {
        Pair<String, String> p = new Pair<>(null, "x");
        assertThat(p.first()).isNull();
        assertThat(p.swapped().second()).isNull();
    }
}
