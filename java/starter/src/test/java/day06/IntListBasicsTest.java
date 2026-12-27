package day06;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;

/** The timeout stops a loop that never ends. */
@Timeout(value = 2, threadMode = Timeout.ThreadMode.SEPARATE_THREAD)
public class IntListBasicsTest {

    @Test
    public void containsLooksAtEveryNode() {
        IntList list = IntList.of(4, 8, 15);
        assertThat(IntListBasics.contains(list, 4)).isTrue();
        assertThat(IntListBasics.contains(list, 8)).isTrue();
        assertWithMessage("contains should find the last value").that(IntListBasics.contains(list, 15)).isTrue();
        assertThat(IntListBasics.contains(list, 16)).isFalse();
    }

    @Test
    public void containsOnTheEmptyListIsFalse() {
        assertThat(IntListBasics.contains(null, 4)).isFalse();
    }

    @Test
    public void countAboveCountsLargerValues() {
        assertThat(IntListBasics.countAbove(IntList.of(4, 8, 15, 8), 7)).isEqualTo(3);
        assertThat(IntListBasics.countAbove(IntList.of(4, 8, 15), 8)).isEqualTo(1);
        assertThat(IntListBasics.countAbove(IntList.of(4), 8)).isEqualTo(0);
        assertThat(IntListBasics.countAbove(null, 0)).isEqualTo(0);
    }

    @Test
    public void largestFindsItAnywhere() {
        assertThat(IntListBasics.largest(IntList.of(9, 2, 5))).isEqualTo(9);
        assertThat(IntListBasics.largest(IntList.of(2, 9, 5))).isEqualTo(9);
        assertThat(IntListBasics.largest(IntList.of(2, 5, 9))).isEqualTo(9);
        assertThat(IntListBasics.largest(IntList.of(3))).isEqualTo(3);
    }

    @Test
    public void largestWorksWhenEverythingIsNegative() {
        assertThat(IntListBasics.largest(IntList.of(-7, -2, -9))).isEqualTo(-2);
    }

    @Test
    public void isSortedComparesNeighbors() {
        assertThat(IntListBasics.isSorted(IntList.of(1, 4, 4, 9))).isTrue();
        assertThat(IntListBasics.isSorted(IntList.of(1, 4, 3))).isFalse();
        assertThat(IntListBasics.isSorted(IntList.of(5, 1, 2))).isFalse();
    }

    @Test
    public void isSortedHandlesShortLists() {
        assertThat(IntListBasics.isSorted(null)).isTrue();
        assertThat(IntListBasics.isSorted(IntList.of(6))).isTrue();
    }

    @Test
    public void theListIsNotChanged() {
        IntList list = IntList.of(4, 8, 15);
        IntListBasics.contains(list, 15);
        IntListBasics.countAbove(list, 5);
        IntListBasics.largest(list);
        IntListBasics.isSorted(list);
        assertThat(IntList.show(list)).isEqualTo("4 -> 8 -> 15 -> null");
    }
}
