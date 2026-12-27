---
id: countdown-iterator
title: Countdown
area: cs61b
type: write
topic: iterators
pattern: iterator with one field
difficulty: 1
minutes: 20
day: 18
runner: java
javaFile: day18/Countdown.java
javaTest: day18/CountdownTest.java
compareWith:
  id: fill-has-next
  because: "a single number says what the next answer is"
links: [61b-disc04-fa26]
---
## Prompt

`Countdown` in `day18/Countdown.java` stands for the numbers from `start` down to 1. This should print 3, 2, 1:

```java
for (int n : new Countdown(3)) {
    System.out.println(n);
}
```

- `Countdown(start)` throws `IllegalArgumentException` if `start` is negative. A start of 0 is allowed and gives nothing.
- `iterator()` returns a new iterator each time, so the same `Countdown` can be looped over twice.
- The iterator's `next()` throws `NoSuchElementException` when nothing is left.
- `sum()` adds up all the numbers **using a for-each loop over this object**.

You write the iterator class yourself, inside `Countdown`.

## Starter

```java
package day18;

import java.util.Iterator;
import java.util.NoSuchElementException;

/** Day 18: the numbers from start down to 1. You can use it in a for-each loop. */
public class Countdown implements Iterable<Integer> {

    private int start;

    /** Throws IllegalArgumentException if start is negative. */
    public Countdown(int start) {
        throw new UnsupportedOperationException("TODO: constructor");
    }

    /** Returns a new iterator that begins at start. Write its class as a private inner class below. */
    @Override
    public Iterator<Integer> iterator() {
        throw new UnsupportedOperationException("TODO: iterator");
    }

    /** Returns the sum of all the numbers. Uses a for-each loop over this object. */
    public int sum() {
        throw new UnsupportedOperationException("TODO: sum");
    }
}
```

## Hint 1

Which object holds the starting number, and which holds the current place? Are they the same object?

## Hint 2

`Countdown` keeps `start` and never changes it. The inner class has one field, set from `start`, that goes down. In `sum`, the thing you loop over is `this`.

## Hint 3

```java
private class DownIterator implements Iterator<Integer> {
    private int current = start;

    // hasNext and next go here
}
```

For which values of `current` is there still something to return?

## Solution

```java
package day18;

import java.util.Iterator;
import java.util.NoSuchElementException;

/** Day 18: the numbers from start down to 1. You can use it in a for-each loop. */
public class Countdown implements Iterable<Integer> {

    private int start;

    /** Throws IllegalArgumentException if start is negative. */
    public Countdown(int start) {
        if (start < 0) {
            throw new IllegalArgumentException("start can't be negative, got " + start);
        }
        this.start = start;
    }

    /** Returns a new iterator that begins at start. Write its class as a private inner class below. */
    @Override
    public Iterator<Integer> iterator() {
        return new DownIterator();
    }

    /** Returns the sum of all the numbers. Uses a for-each loop over this object. */
    public int sum() {
        int total = 0;
        for (int n : this) {
            total += n;
        }
        return total;
    }

    private class DownIterator implements Iterator<Integer> {
        private int current = start;

        @Override
        public boolean hasNext() {
            return current > 0;
        }

        @Override
        public Integer next() {
            if (!hasNext()) {
                throw new NoSuchElementException();
            }
            int result = current;
            current -= 1;
            return result;
        }
    }
}
```

## Why it works

If `next` changed `start` itself, the first loop would use up the countdown and the second would print nothing. Keeping the place in a separate object is the whole reason `Iterable` and `Iterator` are two interfaces.

Compare with "A range you can step through". Both are one-field iterators because a single number says what the next answer is. This one can start again, since each loop gets a new iterator.
