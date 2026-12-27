package check2;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;
import static java.time.Duration.ofMillis;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;

import org.junit.jupiter.api.Test;

public class IntListTasksTest {

    private static void checkSums(IntList input, String expected) {
        String before = IntList.show(input);
        assertThat(IntList.show(IntListTasks.neighborSums(input))).isEqualTo(expected);
        assertWithMessage("neighborSums must not change its input").that(IntList.show(input)).isEqualTo(before);
    }

    private static void checkInsert(IntList input, int x, String expected) {
        assertTimeoutPreemptively(ofMillis(500), () -> IntListTasks.insertBetween(input, x),
                "insertBetween never finished. Which node do you move to next?");
        assertThat(IntList.show(input)).isEqualTo(expected);
    }

    @Test
    public void neighborSumsOfSeveral() {
        checkSums(IntList.of(1, 2, 3, 4), "3 -> 5 -> 7 -> null");
        checkSums(IntList.of(10, -10), "0 -> null");
        checkSums(IntList.of(5, 5, 5), "10 -> 10 -> null");
    }

    @Test
    public void neighborSumsOfShortLists() {
        checkSums(null, "null");
        checkSums(IntList.of(8), "null");
    }

    @Test
    public void insertBetweenSeveral() {
        checkInsert(IntList.of(4, 5, 6), 0, "4 -> 0 -> 5 -> 0 -> 6 -> null");
        checkInsert(IntList.of(1, 2), 9, "1 -> 9 -> 2 -> null");
        checkInsert(IntList.of(7, 7, 7), 7, "7 -> 7 -> 7 -> 7 -> 7 -> null");
    }

    @Test
    public void insertBetweenShortLists() {
        checkInsert(IntList.of(4), 0, "4 -> null");
        checkInsert(null, 0, "null");
    }

    @Test
    public void insertBetweenKeepsTheOriginalNodes() {
        IntList list = IntList.of(1, 2);
        IntList second = list.rest;
        checkInsert(list, 0, "1 -> 0 -> 2 -> null");
        assertWithMessage("the old nodes should still be in the list").that(list.rest.rest).isSameInstanceAs(second);
    }
}
