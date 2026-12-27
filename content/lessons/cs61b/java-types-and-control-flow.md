---
id: java-types-and-control-flow
title: Types, if, and loops
area: cs61b
day: 2
minutes: 12
summary: "Whole numbers, decimals and booleans in Java, plus if, while and for next to their Python versions."
links: [61b-textbook-ch01-2, 61b-devjava-basics, 61b-devjava-control-flow, 61b-hw02-fa26]
---
## Recall

Answer from memory. The lesson to check is "Your first Java program" (Day 1).

1. What does Java do with your whole file before it runs any of it?
2. What are the three things you must write in a method's first line that Python doesn't ask for?
3. What happens if a method that returns `int` can reach its end without a `return`?

## Four types to start with

| Type | Holds | Example |
|---|---|---|
| `int` | whole numbers, up to about 2.1 billion | `int n = -7;` |
| `double` | decimals | `double x = 2.5;` |
| `boolean` | `true` or `false` | `boolean ok = n > 0;` |
| `char` | one character, in single quotes | `char c = 'a';` |

A variable gets its type once, on the line that creates it. After that you write only the name:

```java
int n = 5;
n = n + 1;
IO.println(n); // 6
```

`n = "five";` would not compile. In Python it would be fine.

## Division depends on the types

```java
IO.println(7 / 2); // 3
IO.println(7 / 2.0); // 3.5
IO.println(-7 / 2); // -3
IO.println(-7 % 2); // -1
```

`int` divided by `int` gives an `int`, and the fraction is thrown away. That is close to Python's `//`, but Java moves toward 0 and Python moves down. In Python, `-7 // 2` is -4 and `-7 % 2` is 1.

## if

```python
n = 6
if n > 0 and n % 2 == 0:
    print("positive and even")
elif n > 0 or n == -1:
    print("something else")
else:
    print("neither")
```

```java
int n = 6;
if (n > 0 && n % 2 == 0) {
    IO.println("positive and even"); // positive and even
} else if (n > 0 || n == -1) {
    IO.println("something else");
} else {
    IO.println("neither");
}
```

`and` is `&&`, `or` is `||`, `not` is `!`, and `elif` is `else if`. The condition always has parentheses.

## while and for

These two loops do the same thing:

```java
int i = 0;
while (i < 3) {
    IO.println(i);
    i += 1;
}

for (int j = 0; j < 3; j += 1) {
    IO.println(j);
}
```

The `for` header has three parts: **start**, **keep going while**, **after each pass**. It matches `range`:

| Python | Java |
|---|---|
| `for i in range(5):` | `for (int i = 0; i < 5; i += 1) {` |
| `for i in range(2, 10, 3):` | `for (int i = 2; i < 10; i += 3) {` |
| `for i in range(4, -1, -1):` | `for (int i = 4; i >= 0; i -= 1) {` |

`i++` means `i += 1`. You will see both. A variable made in the header exists only inside the loop.

## Worked example

**Task:** return how many numbers from 1 to `n` divide `n` evenly. For 6 the answer is 4: 1, 2, 3 and 6.

1. *In and out?* One `int` in, one `int` out.
2. *What do I visit?* Every number from 1 to `n`, including `n`. So the condition is `d <= n`.
3. *What do I keep?* A count that starts at 0.
4. *When does it grow?* When `n % d` is 0.

```java
public static int countDivisors(int n) {
    int count = 0;
    for (int d = 1; d <= n; d += 1) {
        if (n % d == 0) {
            count += 1;
        }
    }
    return count;
}
```

5. *Check the edges.* For 1 the loop runs once and the count is 1. For 0 the loop never runs and the count is 0.

## Your turn

Fill in the header so the loop visits 10, 8, 6, 4, 2. Then write what it would be in Python.

```text
for (int i = ____; ____; ____) {
```

## Common mistakes

- **`double half = 1 / 2;`** You get 0.0. Both numbers are `int`, so the fraction is gone before it is stored. Write `1 / 2.0`.
- **A `;` after the header:** `for (...);` compiles, but the loop's body is now empty. The block below it runs once, after the loop.
- **`=` for `==`:** `if (n = 5)` doesn't compile. The message is `incompatible types: int cannot be converted to boolean`.
- **Creating a variable inside the loop:** if you need it after the loop, make it before. Otherwise you see `cannot find symbol`.
