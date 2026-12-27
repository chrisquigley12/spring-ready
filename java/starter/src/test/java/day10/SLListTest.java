package day10;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;

/** The timeout stops a loop that never ends. */
@Timeout(value = 2, threadMode = Timeout.ThreadMode.SEPARATE_THREAD)
public class SLListTest {

    /** Reads a list using only its public methods. */
    private static String show(SLList list) {
        String text = "";
        for (int i = 0; i < list.size(); i += 1) {
            text += list.get(i) + " ";
        }
        return text.trim();
    }

    @Test
    public void aNewListIsEmpty() {
        SLList list = new SLList();
        assertThat(list.size()).isEqualTo(0);
        assertThat(list.indexOf(0)).isEqualTo(-1);
    }

    @Test
    public void addFirstPutsValuesInFront() {
        SLList list = new SLList();
        list.addFirst(3);
        list.addFirst(2);
        list.addFirst(1);
        assertThat(list.size()).isEqualTo(3);
        assertThat(show(list)).isEqualTo("1 2 3");
    }

    @Test
    public void indexOfFindsTheFirstMatch() {
        SLList list = new SLList();
        list.addFirst(8);
        list.addFirst(6);
        list.addFirst(8);
        list.addFirst(5);
        assertThat(list.indexOf(5)).isEqualTo(0);
        assertThat(list.indexOf(8)).isEqualTo(1);
        assertThat(list.indexOf(6)).isEqualTo(2);
        assertThat(list.indexOf(0)).isEqualTo(-1);
    }

    @Test
    public void addAllFromAddsInOrder() {
        SLList a = new SLList();
        a.addFirst(2);
        a.addFirst(1);
        SLList b = new SLList();
        b.addFirst(4);
        b.addFirst(3);
        a.addAllFrom(b);
        assertThat(show(a)).isEqualTo("1 2 3 4");
        assertThat(show(b)).isEqualTo("3 4");
    }

    @Test
    public void addAllFromHandlesEmptyLists() {
        SLList a = new SLList();
        SLList b = new SLList();
        a.addAllFrom(b);
        assertThat(a.size()).isEqualTo(0);
        b.addFirst(9);
        a.addAllFrom(b);
        assertThat(show(a)).isEqualTo("9");
        a.addAllFrom(new SLList());
        assertThat(show(a)).isEqualTo("9");
    }

    @Test
    public void addAllFromDoesNotShareNodes() {
        SLList a = new SLList();
        a.addFirst(1);
        SLList b = new SLList();
        b.addFirst(2);
        a.addAllFrom(b);
        SLList c = new SLList();
        c.addFirst(3);
        a.addAllFrom(c);
        assertThat(show(a)).isEqualTo("1 2 3");
        assertWithMessage("adding to a changed b, so they share a node").that(b.indexOf(3)).isEqualTo(-1);
    }

    @Test
    public void addAllFromWorksOnItself() {
        SLList a = new SLList();
        a.addFirst(2);
        a.addFirst(1);
        a.addAllFrom(a);
        assertThat(show(a)).isEqualTo("1 2 1 2");
    }

    @Test
    public void listsDoNotShareAnything() {
        SLList a = new SLList();
        SLList b = new SLList();
        a.addFirst(1);
        assertWithMessage("adding to one list changed another. Is a variable static by mistake?").that(b.size()).isEqualTo(0);
    }
}
