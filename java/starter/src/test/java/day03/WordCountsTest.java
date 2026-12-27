package day03;

import static com.google.common.truth.Truth.assertThat;

import java.util.List;
import java.util.Map;

import org.junit.jupiter.api.Test;

public class WordCountsTest {

    @Test
    public void countByLengthCountsEachLength() {
        assertThat(WordCounts.countByLength(List.of("to", "be", "or", "not"))).isEqualTo(Map.of(2, 3, 3, 1));
        assertThat(WordCounts.countByLength(List.of("", "a", ""))).isEqualTo(Map.of(0, 2, 1, 1));
    }

    @Test
    public void countByLengthOfNothingIsEmpty() {
        assertThat(WordCounts.countByLength(List.of())).isEqualTo(Map.of());
    }

    @Test
    public void firstPositionsKeepsTheFirstOne() {
        assertThat(WordCounts.firstPositions(List.of("go", "bears", "go"))).isEqualTo(Map.of("go", 0, "bears", 1));
        assertThat(WordCounts.firstPositions(List.of("a", "a", "b", "b"))).isEqualTo(Map.of("a", 0, "b", 2));
    }

    @Test
    public void firstPositionsOfNothingIsEmpty() {
        assertThat(WordCounts.firstPositions(List.of())).isEqualTo(Map.of());
    }

    @Test
    public void keyWithLargestValueFindsIt() {
        assertThat(WordCounts.keyWithLargestValue(Map.of("tea", 4, "milk", 9, "rice", 2))).isEqualTo("milk");
        assertThat(WordCounts.keyWithLargestValue(Map.of("tea", 4))).isEqualTo("tea");
        assertThat(WordCounts.keyWithLargestValue(Map.of("tea", 4, "milk", 4, "rice", 2))).isAnyOf("tea", "milk");
    }

    @Test
    public void keyWithLargestValueWorksBelowZero() {
        assertThat(WordCounts.keyWithLargestValue(Map.of("lake", -3, "peak", -8))).isEqualTo("lake");
    }

    @Test
    public void keyWithLargestValueOfNothingIsNull() {
        assertThat(WordCounts.keyWithLargestValue(Map.of())).isNull();
    }
}
