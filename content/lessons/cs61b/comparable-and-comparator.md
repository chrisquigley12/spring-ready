---
id: comparable-and-comparator
title: Comparable and Comparator
area: cs61b
day: 15
minutes: 20
summary: "Teach Java how to order your objects, with one built-in order and as many extra orders as you like."
links: [61b-textbook-ch10-2, 61b-textbook-ch10-3, 61b-lec11-slides-fa26, 61b-api-comparable, 61b-api-comparator]
---
## Recall

Answer from memory. The lesson to check is "Interfaces" (Day 14).

1. What must a class do after it says `implements Priced`?
2. In Python, what does `sorted(words, key=len)` do?

## Java can't use < on objects

In Python you can define `__lt__`, and then `<` works on your class. In Java, `<` works only on numbers and `char`. Objects are compared with a method that returns an `int`:

| Result | Meaning |
|---|---|
| negative | the first one is smaller, so it goes first |
| 0 | a tie |
| positive | the first one is bigger, so it goes later |

Only the sign matters. A way to remember it: `a.compareTo(b) < 0` means the same as `a < b`. Put the same operator between the call and the 0.

```java
IO.println("apple".compareTo("banana") < 0); // true
IO.println("pear".compareTo("fig") > 0); // true
IO.println(Integer.compare(7, 7)); // 0
```

## Comparable: the one natural order

A class that implements `Comparable` has a built-in order. `Comparable<Dog>` promises "I can be compared with a `Dog`".

```java
class Dog implements Comparable<Dog> {
    String name;
    int size;

    Dog(String name, int size) {
        this.name = name;
        this.size = size;
    }

    @Override
    public int compareTo(Dog other) {
        return Integer.compare(size, other.size);
    }
}
```

Now library methods work on dogs:

```java
List<Dog> dogs = new ArrayList<>();
dogs.add(new Dog("Rex", 30));
dogs.add(new Dog("Bo", 5));
IO.println(Collections.max(dogs).name); // Rex
Collections.sort(dogs);
IO.println(dogs.get(0).name); // Bo
```

## Why not just subtract?

You will often see `return size - other.size;`. It gives the right sign for ordinary sizes. But an `int` holds only about plus or minus 2.1 billion, and a result outside that range wraps around to the wrong sign:

```java
int small = -2_000_000_000;
int big = 2_000_000_000;
IO.println(small - big); // 294967296
IO.println(Integer.compare(small, big)); // -1
```

Subtraction says the small one is bigger. `Integer.compare` is always right and just as short. Use `Double.compare` for doubles.

## Comparator: any other order

A class has one natural order. For other orders, write a separate class whose only job is to compare two things. It implements `Comparator`.

```java
class NameOrder implements Comparator<Dog> {
    @Override
    public int compare(Dog a, Dog b) {
        return a.name.compareTo(b.name);
    }
}
```

```java
List<Dog> dogs = new ArrayList<>();
dogs.add(new Dog("Rex", 30));
dogs.add(new Dog("Bo", 5));
Comparator<Dog> byName = new NameOrder();
IO.println(byName.compare(dogs.get(0), dogs.get(1)) > 0); // true
dogs.sort(byName);
IO.println(dogs.get(0).name); // Bo
```

`compareTo` compares *me* with one other. `compare` is a referee: it takes two others. This does the job that `key=` does in Python.

## A static method with its own type

A method that works for any type names the type parameter itself, just before the return type:

```java
public static <T> boolean inOrder(T a, T b, Comparator<T> c) {
    return c.compare(a, b) <= 0;
}
```

If it relies on the natural order, it has to say that `T` has one: `<T extends Comparable<T>>`. Read `extends` here as "that is a".

## Worked example

**Task:** order dogs from biggest to smallest. Break ties by name, A to Z.

1. *Is this the natural order?* No, so write a `Comparator`.
2. *Which rule comes first?* Size. If the sizes differ, that settles it.
3. *How do I reverse it?* Swap the two arguments.
4. *What if the sizes are equal?* Return the answer of the second rule.

```java
class BigFirst implements Comparator<Dog> {
    @Override
    public int compare(Dog a, Dog b) {
        if (a.size != b.size) {
            return Integer.compare(b.size, a.size);
        }
        return a.name.compareTo(b.name);
    }
}
```

5. *Check a tie.* Rex 30 and Ace 30: sizes are equal, `"Rex".compareTo("Ace")` is positive, so Ace goes first. Correct.

## Your turn

Write a `Comparator<String>` that puts strings in order of their last character. What will you do about the empty string?

## Common mistakes

- **Testing for `== 1` or `== -1`.** `"pear".compareTo("fig")` is 10. Test the sign only.
- **Comparing strings with `<`.** The error is `bad operand types for binary operator '<'`.
- **Leaving out `<Dog>` after `Comparable`.** Then `compareTo` has to take an `Object`, and your `compareTo(Dog)` with `@Override` doesn't compile.
- **Forgetting the tie.** Two dogs of the same size come out in whatever order they went in.
