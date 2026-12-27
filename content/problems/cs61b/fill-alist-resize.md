---
id: fill-alist-resize
title: Grow the array
area: cs61b
type: fill
topic: array lists
pattern: copy to a bigger array
difficulty: 1
minutes: 10
day: 12
runner: none
answers:
  - ["capacity"]
  - ["i < size", "size > i", "i <= size - 1", "i != size", "i < items.length", "i != items.length"]
  - ["items[i]", "this.items[i]"]
  - ["bigger"]
  - ["size == items.length", "items.length == size", "size >= items.length", "items.length <= size", "this.size == items.length", "this.size == this.items.length", "size == this.items.length"]
  - ["size * 2", "2 * size", "items.length * 2", "2 * items.length", "size + size", "this.size * 2", "2 * this.size"]
  - ["size", "this.size"]
---
## Prompt

This list can hold any type. It starts with 2 boxes. Fill in the blanks so that `addLast` never runs out of room and the array doubles when it is full.

## Starter

```java
public class GrowingList<Item> {
    private Item[] items = (Item[]) new Object[2];
    private int size = 0;

    private void resize(int capacity) {
        Item[] bigger = (Item[]) new Object[__1__];
        for (int i = 0; __2__; i += 1) {
            bigger[i] = __3__;
        }
        items = __4__;
    }

    public void addLast(Item x) {
        if (__5__) {
            resize(__6__);
        }
        items[__7__] = x;
        size += 1;
    }
}
```

## Hint 1

When `addLast` is called and there is no free box, what is true about `size` and the length of the array?

## Hint 2

`resize` has three steps: make an array of the size it was asked for, copy the real items to the same positions, and point `items` at the new array. The test in `addLast` has to come before the store.

## Hint 3

```java
Item[] bigger = (Item[]) new Object[capacity];
```

The next free box is always at the index equal to the number of items already stored.

## Solution

```java
public class GrowingList<Item> {
    private Item[] items = (Item[]) new Object[2];
    private int size = 0;

    private void resize(int capacity) {
        Item[] bigger = (Item[]) new Object[capacity];
        for (int i = 0; i < size; i += 1) {
            bigger[i] = items[i];
        }
        items = bigger;
    }

    public void addLast(Item x) {
        if (size == items.length) {
            resize(size * 2);
        }
        items[size] = x;
        size += 1;
    }
}
```

## Why it works

`items` is a variable that holds an arrow. The class only ever says `items`, so moving that one arrow swaps the whole array and no other method notices. If you forget `items = bigger`, all the copying happens and is thrown away when `resize` returns.

`resize` takes a capacity rather than doubling inside, so the same method can shrink the array too.
