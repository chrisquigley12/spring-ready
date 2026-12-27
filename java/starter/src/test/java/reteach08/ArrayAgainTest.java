package reteach08;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import org.junit.jupiter.api.Test;

public class ArrayAgainTest {

    @Test
    public void addToAllChangesTheArray() {
        int[] nums = {1, -2, 3};
        ArrayAgain.addToAll(nums, 10);
        assertThat(nums).isEqualTo(new int[] {11, 8, 13});
        int[] empty = {};
        ArrayAgain.addToAll(empty, 10);
        assertThat(empty).isEqualTo(new int[] {});
    }

    @Test
    public void plusAmountReturnsANewArray() {
        int[] nums = {1, -2, 3};
        assertThat(ArrayAgain.plusAmount(nums, 10)).isEqualTo(new int[] {11, 8, 13});
        assertWithMessage("plusAmount must not change its argument").that(nums).isEqualTo(new int[] {1, -2, 3});
        assertThat(ArrayAgain.plusAmount(new int[] {}, 10)).isEqualTo(new int[] {});
    }

    @Test
    public void plusAmountIsNewEvenWhenNothingChanges() {
        int[] nums = {1, 2};
        assertThat(ArrayAgain.plusAmount(nums, 0)).isNotSameInstanceAs(nums);
    }

    @Test
    public void swapEndsSwapsInPlace() {
        int[] nums = {7, 8, 9};
        ArrayAgain.swapEnds(nums);
        assertThat(nums).isEqualTo(new int[] {9, 8, 7});
        int[] two = {1, 2};
        ArrayAgain.swapEnds(two);
        assertThat(two).isEqualTo(new int[] {2, 1});
    }

    @Test
    public void swapEndsHandlesShortArrays() {
        int[] one = {5};
        ArrayAgain.swapEnds(one);
        assertThat(one).isEqualTo(new int[] {5});
        int[] empty = {};
        ArrayAgain.swapEnds(empty);
        assertThat(empty).isEqualTo(new int[] {});
    }

    @Test
    public void lastIndexOfFindsTheLastMatch() {
        assertThat(ArrayAgain.lastIndexOf(new int[] {4, 6, 4, 1}, 4)).isEqualTo(2);
        assertThat(ArrayAgain.lastIndexOf(new int[] {4, 6}, 4)).isEqualTo(0);
        assertThat(ArrayAgain.lastIndexOf(new int[] {4, 6}, 5)).isEqualTo(-1);
        assertThat(ArrayAgain.lastIndexOf(new int[] {}, 5)).isEqualTo(-1);
    }
}
