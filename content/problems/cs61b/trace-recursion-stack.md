---
id: trace-recursion-stack
title: Follow the calls down and back
area: cs61b
type: trace
topic: recursion
pattern: work before and after the call
difficulty: 2
minutes: 8
day: 6
runner: none
answers:
  - ["2 1 go 1 2", "21go12", "2,1,go,1,2"]
  - ["3", "three"]
  - ["18"]
  - ["4", "four"]
---
## Prompt

Draw one box per call and stack them. Each box has its own `n`. `IO.print` prints without starting a new line.

```java
public static void down(int n) {
    if (n == 0) {
        IO.print("go ");
        return;
    }
    IO.print(n + " ");
    down(n - 1);
    IO.print(n + " ");
}

public static int half(int n) {
    if (n <= 1) {
        return n;
    }
    return n + half(n / 2);
}
```

1. What does `down(2)` print?
2. While `down(2)` runs, what is the largest number of `down` calls open at the same time?
3. What does `half(10)` return?
4. How many times is `half` called in total for `half(10)`, counting the first call?

## Hint 1

When `down(1)` returns, which line of `down(2)` runs next?

## Hint 2

Everything above the recursive call happens on the way down. Everything below it happens on the way back up, in the opposite order. For `half`, write the chain of arguments first.

## Hint 3

`down(2)` prints 2, then waits. `down(1)` prints 1, then waits. `down(0)` is the third open call. For `half`, `n / 2` is int division, so 5 / 2 is 2.

## Solution

1. `2 1 go 1 2`
2. `3`
3. `18`, from 10 + 5 + 2 + 1
4. `4`

## Why it works

A call isn't finished when it makes another call. It waits, with its own `n` still in its box, and continues from the next line when the inner call returns. That is why the second half of the output is the first half backward. Python works the same way.
