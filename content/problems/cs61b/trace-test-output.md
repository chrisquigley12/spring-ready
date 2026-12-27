---
id: trace-test-output
title: Which tests pass?
area: cs61b
type: trace
topic: testing
pattern: read a failing test
difficulty: 1
minutes: 6
day: 8
runner: none
answers:
  - ["pass", "passes", "yes", "it passes"]
  - ["fail", "fails", "no", "it fails"]
  - ["1"]
  - ["pass", "passes", "yes", "it passes"]
  - ["0"]
---
## Prompt

`countEvens` should return how many even numbers are in the array. It has a bug.

```java
public static int countEvens(int[] nums) {
    int count = 0;
    for (int i = 1; i < nums.length; i += 1) {
        if (nums[i] % 2 == 0) {
            count += 1;
        }
    }
    return count;
}
```

```java
@Test
public void mixedNumbers() {
    assertThat(countEvens(new int[] {1, 2, 4})).isEqualTo(2);
}

@Test
public void evenNumberFirst() {
    assertThat(countEvens(new int[] {6, 1, 8})).isEqualTo(2);
}

@Test
public void emptyArray() {
    assertThat(countEvens(new int[] {})).isEqualTo(0);
}
```

1. Does `mixedNumbers` pass or fail?
2. Does `evenNumberFirst` pass or fail?
3. The message for `evenNumberFirst` says `expected: 2`. What number comes after `but was :`?
4. Does `emptyArray` pass or fail?
5. Which index does the loop never look at?

## Hint 1

A test compares what the code **really** returns with what it should return. Run the buggy code in your head, not the code you wish were there.

## Hint 2

Write down the values of `i` the loop uses for an array of length 3. Is any value skipped? In which test does that matter?

## Hint 3

The loop starts at `i = 1`. In `mixedNumbers` the first value is odd. In `evenNumberFirst` it is even.

## Solution

1. `pass`
2. `fail`
3. `1`
4. `pass`
5. `0`

## Why it works

`mixedNumbers` passes by luck: the value the bug skips wouldn't have counted anyway. A passing test only shows that the code works for that input. Choose inputs where a mistake would show, such as a match in the first position, one in the last position, and an empty array.
