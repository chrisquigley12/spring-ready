package day10;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;

/** The timeout stops a loop that never ends. */
@Timeout(value = 2, threadMode = Timeout.ThreadMode.SEPARATE_THREAD)
public class ShrinkingListTest {

    @Test
    public void removeOneRemovesOnlyTheFirstMatch() {
        ShrinkingList list = new ShrinkingList(5, 6, 5, 2);
        assertThat(list.removeOne(5)).isTrue();
        assertThat(list.asText()).isEqualTo("6 5 2");
        assertThat(list.size()).isEqualTo(3);
    }

    @Test
    public void removeOneWorksInTheMiddleAndAtTheEnd() {
        ShrinkingList list = new ShrinkingList(5, 6, 2);
        assertThat(list.removeOne(6)).isTrue();
        assertThat(list.asText()).isEqualTo("5 2");
        assertThat(list.removeOne(2)).isTrue();
        assertThat(list.asText()).isEqualTo("5");
        assertThat(list.removeOne(5)).isTrue();
        assertThat(list.asText()).isEqualTo("");
        assertThat(list.size()).isEqualTo(0);
    }

    @Test
    public void removeOneReturnsFalseWhenMissing() {
        ShrinkingList list = new ShrinkingList(5, 6);
        assertThat(list.removeOne(7)).isFalse();
        assertWithMessage("0 was never added. Did you check the sentinel's item?").that(list.removeOne(0)).isFalse();
        assertThat(list.asText()).isEqualTo("5 6");
        assertThat(list.size()).isEqualTo(2);
        assertThat(new ShrinkingList().removeOne(1)).isFalse();
    }

    @Test
    public void removeEveryRemovesAllMatches() {
        ShrinkingList list = new ShrinkingList(5, 6, 5, 2, 5);
        assertThat(list.removeEvery(5)).isEqualTo(3);
        assertThat(list.asText()).isEqualTo("6 2");
        assertThat(list.size()).isEqualTo(2);
    }

    @Test
    public void removeEveryHandlesNeighbors() {
        ShrinkingList list = new ShrinkingList(1, 5, 5, 5, 2);
        assertThat(list.removeEvery(5)).isEqualTo(3);
        assertThat(list.asText()).isEqualTo("1 2");
    }

    @Test
    public void removeEveryCanEmptyTheList() {
        ShrinkingList list = new ShrinkingList(5, 5);
        assertThat(list.removeEvery(5)).isEqualTo(2);
        assertThat(list.asText()).isEqualTo("");
        assertThat(list.size()).isEqualTo(0);
        assertThat(list.removeEvery(5)).isEqualTo(0);
    }
}
