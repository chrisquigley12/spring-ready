package day08;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import org.junit.jupiter.api.Test;

public class MedianTest {

    @Test
    public void middleOfAnOddNumberOfValues() {
        assertThat(Median.median(new int[] {3, 1, 2})).isWithin(1e-9).of(2.0);
        assertThat(Median.median(new int[] {9, 9, 1, 4, 5})).isWithin(1e-9).of(5.0);
    }

    @Test
    public void averageOfTheTwoMiddleValues() {
        assertThat(Median.median(new int[] {10, 1, 3, 2})).isWithin(1e-9).of(2.5);
        assertThat(Median.median(new int[] {8, 4})).isWithin(1e-9).of(6.0);
    }

    @Test
    public void oneValue() {
        assertThat(Median.median(new int[] {42})).isWithin(1e-9).of(42.0);
    }

    @Test
    public void negativesAndTies() {
        assertThat(Median.median(new int[] {-5, -1, -9})).isWithin(1e-9).of(-5.0);
        assertThat(Median.median(new int[] {-2, -1})).isWithin(1e-9).of(-1.5);
        assertThat(Median.median(new int[] {7, 7, 7, 7})).isWithin(1e-9).of(7.0);
    }

    @Test
    public void theArrayIsNotChanged() {
        int[] nums = {3, 1, 2};
        Median.median(nums);
        assertWithMessage("median sorted the caller's array").that(nums).isEqualTo(new int[] {3, 1, 2});
    }
}
