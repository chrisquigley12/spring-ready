package reteach24;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import java.util.NoSuchElementException;
import org.junit.jupiter.api.Test;

public class NumberIteratorsTest {

    /** Reads everything, calling hasNext twice each time, then checks that next throws. */
    private static List<Integer> drain(Iterator<Integer> it) {
        List<Integer> result = new ArrayList<>();
        while (it.hasNext()) {
            assertWithMessage("hasNext must not move the iterator").that(it.hasNext()).isTrue();
            result.add(it.next());
            assertWithMessage("the iterator never ends").that(result.size()).isLessThan(100);
        }
        assertThrows(NoSuchElementException.class, it::next);
        return result;
    }

    @Test
    public void neighborSums() {
        assertThat(drain(new NumberIterators.NeighborSums(new int[] {1, 4, 2}))).containsExactly(5, 6).inOrder();
        assertThat(drain(new NumberIterators.NeighborSums(new int[] {5, -5}))).containsExactly(0);
    }

    @Test
    public void neighborSumsOfShortArrays() {
        assertThat(drain(new NumberIterators.NeighborSums(new int[] {}))).isEmpty();
        assertThat(drain(new NumberIterators.NeighborSums(new int[] {7}))).isEmpty();
    }

    @Test
    public void untilNegative() {
        assertThat(drain(new NumberIterators.UntilNegative(new int[] {3, 0, 8, -1, 5})))
                .containsExactly(3, 0, 8).inOrder();
        assertThat(drain(new NumberIterators.UntilNegative(new int[] {3, 4}))).containsExactly(3, 4).inOrder();
    }

    @Test
    public void untilNegativeWithNothingToGive() {
        assertThat(drain(new NumberIterators.UntilNegative(new int[] {}))).isEmpty();
        assertThat(drain(new NumberIterators.UntilNegative(new int[] {-2, 3}))).isEmpty();
    }

    @Test
    public void theArrayIsNotChanged() {
        int[] nums = {1, 2, -3};
        drain(new NumberIterators.NeighborSums(nums));
        drain(new NumberIterators.UntilNegative(nums));
        assertThat(nums).isEqualTo(new int[] {1, 2, -3});
    }
}
