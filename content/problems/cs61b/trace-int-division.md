---
id: trace-int-division
title: Division that drops the fraction
area: cs61b
type: trace
topic: java basics
pattern: types decide the result
difficulty: 1
minutes: 6
day: 2
runner: none
answers:
  - ["3"]
  - ["3.0", "3"]
  - ["3.5"]
  - ["-3"]
  - ["-1"]
  - ["2"]
---
## Prompt

Work out the value of each variable before you check.

```java
int a = 7 / 2;
double b = 7 / 2;
double c = 7 / 2.0;
int d = -7 / 2;
int e = -7 % 3;
int f = (int) 2.99;
```

Give the values of 1. `a`, 2. `b`, 3. `c`, 4. `d`, 5. `e`, 6. `f`.

## Hint 1

Before Java looks at the variable on the left, it works out the right side. What are the types of the two numbers being divided?

## Hint 2

`int / int` gives an `int`: the part after the decimal point is thrown away. It moves toward 0, not down. Python's `//` moves down. If either number is a `double`, you get a normal decimal answer.

## Hint 3

-7 / 2 is -3.5 before the fraction is dropped. For `%`, Java keeps this true: `(x / y) * y + x % y` equals `x`. Use it with -7 and 3.

## Solution

1. `3`
2. `3.0`
3. `3.5`
4. `-3`
5. `-1`
6. `2`

## Why it works

The types of the two operands decide what division does. In `b`, the division has already produced the int 3 by the time it is stored as 3.0. Java drops the fraction, so -3.5 becomes -3, where Python's `-7 // 2` is -4. That is also why `-7 % 3` is -1 in Java and 2 in Python. `(int)` drops the fraction too. It doesn't round.
