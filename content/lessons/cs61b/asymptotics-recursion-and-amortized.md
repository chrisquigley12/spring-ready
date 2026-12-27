---
id: asymptotics-recursion-and-amortized
title: Recursion and amortized cost
area: cs61b
day: 21
minutes: 20
summary: "Find the cost of a recursive method by drawing its calls, and see why array resizing is cheap on average."
links: [61b-textbook-ch14, 61b-lec16-slides-fa26, 61b-disc06-fa26, 61b-textbook-ch08]
---
## Recall

Answer from memory. The lesson to check is "Counting work as N grows" (Day 20).

1. What are the orders of growth of 1 + 2 + 3 + ... + N and 1 + 2 + 4 + ... + N?
2. How many times can you halve 1,000 before you reach 1, roughly?

## Draw the calls

A recursive method has no loop to count, so draw a tree of its calls. Ask three questions:

1. How much work does one call do, **not counting** the calls it makes?
2. How many calls are on each level, and what does the whole level cost?
3. How many levels are there?

Then add up the levels.

## Four shapes

This method counts every call, so you can check each shape:

```java
static long calls = 0;

static void one(int N) {
    calls += 1;
    if (N > 1) {
        one(N - 1);
    }
}

static void half(int N) {
    calls += 1;
    if (N > 1) {
        half(N / 2);
    }
}

static void twoHalves(int N) {
    calls += 1;
    if (N > 1) {
        twoHalves(N / 2);
        twoHalves(N / 2);
    }
}

static void twice(int N) {
    calls += 1;
    if (N > 1) {
        twice(N - 1);
        twice(N - 1);
    }
}

void main() {
    one(16);
    IO.println(calls); // 16
    calls = 0;
    half(16);
    IO.println(calls); // 5
    calls = 0;
    twoHalves(16);
    IO.println(calls); // 31
    calls = 0;
    twice(16);
    IO.println(calls); // 65535
}
```

| Shape | Levels | Calls per level | Total, if each call does constant work |
|---|---|---|---|
| `one` | N | 1 | Θ(N) |
| `half` | log N | 1 | Θ(log N) |
| `twoHalves` | log N | 1, 2, 4, ... N | Θ(N) |
| `twice` | N | 1, 2, 4, ... | Θ(2ᴺ) |

`half` is binary search. `twice` is the slow Fibonacci pattern.

## When each call does more work

Suppose each call also runs a loop over its own N. For two calls on halves, the top level costs N. The next level has two calls that cost N/2 each, which is N again. Every level costs N, and there are about log N levels: Θ(N log N). That is merge sort.

If there is only **one** call on a half, the levels cost N, N/2, N/4, ... and the sum is about 2N: Θ(N).

## Amortized cost

On Day 12, `addLast` was usually one step but sometimes copied the whole array. What is its cost?

Count the copies for a whole run. Start with 1 box and double when full. For 16 adds, the copies happen when the array holds 1, 2, 4 and 8 items: 1 + 2 + 4 + 8 = 15 copies. For N adds it is less than 2N, because that is the second sum again.

So N calls cost less than N stores plus 2N copies. Spread evenly, that is at most 3 steps each. The **amortized** cost of `addLast` is Θ(1): the average over a long run of calls, even though one single call can be Θ(N).

Growing by a fixed number of boxes doesn't work. The copies are then 10 + 20 + 30 + ... + N, the first sum, which is Θ(N²) in total and Θ(N) for each add.

## Worked example

**Task:** find the order of growth.

```java
static long work = 0;

static void mystery(int N) {
    if (N <= 1) {
        return;
    }
    for (int i = 0; i < N; i += 1) {
        work += 1;
    }
    mystery(N - 1);
}
```

1. *One call:* N steps for its own loop.
2. *Each level:* one call. The costs are N, N - 1, N - 2, down to 2.
3. *Levels:* about N.
4. *Add:* N + (N - 1) + ... + 2 is the first sum. Θ(N²).

## Your turn

Change the last line of `mystery` to `mystery(N / 2)`. What is the order of growth now? What if there are two such lines?

## Common mistakes

- **Counting only the levels.** `twoHalves` has log N levels but Θ(N) calls.
- **Assuming two recursive calls means 2ᴺ.** It depends on how much N shrinks: by one, or by half.
- **Calling amortized the same as best case.** It is an average over many calls in a row, including the expensive ones.
