package check1;

import static com.google.common.truth.Truth.assertThat;

import org.junit.jupiter.api.Test;

public class ArrayCheckTest {

    @Test
    public void largestStepLooksAtNeighbors() {
        assertThat(ArrayCheck.largestStep(new int[] {4, 9, 7})).isEqualTo(5);
        assertThat(ArrayCheck.largestStep(new int[] {1, 2, 10})).isEqualTo(8);
    }

    @Test
    public void largestStepCountsDropsToo() {
        assertThat(ArrayCheck.largestStep(new int[] {9, 1, 3})).isEqualTo(8);
        assertThat(ArrayCheck.largestStep(new int[] {-3, 4, -5})).isEqualTo(9);
    }

    @Test
    public void largestStepHandlesShortArrays() {
        assertThat(ArrayCheck.largestStep(new int[] {})).isEqualTo(0);
        assertThat(ArrayCheck.largestStep(new int[] {6})).isEqualTo(0);
        assertThat(ArrayCheck.largestStep(new int[] {6, 6})).isEqualTo(0);
    }

    @Test
    public void dropValueLeavesOutEveryMatch() {
        assertThat(ArrayCheck.dropValue(new int[] {3, 1, 3, 5}, 3)).isEqualTo(new int[] {1, 5});
        assertThat(ArrayCheck.dropValue(new int[] {1, 5}, 3)).isEqualTo(new int[] {1, 5});
        assertThat(ArrayCheck.dropValue(new int[] {0, 7, 0}, 7)).isEqualTo(new int[] {0, 0});
    }

    @Test
    public void dropValueCanReturnAnEmptyArray() {
        assertThat(ArrayCheck.dropValue(new int[] {3, 3}, 3)).isEqualTo(new int[] {});
        assertThat(ArrayCheck.dropValue(new int[] {}, 3)).isEqualTo(new int[] {});
    }

    @Test
    public void theOriginalArrayIsNotChanged() {
        int[] nums = {3, 1, 3, 5};
        ArrayCheck.dropValue(nums, 3);
        ArrayCheck.largestStep(nums);
        assertThat(nums).isEqualTo(new int[] {3, 1, 3, 5});
    }
}
