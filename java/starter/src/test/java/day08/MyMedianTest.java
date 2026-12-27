package day08;

import static com.google.common.truth.Truth.assertThat;

import org.junit.jupiter.api.Test;

public class MyMedianTest {

    @Test
    public void threeValuesOutOfOrder() {
        int[] nums = {30, 10, 20};
        double actual = Median.median(nums);
        assertThat(actual).isWithin(1e-9).of(20.0);
    }

    // Add at least four more tests here, before you write Median.median.
}
