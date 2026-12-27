---
id: string-tools
title: Walk along a string
area: cs61b
type: write
topic: strings
pattern: build a result character by character
difficulty: 2
minutes: 20
day: 2
runner: java
javaFile: day02/StringTools.java
javaTest: day02/StringToolsTest.java
---
## Prompt

Write three methods in `day02/StringTools.java`.

- `countVowels("education")` is 5. The input is always lowercase.
- `everyOther("pencil")` is `"pni"`: positions 0, 2 and 4.
- `squeeze("aaabccd")` is `"abcd"`: each run of the same character shrinks to one. `squeeze("abab")` stays `"abab"`.

## Starter

```java
package day02;

/** Day 2: build an answer by walking along a string. */
public class StringTools {

    /** Returns how many characters of s are one of a, e, i, o, u. Every string here is lowercase. */
    public static int countVowels(String s) {
        throw new UnsupportedOperationException("TODO: countVowels");
    }

    /** Returns the characters at positions 0, 2, 4, and so on. everyOther("pencil") is "pni". */
    public static String everyOther(String s) {
        throw new UnsupportedOperationException("TODO: everyOther");
    }

    /**
     * Returns s with each run of the same character squeezed down to one.
     * squeeze("aaabccd") is "abcd", and squeeze("abab") is "abab".
     */
    public static String squeeze(String s) {
        throw new UnsupportedOperationException("TODO: squeeze");
    }
}
```

## Hint 1

In Python you might write `for c in s`. Java can't loop over a String directly. What can you count with instead, and how do you get one character?

## Hint 2

`everyOther` needs a loop whose index grows by more than 1. For `squeeze`, keep a character only when it differs from the one just before it. The very first character has nothing before it. For vowels, `"aeiou".indexOf(c)` is -1 when `c` isn't in the string.

## Hint 3

```java
String result = "";
for (int i = 0; i < s.length(); i += 1) {
    // when should s.charAt(i) be kept?
    result += s.charAt(i);
}
```

In `squeeze`, check `i == 0` first, so that `s.charAt(i - 1)` is never asked for position -1.

## Solution

```java
package day02;

/** Day 2: build an answer by walking along a string. */
public class StringTools {

    /** Returns how many characters of s are one of a, e, i, o, u. Every string here is lowercase. */
    public static int countVowels(String s) {
        String vowels = "aeiou";
        int count = 0;
        for (int i = 0; i < s.length(); i += 1) {
            if (vowels.indexOf(s.charAt(i)) != -1) {
                count += 1;
            }
        }
        return count;
    }

    /** Returns the characters at positions 0, 2, 4, and so on. everyOther("pencil") is "pni". */
    public static String everyOther(String s) {
        String result = "";
        for (int i = 0; i < s.length(); i += 2) {
            result += s.charAt(i);
        }
        return result;
    }

    /**
     * Returns s with each run of the same character squeezed down to one.
     * squeeze("aaabccd") is "abcd", and squeeze("abab") is "abab".
     */
    public static String squeeze(String s) {
        String result = "";
        for (int i = 0; i < s.length(); i += 1) {
            if (i == 0 || s.charAt(i) != s.charAt(i - 1)) {
                result += s.charAt(i);
            }
        }
        return result;
    }
}
```

## Why it works

Strings never change in Java, as in Python, so you build a new one. `||` stops as soon as its left side is true, so at position 0 the comparison with position -1 never happens. Python would accept -1 as an index. Java throws an exception.
