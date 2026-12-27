package day02;

import static com.google.common.truth.Truth.assertWithMessage;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;

/** The timeout stops a loop that never ends. */
@Timeout(value = 2, threadMode = Timeout.ThreadMode.SEPARATE_THREAD)
public class DigitToolsTest {

    @Test
    public void digitSumAddsTheDigits() {
        assertWithMessage("digitSum(407)").that(DigitTools.digitSum(407)).isEqualTo(11);
        assertWithMessage("digitSum(9)").that(DigitTools.digitSum(9)).isEqualTo(9);
        assertWithMessage("digitSum(100)").that(DigitTools.digitSum(100)).isEqualTo(1);
    }

    @Test
    public void digitSumHandlesZeroAndNegatives() {
        assertWithMessage("digitSum(0)").that(DigitTools.digitSum(0)).isEqualTo(0);
        assertWithMessage("digitSum(-23)").that(DigitTools.digitSum(-23)).isEqualTo(5);
    }

    @Test
    public void largestDigitFindsItAnywhere() {
        assertWithMessage("largestDigit(2861)").that(DigitTools.largestDigit(2861)).isEqualTo(8);
        assertWithMessage("largestDigit(912)").that(DigitTools.largestDigit(912)).isEqualTo(9);
        assertWithMessage("largestDigit(127)").that(DigitTools.largestDigit(127)).isEqualTo(7);
    }

    @Test
    public void largestDigitHandlesZeroAndNegatives() {
        assertWithMessage("largestDigit(0)").that(DigitTools.largestDigit(0)).isEqualTo(0);
        assertWithMessage("largestDigit(-35)").that(DigitTools.largestDigit(-35)).isEqualTo(5);
    }

    @Test
    public void countDigitCountsMatches() {
        assertWithMessage("countDigit(1511, 1)").that(DigitTools.countDigit(1511, 1)).isEqualTo(3);
        assertWithMessage("countDigit(1511, 7)").that(DigitTools.countDigit(1511, 7)).isEqualTo(0);
        assertWithMessage("countDigit(-44, 4)").that(DigitTools.countDigit(-44, 4)).isEqualTo(2);
    }

    @Test
    public void countDigitHandlesZeros() {
        assertWithMessage("countDigit(0, 0)").that(DigitTools.countDigit(0, 0)).isEqualTo(1);
        assertWithMessage("countDigit(2020, 0)").that(DigitTools.countDigit(2020, 0)).isEqualTo(2);
        assertWithMessage("countDigit(25, 0): no zero is written in 25").that(DigitTools.countDigit(25, 0)).isEqualTo(0);
    }

    @Test
    public void isClimbingComparesNeighbors() {
        assertWithMessage("isClimbing(1359)").that(DigitTools.isClimbing(1359)).isTrue();
        assertWithMessage("isClimbing(1335): 3 is not larger than 3").that(DigitTools.isClimbing(1335)).isFalse();
        assertWithMessage("isClimbing(4321)").that(DigitTools.isClimbing(4321)).isFalse();
        assertWithMessage("isClimbing(3124)").that(DigitTools.isClimbing(3124)).isFalse();
        assertWithMessage("isClimbing(-28)").that(DigitTools.isClimbing(-28)).isTrue();
    }

    @Test
    public void isClimbingIsTrueForOneDigit() {
        assertWithMessage("isClimbing(9)").that(DigitTools.isClimbing(9)).isTrue();
        assertWithMessage("isClimbing(0)").that(DigitTools.isClimbing(0)).isTrue();
    }
}
