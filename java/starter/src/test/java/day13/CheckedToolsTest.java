package day13;

import static com.google.common.truth.Truth.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;

import org.junit.jupiter.api.Test;

public class CheckedToolsTest {

    @Test
    public void percentWorksOnGoodInput() {
        assertThat(CheckedTools.percent(1, 4)).isWithin(1e-9).of(25.0);
        assertThat(CheckedTools.percent(1, 3)).isWithin(1e-9).of(100.0 / 3);
        assertThat(CheckedTools.percent(0, 5)).isWithin(1e-9).of(0.0);
        assertThat(CheckedTools.percent(30_000_000, 60_000_000)).isWithin(1e-9).of(50.0);
    }

    @Test
    public void percentRejectsZeroAndNegativeWholes() {
        assertThrows(IllegalArgumentException.class, () -> CheckedTools.percent(1, 0));
        assertThrows(IllegalArgumentException.class, () -> CheckedTools.percent(1, -4));
    }

    @Test
    public void initialWorksOnGoodInput() {
        assertThat(CheckedTools.initial("Ada")).isEqualTo('A');
        assertThat(CheckedTools.initial("z")).isEqualTo('z');
    }

    @Test
    public void initialRejectsNullAndEmpty() {
        assertThrows(IllegalArgumentException.class, () -> CheckedTools.initial(null));
        assertThrows(IllegalArgumentException.class, () -> CheckedTools.initial(""));
    }

    @Test
    public void itemAtWorksAtBothEnds() {
        int[] nums = {5, 6, 7};
        assertThat(CheckedTools.itemAt(nums, 0)).isEqualTo(5);
        assertThat(CheckedTools.itemAt(nums, 2)).isEqualTo(7);
    }

    @Test
    public void itemAtRejectsBadIndexesAndNamesThem() {
        int[] nums = {5, 6, 7};
        Exception high = assertThrows(IndexOutOfBoundsException.class, () -> CheckedTools.itemAt(nums, 3));
        assertThat(high).hasMessageThat().contains("3");
        Exception low = assertThrows(IndexOutOfBoundsException.class, () -> CheckedTools.itemAt(nums, -17));
        assertThat(low).hasMessageThat().contains("-17");
        assertThrows(IndexOutOfBoundsException.class, () -> CheckedTools.itemAt(new int[0], 0));
    }

    @Test
    public void parseOrReadsNumbersAndFallsBack() {
        assertThat(CheckedTools.parseOr("42", 0)).isEqualTo(42);
        assertThat(CheckedTools.parseOr("-7", 0)).isEqualTo(-7);
        assertThat(CheckedTools.parseOr("forty", 9)).isEqualTo(9);
        assertThat(CheckedTools.parseOr("", 9)).isEqualTo(9);
        assertThat(CheckedTools.parseOr("3.5", 9)).isEqualTo(9);
        assertThat(CheckedTools.parseOr(null, 9)).isEqualTo(9);
    }
}
