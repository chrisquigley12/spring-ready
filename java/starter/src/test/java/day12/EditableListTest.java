package day12;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;
import static java.time.Duration.ofSeconds;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;

import java.lang.reflect.Field;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;

public class EditableListTest {

    private static EditableList<String> listOf(String... xs) {
        EditableList<String> a = new EditableList<>();
        for (String x : xs) {
            a.addLast(x);
        }
        return a;
    }

    /** Reads the list, and checks that the spare boxes are null. */
    private static <T> List<T> contents(EditableList<T> a) {
        List<T> result = new ArrayList<>();
        for (int i = 0; i < a.size(); i += 1) {
            result.add(a.get(i));
        }
        try {
            Field f = EditableList.class.getDeclaredField("items");
            f.setAccessible(true);
            Object[] boxes = (Object[]) f.get(a);
            for (int i = a.size(); i < boxes.length; i += 1) {
                assertWithMessage("box %s is past the end of the list", i).that(boxes[i]).isNull();
            }
        } catch (ReflectiveOperationException e) {
            throw new AssertionError("Keep the field named items", e);
        }
        return result;
    }

    @Test
    public void insertAtFrontMiddleAndEnd() {
        EditableList<String> a = listOf("b", "d");
        a.insertAt(0, "a");
        assertThat(contents(a)).containsExactly("a", "b", "d").inOrder();
        a.insertAt(2, "c");
        assertThat(contents(a)).containsExactly("a", "b", "c", "d").inOrder();
        a.insertAt(4, "e");
        assertThat(contents(a)).containsExactly("a", "b", "c", "d", "e").inOrder();
    }

    @Test
    public void insertIntoEmpty() {
        EditableList<String> a = listOf();
        a.insertAt(0, "only");
        assertThat(contents(a)).containsExactly("only");
    }

    @Test
    public void insertGrowsAFullArray() {
        EditableList<Integer> a = new EditableList<>();
        for (int i = 0; i < 50; i += 1) {
            a.insertAt(0, i);
        }
        assertThat(a.size()).isEqualTo(50);
        assertThat(a.get(0)).isEqualTo(49);
        assertThat(a.get(49)).isEqualTo(0);
    }

    @Test
    public void removeAtFrontMiddleAndEnd() {
        EditableList<String> a = listOf("a", "b", "c", "d");
        assertThat(a.removeAt(1)).isEqualTo("b");
        assertThat(contents(a)).containsExactly("a", "c", "d").inOrder();
        assertThat(a.removeAt(0)).isEqualTo("a");
        assertThat(a.removeAt(1)).isEqualTo("d");
        assertThat(contents(a)).containsExactly("c");
        assertThat(a.removeAt(0)).isEqualTo("c");
        assertThat(contents(a)).isEmpty();
    }

    @Test
    public void removeEveryKeepsTheOthersInOrder() {
        EditableList<String> a = listOf("x", "a", "x", "x", "b", "x");
        assertThat(a.removeEvery("x")).isEqualTo(4);
        assertThat(contents(a)).containsExactly("a", "b").inOrder();
    }

    @Test
    public void removeEveryWithNoneAllOrEmpty() {
        EditableList<String> none = listOf("a", "b");
        assertThat(none.removeEvery("x")).isEqualTo(0);
        assertThat(contents(none)).containsExactly("a", "b").inOrder();

        EditableList<String> all = listOf("x", "x", "x");
        assertThat(all.removeEvery("x")).isEqualTo(3);
        assertThat(contents(all)).isEmpty();

        assertThat(listOf().removeEvery("x")).isEqualTo(0);
    }

    @Test
    public void nullItemsWork() {
        EditableList<String> a = listOf("a", null, "b", null);
        assertThat(a.removeEvery("b")).isEqualTo(1);
        assertThat(contents(a)).containsExactly("a", null, null).inOrder();
        assertThat(a.removeEvery(null)).isEqualTo(2);
        assertThat(contents(a)).containsExactly("a");
    }

    @Test
    public void comparesWithEqualsNotDoubleEquals() {
        EditableList<String> a = listOf("cat", "dog");
        assertWithMessage("compare items with same(a, b), not ==")
                .that(a.removeEvery(new String("cat"))).isEqualTo(1);
    }

    @Test
    public void removeEveryIsOnePass() {
        EditableList<Integer> a = new EditableList<>();
        for (int i = 0; i < 400_000; i += 1) {
            a.addLast(i % 2);
        }
        int removed = assertTimeoutPreemptively(ofSeconds(3), () -> a.removeEvery(0),
                "removeEvery is too slow. Does it shift items once per removal?");
        assertThat(removed).isEqualTo(200_000);
        assertThat(a.size()).isEqualTo(200_000);
    }
}
