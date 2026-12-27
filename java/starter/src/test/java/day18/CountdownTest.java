package day18;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.util.Iterator;
import java.util.NoSuchElementException;
import org.junit.jupiter.api.Test;

public class CountdownTest {

    @Test
    public void forEachCountsDown() {
        assertThat(new Countdown(3)).containsExactly(3, 2, 1).inOrder();
        assertThat(new Countdown(1)).containsExactly(1);
    }

    @Test
    public void zeroGivesNothing() {
        assertThat(new Countdown(0)).isEmpty();
        assertThat(new Countdown(0).iterator().hasNext()).isFalse();
    }

    @Test
    public void negativeStartIsRejected() {
        assertThrows(IllegalArgumentException.class, () -> new Countdown(-1));
    }

    @Test
    public void hasNextCanBeCalledManyTimes() {
        Iterator<Integer> it = new Countdown(2).iterator();
        for (int i = 0; i < 5; i += 1) {
            assertWithMessage("hasNext must not move the iterator").that(it.hasNext()).isTrue();
        }
        assertThat(it.next()).isEqualTo(2);
        assertThat(it.next()).isEqualTo(1);
        assertThat(it.hasNext()).isFalse();
    }

    @Test
    public void nextWorksWithoutHasNextAndThrowsAtTheEnd() {
        Iterator<Integer> it = new Countdown(2).iterator();
        assertThat(it.next()).isEqualTo(2);
        assertThat(it.next()).isEqualTo(1);
        assertThrows(NoSuchElementException.class, it::next);
        assertThrows(NoSuchElementException.class, it::next);
    }

    @Test
    public void loopsAreIndependent() {
        Countdown c = new Countdown(3);
        Iterator<Integer> first = c.iterator();
        first.next();
        first.next();
        assertWithMessage("each call to iterator() starts again").that(c.iterator().next()).isEqualTo(3);
        assertThat(c).containsExactly(3, 2, 1).inOrder();
        assertThat(c).containsExactly(3, 2, 1).inOrder();
        assertThat(first.next()).isEqualTo(1);
    }

    @Test
    public void sumAddsThemUp() {
        Countdown c = new Countdown(4);
        assertThat(c.sum()).isEqualTo(10);
        assertThat(c.sum()).isEqualTo(10);
        assertThat(new Countdown(0).sum()).isEqualTo(0);
    }
}
