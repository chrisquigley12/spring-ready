package day12;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import java.lang.reflect.Field;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;

public class AListTest {

    private static <T> List<T> contents(AList<T> a) {
        List<T> result = new ArrayList<>();
        for (int i = 0; i < a.size(); i += 1) {
            result.add(a.get(i));
        }
        return result;
    }

    private static Object[] boxes(AList<?> a) {
        try {
            Field f = AList.class.getDeclaredField("items");
            f.setAccessible(true);
            return (Object[]) f.get(a);
        } catch (ReflectiveOperationException e) {
            throw new AssertionError("Keep the field named items", e);
        }
    }

    @Test
    public void newListIsEmpty() {
        AList<String> a = new AList<>(3);
        assertThat(a.size()).isEqualTo(0);
        assertThat(a.capacity()).isEqualTo(3);
    }

    @Test
    public void addLastKeepsOrder() {
        AList<String> a = new AList<>(4);
        a.addLast("x");
        assertThat(contents(a)).containsExactly("x");
        a.addLast("y");
        a.addLast("z");
        assertThat(contents(a)).containsExactly("x", "y", "z").inOrder();
    }

    @Test
    public void addLastDoublesOnlyWhenFull() {
        AList<Integer> a = new AList<>(2);
        a.addLast(1);
        a.addLast(2);
        assertWithMessage("two items fit in two boxes").that(a.capacity()).isEqualTo(2);
        a.addLast(3);
        assertWithMessage("the third item needs a resize").that(a.capacity()).isEqualTo(4);
        a.addLast(4);
        a.addLast(5);
        assertThat(a.capacity()).isEqualTo(8);
        assertThat(contents(a)).containsExactly(1, 2, 3, 4, 5).inOrder();
    }

    @Test
    public void startingCapacityOfOneStillGrows() {
        AList<Integer> a = new AList<>(1);
        for (int i = 0; i < 100; i += 1) {
            a.addLast(i);
        }
        assertThat(a.size()).isEqualTo(100);
        assertThat(a.get(0)).isEqualTo(0);
        assertThat(a.get(99)).isEqualTo(99);
    }

    @Test
    public void removeLastReturnsItemsFromTheEnd() {
        AList<String> a = new AList<>(2);
        a.addLast("a");
        a.addLast("b");
        a.addLast("c");
        assertThat(a.removeLast()).isEqualTo("c");
        assertThat(a.removeLast()).isEqualTo("b");
        assertThat(contents(a)).containsExactly("a");
        a.addLast("d");
        assertThat(contents(a)).containsExactly("a", "d").inOrder();
    }

    @Test
    public void removeLastOnEmptyReturnsNullAndChangesNothing() {
        AList<String> a = new AList<>(2);
        assertThat(a.removeLast()).isNull();
        assertWithMessage("size must not go below 0").that(a.size()).isEqualTo(0);
        a.addLast("a");
        a.removeLast();
        assertThat(a.removeLast()).isNull();
        assertThat(a.size()).isEqualTo(0);
    }

    @Test
    public void removeLastClearsTheBox() {
        AList<String> a = new AList<>(2);
        a.addLast("a");
        a.addLast("b");
        a.removeLast();
        assertWithMessage("the removed item should not stay in the array").that(boxes(a)[1]).isNull();
        assertThat(boxes(a)[0]).isEqualTo("a");
    }

    @Test
    public void nullIsAnItem() {
        AList<String> a = new AList<>(1);
        a.addLast(null);
        a.addLast("b");
        a.addLast(null);
        assertThat(contents(a)).containsExactly(null, "b", null).inOrder();
    }

    @Test
    public void addAllGrowsOnceToTheRightCapacity() {
        AList<Integer> a = new AList<>(2);
        a.addLast(1);
        a.addAll(new Integer[] {2, 3, 4, 5, 6, 7, 8, 9, 10});
        assertThat(contents(a)).containsExactly(1, 2, 3, 4, 5, 6, 7, 8, 9, 10).inOrder();
        assertWithMessage("2 doubled until 10 items fit").that(a.capacity()).isEqualTo(16);
    }

    @Test
    public void addAllThatFitsKeepsTheSameArray() {
        AList<Integer> a = new AList<>(4);
        a.addLast(1);
        Object[] before = boxes(a);
        a.addAll(new Integer[] {2, 3, 4});
        assertWithMessage("everything fits, so no new array").that(boxes(a)).isSameInstanceAs(before);
        assertThat(contents(a)).containsExactly(1, 2, 3, 4).inOrder();
        a.addAll(new Integer[] {});
        assertThat(boxes(a)).isSameInstanceAs(before);
        assertThat(a.size()).isEqualTo(4);
    }
}
