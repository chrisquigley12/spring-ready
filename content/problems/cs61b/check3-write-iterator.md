---
id: check3-write-iterator
title: "Checkpoint 3: expand the counts"
area: cs61b
type: write
topic: iterators
pattern: look ahead
difficulty: 2
minutes: 20
day: 23
runner: java
javaFile: check3/ExpandingIterator.java
javaTest: check3/ExpandingIteratorTest.java
---
## Prompt

A compact way to store repeated words is two arrays: `counts` and `words`. Word `i` stands for `counts[i]` copies of `words[i]`. Write `ExpandingIterator` in `check3/ExpandingIterator.java`, which hands out every copy, one at a time.

With counts `{2, 0, 1}` and words `{"la", "do", "mi"}`, the iterator gives `la`, `la`, `mi`.

- `ExpandingIterator(counts, words)` sets up the iterator. Assume that the arrays have the same length and no count is negative.
- `hasNext()` can be called any number of times.
- `next()` throws `NoSuchElementException` when nothing is left.

Counts can be 0, anywhere and several in a row. **Don't change the arrays**, and don't build a list of all the words: a count can be 2 billion.

## Starter

```java
package check3;

import java.util.Iterator;
import java.util.NoSuchElementException;

/** Checkpoint 3: hands out counts[i] copies of words[i], for each i in order. */
public class ExpandingIterator implements Iterator<String> {

    // Add your fields.

    /** Assume the arrays have the same length and no count is negative. Doesn't change them. */
    public ExpandingIterator(int[] counts, String[] words) {
        throw new UnsupportedOperationException("TODO: constructor");
    }

    /** Returns true if there is a word left. Safe to call many times. */
    @Override
    public boolean hasNext() {
        throw new UnsupportedOperationException("TODO: hasNext");
    }

    /** Returns the next word. Throws NoSuchElementException if there is none. */
    @Override
    public String next() {
        throw new UnsupportedOperationException("TODO: next");
    }
}
```

## Hint 1

What two numbers tell you exactly where you are?

## Hint 2

Keep the index of the current word and how many copies of it you have handed out. After each `next`, and once at the start, move forward past every word that has no copies left. Then `hasNext` is one comparison.

## Hint 3

```java
while (index < counts.length && used == counts[index]) {
    index += 1;
    used = 0;
}
```

Which two places need this loop?

## Solution

```java
package check3;

import java.util.Iterator;
import java.util.NoSuchElementException;

/** Checkpoint 3: hands out counts[i] copies of words[i], for each i in order. */
public class ExpandingIterator implements Iterator<String> {

    private int[] counts;
    private String[] words;
    private int index = 0;
    /** How many copies of words[index] have been handed out. */
    private int used = 0;

    /** Assume the arrays have the same length and no count is negative. Doesn't change them. */
    public ExpandingIterator(int[] counts, String[] words) {
        this.counts = counts;
        this.words = words;
        skipFinished();
    }

    /** Returns true if there is a word left. Safe to call many times. */
    @Override
    public boolean hasNext() {
        return index < counts.length;
    }

    /** Returns the next word. Throws NoSuchElementException if there is none. */
    @Override
    public String next() {
        if (!hasNext()) {
            throw new NoSuchElementException();
        }
        String result = words[index];
        used += 1;
        skipFinished();
        return result;
    }

    /** Moves past every word that has no copies left. */
    private void skipFinished() {
        while (index < counts.length && used == counts[index]) {
            index += 1;
            used = 0;
        }
    }
}
```

## Why it works

Between calls, `index` is either past the end or on a word with at least one copy left. A count of 0 is a word that is used up before it starts, so the same loop that moves on from a finished word also skips it.

It has to be a `while`. With an `if`, two zeros in a row would leave you on a word with nothing to give.
