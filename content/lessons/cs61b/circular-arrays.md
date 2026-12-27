---
id: circular-arrays
title: Circular arrays
area: cs61b
day: 13
minutes: 18
summary: "Treat the end of an array as if it joins the beginning, so removing from the front needs no shifting."
links: [61b-lec08-slides-fa26, 61b-textbook-ch08]
---
## Recall

Answer from memory. The lesson to check is "Lists backed by an array" (Day 12).

1. In an AList, which index does the next `addLast` write to?
2. How many items move when you remove item 0 from an AList with 1,000 items?
3. In Python, what is `7 % 5`? What is `-1 % 5`?

## The problem with the front

Removing the front of an AList shifts every other item left. If you do it often, the list spends its time moving items that didn't change.

The fix is to leave the items alone and move the idea of "the front". Keep a second number, `start`, that says which box holds the first item. Removing the front is then `start += 1`.

That creates a new problem. After enough adds and removes, the items drift to the right end, with free boxes on the left. So let the list wrap: after the last box comes box 0 again. An array used this way is a **circular array**.

## One line of arithmetic

Item `i` of the list is `i` boxes after `start`, wrapping if needed. The remainder operator does the wrapping.

```java
int boxOf(int i, int start, int length) {
    return (start + i) % length;
}
```

With 5 boxes and `start` at 3:

```java
void main() {
    for (int i = 0; i < 4; i += 1) {
        IO.println("item " + i + " is in box " + boxOf(i, 3, 5));
    }
}
```

```text
item 0 is in box 3
item 1 is in box 4
item 2 is in box 0
item 3 is in box 1
```

There are now two numbering systems. The **list index** is what a user of your class says. The **box** is where the item sits. Convert between them in one small method and nowhere else.

## Going left: Java's % is not Python's

In Python, `-1 % 5` is 4. In Java it is -1, because Java's remainder keeps the sign of the left number. Add the length first, or use `Math.floorMod`, which behaves like Python's `%`.

```java
IO.println(-1 % 5); // -1
IO.println((-1 + 5) % 5); // 4
IO.println(Math.floorMod(-1, 5)); // 4
```

## Worked example

**Task:** a waiting line that holds at most 4 names. `join` adds at the back. `serve` removes and returns the front, or `null` if nobody is waiting. Nothing may shift.

1. *What do I store?* The array, `start`, and `size`.
2. *Where does `join` write?* The next free box is `size` places after `start`: box `(start + size) % 4`.
3. *What does `serve` change?* It saves the front item, clears the box, moves `start` one box on with wrapping, and lowers `size`.

```java
class Line {
    String[] names = new String[4];
    int start = 0;
    int size = 0;

    int boxOf(int i) {
        return (start + i) % names.length;
    }

    /** Assumes the line is not full. */
    void join(String name) {
        names[boxOf(size)] = name;
        size += 1;
    }

    String serve() {
        if (size == 0) {
            return null;
        }
        String front = names[start];
        names[start] = null;
        start = boxOf(1);
        size -= 1;
        return front;
    }
}
```

4. *Check the wrap.* Four people join, two are served, one more joins. `start` is 2 and `size` was 2, so the new name goes in box `(2 + 2) % 4`, which is 0. That box was cleared earlier.

The lecture version of this idea uses two variables called `nextFirst` and `nextLast` in place of `start`. It is the same picture with different bookkeeping.

## Your turn

A `Line` has `start` at 3 and `size` at 3. Write down the box of each of the three people, and the box the next `join` would use. Then answer: when the line is full, `boxOf(size)` equals `start`. Why?

## Common mistakes

- **Using the list index as the box.** `names[i]` works until the first `serve`, then returns the wrong person or `null`.
- **`start - 1` with no wrap.** When `start` is 0 you get `ArrayIndexOutOfBoundsException: Index -1 out of bounds`.
- **Wrapping with `size` instead of the array length.** The arithmetic lands on boxes that belong to other items.
