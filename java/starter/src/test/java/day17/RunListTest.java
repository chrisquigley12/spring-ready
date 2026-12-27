package day17;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import org.junit.jupiter.api.Test;

public class RunListTest {

    private static void check(int[] values, String collapsed, int collapsedSize, String dropped, int droppedSize) {
        RunList a = new RunList(values);
        String before = a.asText();
        a.collapseRuns();
        assertWithMessage("collapseRuns on [%s]", before).that(a.asText()).isEqualTo(collapsed);
        assertWithMessage("size after collapseRuns on [%s]", before).that(a.size()).isEqualTo(collapsedSize);

        RunList b = new RunList(values);
        b.dropRuns();
        assertWithMessage("dropRuns on [%s]", before).that(b.asText()).isEqualTo(dropped);
        assertWithMessage("size after dropRuns on [%s]", before).that(b.size()).isEqualTo(droppedSize);
    }

    @Test
    public void theExample() {
        check(new int[] {4, 4, 4, 6, 4, 1, 1}, "4 6 4 1", 4, "6 4", 2);
    }

    @Test
    public void noRuns() {
        check(new int[] {1, 2, 1, 2}, "1 2 1 2", 4, "1 2 1 2", 4);
    }

    @Test
    public void emptyAndOne() {
        check(new int[] {}, "", 0, "", 0);
        check(new int[] {0}, "0", 1, "0", 1);
    }

    @Test
    public void allTheSame() {
        check(new int[] {7, 7}, "7", 1, "", 0);
        check(new int[] {7, 7, 7}, "7", 1, "", 0);
    }

    @Test
    public void sentinelValueIsNotAnItem() {
        check(new int[] {0, 0, 5}, "0 5", 2, "5", 1);
        check(new int[] {0, 5}, "0 5", 2, "0 5", 2);
    }

    @Test
    public void runsNextToEachOther() {
        check(new int[] {1, 1, 2, 2, 3}, "1 2 3", 3, "3", 1);
        check(new int[] {3, 1, 1, 2, 2}, "3 1 2", 3, "3", 1);
    }
}
