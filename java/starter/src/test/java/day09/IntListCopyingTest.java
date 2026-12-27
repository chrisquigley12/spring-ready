package day09;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;

/** The timeout stops a loop that never ends. */
@Timeout(value = 2, threadMode = Timeout.ThreadMode.SEPARATE_THREAD)
public class IntListCopyingTest {

    @Test
    public void copyHasTheSameValues() {
        assertThat(IntList.show(IntListCopying.copy(IntList.of(3, 1, 4)))).isEqualTo("3 -> 1 -> 4 -> null");
        assertThat(IntListCopying.copy(null)).isNull();
    }

    @Test
    public void copySharesNoNodes() {
        IntList list = IntList.of(3, 1, 4);
        IntList result = IntListCopying.copy(list);
        IntList p = list;
        IntList q = result;
        while (p != null && q != null) {
            assertWithMessage("the node holding " + p.first + " was reused").that(q).isNotSameInstanceAs(p);
            p = p.rest;
            q = q.rest;
        }
    }

    @Test
    public void takeFirstStopsAfterN() {
        IntList list = IntList.of(3, 1, 4, 1);
        assertThat(IntList.show(IntListCopying.takeFirst(list, 2))).isEqualTo("3 -> 1 -> null");
        assertThat(IntList.show(IntListCopying.takeFirst(list, 4))).isEqualTo("3 -> 1 -> 4 -> 1 -> null");
        assertThat(IntListCopying.takeFirst(list, 0)).isNull();
        assertThat(IntList.show(list)).isEqualTo("3 -> 1 -> 4 -> 1 -> null");
    }

    @Test
    public void takeFirstHandlesShortLists() {
        assertThat(IntList.show(IntListCopying.takeFirst(IntList.of(3), 5))).isEqualTo("3 -> null");
        assertThat(IntListCopying.takeFirst(null, 2)).isNull();
    }

    @Test
    public void withoutLeavesOutEveryMatch() {
        IntList list = IntList.of(5, 2, 5, 5, 7);
        assertThat(IntList.show(IntListCopying.without(list, 5))).isEqualTo("2 -> 7 -> null");
        assertThat(IntList.show(list)).isEqualTo("5 -> 2 -> 5 -> 5 -> 7 -> null");
    }

    @Test
    public void withoutHandlesTheEdges() {
        assertThat(IntListCopying.without(IntList.of(5, 5), 5)).isNull();
        assertThat(IntListCopying.without(null, 5)).isNull();
        IntList list = IntList.of(1, 2);
        assertWithMessage("without must return a new list even when nothing is left out")
                .that(IntListCopying.without(list, 9)).isNotSameInstanceAs(list);
    }

    @Test
    public void addListsAddsMatchingPositions() {
        IntList a = IntList.of(1, 2, 3);
        IntList b = IntList.of(10, 20);
        assertThat(IntList.show(IntListCopying.addLists(a, b))).isEqualTo("11 -> 22 -> 3 -> null");
        assertThat(IntList.show(IntListCopying.addLists(b, a))).isEqualTo("11 -> 22 -> 3 -> null");
        assertThat(IntList.show(a)).isEqualTo("1 -> 2 -> 3 -> null");
        assertThat(IntList.show(b)).isEqualTo("10 -> 20 -> null");
    }

    @Test
    public void addListsHandlesEmptyLists() {
        assertThat(IntListCopying.addLists(null, null)).isNull();
        assertThat(IntList.show(IntListCopying.addLists(null, IntList.of(4)))).isEqualTo("4 -> null");
    }

    @Test
    public void addListsCopiesTheLongerTail() {
        IntList a = IntList.of(1, 2, 3);
        IntList result = IntListCopying.addLists(a, IntList.of(10));
        a.rest.rest.first = 99;
        assertWithMessage("changing the original changed the answer, so they share a node")
                .that(IntList.show(result)).isEqualTo("11 -> 2 -> 3 -> null");
        IntList b = IntList.of(1, 2, 3);
        IntList other = IntListCopying.addLists(IntList.of(10), b);
        b.rest.rest.first = 99;
        assertWithMessage("changing the second list changed the answer, so they share a node")
                .that(IntList.show(other)).isEqualTo("11 -> 2 -> 3 -> null");
    }
}
