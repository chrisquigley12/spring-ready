---
id: trace-loop-growth
title: Name the growth
area: cs61b
type: trace
topic: asymptotics
pattern: order of growth of loops
difficulty: 2
minutes: 10
day: 20
runner: none
answers:
  - ["N", "Θ(N)", "theta(N)", "theta N", "big theta(N)", "linear"]
  - ["N^2", "Θ(N^2)", "theta(N^2)", "theta N^2", "big theta(N^2)", "N²", "Θ(N²)", "theta(N²)", "theta N²", "big theta(N²)", "N**2", "Θ(N**2)", "theta(N**2)", "theta N**2", "big theta(N**2)", "N*N", "Θ(N*N)", "theta(N*N)", "theta N*N", "big theta(N*N)", "N squared", "Θ(N squared)", "theta(N squared)", "theta N squared", "big theta(N squared)", "quadratic"]
  - ["log N", "Θ(log N)", "theta(log N)", "theta log N", "big theta(log N)", "log(N)", "Θ(log(N))", "theta(log(N))", "theta log(N)", "big theta(log(N))", "lg N", "Θ(lg N)", "theta(lg N)", "theta lg N", "big theta(lg N)", "lg(N)", "Θ(lg(N))", "theta(lg(N))", "theta lg(N)", "big theta(lg(N))", "logarithmic", "log2 N", "Θ(log2 N)", "theta(log2 N)", "theta log2 N", "big theta(log2 N)", "log2(N)", "Θ(log2(N))", "theta(log2(N))", "theta log2(N)", "big theta(log2(N))", "log_2 N", "Θ(log_2 N)", "theta(log_2 N)", "theta log_2 N", "big theta(log_2 N)", "log_2(N)", "Θ(log_2(N))", "theta(log_2(N))", "theta log_2(N)", "big theta(log_2(N))"]
  - ["N log N", "Θ(N log N)", "theta(N log N)", "theta N log N", "big theta(N log N)", "N log(N)", "Θ(N log(N))", "theta(N log(N))", "theta N log(N)", "big theta(N log(N))", "N lg N", "Θ(N lg N)", "theta(N lg N)", "theta N lg N", "big theta(N lg N)", "N lg(N)", "Θ(N lg(N))", "theta(N lg(N))", "theta N lg(N)", "big theta(N lg(N))", "N * log N", "Θ(N * log N)", "theta(N * log N)", "theta N * log N", "big theta(N * log N)", "N * log(N)", "Θ(N * log(N))", "theta(N * log(N))", "theta N * log(N)", "big theta(N * log(N))", "N*lg(N)", "Θ(N*lg(N))", "theta(N*lg(N))", "theta N*lg(N)", "big theta(N*lg(N))", "N log2 N", "Θ(N log2 N)", "theta(N log2 N)", "theta N log2 N", "big theta(N log2 N)", "N log2(N)", "Θ(N log2(N))", "theta(N log2(N))", "theta N log2(N)", "big theta(N log2(N))", "log N * N", "Θ(log N * N)", "theta(log N * N)", "theta log N * N", "big theta(log N * N)", "linearithmic"]
  - ["N", "Θ(N)", "theta(N)", "theta N", "big theta(N)", "linear"]
  - ["1", "Θ(1)", "theta(1)", "theta 1", "big theta(1)", "constant"]
links: [61b-disc05-fa26, 61b-textbook-ch13-6]
---
## Prompt

Give the order of growth of `steps` in terms of N. Write it like `N`, `log N`, `N log N`, `N^2` or `1`.

```java
static long one(int N) {
    long steps = 0;
    for (int i = 0; i < N; i += 1) {
        for (int j = 0; j < 100; j += 1) {
            steps += 1;
        }
    }
    return steps;
}

static long two(int N) {
    long steps = 0;
    for (int i = 0; i < N; i += 1) {
        for (int j = i; j < N; j += 2) {
            steps += 1;
        }
    }
    return steps;
}

static long three(int N) {
    long steps = 0;
    for (int i = N; i > 1; i /= 2) {
        steps += 1;
    }
    return steps;
}

static long four(int N) {
    long steps = 0;
    for (int i = 0; i < N; i += 1) {
        for (int j = 1; j < N; j *= 2) {
            steps += 1;
        }
    }
    return steps;
}

static long five(int N) {
    long steps = 0;
    for (int i = 1; i < N; i *= 2) {
        for (int j = 0; j < i; j += 1) {
            steps += 1;
        }
    }
    return steps;
}

static long six(int N) {
    long steps = 0;
    for (int i = 0; i < N; i += 1) {
        if (i == 50) {
            return steps;
        }
        steps += 1;
    }
    return steps;
}
```

1. `one`
2. `two`
3. `three`
4. `four`
5. `five`
6. `six`

## Hint 1

For each method, does the inner loop do the same amount of work every time the outer loop goes around?

## Hint 2

If the inner work is the same each time, multiply. If it changes, write out the first few amounts and add them. Then drop constants. Ask what happens for a really big N.

## Hint 3

The inner loop of `five` runs 1 time, then 2, then 4, then 8. Which of the two sums from the lesson is that?

## Solution

1. `N`. The inner loop always runs 100 times, which is a constant.
2. `N^2`. The amounts are about N/2, then a little less, down to 1. Stepping by 2 only halves it.
3. `log N`. `i` is halved each time.
4. `N log N`. N trips, each taking log N steps.
5. `N`. 1 + 2 + 4 + ... up to about N.
6. `1`. For every N above 50 it stops after 50 steps.

## Why it works

`four` and `five` both have one loop that counts and one that doubles, but the answers differ. In `four`, every trip around the outer loop costs log N. In `five`, the last trip costs about as much as all the earlier ones together, so the total is close to twice the last trip.

`one` and `six` are about constants: a limit that doesn't depend on N never affects the order of growth.
