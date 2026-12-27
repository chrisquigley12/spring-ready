package day11;

/**
 * Day 11: one line of text with a cursor, stored as a circular doubly linked list with a sentinel.
 * The cursor sits between two characters, or at either end of the line.
 */
public class CursorList {

    private static class Node {
        char item;
        Node prev;
        Node next;
    }

    /** sentinel.next is the first character and sentinel.prev is the last. In an empty line both are the sentinel. */
    private Node sentinel;

    /** The node just left of the cursor. It is the sentinel when the cursor is at the start. */
    private Node left;

    /** Creates an empty line. */
    public CursorList() {
        throw new UnsupportedOperationException("TODO: CursorList constructor");
    }

    /** Puts c at the cursor. The cursor ends up just after c. */
    public void type(char c) {
        throw new UnsupportedOperationException("TODO: type");
    }

    /** Moves the cursor one character left. Returns false, and does nothing, if it is already at the start. */
    public boolean moveLeft() {
        throw new UnsupportedOperationException("TODO: moveLeft");
    }

    /** Moves the cursor one character right. Returns false, and does nothing, if it is already at the end. */
    public boolean moveRight() {
        throw new UnsupportedOperationException("TODO: moveRight");
    }

    /** Removes the character just left of the cursor. Returns false, and does nothing, if there isn't one. */
    public boolean backspace() {
        throw new UnsupportedOperationException("TODO: backspace");
    }

    /** Returns the line from first to last, following next. Given, so you can see your list. */
    public String text() {
        String result = "";
        for (Node p = sentinel.next; p != sentinel; p = p.next) {
            result += p.item;
            checkLength(result);
        }
        return result;
    }

    /** Returns the line from last to first, following prev. Given: it shows mistakes in the prev links. */
    public String textBackward() {
        String result = "";
        for (Node p = sentinel.prev; p != sentinel; p = p.prev) {
            result += p.item;
            checkLength(result);
        }
        return result;
    }

    /** Stops a line whose links never lead back to the sentinel. */
    private static void checkLength(String s) {
        if (s.length() > 1000) {
            throw new IllegalStateException("The links never lead back to the sentinel");
        }
    }
}
