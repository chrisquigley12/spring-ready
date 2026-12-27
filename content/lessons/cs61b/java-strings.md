---
id: java-strings
title: Strings and characters
area: cs61b
day: 2
minutes: 12
summary: "Get characters, slices and lengths from a String, and build a new one in a loop."
links: [61b-devjava-strings, 61b-api-string, 61b-hw02-fa26]
---
## Recall

Answer from memory. The lesson to check is "Types, if, and loops" (Day 2).

1. What are the three parts of a `for` header, in order?
2. What does `7 / 2` give in Java, and why?

## The same ideas, different spelling

| Python | Java |
|---|---|
| `len(s)` | `s.length()` |
| `s[2]` | `s.charAt(2)` |
| `s[1:4]` | `s.substring(1, 4)` |
| `s[1:]` | `s.substring(1)` |
| `"an" in s` | `s.contains("an")` |
| `s.find("n")` | `s.indexOf("n")` |
| `s == t` | `s.equals(t)` |

```java
String s = "banana";
IO.println(s.length()); // 6
IO.println(s.charAt(2)); // n
IO.println(s.substring(1, 4)); // ana
IO.println(s.indexOf("n")); // 2
IO.println(s.indexOf("z")); // -1
```

As in Python, positions start at 0, a slice leaves out its end, and a string never changes. There are no negative positions. `s.charAt(-1)` throws an exception. The last character is at `s.length() - 1`.

## char is not String

Double quotes make a `String`. Single quotes make a `char`, which is exactly one character. Python has only strings.

```java
char c = "cat".charAt(0);
IO.println(c == 'c'); // true
IO.println("cat".equals("cat")); // true
```

Compare `char` values with `==`. Compare strings with `.equals`. Day 5 explains why `==` can say `false` for two strings that look the same.

## Joining

`+` joins, and it turns numbers into text for you. Python would need `str(5)`.

```java
String label = "day " + 5;
IO.println(label + "!"); // day 5!
IO.println(1 + 2 + "a"); // 3a
IO.println("a" + 1 + 2); // a12
```

Java works from left to right. `1 + 2` is still arithmetic, because no string has appeared yet.

## Worked example

**Task:** return `s` with every `'a'` replaced by `'o'`, without a built-in replace.

In Python you might write:

```python
def swap_a(s):
    result = ""
    for c in s:
        if c == "a":
            result += "o"
        else:
            result += c
    return result

print(swap_a("banana"))
```

1. *How do I visit each character?* Java won't loop over a String directly, so I count positions from 0 up to `s.length()`.
2. *What do I build?* A string that starts empty.
3. *What do I add on each pass?* `'o'` or the character itself.

```java
public static String swapA(String s) {
    String result = "";
    for (int i = 0; i < s.length(); i += 1) {
        char c = s.charAt(i);
        if (c == 'a') {
            result += 'o';
        } else {
            result += c;
        }
    }
    return result;
}
```

4. *Edges?* The empty string has length 0, so the loop never runs and the result is `""`.

## Your turn

Write, on paper, a loop that returns only the characters of `s` that aren't spaces. Which line of the worked example changes? Then do the string tools problem.

## Common mistakes

- **`s.length` without parentheses.** Strings need `s.length()`. Arrays, tomorrow, use `length` with none. The message is `cannot find symbol`.
- **`"a"` where a `char` is needed.** `c == "a"` doesn't compile when `c` is a `char`. Use `'a'`.
- **Adding two `char` values.** `'a' + 'b'` is 195, because each `char` is stored as a number. Start with `""` to get text.
- **`i <= s.length()`.** The last pass asks for a character past the end, and you get `StringIndexOutOfBoundsException`.
