package day05;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import org.junit.jupiter.api.Test;

public class AliasingToolsTest {

    @Test
    public void copyHasTheSameValues() {
        assertThat(AliasingTools.copy(new int[] {4, 5, 6})).isEqualTo(new int[] {4, 5, 6});
        assertThat(AliasingTools.copy(new int[] {})).isEqualTo(new int[] {});
    }

    @Test
    public void copyIsADifferentArray() {
        int[] nums = {4, 5, 6};
        int[] result = AliasingTools.copy(nums);
        assertWithMessage("copy returned the same array it was given").that(result).isNotSameInstanceAs(nums);
        result[0] = 99;
        assertWithMessage("changing the copy changed the original").that(nums[0]).isEqualTo(4);
    }

    @Test
    public void withAppendedAddsAtTheEnd() {
        assertThat(AliasingTools.withAppended(new int[] {4, 5}, 6)).isEqualTo(new int[] {4, 5, 6});
        assertThat(AliasingTools.withAppended(new int[] {}, 6)).isEqualTo(new int[] {6});
    }

    @Test
    public void withAppendedLeavesTheOriginalAlone() {
        int[] nums = {4, 5};
        AliasingTools.withAppended(nums, 6);
        assertThat(nums).isEqualTo(new int[] {4, 5});
    }

    @Test
    public void capInPlaceChangesTheArray() {
        int[] nums = {4, 12, 10, -3, 25};
        int[] alias = nums;
        AliasingTools.capInPlace(nums, 10);
        assertThat(nums).isEqualTo(new int[] {4, 10, 10, -3, 10});
        assertWithMessage("another variable for the same array should see the change")
                .that(alias).isEqualTo(new int[] {4, 10, 10, -3, 10});
    }

    @Test
    public void capInPlaceHandlesTheEmptyArray() {
        int[] empty = {};
        AliasingTools.capInPlace(empty, 10);
        assertThat(empty).isEqualTo(new int[] {});
    }

    @Test
    public void sameContentsComparesValues() {
        int[] nums = {1, 2, 3};
        assertThat(AliasingTools.sameContents(nums, nums)).isTrue();
        assertWithMessage("two different arrays with equal values")
                .that(AliasingTools.sameContents(nums, new int[] {1, 2, 3})).isTrue();
        assertThat(AliasingTools.sameContents(nums, new int[] {1, 2, 4})).isFalse();
        assertThat(AliasingTools.sameContents(new int[] {}, new int[] {})).isTrue();
    }

    @Test
    public void sameContentsComparesLengths() {
        assertThat(AliasingTools.sameContents(new int[] {1, 2}, new int[] {1, 2, 3})).isFalse();
        assertThat(AliasingTools.sameContents(new int[] {1, 2, 3}, new int[] {1, 2})).isFalse();
    }

    @Test
    public void sameContentsHandlesNull() {
        assertThat(AliasingTools.sameContents(null, null)).isTrue();
        assertThat(AliasingTools.sameContents(null, new int[] {})).isFalse();
        assertThat(AliasingTools.sameContents(new int[] {}, null)).isFalse();
    }
}
