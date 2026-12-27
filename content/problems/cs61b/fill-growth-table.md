---
id: fill-growth-table
title: Predict the next run
area: cs61b
type: fill
topic: asymptotics
pattern: doubling
difficulty: 1
minutes: 8
day: 20
runner: none
answers:
  - ["6", "6 ms", "6ms"]
  - ["12", "12 ms", "12ms"]
  - ["20", "20 ms", "20ms"]
  - ["80", "80 ms", "80ms"]
  - ["16", "16 ms", "16ms"]
  - ["128", "128 ms", "128ms"]
  - ["N^2", "Θ(N^2)", "theta(N^2)", "theta N^2", "big theta(N^2)", "N²", "Θ(N²)", "theta(N²)", "theta N²", "big theta(N²)", "N**2", "Θ(N**2)", "theta(N**2)", "theta N**2", "big theta(N**2)", "N*N", "Θ(N*N)", "theta(N*N)", "theta N*N", "big theta(N*N)", "N squared", "Θ(N squared)", "theta(N squared)", "theta N squared", "big theta(N squared)", "quadratic"]
  - ["1", "Θ(1)", "theta(1)", "theta 1", "big theta(1)", "constant"]
  - ["N", "Θ(N)", "theta(N)", "theta N", "big theta(N)", "linear"]
links: [61b-lab07-fa26]
---
## Prompt

A program was timed once, with N = 1000. Predict the other times in milliseconds from the order of growth. Assume the pattern holds exactly.

Then go the other way: three more programs were timed at three sizes. Name each order of growth. Write it like `N`, `log N`, `N^2` or `1`.

## Starter

```text
growth        N = 1000    N = 2000    N = 4000
N             3           __1__       __2__
N^2           5           __3__       __4__
N^3           2           __5__       __6__

growth        N = 1000    N = 2000    N = 4000
__7__         7           28          112
__8__         9           9           9
__9__         4           8           16
```

## Hint 1

If N doubles, what happens to N²? Try it with 10 and 20.

## Hint 2

You don't need the size of N, only what it was multiplied by. Doubling N multiplies N² by 2 × 2 and N³ by 2 × 2 × 2. For the second table, divide each time by the one before it.

## Hint 3

From N = 1000 to N = 4000 is two doublings, so apply the same factor twice.

## Solution

```text
growth        N = 1000    N = 2000    N = 4000
N             3           6           12
N^2           5           20          80
N^3           2           16          128

growth        N = 1000    N = 2000    N = 4000
N^2           7           28          112
1             9           9           9
N             4           8           16
```

## Why it works

The constant in front never shows up in the ratio. A Θ(N²) program might take 5 ms or 7 ms at the start, but both take 4 times as long when N doubles. So timing a program at N and 2N and dividing tells you its growth, even on a slow laptop.
