---
id: java-generics
title: Classes that work for any type
area: cs61b
day: 11
minutes: 12
summary: "Put a type parameter on a class so the same code holds strings, numbers or anything else."
links: [61b-devjava-generics, 61b-textbook-ch07, 61b-lec07-slides-fa26]
---
## Recall

Answer from memory. The lessons to check are "Lists and maps" (Day 3) and "Hide the nodes" (Day 10).

1. Why is it `List<Integer>` and not `List<int>`?
2. What does the `static` on a nested node class mean?

## The problem

Your list holds `int` values. For a list of names you would need to copy the whole class and change `int` to `String`. A Python list has no such problem, because Python doesn't check types ahead of time.

A **generic** class has a blank where the type goes. The person who uses the class fills it in.

```java
public class Box<T> {
    private T item;

    public Box(T item) {
        this.item = item;
    }

    public T get() {
        return item;
    }

    public void set(T newItem) {
        item = newItem;
    }
}
```

```java
Box<String> word = new Box<>("tea");
Box<Integer> number = new Box<>(4);
IO.println(word.get().length()); // 3
IO.println(number.get() + 1); // 5
```

`<T>` after the class name declares the blank. Inside the class, `T` is used wherever a type would go. When someone writes `Box<String>`, read the class with every `T` replaced by `String`.

`T` is only a name. Java programmers mostly use single capital letters. The course's lecture code has used an animal's name to make the point.

## What you gain

The compiler remembers what is inside. `word.get()` is a `String`, so `.length()` is allowed. This is refused before the program ever runs:

```text
word.set(4);
// error: incompatible types: int cannot be converted to String
```

In Python the wrong type would go in quietly and cause trouble later, somewhere else.

## Three rules

- **On the left, name the type. On the right, `<>` is enough:** `Box<String> b = new Box<>("x");`
- **Object types only.** For `int`, write `Integer`. For `boolean`, write `Boolean`.
- **`T` can be anything**, so inside the class you can't use `+` or `<` on it. Compare with `.equals`, not `==`.

## Generic nodes

A generic list has a generic item in each node. The node class sits inside the list class. If it isn't `static`, it can use the list's `T`:

```java
public class Chain<T> {
    private class Node {
        T item;
        Node next;

        Node(T item, Node next) {
            this.item = item;
            this.next = next;
        }
    }

    private Node first;

    public void addFirst(T item) {
        first = new Node(item, first);
    }

    public T getFirst() {
        return first.item;
    }
}
```

```java
Chain<String> c = new Chain<>();
c.addFirst("b");
c.addFirst("a");
IO.println(c.getFirst()); // a
```

If you mark this node class `static`, `T` is no longer known inside it. The message is `non-static type variable T cannot be referenced from a static context`.

## Worked example

**Task:** write a class that remembers the last two things it was given, of any one type. `latest()` and `previous()` return them, or `null` if there aren't enough yet.

1. *Write it for one type first.* With `String`, I need two variables: `latest` and `previous`.
2. *What does `add` do?* The latest one becomes the previous one, and the new one becomes the latest. The order of the two lines matters.
3. *Now make the blank.* Put `<T>` after the class name and replace each `String` with `T`.

```java
public class LastTwo<T> {
    private T latest;
    private T previous;

    public void add(T item) {
        previous = latest;
        latest = item;
    }

    public T latest() {
        return latest;
    }

    public T previous() {
        return previous;
    }
}
```

```java
LastTwo<Integer> t = new LastTwo<>();
t.add(3);
IO.println(t.previous()); // null
t.add(8);
IO.println(t.latest() + " " + t.previous()); // 8 3
```

4. *Why no constructor?* Variables that hold objects start as `null`, which is what we want here.

## Your turn

A class can have two blanks: `public class Pair<A, B>`. If `p` is a `Pair<String, Integer>` and `swapped()` returns the two values the other way around, what type does it return? Write its first line.

## Common mistakes

- **Leaving out the type:** `Box b = new Box("tea");` compiles with a warning. `b.get()` is then just an `Object`, and `.length()` won't compile.
- **`<T>` on the constructor's name.** `public Box<T>(T item)` is a syntax error. The brackets go on the class line only.
- **`Box<int>`.** The message is `unexpected type`. Use `Box<Integer>`.
