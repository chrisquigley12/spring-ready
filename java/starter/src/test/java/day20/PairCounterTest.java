package day20;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;
import static java.time.Duration.ofSeconds;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;

import java.util.Arrays;
import java.util.Random;
import org.junit.jupiter.api.Test;

public class PairCounterTest {

    @Test
    public void smallExamples() {
        assertThat(PairCounter.countAtMost(new int[] {1, 2, 4, 7}, 6)).isEqualTo(3);
        assertWithMessage("a sum equal to the limit counts")
                .that(PairCounter.countAtMost(new int[] {1, 5}, 6)).isEqualTo(1);
        assertThat(PairCounter.countAtMost(new int[] {1, 5}, 5)).isEqualTo(0);
        assertThat(PairCounter.countAtMost(new int[] {-5, -1, 0, 3}, -2)).isEqualTo(3);
    }

    @Test
    public void tooFewItems() {
        assertThat(PairCounter.countAtMost(new int[] {}, 100)).isEqualTo(0);
        assertWithMessage("an item is not its own partner")
                .that(PairCounter.countAtMost(new int[] {1}, 100)).isEqualTo(0);
    }

    @Test
    public void repeatedValues() {
        assertThat(PairCounter.countAtMost(new int[] {2, 2, 2, 2}, 4)).isEqualTo(6);
        assertThat(PairCounter.countAtMost(new int[] {2, 2, 2, 2}, 3)).isEqualTo(0);
    }

    @Test
    public void hugeValuesDoNotOverflow() {
        int big = 2_000_000_000;
        assertWithMessage("2 billion + 2 billion is more than 10")
                .that(PairCounter.countAtMost(new int[] {big, big}, 10)).isEqualTo(0);
        assertThat(PairCounter.countAtMost(new int[] {-big, -big}, -10)).isEqualTo(1);
    }

    @Test
    public void matchesTheSlowVersion() {
        Random random = new Random(61);
        for (int trial = 0; trial < 300; trial += 1) {
            int[] a = random.ints(random.nextInt(10), -9, 10).sorted().toArray();
            int limit = random.nextInt(21) - 10;
            assertWithMessage("on %s with limit %s", Arrays.toString(a), limit)
                    .that(PairCounter.countAtMost(a, limit)).isEqualTo(PairCounter.slowCount(a, limit));
        }
    }

    @Test
    public void isFastAndCountsInALong() {
        int n = 300_000;
        long answer = assertTimeoutPreemptively(ofSeconds(3), () -> PairCounter.countAtMost(new int[n], 0),
                "countAtMost took too long. Settle many pairs with one comparison.");
        assertThat(answer).isEqualTo((long) n * (n - 1) / 2);
    }
}
