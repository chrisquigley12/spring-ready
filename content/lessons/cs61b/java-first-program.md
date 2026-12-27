---
id: java-first-program
title: Your first Java program
area: cs61b
day: 1
minutes: 15
summary: What changes when a program is compiled, and how to read a Java method if you know Python.
links: [61b-textbook-ch01-1, 61b-textbook-ch01-2, 61b-lec01-slides-fa26, 61b-jep-512]
---
## Recall

Answer from memory, out loud or on paper.

1. In Python, what does a function return if it has no `return` line?
2. What does `range(1, 5)` produce? Is 5 included?

## Running a file

Save this as `Hello.java`:

```java
void main() {
    IO.println("Hello, Java");
}
```

Then run it from a terminal in the same folder:

```bash
java Hello.java
```

This short form is new in Java 25. Most Java you will read uses the older form, which does the same thing:

```java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello, Java");
    }
}
```

Read it from the inside out. `System.out.println(...)` is `print(...)`. `main` is where the program starts. `public class Hello` wraps it because, in the older form, all code lives inside a class. You will learn what `public` and `static` mean on Day 4. Until then, copy them.

## Java checks types before it runs

Python finds a type error when it reaches that line. Java reads the whole file first and refuses to run it if any type is wrong. That step is called **compiling**.

So you have to say the type of every variable, parameter and return value:

| Python | Java |
|---|---|
| `x = 5` | `int x = 5;` |
| `name = "Oski"` | `String name = "Oski";` |
| `ok = True` | `boolean ok = true;` |
| `def f(a, b):` | `public static int f(int a, int b) {` |

Three more differences: statements end with `;`, blocks use `{ }` instead of indentation, and conditions need parentheses.

## Worked example

**Task:** return the absolute difference between two whole numbers.

1. *What goes in and out?* Two `int`s in, one `int` out. So the first line is `public static int difference(int a, int b) {`.
2. *What are the cases?* Either `a` is bigger or it isn't.
3. *What does each case return?* `a - b`, or `b - a`.

```java
public static int difference(int a, int b) {
    if (a > b) {
        return a - b;
    }
    return b - a;
}
```

4. *Check an edge case.* When `a` equals `b`, the `if` is false and `b - a` is 0. Correct.

## Your turn

Fill this in on paper before you open the practice problem. It should return `true` when `n` is even.

```text
public static ______ isEven(______ n) {
    return n % 2 ______ 0;
}
```

## Common mistakes

- **Missing `;`** The compiler says `';' expected` and usually points at the end of the line that needs it.
- **Missing return.** If any path through a method that returns `int` has no `return`, Java won't compile it: `missing return statement`. Python would have returned `None`.
- **`True` instead of `true`.** Java's `true` and `false` are lowercase.
