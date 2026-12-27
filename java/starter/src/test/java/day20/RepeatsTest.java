package day20;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;
import static java.time.Duration.ofSeconds;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;

import java.util.Arrays;
import java.util.Random;
import org.junit.jupiter.api.Test;

public class RepeatsTest {

    @Test
    public void firstRepeatFindsTheEarliestSecondCopy() {
        assertThat(Repeats.firstRepeat(new int[] {5, 3, 9, 3, 5})).isEqualTo(3);
        assertThat(Repeats.firstRepeat(new int[] {7, 7})).isEqualTo(1);
        assertThat(Repeats.firstRepeat(new int[] {1, 2, 3, 1})).isEqualTo(3);
    }

    @Test
    public void firstRepeatWithoutRepeats() {
        assertThat(Repeats.firstRepeat(new int[] {})).isEqualTo(-1);
        assertThat(Repeats.firstRepeat(new int[] {4})).isEqualTo(-1);
        assertThat(Repeats.firstRepeat(new int[] {4, -4, 0})).isEqualTo(-1);
    }

    @Test
    public void firstRepeatMatchesTheSlowVersion() {
        Random random = new Random(61);
        for (int trial = 0; trial < 200; trial += 1) {
            int[] a = random.ints(random.nextInt(12), 0, 20).toArray();
            assertWithMessage("on %s", Arrays.toString(a))
                    .that(Repeats.firstRepeat(a)).isEqualTo(Repeats.slowFirstRepeat(a));
        }
    }

    @Test
    public void firstRepeatIsFast() {
        int[] a = new int[300_000];
        for (int i = 0; i < a.length; i += 1) {
            a[i] = i * 3;
        }
        int answer = assertTimeoutPreemptively(ofSeconds(3), () -> Repeats.firstRepeat(a),
                "firstRepeat took too long. Is there a loop, or a list search, inside your loop?");
        assertThat(answer).isEqualTo(-1);
    }

    @Test
    public void countDistinctOnSortedArrays() {
        assertThat(Repeats.countDistinct(new int[] {1, 1, 2, 5, 5, 5})).isEqualTo(3);
        assertThat(Repeats.countDistinct(new int[] {-3, -3, -3})).isEqualTo(1);
        assertThat(Repeats.countDistinct(new int[] {1, 2, 3})).isEqualTo(3);
        assertThat(Repeats.countDistinct(new int[] {0})).isEqualTo(1);
        assertThat(Repeats.countDistinct(new int[] {0, 0, 1})).isEqualTo(2);
        assertThat(Repeats.countDistinct(new int[] {})).isEqualTo(0);
    }

    @Test
    public void countDistinctIsFast() {
        int[] a = new int[300_000];
        for (int i = 0; i < a.length; i += 1) {
            a[i] = i / 2;
        }
        int answer = assertTimeoutPreemptively(ofSeconds(3), () -> Repeats.countDistinct(a),
                "countDistinct took too long. Compare neighbors only.");
        assertThat(answer).isEqualTo(150_000);
    }
}
