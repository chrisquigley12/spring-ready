---
id: asymptotics-counting
title: Counting work as N grows
area: cs61b
day: 20
minutes: 20
summary: "Describe how running time grows with input size, by counting steps and keeping only what matters."
links: [61b-textbook-ch12, 61b-textbook-ch13, 61b-lec13-slides-fa26, 61b-lec15-slides-fa26, 61b-disc05-fa26]
---
## Recall

Answer from memory. The lesson to check is "Lists backed by an array" (Day 12).

1. Growing an array by one box each time cost about 5 billion copies for 100,000 adds. What did doubling cost, roughly?
2. How many times does the body of `for (int i = 3; i < 10; i += 1)` run?

## Count steps, not seconds

Seconds depend on the laptop. The number of steps doesn't. So we count how often some step runs, as a function of the input size, called **N**. Pick a step that runs at least as often as any other. That step is the **cost model**.

```java
static int pairsChecked(int N) {
    int steps = 0;
    for (int i = 0; i < N; i += 1) {
        for (int j = i + 1; j < N; j += 1) {
            steps += 1;
        }
    }
    return steps;
}
```

```java
IO.println(pairsChecked(10)); // 45
IO.println(pairsChecked(100)); // 4950
IO.println(pairsChecked(1000)); // 499500
```

Make N ten times bigger and the work grows about a hundred times.

## Keep what matters

The exact count above is (N² - N) / 2. For large N only the N² matters. The **order of growth** is what is left after two steps:

1. Drop the smaller terms: N² / 2.
2. Drop the constant in front: N².

We write this with a **Theta**: the count is in Θ(N²). Read it as "grows like N squared".

| Order of growth | Doubling N makes the work | Typical code |
|---|---|---|
| Θ(1) | the same | an array read |
| Θ(log N) | one step more | halve what is left |
| Θ(N) | 2 times | one loop |
| Θ(N log N) | a bit over 2 times | halve, with a full pass at each level |
| Θ(N²) | 4 times | a loop in a loop |
| Θ(2ᴺ) | the square of what it was | try every subset |

## Two sums to know by heart

- 1 + 2 + 3 + ... + N is in **Θ(N²)**. It is about half of an N by N square.
- 1 + 2 + 4 + ... + N is in **Θ(N)**. The last term is about as big as all the others together.

Don't multiply "outer times inner" by habit. In this loop the inner work doubles each time, so the total is the second sum:

```java
static int doublingWork(int N) {
    int steps = 0;
    for (int i = 1; i <= N; i *= 2) {
        for (int j = 0; j < i; j += 1) {
            steps += 1;
        }
    }
    return steps;
}
```

```java
IO.println(doublingWork(1024)); // 2047
IO.println(doublingWork(2048)); // 4095
```

Doubling N doubles the work: Θ(N), not Θ(N log N).

## Worst case, and big O

Some code can stop early. A search might find its answer at once or never. Then one Theta can't describe every input, so say which case you mean: "Θ(1) in the best case and Θ(N) in the worst case".

**Big O** means "grows no faster than". A search that is Θ(N) at worst is O(N) for every input. It is an upper limit, so O(N²) is also true, just less useful. Think of Θ as =, and O as ≤.

## Worked example

**Task:** what is the worst-case order of growth of this method, where N is `a.length`?

```java
static boolean hasRepeat(int[] a) {
    for (int i = 0; i < a.length; i += 1) {
        for (int j = i + 1; j < a.length; j += 1) {
            if (a[i] == a[j]) {
                return true;
            }
        }
    }
    return false;
}
```

1. *What is the worst case?* No repeats, so it never returns early.
2. *Which step do I count?* The `==`. It runs more often than anything outside the inner loop.
3. *How often does it run for each `i`?* N - 1 times, then N - 2, down to 0.
4. *Add it up.* 0 + 1 + ... + (N - 1). That is the first sum: Θ(N²).
5. *Best case?* The first two items match. One comparison: Θ(1).

## Your turn

What is the order of growth if the inner loop starts at `j = 0` instead of `i + 1`? What if it stops at `j < 10`?

## Common mistakes

- **Counting loops instead of steps.** Two nested loops aren't always N².
- **Calling the best case "small N".** The best case is about *which* input of size N, not a small one.
- **Missing hidden loops.** `list.contains(x)` on an `ArrayList` is a loop. So is `s += c` on a long string.
- **Keeping constants.** Θ(3N² + N) is written Θ(N²).
