---
id: equality-and-null
title: Equality and null
area: cs61b
day: 5
minutes: 12
summary: "== compares boxes, equals compares contents, and null is an arrow to nothing."
links: [61b-api-object, 61b-api-string, 61b-textbook-ch03, 61b-disc01-fa26]
---
## Recall

Answer from memory. The lesson to check is "Boxes, arrows and the golden rule" (Day 5).

1. What does `y = x` copy when `x` is an `int`? When `x` is an array?
2. Can a method change which array its caller's variable points to?

## == compares what is in the boxes

For primitives, the boxes hold values, so `==` does what you expect. For everything else, the boxes hold arrows, so `==` asks "is this the same object?" That is Python's `is`.

To ask "do these look the same?", call a method.

| Question | Python | Java |
|---|---|---|
| Same number? | `a == b` | `a == b` |
| Same object? | `a is b` | `a == b` |
| Same text? | `s == t` | `s.equals(t)` |
| Same array contents? | `a == b` | `Arrays.equals(a, b)` |

```java
String s = "go bears";
String t = "go " + "bears".substring(0);
String u = new String("go bears");
IO.println(s.equals(u)); // true
IO.println(s == u); // false

int[] a = {1, 2};
int[] b = {1, 2};
IO.println(a == b); // false
IO.println(Arrays.equals(a, b)); // true
```

With strings, `==` is sometimes `true` by luck, because Java reuses one object for text written directly in your code. A test can pass and the program still be wrong. Always use `.equals` for text.

The same is true of `Integer`. `list.get(0) == list.get(1)` compares arrows, and it can be `false` for equal numbers above 127. Store them in `int` variables first, or use `.equals`.

## null is an arrow to nothing

`null` is Java's `None`. Any variable that holds an arrow can hold it. An `int` can't.

```text
String s = null;        s [ / ]
```

Follow an arrow that goes nowhere and you get a `NullPointerException`, the most common crash in this course. In `s.length()`, the thing before the dot must exist.

To check for `null`, use `==`. This is the one time `==` is right for objects, because the question is about the arrow.

## Check first, in the right order

`&&` stops as soon as the left side is false. `||` stops as soon as the left side is true. So you can guard a risky check with a safe one:

```java
String s = null;
IO.println(s != null && s.length() > 0); // false
IO.println(s == null || s.isEmpty()); // true
```

Swap the two halves and both lines crash. Python's `and` and `or` work the same way.

## Worked example

**Task:** return how many strings in `words` equal `target`. The array may contain `null`. `target` is never `null`.

1. *Which comparison?* Text, so `.equals`.
2. *What goes before the dot?* `word.equals(target)` crashes when `word` is `null`. `target.equals(word)` doesn't, because `target` always exists.
3. *What does `target.equals(null)` give?* `false`, which is the right answer here.

```java
public static int countMatches(String[] words, String target) {
    int count = 0;
    for (String word : words) {
        if (target.equals(word)) {
            count += 1;
        }
    }
    return count;
}
```

```java
String[] words = {"a", null, "b", "a"};
IO.println(countMatches(words, "a")); // 2
```

4. *What if `words` itself might be `null`?* Then check before the loop: `if (words == null) { return 0; }`.

## Your turn

Write one line that is `true` when the String `name` exists and starts with `'A'`. It has to be safe for `null` **and** for `""`. How many checks do you need, and in which order?

## Common mistakes

- **`==` on strings.** It often works in a small test and fails on text that was read or built. If two strings print the same but don't match, look for `==`.
- **Checking `null` second.** `s.length() > 0 && s != null` crashes before it reaches the check.
- **`s.equals(null)`.** If `s` is `null`, this throws. Use `s == null`.
