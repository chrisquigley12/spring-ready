package day15;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import org.junit.jupiter.api.Test;

public class TaskTest {

    private static List<String> names(List<Task> tasks) {
        List<String> result = new ArrayList<>();
        for (Task t : tasks) {
            result.add(t.name);
        }
        return result;
    }

    @Test
    public void earlierDueDayIsSmaller() {
        Task early = new Task("early", 3, 10);
        Task late = new Task("late", 8, 500);
        assertThat(early.compareTo(late)).isLessThan(0);
        assertThat(late.compareTo(early)).isGreaterThan(0);
    }

    @Test
    public void onTheSameDayLongerIsSmaller() {
        Task longer = new Task("longer", 3, 90);
        Task shorter = new Task("shorter", 3, 20);
        assertWithMessage("the longer task goes first").that(longer.compareTo(shorter)).isLessThan(0);
        assertThat(shorter.compareTo(longer)).isGreaterThan(0);
        assertThat(longer.compareTo(new Task("other", 3, 90))).isEqualTo(0);
    }

    @Test
    public void hugeNumbersDoNotOverflow() {
        Task longAgo = new Task("long ago", -2_000_000_000, 5);
        Task farAway = new Task("far away", 2_000_000_000, 5);
        assertWithMessage("subtracting these due days goes past the range of int")
                .that(longAgo.compareTo(farAway)).isLessThan(0);
        assertThat(farAway.compareTo(longAgo)).isGreaterThan(0);
    }

    @Test
    public void sortUsesTheNaturalOrder() {
        List<Task> tasks = new ArrayList<>(List.of(
                new Task("read", 5, 30), new Task("email", 2, 5), new Task("lab", 2, 60), new Task("walk", 9, 45)));
        Collections.sort(tasks);
        assertThat(names(tasks)).containsExactly("lab", "email", "read", "walk").inOrder();
    }

    @Test
    public void nameOrderIgnoresCase() {
        List<Task> tasks = new ArrayList<>(List.of(
                new Task("read", 1, 1), new Task("Walk", 1, 1), new Task("Email", 1, 1), new Task("lab", 1, 1)));
        tasks.sort(new Task.NameOrder());
        assertThat(names(tasks)).containsExactly("Email", "lab", "read", "Walk").inOrder();
        assertThat(new Task.NameOrder().compare(new Task("LAB", 1, 1), new Task("lab", 2, 2))).isEqualTo(0);
    }

    @Test
    public void nextTaskFindsTheSmallest() {
        Task a = new Task("a", 5, 30);
        Task b = new Task("b", 2, 5);
        Task c = new Task("c", 2, 60);
        Task tiedWithC = new Task("d", 2, 60);
        List<Task> tasks = new ArrayList<>(List.of(a, b, c, tiedWithC));
        assertThat(Task.nextTask(tasks)).isSameInstanceAs(c);
        assertWithMessage("nextTask must not reorder the list")
                .that(tasks).containsExactly(a, b, c, tiedWithC).inOrder();
    }

    @Test
    public void nextTaskOnEmptyAndOne() {
        assertThat(Task.nextTask(List.of())).isNull();
        Task only = new Task("only", 1, 1);
        assertThat(Task.nextTask(List.of(only))).isSameInstanceAs(only);
    }
}
