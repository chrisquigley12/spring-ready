---
id: debugger-basics
title: Stop a program and look inside
area: cs61b
day: 8
minutes: 20
summary: "Breakpoints, stepping and conditions in IntelliJ, used to test a guess about a bug."
links: [61b-intellij-debug-tutorial, 61b-lab02-fa26, 61b-java-visualizer-plugin]
---
## Recall

Answer from memory. The lesson to check is "Write the test first" (Day 8).

1. In a Truth message, what is the difference between `expected` and `but was`?
2. How do you find bugs in Python today? What do you have to change in the code to do it?

## The idea

A **debugger** pauses your program while it runs and shows every variable. You don't have to guess what to print, and there is nothing to clean up afterward.

It works best with a question in mind. Before each step, say what you think each variable will be. The first time you are wrong, you have found the bug or something you misunderstood.

## The controls

| Control | What it does |
|---|---|
| Breakpoint | Click in the margin beside the line number. A red dot appears, and the program pauses **before** that line runs |
| Debug | Click a test's green arrow and choose the option with Debug in its name |
| Step Over | Run this line and pause on the next one |
| Step Into | Go inside the method this line calls |
| Step Out | Finish this method and pause where it was called |
| Resume | Run on to the next breakpoint |

While the program is paused, the lower panel lists the open calls on one side and the variables on the other. That list of calls is the call stack from Day 6. Click a call to see its variables.

If you installed Java Visualizer, its tab in the same panel draws the boxes and arrows.

## Stop only when it matters

If a loop runs 500 times, right-click the red dot and type a condition, such as `i == 499`. The program pauses only when it is true.

You can also evaluate an expression while paused. Type `nums[i] == nums[i - 1]` and see its value now.

## Worked example

**Task:** `longestRun` should return the length of the longest run of equal neighbors. For {5, 5, 2, 7, 7, 7} it should be 3.

```java
public static int longestRun(int[] nums) {
    int best = 1;
    int run = 1;
    for (int i = 1; i < nums.length; i += 1) {
        if (nums[i] == nums[i - 1]) {
            run += 1;
        }
        if (run > best) {
            best = run;
        }
    }
    return best;
}
```

```java
IO.println(longestRun(new int[] {5, 5, 2, 7, 7, 7})); // 4
```

It says 4. Work it through:

1. *Which input fails, and is there a smaller one?* {5, 5, 2, 7, 7} should give 2 and gives 3. Use that.
2. *What do I expect?* After `i = 1`, `run` is 2. At `i = 2` the value changes, so `run` should go back to 1.
3. *Where do I look?* Put a breakpoint on `if (run > best)` and debug.
4. *Step and compare.* At `i = 1`, `run` is 2, as expected. Resume. At `i = 2`, `run` is still 2. I expected 1.
5. *Why?* Nothing in the loop ever sets `run` back. There is no `else`.
6. *Smallest fix.*

```java
public static int longestRunFixed(int[] nums) {
    int best = 1;
    int run = 1;
    for (int i = 1; i < nums.length; i += 1) {
        if (nums[i] == nums[i - 1]) {
            run += 1;
        } else {
            run = 1;
        }
        if (run > best) {
            best = run;
        }
    }
    return best;
}
```

```java
IO.println(longestRunFixed(new int[] {5, 5, 2, 7, 7, 7})); // 3
IO.println(longestRunFixed(new int[] {})); // 1
```

7. *Run every test again.* The last line shows a second bug: an empty array has no run, so the answer should be 0. What would you add?

## Your turn

Open your median method, or any method you have finished. Set a breakpoint on its first line and debug one test. Write down your prediction for every variable, then step to the end. Did anything surprise you? Then do the bug hunt.

## Common mistakes

- **Running instead of debugging.** With the plain Run option, breakpoints are ignored and the program goes straight through.
- **Stepping into library code.** You land in a file you didn't write. Use Step Out, then Step Over.
- **Changing code before you know the cause.** If you can't say in one sentence what is wrong, step again. Random edits often hide the bug instead of fixing it.
