---
id: interfaces
title: Interfaces
area: cs61b
day: 14
minutes: 18
summary: "Say what a type can do without saying how, so one method works for many classes."
links: [61b-textbook-ch09, 61b-lec09-slides-fa26, 61b-devjava-interfaces]
---
## Recall

Answer from memory. The lessons to check are "Lists backed by an array" (Day 12) and "Singly linked lists" (Day 10).

1. Name three methods that both an AList and an SLList would have.
2. What is a method's signature?
3. In Python, what makes `len(x)` work on both a list and a string?

## The problem

Python doesn't check types, so this works on any object that has a `cents` method:

```python
class Coffee:
    def cents(self):
        return 450

def total(items):
    return sum(item.cents() for item in items)

print(total([Coffee(), Coffee()]))  # 900
```

Java needs a type for `items`. If you write `List<Coffee>`, you can't pass a list of bagels. You could write a second copy of `total` for bagels, but then every fix has to be made twice.

## A contract with no code

An **interface** lists the methods a type must have. It says what, not how.

```java
interface Priced {
    int cents();
}
```

A class signs the contract with `implements`, and must write every method on the list.

```java
class Coffee implements Priced {
    @Override
    public int cents() {
        return 450;
    }
}

class Bagel implements Priced {
    boolean toasted;

    Bagel(boolean toasted) {
        this.toasted = toasted;
    }

    @Override
    public int cents() {
        if (toasted) {
            return 375;
        }
        return 325;
    }
}
```

Now one method serves both, and any class written later:

```java
public static int total(List<Priced> items) {
    int sum = 0;
    for (Priced item : items) {
        sum += item.cents();
    }
    return sum;
}
```

```java
List<Priced> order = List.of(new Coffee(), new Bagel(true));
IO.println(total(order)); // 825
```

You can't write `new Priced()`. An interface has no code to run.

## Override and overload

Writing a method with the same name and the same parameter types as one in the interface is **overriding** it. Always put `@Override` above it. The program works without it, but with it the compiler catches typos: if you write `public int cent()`, you get an error instead of a mystery.

**Overloading** is different. It means two methods share a name but take different parameters, like `add(x)` and `add(i, x)`.

## Default methods

An interface can include some code after all. A **default method** is written using the other methods, and every class that implements the interface gets it for free.

```java
interface Stack<T> {
    void push(T x);
    T pop();
    int size();

    default boolean isEmpty() {
        return size() == 0;
    }
}
```

A default method can't see any fields, because an interface doesn't know which class it will end up in. It can only call methods. A class may override it if it knows a faster way.

## Worked example

**Task:** add a default method `popMany(int n)` to `Stack` that removes `n` items, or all of them if there are fewer.

1. *What can I use?* Only `push`, `pop`, `size` and `isEmpty`.
2. *What repeats?* One `pop`, up to `n` times.
3. *When do I stop early?* When the stack is empty. So the loop has two conditions.

```java
default void popMany(int n) {
    int popped = 0;
    while (popped < n && !isEmpty()) {
        pop();
        popped += 1;
    }
}
```

4. *Edge cases:* `n` is 0, or the stack is empty. Either way the loop doesn't run.

## Your turn

Write an interface `Shape` with a method `double area()` and a default method `boolean isBiggerThan(Shape other)`. Which of the two needs a body?

## Common mistakes

- **Leaving out `public` on the method in the class.** The error says you are "attempting to assign weaker access privileges". Interface methods are always public.
- **Leaving out one method.** `Bagel is not abstract and does not override abstract method cents()`. It means you missed a method or got its parameters wrong.
- **Using a field inside a default method.** The compiler says it `cannot find symbol`.
