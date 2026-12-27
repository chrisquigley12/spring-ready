---
id: check3-trace-growth
title: "Checkpoint 3: name the growth"
area: cs61b
type: trace
topic: asymptotics
pattern: order of growth
difficulty: 2
minutes: 10
day: 23
runner: none
answers:
  - ["N^2", "Θ(N^2)", "theta(N^2)", "theta N^2", "big theta(N^2)", "N²", "Θ(N²)", "theta(N²)", "theta N²", "big theta(N²)", "N**2", "Θ(N**2)", "theta(N**2)", "theta N**2", "big theta(N**2)", "N*N", "Θ(N*N)", "theta(N*N)", "theta N*N", "big theta(N*N)", "N squared", "Θ(N squared)", "theta(N squared)", "theta N squared", "big theta(N squared)", "quadratic"]
  - ["N", "Θ(N)", "theta(N)", "theta N", "big theta(N)", "linear"]
  - ["N log N", "Θ(N log N)", "theta(N log N)", "theta N log N", "big theta(N log N)", "N log(N)", "Θ(N log(N))", "theta(N log(N))", "theta N log(N)", "big theta(N log(N))", "N lg N", "Θ(N lg N)", "theta(N lg N)", "theta N lg N", "big theta(N lg N)", "N lg(N)", "Θ(N lg(N))", "theta(N lg(N))", "theta N lg(N)", "big theta(N lg(N))", "N * log N", "Θ(N * log N)", "theta(N * log N)", "theta N * log N", "big theta(N * log N)", "N * log(N)", "Θ(N * log(N))", "theta(N * log(N))", "theta N * log(N)", "big theta(N * log(N))", "N*lg(N)", "Θ(N*lg(N))", "theta(N*lg(N))", "theta N*lg(N)", "big theta(N*lg(N))", "N log2 N", "Θ(N log2 N)", "theta(N log2 N)", "theta N log2 N", "big theta(N log2 N)", "N log2(N)", "Θ(N log2(N))", "theta(N log2(N))", "theta N log2(N)", "big theta(N log2(N))", "log N * N", "Θ(log N * N)", "theta(log N * N)", "theta log N * N", "big theta(log N * N)", "linearithmic"]
  - ["N^2", "Θ(N^2)", "theta(N^2)", "theta N^2", "big theta(N^2)", "N²", "Θ(N²)", "theta(N²)", "theta N²", "big theta(N²)", "N**2", "Θ(N**2)", "theta(N**2)", "theta N**2", "big theta(N**2)", "N*N", "Θ(N*N)", "theta(N*N)", "theta N*N", "big theta(N*N)", "N squared", "Θ(N squared)", "theta(N squared)", "theta N squared", "big theta(N squared)", "quadratic"]
  - ["log N", "Θ(log N)", "theta(log N)", "theta log N", "big theta(log N)", "log(N)", "Θ(log(N))", "theta(log(N))", "theta log(N)", "big theta(log(N))", "lg N", "Θ(lg N)", "theta(lg N)", "theta lg N", "big theta(lg N)", "lg(N)", "Θ(lg(N))", "theta(lg(N))", "theta lg(N)", "big theta(lg(N))", "logarithmic", "log2 N", "Θ(log2 N)", "theta(log2 N)", "theta log2 N", "big theta(log2 N)", "log2(N)", "Θ(log2(N))", "theta(log2(N))", "theta log2(N)", "big theta(log2(N))", "log_2 N", "Θ(log_2 N)", "theta(log_2 N)", "theta log_2 N", "big theta(log_2 N)", "log_2(N)", "Θ(log_2(N))", "theta(log_2(N))", "theta log_2(N)", "big theta(log_2(N))"]
  - ["N", "Θ(N)", "theta(N)", "theta N", "big theta(N)", "linear"]
links: [61b-disc06-fa26, 61b-examprep07-sp26]
---
## Prompt

Give each order of growth in terms of N. Write it like `N`, `log N`, `N log N`, `N^2` or `1`.

```java
static long steps = 0;

static void p(int N) {
    for (int i = 0; i < N; i += 1) {
        for (int j = i; j < i + N / 2; j += 1) {
            steps += 1;
        }
    }
}

static void q(int N) {
    for (int i = N; i > 0; i /= 2) {
        for (int j = 0; j < i; j += 1) {
            steps += 1;
        }
    }
}

static void r(int N) {
    if (N <= 1) {
        return;
    }
    for (int i = 0; i < 3 * N; i += 1) {
        steps += 1;
    }
    r(N / 2);
    r(N / 2);
}
```

1. The total steps of `p(N)`.
2. The total steps of `q(N)`.
3. The total steps of `r(N)`.
4. An array list starts with 10 boxes and grows by **10 boxes** each time it is full. What is the total number of item copies for N calls to `addLast`?
5. A **bushy** BST holds N items. What is the worst-case time to search it?
6. N items are inserted into an empty BST in sorted order. What is the worst-case time to search it?

## Hint 1

For the loops, is the inner work the same on every trip? For the trees, how long is the longest path?

## Hint 2

The inner loop of `p` starts in a different place each time, but how many times does it run? For `q`, write down the first few amounts and add them. For question 4, write down how many items are copied at the first, second and third resize.

## Hint 3

`r` costs 3N on the top level. The next level has two calls that cost 3N/2 each. What does every level cost, and how many are there?

## Solution

1. `N^2`. The inner loop always runs N/2 times.
2. `N`. N + N/2 + N/4 + ... is less than 2N.
3. `N log N`. Each of the log N levels costs about 3N.
4. `N^2`. The copies are 10 + 20 + 30 + ... up to N.
5. `log N`
6. `N`. The tree is one long path.

## Why it works

Most of these are one of two sums. If the terms grow by adding a fixed amount, as in question 4, the total is Θ(N²). If they grow or shrink by a factor, as in `q`, the biggest term decides and the total is Θ(N).

Questions 5 and 6 are about the same kind of tree with the same N. The time depends on the height, and the height depends on how the tree was built.
