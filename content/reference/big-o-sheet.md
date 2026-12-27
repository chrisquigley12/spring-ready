---
id: big-o-sheet
title: "Order of growth sheet"
area: cs61b
summary: "How to find the order of growth of loops, recursion and common operations."
---
N is the input size.

## The notation

| Write | Read it as | Like |
|---|---|---|
| Θ(f) | grows at the same rate as f | = |
| O(f) | grows no faster than f | ≤ |
| Ω(f) | grows no slower than f | ≥ |

Drop smaller terms and constants: 3N² + 100N + 7 is in Θ(N²). The base of a log doesn't matter, because changing it only multiplies by a constant.

If the time depends on which input you get, say "best case" or "worst case".

## Slow to fast growth

1, log N, √N, N, N log N, N², N³, 2ᴺ, N!

| Growth | N = 10 | N = 1,000 | N = 1,000,000 |
|---|---|---|---|
| log₂ N | about 3 | about 10 | about 20 |
| N | 10 | 1,000 | 1,000,000 |
| N log₂ N | about 33 | about 10,000 | about 20 million |
| N² | 100 | 1,000,000 | a trillion |

At a billion simple steps per second, a trillion steps takes about 17 minutes.

## The two sums

- 1 + 2 + 3 + ... + N is Θ(N²).
- 1 + 2 + 4 + ... + N is Θ(N).

## Loops

| Loop | Runs |
|---|---|
| `for (int i = 0; i < N; i += 1)` | N times |
| `for (int i = 1; i < N; i *= 2)` | log N times |
| Inner loop with a fixed limit, like 100 | a constant, so ignore it |
| Inner loop to `i`, while `i` goes up by 1 | first sum: Θ(N²) in total |
| Inner loop to `i`, while `i` doubles | second sum: Θ(N) in total |

Look for hidden loops: `list.contains(x)`, `list.remove(0)`, `s += c` inside a loop, and `new int[N]`.

## Recursion

Find the work in one call, the cost of each level, and the number of levels.

| Calls | Own work | Total |
|---|---|---|
| one on N - 1 | 1 | Θ(N) |
| one on N - 1 | N | Θ(N²) |
| one on N / 2 | 1 | Θ(log N) |
| one on N / 2 | N | Θ(N) |
| two on N / 2 | 1 | Θ(N) |
| two on N / 2 | N | Θ(N log N) |
| two on N - 1 | 1 | Θ(2ᴺ) |

## Data structures

| Structure | Operation | Worst case |
|---|---|---|
| AList | add at the end | Θ(N) for one call, Θ(1) amortized |
| BST, bushy | search or insert | Θ(log N) |
| BST, one long path | search or insert | Θ(N) |
| Quick find | connect | Θ(N) |
| Quick find | isConnected | Θ(1) |
| Quick union | connect or isConnected | Θ(N) |
| Weighted quick union | connect or isConnected | Θ(log N) |
| `HashMap`, `HashSet` | get, put, contains | constant on average, with well-spread hash codes |

## Doubling test

Time the program at N and 2N, then divide.

| Ratio | Growth is probably |
|---|---|
| 1 | constant or log N |
| 2 | N, or N log N |
| 4 | N² |
| 8 | N³ |
