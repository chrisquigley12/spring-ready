package day09;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;

/** The timeout stops a loop that never ends. */
@Timeout(value = 2, threadMode = Timeout.ThreadMode.SEPARATE_THREAD)
public class IntListInPlaceTest {

    @Test
    public void truncateCutsTheList() {
        IntList list = IntList.of(1, 2, 3, 4);
        IntListInPlace.truncate(list, 2);
        assertThat(IntList.show(list)).isEqualTo("1 -> 2 -> null");
        IntListInPlace.truncate(list, 1);
        assertThat(IntList.show(list)).isEqualTo("1 -> null");
    }

    @Test
    public void truncateLeavesShortListsAlone() {
        IntList list = IntList.of(1, 2);
        IntListInPlace.truncate(list, 2);
        assertThat(IntList.show(list)).isEqualTo("1 -> 2 -> null");
        IntListInPlace.truncate(list, 5);
        assertThat(IntList.show(list)).isEqualTo("1 -> 2 -> null");
        IntListInPlace.truncate(null, 3);
    }

    @Test
    public void keepEveryOtherSkipsNodes() {
        IntList odd = IntList.of(1, 2, 3, 4, 5);
        IntListInPlace.keepEveryOther(odd);
        assertThat(IntList.show(odd)).isEqualTo("1 -> 3 -> 5 -> null");
        IntList even = IntList.of(1, 2, 3, 4);
        IntListInPlace.keepEveryOther(even);
        assertThat(IntList.show(even)).isEqualTo("1 -> 3 -> null");
    }

    @Test
    public void keepEveryOtherHandlesShortLists() {
        IntListInPlace.keepEveryOther(null);
        IntList one = IntList.of(1);
        IntListInPlace.keepEveryOther(one);
        assertThat(IntList.show(one)).isEqualTo("1 -> null");
    }

    @Test
    public void duplicateEachRepeatsValues() {
        IntList list = IntList.of(4, 7, 7);
        IntListInPlace.duplicateEach(list);
        assertThat(IntList.show(list)).isEqualTo("4 -> 4 -> 7 -> 7 -> 7 -> 7 -> null");
    }

    @Test
    public void duplicateEachHandlesShortLists() {
        IntListInPlace.duplicateEach(null);
        IntList one = IntList.of(4);
        IntListInPlace.duplicateEach(one);
        assertThat(IntList.show(one)).isEqualTo("4 -> 4 -> null");
    }

    @Test
    public void dropAllRemovesEveryMatch() {
        assertThat(IntList.show(IntListInPlace.dropAll(IntList.of(5, 5, 2, 5, 7, 5), 5))).isEqualTo("2 -> 7 -> null");
        assertThat(IntList.show(IntListInPlace.dropAll(IntList.of(1, 2), 9))).isEqualTo("1 -> 2 -> null");
    }

    @Test
    public void dropAllCanReturnNull() {
        assertThat(IntListInPlace.dropAll(IntList.of(5, 5), 5)).isNull();
        assertThat(IntListInPlace.dropAll(null, 5)).isNull();
    }

    @Test
    public void dropAllReusesTheNodes() {
        IntList list = IntList.of(2, 5, 7);
        IntList seven = list.rest.rest;
        IntList result = IntListInPlace.dropAll(list, 5);
        assertWithMessage("dropAll should return the original first node").that(result).isSameInstanceAs(list);
        assertWithMessage("dropAll should keep the original node for 7").that(result.rest).isSameInstanceAs(seven);
    }
}
