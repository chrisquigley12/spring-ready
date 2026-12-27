package check3;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;
import static java.time.Duration.ofSeconds;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;

import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;
import org.junit.jupiter.api.Test;

public class ExpandingIteratorTest {

    private static List<String> drain(ExpandingIterator it) {
        List<String> result = new ArrayList<>();
        while (it.hasNext()) {
            result.add(it.next());
            assertWithMessage("the iterator never ends").that(result.size()).isLessThan(1000);
        }
        return result;
    }

    @Test
    public void theExample() {
        ExpandingIterator it = new ExpandingIterator(new int[] {2, 0, 1}, new String[] {"la", "do", "mi"});
        assertThat(drain(it)).containsExactly("la", "la", "mi").inOrder();
    }

    @Test
    public void zerosAtTheStartTheEndAndInARow() {
        ExpandingIterator it = new ExpandingIterator(
                new int[] {0, 0, 1, 0, 0, 2, 0}, new String[] {"a", "b", "c", "d", "e", "f", "g"});
        assertThat(drain(it)).containsExactly("c", "f", "f").inOrder();
    }

    @Test
    public void nothingToGive() {
        assertThat(new ExpandingIterator(new int[] {}, new String[] {}).hasNext()).isFalse();
        ExpandingIterator zeros = new ExpandingIterator(new int[] {0, 0}, new String[] {"a", "b"});
        assertThat(zeros.hasNext()).isFalse();
        assertThrows(NoSuchElementException.class, zeros::next);
    }

    @Test
    public void hasNextDoesNotMove() {
        ExpandingIterator it = new ExpandingIterator(new int[] {1, 1}, new String[] {"a", "b"});
        it.hasNext();
        it.hasNext();
        it.hasNext();
        assertThat(it.next()).isEqualTo("a");
        assertThat(it.next()).isEqualTo("b");
        assertThat(it.hasNext()).isFalse();
        assertThrows(NoSuchElementException.class, it::next);
    }

    @Test
    public void theArraysAreNotChanged() {
        int[] counts = {2, 1};
        String[] words = {"a", "b"};
        drain(new ExpandingIterator(counts, words));
        assertThat(counts).isEqualTo(new int[] {2, 1});
        assertThat(words).isEqualTo(new String[] {"a", "b"});
        assertWithMessage("a second iterator over the same arrays")
                .that(drain(new ExpandingIterator(counts, words))).containsExactly("a", "a", "b").inOrder();
    }

    @Test
    public void hugeCountsAreNotCopied() {
        ExpandingIterator it = assertTimeoutPreemptively(ofSeconds(2),
                () -> new ExpandingIterator(new int[] {2_000_000_000}, new String[] {"zzz"}),
                "Don't build a list of every copy.");
        for (int i = 0; i < 10; i += 1) {
            assertThat(it.next()).isEqualTo("zzz");
        }
        assertThat(it.hasNext()).isTrue();
    }
}
