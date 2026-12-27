package day03;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import org.junit.jupiter.api.Test;

public class ArrayToolsTest {

    @Test
    public void countAboveCountsLargerValues() {
        assertThat(ArrayTools.countAbove(new int[] {4, 9, 2, 7}, 4)).isEqualTo(2);
        assertThat(ArrayTools.countAbove(new int[] {-5, -1, 0}, -2)).isEqualTo(2);
        assertThat(ArrayTools.countAbove(new int[] {}, 0)).isEqualTo(0);
    }

    @Test
    public void indexOfFindsTheFirstMatch() {
        assertThat(ArrayTools.indexOf(new int[] {5, 8, 5}, 5)).isEqualTo(0);
        assertThat(ArrayTools.indexOf(new int[] {5, 8, 3, 8}, 8)).isEqualTo(1);
        assertThat(ArrayTools.indexOf(new int[] {5, 8, 3}, 3)).isEqualTo(2);
    }

    @Test
    public void indexOfReturnsMinusOneWhenMissing() {
        assertThat(ArrayTools.indexOf(new int[] {5, 8, 3}, 4)).isEqualTo(-1);
        assertThat(ArrayTools.indexOf(new int[] {}, 4)).isEqualTo(-1);
    }

    @Test
    public void runningTotalsAddsAsItGoes() {
        assertThat(ArrayTools.runningTotals(new int[] {3, 1, 4})).isEqualTo(new int[] {3, 4, 8});
        assertThat(ArrayTools.runningTotals(new int[] {-2, 2, 5})).isEqualTo(new int[] {-2, 0, 5});
    }

    @Test
    public void runningTotalsHandlesShortArrays() {
        assertThat(ArrayTools.runningTotals(new int[] {})).isEqualTo(new int[] {});
        assertThat(ArrayTools.runningTotals(new int[] {6})).isEqualTo(new int[] {6});
    }

    @Test
    public void runningTotalsLeavesTheOriginalAlone() {
        int[] nums = {3, 1, 4};
        ArrayTools.runningTotals(nums);
        assertWithMessage("the array passed to runningTotals must not change").that(nums).isEqualTo(new int[] {3, 1, 4});
    }

    @Test
    public void reverseInPlaceChangesTheArray() {
        int[] even = {1, 2, 3, 4};
        ArrayTools.reverseInPlace(even);
        assertThat(even).isEqualTo(new int[] {4, 3, 2, 1});
        int[] odd = {1, 2, 3};
        ArrayTools.reverseInPlace(odd);
        assertThat(odd).isEqualTo(new int[] {3, 2, 1});
    }

    @Test
    public void reverseInPlaceHandlesShortArrays() {
        int[] empty = {};
        ArrayTools.reverseInPlace(empty);
        assertThat(empty).isEqualTo(new int[] {});
        int[] one = {8};
        ArrayTools.reverseInPlace(one);
        assertThat(one).isEqualTo(new int[] {8});
    }
}
