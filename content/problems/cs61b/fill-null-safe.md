---
id: fill-null-safe
title: Compare without crashing
area: cs61b
type: fill
topic: equality and null
pattern: check null first
difficulty: 1
minutes: 6
day: 5
runner: none
answers:
  - ["null"]
  - ["=="]
  - ["equals"]
  - ["||"]
---
## Prompt

Fill in the blanks so that neither method ever throws a `NullPointerException`.

## Starter

```java
/** Returns true if a and b are both null, or if they are the same text. */
public static boolean sameName(String a, String b) {
    if (a == __1__) {
        return b __2__ null;
    }
    return a.__3__(b);
}

/** Returns true if names is null or has nothing in it. */
public static boolean hasNoNames(String[] names) {
    return names == null __4__ names.length == 0;
}
```

## Hint 1

Which expressions here would crash if the variable before the dot were `null`?

## Hint 2

Deal with `a` being `null` before you call a method on it. In that case the two names match only if `b` is `null` too. In the last line, the second half must be skipped when `names` is `null`.

## Hint 3

`&&` skips its right side when the left side is false. `||` skips its right side when the left side is true. When `names` is `null`, the left side is true.

## Solution

```java
public static boolean sameName(String a, String b) {
    if (a == null) {
        return b == null;
    }
    return a.equals(b);
}

public static boolean hasNoNames(String[] names) {
    return names == null || names.length == 0;
}
```

## Why it works

Only the thing before the dot has to exist. `a.equals(null)` is fine and returns `false`, so once `a` is known to be real, `b` needs no check. `==` is the right way to ask about `null`, because that question is about the arrow. `equals` is the right way to ask about the text.
