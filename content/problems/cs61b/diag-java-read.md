---
id: diag-java-read
title: Read Java with what you know
area: cs61b
type: trace
topic: java basics
pattern: loop and accumulate
difficulty: 1
minutes: 8
day: 1
runner: none
answers:
  - ["31"]
  - ["3", "3 times", "three"]
  - ["0"]
  - ["-1"]
---
## Prompt

You haven't studied Java yet. Read this the way you would read Python. `int[] nums` is a list of whole numbers, and `nums.length` is `len(nums)`.

```java
public static int mystery(int[] nums) {
    int total = 0;
    for (int i = 0; i < nums.length; i += 1) {
        if (nums[i] > 10) {
            total += nums[i];
        } else {
            total -= 1;
        }
    }
    return total;
}
```

1. What does `mystery` return for the numbers 12, 3, 20?
2. For those three numbers, how many times does the body of the loop run?
3. What does it return for an empty array?
4. What does it return for an array that holds only 10?

## Hint 1

Rewrite the `for` line in Python. The three parts between the parentheses are: where `i` starts, when to keep going, and what happens to `i` after each pass.

## Hint 2

Make a table with a column for `i`, one for `nums[i]` and one for `total`. Fill in one row per pass.

## Hint 3

The loop is `for i in range(len(nums))`. After the first pass on 12, 3, 20, `total` is 12. Check question 4 carefully: is 10 greater than 10?

## Solution

1. `31`. The total goes 12, then 11, then 31.
2. `3`
3. `0`
4. `-1`

## Why it works

The method adds each number above 10 and subtracts 1 for each number that isn't. With an empty array the condition `i < nums.length` is false at once, so `total` is returned as it started. 10 isn't greater than 10, so it takes the `else` path.
