package day01;

import static com.google.common.truth.Truth.assertThat;

import org.junit.jupiter.api.Test;

public class FirstMethodsTest {

    @Test
    public void largerPicksTheBiggerNumber() {
        assertThat(FirstMethods.larger(3, 8)).isEqualTo(8);
        assertThat(FirstMethods.larger(8, 3)).isEqualTo(8);
        assertThat(FirstMethods.larger(-2, -5)).isEqualTo(-2);
        assertThat(FirstMethods.larger(4, 4)).isEqualTo(4);
    }

    @Test
    public void sumToAddsOneThroughN() {
        assertThat(FirstMethods.sumTo(5)).isEqualTo(15);
        assertThat(FirstMethods.sumTo(1)).isEqualTo(1);
        assertThat(FirstMethods.sumTo(0)).isEqualTo(0);
        assertThat(FirstMethods.sumTo(-3)).isEqualTo(0);
    }

    @Test
    public void countCharCountsMatches() {
        assertThat(FirstMethods.countChar("banana", 'a')).isEqualTo(3);
        assertThat(FirstMethods.countChar("banana", 'z')).isEqualTo(0);
        assertThat(FirstMethods.countChar("", 'a')).isEqualTo(0);
    }
}
