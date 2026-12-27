package day11;

import static com.google.common.truth.Truth.assertThat;
import static com.google.common.truth.Truth.assertWithMessage;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;

/** The timeout stops a loop that never ends. */
@Timeout(value = 2, threadMode = Timeout.ThreadMode.SEPARATE_THREAD)
public class CursorListTest {

    private static CursorList lineOf(String s) {
        CursorList line = new CursorList();
        for (int i = 0; i < s.length(); i += 1) {
            line.type(s.charAt(i));
        }
        return line;
    }

    /** Checks the line in both directions, so a wrong prev link can't hide. */
    private static void assertLine(CursorList line, String expected) {
        assertWithMessage("following next").that(line.text()).isEqualTo(expected);
        String backward = new StringBuilder(expected).reverse().toString();
        assertWithMessage("following prev").that(line.textBackward()).isEqualTo(backward);
    }

    @Test
    public void aNewLineIsEmpty() {
        assertLine(new CursorList(), "");
    }

    @Test
    public void typingAddsAtTheEnd() {
        assertLine(lineOf("a"), "a");
        assertLine(lineOf("cat"), "cat");
    }

    @Test
    public void typingAfterMovingLeftInserts() {
        CursorList line = lineOf("ct");
        assertThat(line.moveLeft()).isTrue();
        line.type('a');
        assertLine(line, "cat");
        line.type('r');
        assertLine(line, "cart");
    }

    @Test
    public void typingAtTheStart() {
        CursorList line = lineOf("at");
        line.moveLeft();
        line.moveLeft();
        line.type('c');
        assertLine(line, "cat");
    }

    @Test
    public void movingStopsAtBothEnds() {
        CursorList line = lineOf("ab");
        assertWithMessage("moveRight at the end").that(line.moveRight()).isFalse();
        assertThat(line.moveLeft()).isTrue();
        assertThat(line.moveLeft()).isTrue();
        assertWithMessage("moveLeft at the start").that(line.moveLeft()).isFalse();
        assertThat(line.moveRight()).isTrue();
        line.type('x');
        assertLine(line, "axb");
    }

    @Test
    public void movingInAnEmptyLineDoesNothing() {
        CursorList line = new CursorList();
        assertThat(line.moveLeft()).isFalse();
        assertThat(line.moveRight()).isFalse();
        assertLine(line, "");
    }

    @Test
    public void backspaceRemovesBeforeTheCursor() {
        CursorList line = lineOf("cart");
        line.moveLeft();
        assertThat(line.backspace()).isTrue();
        assertLine(line, "cat");
        line.type('l');
        line.type('f');
        assertLine(line, "calft");
    }

    @Test
    public void backspaceAtTheStartDoesNothing() {
        CursorList line = lineOf("a");
        line.moveLeft();
        assertThat(line.backspace()).isFalse();
        assertLine(line, "a");
    }

    @Test
    public void backspaceCanEmptyTheLine() {
        CursorList line = lineOf("ab");
        assertThat(line.backspace()).isTrue();
        assertThat(line.backspace()).isTrue();
        assertThat(line.backspace()).isFalse();
        assertLine(line, "");
        line.type('z');
        assertLine(line, "z");
    }
}
