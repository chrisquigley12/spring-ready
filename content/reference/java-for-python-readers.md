---
id: java-for-python-readers
title: Java for Python readers
area: cs61b
summary: The Python you know and the Java you need, side by side, with the messages you will see when something is off.
---
## The shell of a program

```java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello");
    }
}
```

Java 25 also accepts the short form. Exams and older code use the long one, so learn to read both.

```java
void main() {
    IO.println("Hello");
}
```

## Everyday syntax

| Python | Java |
|---|---|
| `x = 5` | `int x = 5;` |
| `x = 2.5` | `double x = 2.5;` |
| `ok = True` | `boolean ok = true;` |
| `s = "hi"` | `String s = "hi";` |
| `None` | `null` |
| `# note` | `// note` |
| `print(x)` | `IO.println(x);` or `System.out.println(x);` |
| `and`, `or`, `not` | `&&`, `\|\|`, `!` |
| `if x > 0:` | `if (x > 0) {` |
| `elif` | `else if` |
| `while x > 0:` | `while (x > 0) {` |
| `for i in range(n):` | `for (int i = 0; i < n; i += 1) {` |
| `for x in items:` | `for (int x : items) {` |
| `def f(a, b):` | `public static int f(int a, int b) {` |
| no return value | `void` |

## Numbers

| Python | Java |
|---|---|
| `7 // 2` is 3 | `7 / 2` is 3 |
| `7 / 2` is 3.5 | `7 / 2.0` is 3.5 |
| `-7 // 2` is -4 | `-7 / 2` is -3 |
| `-7 % 3` is 2 | `-7 % 3` is -1 |
| `2 ** 10` | `Math.pow(2, 10)`, which is a `double` |
| `abs(x)`, `max(a, b)` | `Math.abs(x)`, `Math.max(a, b)` |
| `int(2.9)` | `(int) 2.9` |

## Strings

| Python | Java |
|---|---|
| `len(s)` | `s.length()` |
| `s[i]` | `s.charAt(i)`, a `char` |
| `s[-1]` | `s.charAt(s.length() - 1)` |
| `s[1:4]` | `s.substring(1, 4)` |
| `s == t` | `s.equals(t)` |
| `"a" in s` | `s.contains("a")` |
| `s.find("a")` | `s.indexOf("a")` |
| `str(5)` | `"" + 5` |

## Arrays, lists and maps

| Python list | Java array | Java list |
|---|---|---|
| `[1, 2]` | `new int[] {1, 2}` | `new ArrayList<>(List.of(1, 2))` |
| `[]` | `new int[0]` | `new ArrayList<>()` |
| `[0] * n` | `new int[n]` | add n zeros |
| `a[i]` | `a[i]` | `a.get(i)` |
| `a[i] = x` | `a[i] = x;` | `a.set(i, x);` |
| `len(a)` | `a.length` | `a.size()` |
| `a.append(x)` | can't grow | `a.add(x);` |
| `x in a` | write a loop | `a.contains(x)` |
| `print(a)` | `IO.println(Arrays.toString(a));` | `IO.println(a);` |

| Python dict | Java map |
|---|---|
| `d = {}` | `Map<String, Integer> d = new HashMap<>();` |
| `d[k] = v` | `d.put(k, v);` |
| `d[k]` | `d.get(k)`, which is `null` if missing |
| `k in d` | `d.containsKey(k)` |
| `for k in d:` | `for (String k : d.keySet()) {` |

Lists and maps need object types: `Integer`, `Double`, `Boolean`, `Character`. They also need imports from `java.util`.

## Classes

| Python | Java |
|---|---|
| `def __init__(self, x):` | `public Thing(int x) {` |
| `self.x = x` | `this.x = x;`, with `private int x;` declared above |
| `Thing(3)` | `new Thing(3)` |
| class attribute | `static` variable |
| `@staticmethod` | `static` method |
| `a is b` | `a == b` for objects |
| `a == b` | `a.equals(b)` for objects |

## What the message means

| You see | Look for |
|---|---|
| `';' expected` | a missing `;` at the end of that line or the one above |
| `cannot find symbol` | a typo, a missing import, or a variable made inside a loop or `if` |
| `missing return statement` | a path that reaches the end without a `return` |
| `incompatible types` | a value of one type stored in a variable of another |
| `non-static variable ... cannot be referenced from a static context` | a static method using an instance variable |
| `NullPointerException` | the thing before a dot or a bracket is `null` |
| `ArrayIndexOutOfBoundsException` | a loop that goes one too far, often `<=` where `<` belongs |
| `StackOverflowError` | recursion that never reaches its base case |
