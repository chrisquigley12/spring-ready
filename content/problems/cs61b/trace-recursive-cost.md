---
id: trace-recursive-cost
title: Cost of recursive calls
area: cs61b
type: trace
topic: asymptotics
pattern: draw the call tree
difficulty: 2
minutes: 10
day: 21
runner: none
answers:
  - ["N", "Θ(N)", "theta(N)", "theta N", "big theta(N)", "linear"]
  - ["log N", "Θ(log N)", "theta(log N)", "theta log N", "big theta(log N)", "log(N)", "Θ(log(N))", "theta(log(N))", "theta log(N)", "big theta(log(N))", "lg N", "Θ(lg N)", "theta(lg N)", "theta lg N", "big theta(lg N)", "lg(N)", "Θ(lg(N))", "theta(lg(N))", "theta lg(N)", "big theta(lg(N))", "logarithmic", "log2 N", "Θ(log2 N)", "theta(log2 N)", "theta log2 N", "big theta(log2 N)", "log2(N)", "Θ(log2(N))", "theta(log2(N))", "theta log2(N)", "big theta(log2(N))", "log_2 N", "Θ(log_2 N)", "theta(log_2 N)", "theta log_2 N", "big theta(log_2 N)", "log_2(N)", "Θ(log_2(N))", "theta(log_2(N))", "theta log_2(N)", "big theta(log_2(N))"]
  - ["N", "Θ(N)", "theta(N)", "theta N", "big theta(N)", "linear"]
  - ["N", "Θ(N)", "theta(N)", "theta N", "big theta(N)", "linear"]
  - ["N log N", "Θ(N log N)", "theta(N log N)", "theta N log N", "big theta(N log N)", "N log(N)", "Θ(N log(N))", "theta(N log(N))", "theta N log(N)", "big theta(N log(N))", "N lg N", "Θ(N lg N)", "theta(N lg N)", "theta N lg N", "big theta(N lg N)", "N lg(N)", "Θ(N lg(N))", "theta(N lg(N))", "theta N lg(N)", "big theta(N lg(N))", "N * log N", "Θ(N * log N)", "theta(N * log N)", "theta N * log N", "big theta(N * log N)", "N * log(N)", "Θ(N * log(N))", "theta(N * log(N))", "theta N * log(N)", "big theta(N * log(N))", "N*lg(N)", "Θ(N*lg(N))", "theta(N*lg(N))", "theta N*lg(N)", "big theta(N*lg(N))", "N log2 N", "Θ(N log2 N)", "theta(N log2 N)", "theta N log2 N", "big theta(N log2 N)", "N log2(N)", "Θ(N log2(N))", "theta(N log2(N))", "theta N log2(N)", "big theta(N log2(N))", "log N * N", "Θ(log N * N)", "theta(log N * N)", "theta log N * N", "big theta(log N * N)", "linearithmic"]
  - ["31"]
links: [61b-disc06-fa26, 61b-textbook-ch13-6]
---
## Prompt

`spin(k)` does exactly `k` steps of work and nothing else. Give the order of growth of the total work of each method in terms of N. Write it like `N`, `log N`, `N log N`, `N^2` or `2^N`.

```java
static long steps = 0;

static void spin(int k) {
    for (int i = 0; i < k; i += 1) {
        steps += 1;
    }
}

static void a(int N) {
    spin(1);
    if (N > 1) {
        a(N - 2);
    }
}

static void b(int N) {
    spin(1);
    if (N > 1) {
        b(N / 2);
    }
}

static void c(int N) {
    spin(N);
    if (N > 1) {
        c(N / 2);
    }
}

static void d(int N) {
    spin(1);
    if (N > 1) {
        d(N / 2);
        d(N / 2);
    }
}

static void e(int N) {
    spin(N);
    if (N > 1) {
        e(N / 2);
        e(N / 2);
    }
}

static void f(int N) {
    spin(1);
    if (N > 1) {
        f(N - 1);
        f(N - 1);
    }
}
```

1. `a`
2. `b`
3. `c`
4. `d`
5. `e`
6. For `f`, give an exact number. How many steps does `f(5)` do?

## Hint 1

For each method, draw the first three levels of the call tree. Write the work of each call inside its circle.

## Hint 2

Add up each level first, then the levels. Two things matter: how many calls there are on a level, and whether the work inside each one shrinks along with N.

## Hint 3

The levels of `c` cost N, N/2, N/4 and so on. The levels of `e` cost N, then N/2 + N/2, then four times N/4. How many levels does each have?

## Solution

1. `N`. About N/2 levels, 1 step each.
2. `log N`. N is halved each time.
3. `N`. N + N/2 + N/4 + ... is just under 2N.
4. `N`. The levels cost 1, 2, 4, ... up to about N.
5. `N log N`. Every level costs N, and there are about log N of them.
6. `31`. The levels cost 1, 2, 4, 8 and 16.

## Why it works

`c` and `d` both come out as Θ(N) for opposite reasons. In `c` the first level is the expensive one and the rest fade away. In `d` the last level is the expensive one. In `e` those two effects cancel, so every level costs the same, and the number of levels finally matters.

`f` looks like `d`, but N drops by 1 instead of by half. That gives N levels of doubling instead of log N, so `f` is in Θ(2ᴺ).
