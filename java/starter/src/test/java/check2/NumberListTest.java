package check2;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;

public class NumberListTest {

    private static List<Integer> contents(NumberList a) {
        List<Integer> result = new ArrayList<>();
        for (int i = 0; i < a.size(); i += 1) {
            result.add(a.get(i));
        }
        return result;
    }

    @Test
    public void removeRangeInTheMiddle() {
        NumberList a = new NumberList(0, 1, 2, 3, 4, 5);
        a.removeRange(1, 3);
        assertThat(contents(a)).containsExactly(0, 3, 4, 5).inOrder();
    }

    @Test
    public void removeRangeAtTheEnds() {
        NumberList front = new NumberList(0, 1, 2, 3);
        front.removeRange(0, 3);
        assertThat(contents(front)).containsExactly(3);
        NumberList back = new NumberList(0, 1, 2, 3);
        back.removeRange(2, 4);
        assertThat(contents(back)).containsExactly(0, 1).inOrder();
        NumberList all = new NumberList(0, 1, 2, 3);
        all.removeRange(0, 4);
        assertThat(contents(all)).isEmpty();
    }

    @Test
    public void emptyRangeChangesNothing() {
        NumberList a = new NumberList(5, 6);
        a.removeRange(0, 0);
        a.removeRange(1, 1);
        a.removeRange(2, 2);
        assertThat(contents(a)).containsExactly(5, 6).inOrder();
        new NumberList().removeRange(0, 0);
    }

    @Test
    public void badRangesThrowAndChangeNothing() {
        NumberList a = new NumberList(5, 6, 7);
        assertThrows(IllegalArgumentException.class, () -> a.removeRange(-1, 1));
        assertThrows(IllegalArgumentException.class, () -> a.removeRange(0, 4));
        assertThrows(IllegalArgumentException.class, () -> a.removeRange(2, 1));
        assertThat(contents(a)).containsExactly(5, 6, 7).inOrder();
    }

    @Test
    public void repeatEachDoublesEveryItem() {
        NumberList a = new NumberList(4, 7, 1);
        a.repeatEach();
        assertThat(contents(a)).containsExactly(4, 4, 7, 7, 1, 1).inOrder();
        a.addLast(9);
        assertWithMessage("addLast should still work afterwards")
                .that(contents(a)).containsExactly(4, 4, 7, 7, 1, 1, 9).inOrder();
    }

    @Test
    public void repeatEachOnEmptyAndOne() {
        NumberList empty = new NumberList();
        empty.repeatEach();
        assertThat(contents(empty)).isEmpty();
        empty.addLast(3);
        empty.repeatEach();
        assertThat(contents(empty)).containsExactly(3, 3).inOrder();
    }

    @Test
    public void repeatEachMoreThanOnce() {
        NumberList a = new NumberList(1, 2);
        a.repeatEach();
        a.repeatEach();
        assertThat(contents(a)).containsExactly(1, 1, 1, 1, 2, 2, 2, 2).inOrder();
    }
}
