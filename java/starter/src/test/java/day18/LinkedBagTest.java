package day18;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.util.Iterator;
import java.util.NoSuchElementException;
import org.junit.jupiter.api.Test;

public class LinkedBagTest {

    private static LinkedBag<String> bagOf(String... items) {
        LinkedBag<String> bag = new LinkedBag<>();
        for (String s : items) {
            bag.addLast(s);
        }
        return bag;
    }

    @Test
    public void forEachVisitsEveryItemInOrder() {
        assertThat(bagOf("a", "b", "c")).containsExactly("a", "b", "c").inOrder();
        assertThat(bagOf("a")).containsExactly("a");
        assertThat(bagOf()).isEmpty();
    }

    @Test
    public void nullItemsDoNotEndTheLoop() {
        assertWithMessage("a null item is not the end of the list")
                .that(bagOf("a", null, "c", null)).containsExactly("a", null, "c", null).inOrder();
    }

    @Test
    public void hasNextDoesNotMove() {
        Iterator<String> it = bagOf("a", "b").iterator();
        it.hasNext();
        it.hasNext();
        assertThat(it.next()).isEqualTo("a");
        it.hasNext();
        assertThat(it.next()).isEqualTo("b");
        assertThat(it.hasNext()).isFalse();
    }

    @Test
    public void nextPastTheEndThrows() {
        assertThrows(NoSuchElementException.class, () -> bagOf().iterator().next());
        Iterator<String> it = bagOf("a").iterator();
        it.next();
        assertThrows(NoSuchElementException.class, it::next);
    }

    @Test
    public void eachIteratorKeepsItsOwnPlace() {
        LinkedBag<String> bag = bagOf("a", "b");
        String pairs = "";
        for (String x : bag) {
            for (String y : bag) {
                pairs += x + y + " ";
            }
        }
        assertThat(pairs).isEqualTo("aa ab ba bb ");
    }

    @Test
    public void joinPutsSeparatorsBetweenItems() {
        LinkedBag<Integer> numbers = new LinkedBag<>();
        numbers.addLast(3);
        numbers.addLast(8);
        numbers.addLast(5);
        assertThat(numbers.join("-")).isEqualTo("3-8-5");
        assertThat(bagOf().join("-")).isEqualTo("");
        assertThat(bagOf("x").join(", ")).isEqualTo("x");
        assertWithMessage("an empty first item still gets a separator").that(bagOf("", "x").join(",")).isEqualTo(",x");
        assertThat(bagOf("a", null).join(" ")).isEqualTo("a null");
    }

    @Test
    public void sameItemsComparesInOrder() {
        assertThat(bagOf("a", "b").sameItems(bagOf(new String("a"), "b"))).isTrue();
        assertThat(bagOf("a", "b").sameItems(bagOf("b", "a"))).isFalse();
        assertThat(bagOf().sameItems(bagOf())).isTrue();
        assertThat(bagOf("a", null).sameItems(bagOf("a", null))).isTrue();
        assertThat(bagOf(null, "a").sameItems(bagOf("b", "a"))).isFalse();
    }

    @Test
    public void sameItemsNoticesDifferentLengths() {
        assertThat(bagOf("a").sameItems(bagOf("a", "b"))).isFalse();
        assertThat(bagOf("a", "b").sameItems(bagOf("a"))).isFalse();
        assertThat(bagOf().sameItems(bagOf("a"))).isFalse();
        assertThat(bagOf("a").sameItems(bagOf())).isFalse();
    }
}
