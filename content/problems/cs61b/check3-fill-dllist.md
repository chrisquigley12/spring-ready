---
id: check3-fill-dllist
title: "Checkpoint 3: absorb another list"
area: cs61b
type: fill
topic: doubly linked lists
pattern: relink around a sentinel
difficulty: 3
minutes: 10
day: 23
runner: none
answers:
  - ["other.sentinel.prev", "(other.sentinel.prev)"]
  - ["first", "other.sentinel.next"]
  - ["sentinel.prev", "this.sentinel.prev"]
  - ["sentinel", "this.sentinel"]
  - ["last"]
  - ["other.sentinel"]
compareWith:
  id: check2-fill-sentinel
  because: "existing nodes move by changing arrows around a sentinel"
---
## Prompt

`Chain<T>` is a circular doubly linked list with a sentinel. `absorb` moves **all** nodes of `other` to the end of this list in constant time and leaves `other` empty. No nodes are created. Assume `other` is a different list. Lines run in the order shown. Fill in the blanks.

## Starter

```java
public class Chain<T> {
    private class Node {
        T item;
        Node prev;
        Node next;
    }

    private Node sentinel = new Node();
    private int size = 0;

    public Chain() {
        sentinel.prev = sentinel;
        sentinel.next = sentinel;
    }

    public void absorb(Chain<T> other) {
        if (other.size == 0) {
            return;
        }
        Node first = other.sentinel.next;
        Node last = __1__;

        sentinel.prev.next = __2__;
        first.prev = __3__;
        last.next = __4__;
        sentinel.prev = __5__;
        size += other.size;

        other.sentinel.next = __6__;
        other.sentinel.prev = other.sentinel;
        other.size = 0;
    }

    public void addLast(T x) {
        Node added = new Node();
        added.item = x;
        added.prev = sentinel.prev;
        added.next = sentinel;
        sentinel.prev.next = added;
        sentinel.prev = added;
        size += 1;
    }
}
```

## Hint 1

Draw both lists with two items each. Which arrows cross from one list to the other when you are done?

## Hint 2

There are two joints. At the first, this list's old last node meets `first`. At the second, `last` meets this list's sentinel. Each joint needs two arrows. Until you change it, `sentinel.prev` is still the old last node.

## Hint 3

```java
last.next = sentinel;
```

An empty circular list has a sentinel that points where?

## Solution

```java
public class Chain<T> {
    private class Node {
        T item;
        Node prev;
        Node next;
    }

    private Node sentinel = new Node();
    private int size = 0;

    public Chain() {
        sentinel.prev = sentinel;
        sentinel.next = sentinel;
    }

    public void absorb(Chain<T> other) {
        if (other.size == 0) {
            return;
        }
        Node first = other.sentinel.next;
        Node last = other.sentinel.prev;

        sentinel.prev.next = first;
        first.prev = sentinel.prev;
        last.next = sentinel;
        sentinel.prev = last;
        size += other.size;

        other.sentinel.next = other.sentinel;
        other.sentinel.prev = other.sentinel;
        other.size = 0;
    }

    public void addLast(T x) {
        Node added = new Node();
        added.item = x;
        added.prev = sentinel.prev;
        added.next = sentinel;
        sentinel.prev.next = added;
        sentinel.prev = added;
        size += 1;
    }
}
```

## Why it works

It takes six arrows, however long the lists are, because each list already knows its own two ends. If this list is empty, `sentinel.prev` is the sentinel, and the first joint sets `sentinel.next`, which is right.

`sentinel.prev = last` has to come after the two lines that still need the old last node.

Compare with "Checkpoint 2: move to the front". Both are relinking problems because existing nodes move by changing arrows around a sentinel. One node moves there, and a whole chain here.
