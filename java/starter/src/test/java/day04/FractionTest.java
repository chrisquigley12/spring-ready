package day04;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import org.junit.jupiter.api.Test;

public class FractionTest {

    @Test
    public void storedInLowestTerms() {
        assertThat(new Fraction(6, 8).asText()).isEqualTo("3/4");
        assertThat(new Fraction(3, 4).asText()).isEqualTo("3/4");
        assertThat(new Fraction(10, 5).asText()).isEqualTo("2/1");
        assertThat(new Fraction(0, 5).asText()).isEqualTo("0/1");
    }

    @Test
    public void theBottomIsAlwaysPositive() {
        assertThat(new Fraction(2, -4).asText()).isEqualTo("-1/2");
        assertThat(new Fraction(-2, -4).asText()).isEqualTo("1/2");
        assertThat(new Fraction(-2, 4).asText()).isEqualTo("-1/2");
        assertThat(new Fraction(0, -3).asText()).isEqualTo("0/1");
    }

    @Test
    public void timesMultiplies() {
        assertThat(new Fraction(2, 3).times(new Fraction(3, 8)).asText()).isEqualTo("1/4");
        assertThat(new Fraction(-1, 2).times(new Fraction(1, 5)).asText()).isEqualTo("-1/10");
    }

    @Test
    public void plusAdds() {
        assertThat(new Fraction(1, 6).plus(new Fraction(1, 3)).asText()).isEqualTo("1/2");
        assertThat(new Fraction(1, 2).plus(new Fraction(-1, 2)).asText()).isEqualTo("0/1");
    }

    @Test
    public void arithmeticDoesNotChangeTheOriginals() {
        Fraction half = new Fraction(1, 2);
        Fraction third = new Fraction(1, 3);
        half.plus(third);
        half.times(third);
        assertWithMessage("the fraction plus and times were called on").that(half.asText()).isEqualTo("1/2");
        assertWithMessage("the fraction passed in").that(third.asText()).isEqualTo("1/3");
    }

    @Test
    public void isGreaterThanCompares() {
        assertThat(new Fraction(2, 3).isGreaterThan(new Fraction(3, 5))).isTrue();
        assertThat(new Fraction(3, 5).isGreaterThan(new Fraction(2, 3))).isFalse();
        assertThat(new Fraction(1, 2).isGreaterThan(new Fraction(2, 4))).isFalse();
        assertThat(new Fraction(1, -2).isGreaterThan(new Fraction(-3, 4))).isTrue();
    }
}
