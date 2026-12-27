---
id: trace-aliasing
title: One array or two?
area: cs61b
type: trace
topic: references
pattern: aliasing
difficulty: 1
minutes: 8
day: 5
runner: none
answers:
  - ["9"]
  - ["1"]
  - ["false"]
---
## Prompt

Draw a box for each variable and an arrow to each array before you answer.

```java
int[] a = {1, 2, 3};
int[] b = a;
int[] c = {1, 2, 3};
b[0] = 9;
```

1. What is `a[0]`?
2. What is `c[0]`?
3. What is `a == c`?

## Hint 1

How many times does this code create an array? Count the arrays, not the variables.

## Hint 2

`int[] b = a;` copies what is in `a`'s box. That is an arrow, not the array it points to. What does `==` compare for arrays?

## Hint 3

There are two arrays. `a` and `b` point at the first. `c` points at the second. `b[0] = 9` follows `b`'s arrow and changes whatever is there.

## Solution

1. `9`
2. `1`
3. `false`

## Why it works

Assigning an array copies the arrow. `a` and `b` name the same array, so a change made through one is visible through the other. `==` on arrays asks "same array?", and `a` and `c` point at different ones. It is the same as `b = a` with a Python list, and `==` here acts like Python's `is`.
