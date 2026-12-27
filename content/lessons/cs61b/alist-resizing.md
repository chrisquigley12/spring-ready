---
id: alist-resizing
title: Lists backed by an array
area: cs61b
day: 12
minutes: 20
summary: "Build a list on top of a fixed-size array, and see why it must double when it runs out of room."
links: [61b-textbook-ch07, 61b-textbook-ch08, 61b-lec08-slides-fa26]
---
## Recall

Answer from memory. The lessons to check are "Arrays" (Day 3) and "Sentinel nodes" (Day 10).

1. Can a Java array grow after you create it?
2. In a singly linked list, how many links do you follow to reach the item at index 500?
3. What does a new `int[4]` hold? What does a new `String[4]` hold?

## An array and a size

A Python list feels like it can hold any number of items. Underneath, it is a fixed-size array plus a count. The course builds the same thing and calls it an **AList**.

The array is usually longer than the list. The spare boxes at the end are room to grow, and `size` says where the real items stop.

```java
class IntAList {
    int[] items = new int[4];
    int size = 0;

    void addLast(int x) {
        items[size] = x;
        size += 1;
    }

    int get(int i) {
        return items[i];
    }
}
```

Two facts do most of the work. A fact like this, true before and after every method call, is called an **invariant**.

- The next item goes in `items[size]`.
- The last item is in `items[size - 1]`.

`get(i)` goes straight to box `i`, so it takes the same time for index 5 and index 5,000,000. A linked list has to walk there.

## Growing means copying

When `size == items.length` there is no box left. Arrays can't grow, so you make a bigger one, copy everything, and point `items` at the new one.

```java
void resize(int capacity) {
    int[] bigger = new int[capacity];
    for (int i = 0; i < size; i += 1) {
        bigger[i] = items[i];
    }
    items = bigger;
}
```

The last line changes one arrow. Nothing else in the class needs to know.

## Double it, don't add one

Suppose you grow by one box each time. Adding item number 1,000 copies 999 items, then item 1,001 copies 1,000, and so on. This counts the copies both ways:

```java
void main() {
    IO.println(copies(100_000, false)); // 4999950000
    IO.println(copies(100_000, true)); // 131071
}

long copies(int adds, boolean doubling) {
    long total = 0;
    int capacity = 1;
    for (int size = 0; size < adds; size += 1) {
        if (size == capacity) {
            total += size;
            if (doubling) {
                capacity = capacity * 2;
            } else {
                capacity = capacity + 1;
            }
        }
    }
    return total;
}
```

About 5 billion copies against 131 thousand. With doubling, most calls to `addLast` copy nothing, and the rare expensive one buys a lot of free room. Day 21 returns to this with a name for it: amortized cost.

## Generic arrays need a cast

Java won't let you write `new Item[8]` when `Item` is a type parameter. The workaround is to make an array of `Object` and cast it. The compiler prints an "unchecked cast" warning, which is expected here.

```java
class AList<Item> {
    Item[] items = (Item[]) new Object[8];
    int size = 0;
}
```

## Worked example

**Task:** write `removeLast`, which removes the last item and returns it. Return `null` if the list is empty.

1. *Where is the last item?* At `items[size - 1]`. If `size` is 0 that index is -1, so check for empty first.
2. *What has to be saved?* The item, before you change anything.
3. *What has to change?* `size` goes down by one. That alone makes the list shorter.
4. *What about the old box?* It still points at the removed object, so Java can't free that memory. Set it to `null`.

```java
public Item removeLast() {
    if (size == 0) {
        return null;
    }
    Item last = items[size - 1];
    items[size - 1] = null;
    size -= 1;
    return last;
}
```

5. *Check with one item.* `size` is 1, so `last` is `items[0]`, and `size` becomes 0. Correct.

## Your turn

On paper, write the `if` that belongs at the top of `addLast` so that it never runs past the end of the array. Then draw `items` and `size` after five adds to a list that starts with 2 boxes.

```text
void addLast(Item x) {
    if (______) {
        resize(______);
    }
    items[size] = x;
    size += 1;
}
```

## Common mistakes

- **Using `items.length` as the size.** You print or search the spare boxes and see `null` or `0` values that nobody added.
- **Resizing after storing.** The store happens first and throws `ArrayIndexOutOfBoundsException` on the add that needed the room.
- **Copying up to `capacity`.** The loop reads past the end of the old array and throws the same exception.
- **Growing by a fixed amount.** The tests pass, but adding 100,000 items takes seconds rather than an instant.
