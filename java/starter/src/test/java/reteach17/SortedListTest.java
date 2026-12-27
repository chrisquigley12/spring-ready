package reteach17;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import org.junit.jupiter.api.Test;

public class SortedListTest {

    @Test
    public void addAfterLinksOneNode() {
        SortedList list = new SortedList();
        list.addAfter(list.sentinel, 8);
        list.addAfter(list.sentinel, 3);
        list.addAfter(list.sentinel.next, 5);
        assertThat(list.asText()).isEqualTo("3 5 8");
        assertThat(list.size()).isEqualTo(3);
    }

    @Test
    public void lastBelowStopsBeforeThePlace() {
        SortedList list = new SortedList();
        assertWithMessage("empty list").that(list.lastBelow(5)).isSameInstanceAs(list.sentinel);
        list.sentinel.next = new SortedList.Node(3, new SortedList.Node(8, new SortedList.Node(10, null)));
        assertThat(list.lastBelow(1)).isSameInstanceAs(list.sentinel);
        assertWithMessage("3 is not less than 3").that(list.lastBelow(3)).isSameInstanceAs(list.sentinel);
        assertThat(list.lastBelow(9).item).isEqualTo(8);
        assertThat(list.lastBelow(99).item).isEqualTo(10);
    }

    @Test
    public void addKeepsTheListSorted() {
        SortedList list = new SortedList();
        list.add(8);
        assertThat(list.asText()).isEqualTo("8");
        list.add(3);
        list.add(10);
        list.add(9);
        list.add(8);
        list.add(-4);
        assertThat(list.asText()).isEqualTo("-4 3 8 8 9 10");
        assertThat(list.size()).isEqualTo(6);
    }
}
