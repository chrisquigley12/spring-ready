package reteach08;

import static com.google.common.truth.Truth.assertThat;

import org.junit.jupiter.api.Test;

public class RecursionAgainTest {

    @Test
    public void sumOfSquaresAddsThemUp() {
        assertThat(RecursionAgain.sumOfSquares(3)).isEqualTo(14);
        assertThat(RecursionAgain.sumOfSquares(1)).isEqualTo(1);
        assertThat(RecursionAgain.sumOfSquares(0)).isEqualTo(0);
    }

    @Test
    public void removeSpacesKeepsEverythingElse() {
        assertThat(RecursionAgain.removeSpaces("go bears go")).isEqualTo("gobearsgo");
        assertThat(RecursionAgain.removeSpaces("  x ")).isEqualTo("x");
        assertThat(RecursionAgain.removeSpaces("calm")).isEqualTo("calm");
    }

    @Test
    public void removeSpacesHandlesShortStrings() {
        assertThat(RecursionAgain.removeSpaces("")).isEqualTo("");
        assertThat(RecursionAgain.removeSpaces(" ")).isEqualTo("");
    }

    @Test
    public void productMultipliesTheValues() {
        assertThat(RecursionAgain.product(IntList.of(2, 5, 3))).isEqualTo(30);
        assertThat(RecursionAgain.product(IntList.of(-4))).isEqualTo(-4);
        assertThat(RecursionAgain.product(IntList.of(6, 0, 2))).isEqualTo(0);
        assertThat(RecursionAgain.product(null)).isEqualTo(1);
    }

    @Test
    public void lastReturnsTheFinalValue() {
        assertThat(RecursionAgain.last(IntList.of(2, 5, 3))).isEqualTo(3);
        assertThat(RecursionAgain.last(IntList.of(8))).isEqualTo(8);
    }
}
