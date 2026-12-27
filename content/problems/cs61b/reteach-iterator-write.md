---
id: reteach-iterator-write
title: Two small iterators
area: cs61b
type: write
topic: iterators
pattern: iterator with one field
difficulty: 1
minutes: 20
day: 24
runner: java
javaFile: reteach24/NumberIterators.java
javaTest: reteach24/NumberIteratorsTest.java
---
## Prompt

`NumberIterators` in `reteach24/NumberIterators.java` holds two small iterator classes. Each one walks over an `int[]` without changing it. Do them in order.

- `NeighborSums` gives the sum of each pair of neighbors. For `{1, 4, 2}` it gives 5, then 6. An array with fewer than two numbers gives nothing.
- `UntilNegative` gives the numbers from the start, and stops for good before the first negative one. For `{3, 0, 8, -1, 5}` it gives 3, 0, 8.

In both, `next()` throws `NoSuchElementException` when nothing is left. The array field is given. You add the rest.

## Starter

```java
package reteach24;

import java.util.Iterator;
import java.util.NoSuchElementException;

/** Day 24, second look: two iterators over an array of ints. Neither one changes the array. */
public class NumberIterators {

    /** Gives the sum of each pair of neighbors. {1, 4, 2} gives 5, then 6. */
    public static class NeighborSums implements Iterator<Integer> {
        private int[] nums;
        // Add a field.

        public NeighborSums(int[] nums) {
            this.nums = nums;
        }

        @Override
        public boolean hasNext() {
            throw new UnsupportedOperationException("TODO: NeighborSums.hasNext");
        }

        @Override
        public Integer next() {
            throw new UnsupportedOperationException("TODO: NeighborSums.next");
        }
    }

    /** Gives numbers from the start and stops before the first negative one. */
    public static class UntilNegative implements Iterator<Integer> {
        private int[] nums;
        // Add a field.

        public UntilNegative(int[] nums) {
            this.nums = nums;
        }

        @Override
        public boolean hasNext() {
            throw new UnsupportedOperationException("TODO: UntilNegative.hasNext");
        }

        @Override
        public Integer next() {
            throw new UnsupportedOperationException("TODO: UntilNegative.next");
        }
    }
}
```

## Hint 1

Write each one as an ordinary `for` loop that prints. What is the condition of each loop?

## Hint 2

Both keep one index. For `NeighborSums`, the last useful index isn't the last index of the array. For `UntilNegative`, the condition has two parts: still inside the array, and the number here isn't negative. Which part has to be tested first?

## Hint 3

```java
int result = nums[index] + nums[index + 1];
index += 1;
return result;
```

What must `hasNext` check so that `index + 1` is always a real box?

## Solution

```java
package reteach24;

import java.util.Iterator;
import java.util.NoSuchElementException;

/** Day 24, second look: two iterators over an array of ints. Neither one changes the array. */
public class NumberIterators {

    /** Gives the sum of each pair of neighbors. {1, 4, 2} gives 5, then 6. */
    public static class NeighborSums implements Iterator<Integer> {
        private int[] nums;
        private int index = 0;

        public NeighborSums(int[] nums) {
            this.nums = nums;
        }

        @Override
        public boolean hasNext() {
            return index + 1 < nums.length;
        }

        @Override
        public Integer next() {
            if (!hasNext()) {
                throw new NoSuchElementException();
            }
            int result = nums[index] + nums[index + 1];
            index += 1;
            return result;
        }
    }

    /** Gives numbers from the start and stops before the first negative one. */
    public static class UntilNegative implements Iterator<Integer> {
        private int[] nums;
        private int index = 0;

        public UntilNegative(int[] nums) {
            this.nums = nums;
        }

        @Override
        public boolean hasNext() {
            return index < nums.length && nums[index] >= 0;
        }

        @Override
        public Integer next() {
            if (!hasNext()) {
                throw new NoSuchElementException();
            }
            int result = nums[index];
            index += 1;
            return result;
        }
    }
}
```

## Why it works

`UntilNegative` doesn't need to search ahead. It stops at the first bad number and never passes it, so `hasNext` can answer by looking at one box. An iterator that *skips* bad numbers can't do that, which is why it has to look ahead.

In both, `next` calls `hasNext` first, so the array is never read out of range.
