---
id: recursion-in-java
title: Recursion in Java
area: cs61b
day: 6
minutes: 12
summary: "The recursion you know from 61A, with types, a call stack picture, and private helper methods."
links: [61b-lec04-slides-fa26, 61b-textbook-ch03]
---
## Recall

Answer from memory. The lessons to check are both from Day 5.

1. When a method is called, what is copied into its parameters?
2. Why is `s != null && s.length() > 0` safe, but not the other way around?
3. From 61A: what two parts does every recursive function need?

## The same shape

```python
def count_down(n):
    if n == 0:
        return "liftoff"
    return str(n) + " " + count_down(n - 1)

print(count_down(3))
```

```java
public static String countDown(int n) {
    if (n == 0) {
        return "liftoff";
    }
    return n + " " + countDown(n - 1);
}
```

```java
IO.println(countDown(3)); // 3 2 1 liftoff
```

The three questions are the ones you know:

1. **What is the smallest input, and what is its answer?** That is the base case.
2. **What is a smaller version of the same problem?** That is the recursive call.
3. **If that call gives me the right answer, how do I finish?** That is the rest of the line.

You don't need to follow every call. Trust the smaller one and do one step.

## What happens while it runs

Each call gets its own boxes for its parameters. A call that is waiting for another one keeps its boxes until it gets an answer.

```text
countDown(3)   n: 3   waiting for countDown(2)
countDown(2)   n: 2   waiting for countDown(1)
countDown(1)   n: 1   waiting for countDown(0)
countDown(0)   n: 0   returns "liftoff"
```

The answers then travel back up. This pile of open calls is the **call stack**.

## Smaller for an array

You can't cheaply cut an array the way Python does with `nums[1:]`. Keep the whole array and pass a position instead. The problem gets smaller as the position moves.

The caller doesn't want to think about positions, so give them a simple public method and hide the extra parameter in a private **helper**:

```java
public static int max(int[] nums) {
    return maxFrom(nums, 0);
}

private static int maxFrom(int[] nums, int start) {
    if (start == nums.length - 1) {
        return nums[start];
    }
    return Math.max(nums[start], maxFrom(nums, start + 1));
}
```

```java
IO.println(max(new int[] {4, 9, 2})); // 9
```

## Worked example

**Task:** count how many times `c` appears in `s`, with no loop.

1. *Smallest input?* The empty string. The answer is 0.
2. *Smaller version?* Everything after the first character: `s.substring(1)`.
3. *How do I finish?* Take the count for the rest, and add 1 if the first character matches.

```java
public static int count(String s, char c) {
    if (s.isEmpty()) {
        return 0;
    }
    int inRest = count(s.substring(1), c);
    if (s.charAt(0) == c) {
        return 1 + inRest;
    }
    return inRest;
}
```

```java
IO.println(count("banana", 'a')); // 3
IO.println(count("", 'a')); // 0
```

4. *Does it always end?* Each call has a string one character shorter, so it reaches the empty string.

## Your turn

Write the three answers for this task, then the code: return the sum of the digits of a non-negative `n`, with recursion. Which operators make `n` smaller? You did this with a loop on Day 2.

## Common mistakes

- **No base case, or one you can jump over.** `if (n == 0)` with `n - 2` misses 0 when `n` is odd. You see `StackOverflowError`.
- **Forgetting `return` on the recursive line.** `countDown(n - 1);` alone throws the answer away. Java usually catches it with `missing return statement`.
- **Changing the answer in a local variable.** `int total = 0;` inside the method makes a new `total` for every call. Return the value instead.
