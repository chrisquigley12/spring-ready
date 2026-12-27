package day17;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;

public class InterleaveTest {

    private static List<IntList> nodes(IntList list) {
        List<IntList> result = new ArrayList<>();
        for (IntList p = list; p != null; p = p.rest) {
            result.add(p);
            assertWithMessage("the list is a loop").that(result.size()).isLessThan(100);
        }
        return result;
    }

    private static boolean shares(IntList x, IntList y) {
        for (IntList p : nodes(x)) {
            for (IntList q : nodes(y)) {
                if (p == q) {
                    return true;
                }
            }
        }
        return false;
    }

    private static void check(int[] a, int[] b, String expected) {
        IntList x = IntList.of(a);
        IntList y = IntList.of(b);
        String xBefore = IntList.show(x);
        String yBefore = IntList.show(y);
        IntList made = Interleave.interleaveNew(x, y);
        assertThat(IntList.show(made)).isEqualTo(expected);
        assertWithMessage("interleaveNew changed a").that(IntList.show(x)).isEqualTo(xBefore);
        assertWithMessage("interleaveNew changed b").that(IntList.show(y)).isEqualTo(yBefore);
        assertWithMessage("the new list shares a node with a").that(shares(made, x)).isFalse();
        assertWithMessage("the new list shares a node with b").that(shares(made, y)).isFalse();

        List<IntList> old = nodes(x);
        old.addAll(nodes(y));
        IntList joined = Interleave.interleaveInPlace(x, y);
        assertThat(IntList.show(joined)).isEqualTo(expected);
        for (IntList p : nodes(joined)) {
            boolean found = false;
            for (IntList q : old) {
                found = found || p == q;
            }
            assertWithMessage("interleaveInPlace made a new node holding %s", p.first).that(found).isTrue();
        }
    }

    @Test
    public void sameLength() {
        check(new int[] {1, 2}, new int[] {8, 9}, "1 -> 8 -> 2 -> 9 -> null");
    }

    @Test
    public void firstIsLonger() {
        check(new int[] {1, 2, 3, 4}, new int[] {8}, "1 -> 8 -> 2 -> 3 -> 4 -> null");
    }

    @Test
    public void secondIsLonger() {
        check(new int[] {1}, new int[] {7, 8, 9}, "1 -> 7 -> 8 -> 9 -> null");
    }

    @Test
    public void oneOrBothEmpty() {
        check(new int[] {}, new int[] {7, 8}, "7 -> 8 -> null");
        check(new int[] {1, 2}, new int[] {}, "1 -> 2 -> null");
        check(new int[] {}, new int[] {}, "null");
    }

    @Test
    public void oneEach() {
        check(new int[] {1}, new int[] {1}, "1 -> 1 -> null");
    }
}
