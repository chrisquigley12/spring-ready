package check1;

import static com.google.common.truth.Truth.assertThat;

import org.junit.jupiter.api.Test;

public class RecursionCheckTest {

    @Test
    public void stepsToZeroCountsSteps() {
        assertThat(RecursionCheck.stepsToZero(6)).isEqualTo(4);
        assertThat(RecursionCheck.stepsToZero(8)).isEqualTo(4);
        assertThat(RecursionCheck.stepsToZero(1)).isEqualTo(1);
    }

    @Test
    public void stepsToZeroOfZeroIsZero() {
        assertThat(RecursionCheck.stepsToZero(0)).isEqualTo(0);
    }

    @Test
    public void alternatingSumSwitchesSigns() {
        assertThat(RecursionCheck.alternatingSum(IntList.of(7, 2, 5))).isEqualTo(10);
        assertThat(RecursionCheck.alternatingSum(IntList.of(1, 2, 3, 4))).isEqualTo(-2);
        assertThat(RecursionCheck.alternatingSum(IntList.of(-3, -4))).isEqualTo(1);
    }

    @Test
    public void alternatingSumHandlesShortLists() {
        assertThat(RecursionCheck.alternatingSum(null)).isEqualTo(0);
        assertThat(RecursionCheck.alternatingSum(IntList.of(9))).isEqualTo(9);
    }

    @Test
    public void alternatingSumDoesNotChangeTheList() {
        IntList list = IntList.of(7, 2, 5);
        RecursionCheck.alternatingSum(list);
        assertThat(IntList.show(list)).isEqualTo("7 -> 2 -> 5 -> null");
    }
}
