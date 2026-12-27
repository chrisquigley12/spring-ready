package day19;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;
import static java.time.Duration.ofSeconds;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Iterator;
import java.util.List;
import java.util.NoSuchElementException;
import org.junit.jupiter.api.Test;

public class FilteringIteratorTest {

    private static class Even implements FilteringIterator.Rule<Integer> {
        @Override
        public boolean accepts(Integer x) {
            return x % 2 == 0;
        }
    }

    private static class Short implements FilteringIterator.Rule<String> {
        @Override
        public boolean accepts(String s) {
            return s == null || s.length() < 3;
        }
    }

    private static FilteringIterator<Integer> evens(Integer... items) {
        return new FilteringIterator<>(List.of(items).iterator(), new Even());
    }

    private static <T> List<T> drain(Iterator<T> it) {
        List<T> result = new ArrayList<>();
        while (it.hasNext()) {
            result.add(it.next());
            assertWithMessage("the iterator never ends").that(result.size()).isLessThan(1000);
        }
        return result;
    }

    private static <T> int count(Iterator<T> source, FilteringIterator.Rule<T> rule) {
        return assertTimeoutPreemptively(ofSeconds(2), () -> FilteringIterator.count(source, rule),
                "count never finished. Does hasNext() become false at the end?");
    }

    @Test
    public void keepsAcceptedItemsInOrder() {
        assertThat(drain(evens(1, 2, 3, 4, 6, 7, 8))).containsExactly(2, 4, 6, 8).inOrder();
        assertThat(drain(evens(2, 4))).containsExactly(2, 4).inOrder();
    }

    @Test
    public void skipsRejectedItemsAtBothEnds() {
        assertThat(drain(evens(1, 3, 5, 2, 9, 9, 9))).containsExactly(2);
    }

    @Test
    public void nothingAccepted() {
        assertThat(evens(1, 3, 5).hasNext()).isFalse();
        assertThat(evens().hasNext()).isFalse();
        assertThrows(NoSuchElementException.class, () -> evens(1, 3).next());
        assertThrows(NoSuchElementException.class, () -> evens().next());
    }

    @Test
    public void hasNextCanBeCalledManyTimes() {
        FilteringIterator<Integer> it = evens(1, 2, 3, 4);
        for (int i = 0; i < 5; i += 1) {
            assertThat(it.hasNext()).isTrue();
        }
        assertWithMessage("calling hasNext must not lose items").that(it.next()).isEqualTo(2);
        it.hasNext();
        it.hasNext();
        assertThat(it.next()).isEqualTo(4);
        assertThat(it.hasNext()).isFalse();
        assertThat(it.hasNext()).isFalse();
    }

    @Test
    public void nextWorksWithoutHasNext() {
        FilteringIterator<Integer> it = evens(1, 2, 3, 4, 5);
        assertThat(it.next()).isEqualTo(2);
        assertThat(it.next()).isEqualTo(4);
        assertThrows(NoSuchElementException.class, it::next);
        assertThrows(NoSuchElementException.class, it::next);
    }

    @Test
    public void nullCanBeARealItem() {
        List<String> words = Arrays.asList("hi", null, "hello", null, "yo");
        assertWithMessage("an accepted null is an item, not the end")
                .that(drain(new FilteringIterator<>(words.iterator(), new Short())))
                .containsExactly("hi", null, null, "yo").inOrder();
    }

    @Test
    public void countCountsAcceptedItems() {
        assertThat(count(List.of(1, 2, 3, 4).iterator(), new Even())).isEqualTo(2);
        assertThat(count(List.of(1, 3).iterator(), new Even())).isEqualTo(0);
        assertThat(count(Arrays.asList("a", null).iterator(), new Short())).isEqualTo(2);
    }
}
