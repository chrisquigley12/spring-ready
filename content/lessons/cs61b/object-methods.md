---
id: object-methods
title: toString and equals
area: cs61b
day: 19
minutes: 18
summary: "Give your class readable printing and a sensible idea of equality."
links: [61b-textbook-ch11-4, 61b-lec10-slides-fa26, 61b-api-object]
---
## Recall

Answer from memory. The lessons to check are "Equality and null" (Day 5) and "What an interface variable can hold" (Day 14).

1. What does `==` compare for two objects?
2. What does `x instanceof Dog d` do when `x` is a dog?
3. In Python, which two methods change what `print(p)` shows and what `p == q` means?

## Every object already has them

Every class extends `Object`, so every object has `toString()` and `equals(Object o)`. The versions you get for free aren't much use.

```java
class Plain {
    int x = 5;
}
```

```java
Plain a = new Plain();
Plain b = new Plain();
IO.println(a.equals(b)); // false
IO.println(a.toString().startsWith("Plain")); // false
```

Printing `a` shows the class name, an `@` and a code that means nothing to you. And the free `equals` is the same as `==`: it asks whether they are one object.

## toString is __str__

Java calls `toString` when you print an object or join it to a string.

```java
class Point {
    int x;
    int y;

    Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public String toString() {
        return "(" + x + ", " + y + ")";
    }
}
```

```java
IO.println(new Point(3, 4)); // (3, 4)
IO.println("at " + new Point(0, 1)); // at (0, 1)
```

It **returns** a string. It doesn't print.

## equals is __eq__

The parameter must be `Object`, because anyone may ask whether your point equals a string. So the first job is to check what you were given.

```java
class Spot {
    int x;
    int y;

    Spot(int x, int y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public boolean equals(Object o) {
        if (o instanceof Spot other) {
            return x == other.x && y == other.y;
        }
        return false;
    }
}
```

`o instanceof Spot other` does three jobs. It is false for `null`, false for other types, and when it is true it gives you `other`, a variable of type `Spot`. You will also see an older form that uses `getClass()` and a cast. The Fall 2026 lecture prefers this one.

```java
Spot a = new Spot(1, 2);
IO.println(a.equals(new Spot(1, 2))); // true
IO.println(a.equals("(1, 2)")); // false
IO.println(a.equals(null)); // false
```

## Who uses your equals

`List.contains`, `indexOf` and `remove(Object)` all call `equals`. So does `assertThat(a).isEqualTo(b)`.

```java
List<Spot> spots = List.of(new Spot(1, 2), new Spot(3, 4));
IO.println(spots.contains(new Spot(3, 4))); // true
```

There is a catch for `HashSet` and `HashMap`. They also use a method called `hashCode`, and equal objects must return equal codes. If you override `equals`, override `hashCode` with the same fields. `Objects.hash(x, y)` does the work. The course explains why when it reaches hashing.

## Worked example

**Task:** two `Song` objects are equal when they have the same title, ignoring upper and lower case, and the same length in seconds. The title is never `null`.

1. *What is the header?* `public boolean equals(Object o)`, with `@Override`.
2. *How do I get a `Song`?* `if (o instanceof Song other)`.
3. *How do I compare each field?* `==` for the `int`. A `String` method for the title.
4. *What if it isn't a `Song`?* Return `false` after the `if`.

```java
class Song {
    String title;
    int seconds;

    Song(String title, int seconds) {
        this.title = title;
        this.seconds = seconds;
    }

    @Override
    public boolean equals(Object o) {
        if (o instanceof Song other) {
            return seconds == other.seconds && title.equalsIgnoreCase(other.title);
        }
        return false;
    }

    @Override
    public int hashCode() {
        return Objects.hash(title.toLowerCase(), seconds);
    }
}
```

## Your turn

Write `equals` for a `Rectangle` with a width and a height, where a 2 by 3 rectangle equals a 3 by 2 one.

## Common mistakes

- **`equals(Song other)` as the header.** This is an overload, not an override. It works when you call it yourself, and `List.contains` ignores it. `@Override` turns this into a compile error.
- **Comparing `String` fields with `==`.** Tests that use the same literal pass, and real data fails.
- **Forgetting the final `return false`.** The compiler says `missing return statement`.
- **Printing inside `toString`.** It won't compile without a returned string, and it prints at odd times once you add one.
