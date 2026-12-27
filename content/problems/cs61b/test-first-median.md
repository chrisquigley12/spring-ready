---
id: test-first-median
title: Write the tests first
area: cs61b
type: write
topic: testing
pattern: test first
difficulty: 2
minutes: 25
day: 8
runner: java
javaFile: day08/Median.java
javaTest: day08/MedianTest.java
compareWith:
  id: aliasing-tools
  because: the caller's array has to be the same after the call
---
## Prompt

The median is the middle value once the numbers are in order. With an even count, it is the average of the two middle values. The median of 3, 1, 2 is 2.0, and the median of 10, 1, 3, 2 is 2.5.

1. Open `day08/MyMedianTest.java` in the test folder. It has one test. Add at least four more **before** you write any other code.
2. Write `Median.median` in `day08/Median.java` until your own tests pass.
3. Only then run `day08/MedianTest.java`. If one of its tests fails and yours all passed, you found a case you missed. Add it to yours.

You may use `Arrays.sort`, which sorts an array in place. The array always has at least one value, and `median` must not change it.

## Starter

```java
package day08;

import java.util.Arrays;

/** Day 8: write your own tests in MyMedianTest first, then write this method. */
public class Median {

    /**
     * Returns the middle value of nums once it is put in order.
     * With an even number of values, returns the average of the two middle ones.
     * nums is in any order, has at least one value, and must not be changed.
     */
    public static double median(int[] nums) {
        throw new UnsupportedOperationException("TODO: median");
    }
}
```

## Hint 1

List kinds of input, not numbers: odd count, even count, one value... What else could go wrong? The prompt makes one promise about the array itself. How would you test that?

## Hint 2

Sort a copy, not the array you were given. Find the middle index with int division. For an even count, average the values at the middle index and the one before it. The answer can end in .5, so watch the division.

## Hint 3

```java
int[] sorted = Arrays.copyOf(nums, nums.length);
Arrays.sort(sorted);
int middle = sorted.length / 2;
```

For 4 values `middle` is 2. Which two positions do you need?

## Solution

```java
package day08;

import java.util.Arrays;

/** Day 8: write your own tests in MyMedianTest first, then write this method. */
public class Median {

    /**
     * Returns the middle value of nums once it is put in order.
     * With an even number of values, returns the average of the two middle ones.
     * nums is in any order, has at least one value, and must not be changed.
     */
    public static double median(int[] nums) {
        int[] sorted = Arrays.copyOf(nums, nums.length);
        Arrays.sort(sorted);
        int middle = sorted.length / 2;
        if (sorted.length % 2 == 1) {
            return sorted[middle];
        }
        return (sorted[middle - 1] + sorted[middle]) / 2.0;
    }
}
```

A good set of your own tests might cover:

```java
@Test
public void evenCountAveragesTheMiddleTwo() {
    assertThat(Median.median(new int[] {10, 1, 3, 2})).isWithin(1e-9).of(2.5);
}

@Test
public void oneValueIsItsOwnMedian() {
    assertThat(Median.median(new int[] {42})).isWithin(1e-9).of(42.0);
}

@Test
public void negativeNumbers() {
    assertThat(Median.median(new int[] {-2, -1})).isWithin(1e-9).of(-1.5);
}

@Test
public void doesNotChangeTheArray() {
    int[] nums = {3, 1, 2};
    Median.median(nums);
    assertThat(nums).isEqualTo(new int[] {3, 1, 2});
}
```

## Why it works

Writing tests first makes you decide what the method should do before you're attached to one way of doing it. The test most people miss is the last one. `Arrays.sort(nums)` gives the right median and quietly reorders the caller's data. Dividing by `2.0` keeps the half. `isWithin(1e-9)` is how you compare `double` values, because decimal arithmetic can be off by a tiny amount.

Both this and `aliasing-tools` depend on a copy because the caller's array has to be the same after the call.
