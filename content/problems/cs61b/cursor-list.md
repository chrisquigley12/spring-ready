---
id: cursor-list
title: A line of text with a cursor
area: cs61b
type: write
topic: doubly linked lists
pattern: circular list with a sentinel
difficulty: 3
minutes: 30
day: 11
runner: java
javaFile: day11/CursorList.java
javaTest: day11/CursorListTest.java
compareWith:
  id: sllist-remove
  because: a sentinel means there is always a node before the one you change
---
## Prompt

When you edit a line of text, all the action happens at the cursor. Finish `day11/CursorList.java`, which stores the line as a circular doubly linked list. The variable `left` always points to the node just left of the cursor. At the start of the line, that is the sentinel.

```text
type c, a, t      cat|
moveLeft          ca|t
type r            car|t
backspace         ca|t
```

Write the constructor, `type`, `moveLeft`, `moveRight` and `backspace`. The node class and two methods that print the line, forward and backward, are given.

## Starter

```java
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
```

## Hint 1

Draw the empty line. Where do the sentinel's two arrows go? Where does `left` point? Then draw the line after typing one character.

## Hint 2

`type` puts a node between `left` and `left.next`. Set four arrows, then move `left` onto the new node. `backspace` takes out the node `left` points to. Set two arrows, then move `left` back. Moving the cursor changes no arrows inside the list, only the variable. The cursor is at the end when the next node is the sentinel.

## Hint 3

```java
Node added = new Node();
added.item = c;
added.prev = left;
added.next = left.next;
// two arrows that lead to the new node, then the cursor
```

If text comes out right forward but wrong backward, one of your `prev` lines is missing.

## Solution

```java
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
        sentinel = new Node();
        sentinel.prev = sentinel;
        sentinel.next = sentinel;
        left = sentinel;
    }

    /** Puts c at the cursor. The cursor ends up just after c. */
    public void type(char c) {
        Node added = new Node();
        added.item = c;
        added.prev = left;
        added.next = left.next;
        left.next.prev = added;
        left.next = added;
        left = added;
    }

    /** Moves the cursor one character left. Returns false, and does nothing, if it is already at the start. */
    public boolean moveLeft() {
        if (left == sentinel) {
            return false;
        }
        left = left.prev;
        return true;
    }

    /** Moves the cursor one character right. Returns false, and does nothing, if it is already at the end. */
    public boolean moveRight() {
        if (left.next == sentinel) {
            return false;
        }
        left = left.next;
        return true;
    }

    /** Removes the character just left of the cursor. Returns false, and does nothing, if there isn't one. */
    public boolean backspace() {
        if (left == sentinel) {
            return false;
        }
        left.prev.next = left.next;
        left.next.prev = left.prev;
        left = left.prev;
        return true;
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
```

## Why it works

In an empty line, the sentinel points to itself both ways, so `left`, `left.next` and `left.prev` are always real nodes and no line can hit `null`. Every operation changes a fixed number of arrows, however long the line is. An array would have to shift every character after the cursor. `backspace` needs `prev` to find the node before the one it removes. That is what the second set of arrows is for.

Both this and `sllist-remove` avoid special cases because a sentinel means there is always a node before the one you change.
