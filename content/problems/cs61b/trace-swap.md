---
id: trace-swap
title: What can a method change?
area: cs61b
type: trace
topic: references
pattern: pass by value
difficulty: 2
minutes: 8
day: 5
runner: none
answers:
  - ["1"]
  - ["30"]
  - ["10"]
  - ["30"]
  - ["40"]
compareWith:
  id: trace-aliasing
  because: copying a variable that holds an array copies the arrow, not the array
---
## Prompt

Draw boxes for `main`'s variables. Draw new boxes for the parameters each time a method is called.

```java
public static void swapNumbers(int a, int b) {
    int saved = a;
    a = b;
    b = saved;
}

public static void swapFirst(int[] x, int[] y) {
    int saved = x[0];
    x[0] = y[0];
    y[0] = saved;
}

public static void replace(int[] x) {
    x = new int[] {99, 99};
}
```

```java
int m = 1;
int n = 2;
swapNumbers(m, n);

int[] p = {10, 20};
int[] q = {30, 40};
swapFirst(p, q);
replace(p);
```

At the end, what is

1. `m`
2. `p[0]`
3. `q[0]`
4. `p[0] + p[1] - 20`
5. `q[1]`

## Hint 1

When a method is called, what gets copied into the parameter's box: the thing itself, or what is written in the variable's box?

## Hint 2

For an `int`, the box holds the number. For an array, the box holds an arrow. `swapNumbers` moves things around in its own boxes only. `swapFirst` follows arrows.

## Hint 3

In `replace`, `x` starts with a copy of `p`'s arrow. Then `x = ...` puts a new arrow in `x`'s box. Did anything happen to `p`'s box, or to the array `p` points to?

## Solution

1. `1`
2. `30`
3. `10`
4. `30`
5. `40`

## Why it works

Java always copies what is in the box. A method can never change which number or which array its caller's variable holds. It can change what is **inside** an array it was given, because its arrow leads to the same array. So `swapFirst` works, and `swapNumbers` and `replace` do nothing the caller can see.

Both this and `trace-aliasing` are about copied arrows because copying a variable that holds an array copies the arrow, not the array.
