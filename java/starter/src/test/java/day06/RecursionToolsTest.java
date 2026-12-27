package day06;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import org.junit.jupiter.api.Test;

public class RecursionToolsTest {

    @Test
    public void repeatJoinsCopies() {
        assertThat(RecursionTools.repeat("ab", 3)).isEqualTo("ababab");
        assertThat(RecursionTools.repeat("ab", 1)).isEqualTo("ab");
    }

    @Test
    public void repeatHandlesZeroAndEmpty() {
        assertThat(RecursionTools.repeat("ab", 0)).isEqualTo("");
        assertThat(RecursionTools.repeat("", 4)).isEqualTo("");
    }

    @Test
    public void sumFromAddsTheRest() {
        int[] nums = {5, -2, 7};
        assertThat(RecursionTools.sumFrom(nums, 0)).isEqualTo(10);
        assertThat(RecursionTools.sumFrom(nums, 1)).isEqualTo(5);
        assertThat(RecursionTools.sumFrom(nums, 2)).isEqualTo(7);
    }

    @Test
    public void sumFromTheEndIsZero() {
        assertThat(RecursionTools.sumFrom(new int[] {5, -2, 7}, 3)).isEqualTo(0);
        assertThat(RecursionTools.sumFrom(new int[] {}, 0)).isEqualTo(0);
    }

    @Test
    public void isPalindromeComparesBothEnds() {
        assertThat(RecursionTools.isPalindrome("level")).isTrue();
        assertThat(RecursionTools.isPalindrome("noon")).isTrue();
        assertThat(RecursionTools.isPalindrome("lemon")).isFalse();
        assertWithMessage("isPalindrome(\"abca\"): the ends match but the middle doesn't")
                .that(RecursionTools.isPalindrome("abca")).isFalse();
    }

    @Test
    public void isPalindromeHandlesShortStrings() {
        assertThat(RecursionTools.isPalindrome("")).isTrue();
        assertThat(RecursionTools.isPalindrome("z")).isTrue();
        assertThat(RecursionTools.isPalindrome("zz")).isTrue();
        assertThat(RecursionTools.isPalindrome("yz")).isFalse();
    }
}
