---
id: filtering-iterator
title: Keep only some items
area: cs61b
type: write
topic: iterators
pattern: look ahead
difficulty: 3
minutes: 30
day: 19
runner: java
javaFile: day19/FilteringIterator.java
javaTest: day19/FilteringIteratorTest.java
links: [61b-exam-mt1-fa25]
---
## Prompt

`FilteringIterator<T>` in `day19/FilteringIterator.java` wraps another iterator and passes on only the items that a `Rule` accepts. The order stays the same.

`Rule<T>` is a small interface inside the class with one method, `boolean accepts(T x)`. It is given.

- `FilteringIterator(source, rule)` sets everything up.
- `hasNext()` returns whether there is an accepted item left. It must be safe to call many times.
- `next()` returns the next accepted item, or throws `NoSuchElementException`.
- `count(source, rule)` (static) returns how many items of `source` are accepted. Use a `FilteringIterator`.

The source can contain `null`, and a rule may accept `null`. You can't go backward in `source`, and you may not copy it into a list.

## Starter

```java
package day19;

import java.util.Iterator;
import java.util.NoSuchElementException;

/** Day 19: passes on only the items of another iterator that a rule accepts. */
public class FilteringIterator<T> implements Iterator<T> {

    /** Decides whether to keep an item. */
    public interface Rule<T> {
        boolean accepts(T x);
    }

    private Iterator<T> source;
    private Rule<T> rule;
    // Add the other fields you need.

    public FilteringIterator(Iterator<T> source, Rule<T> rule) {
        throw new UnsupportedOperationException("TODO: constructor");
    }

    /** Returns true if there is an accepted item left. Safe to call many times. */
    @Override
    public boolean hasNext() {
        throw new UnsupportedOperationException("TODO: hasNext");
    }

    /** Returns the next accepted item. Throws NoSuchElementException if there is none. */
    @Override
    public T next() {
        throw new UnsupportedOperationException("TODO: next");
    }

    /** Returns how many items of source the rule accepts. */
    public static <T> int count(Iterator<T> source, Rule<T> rule) {
        throw new UnsupportedOperationException("TODO: count");
    }
}
```

## Hint 1

When someone calls `hasNext()`, what would you like to know already?

## Hint 2

Keep the next accepted item in a field, together with a `boolean` that says whether that field holds anything. Write one private method that searches `source` for the next accepted item and fills in both. Call it once at the start and once every time an item is handed out.

## Hint 3

```java
private void findNext() {
    ready = false;
    while (source.hasNext() && !ready) {
        waiting = source.next();
        // is this one good enough to stop?
    }
}
```

What does `ready` tell you when the source runs out?

## Solution

```java
package day19;

import java.util.Iterator;
import java.util.NoSuchElementException;

/** Day 19: passes on only the items of another iterator that a rule accepts. */
public class FilteringIterator<T> implements Iterator<T> {

    /** Decides whether to keep an item. */
    public interface Rule<T> {
        boolean accepts(T x);
    }

    private Iterator<T> source;
    private Rule<T> rule;
    /** The next accepted item. Means nothing unless ready is true. */
    private T waiting;
    private boolean ready;

    public FilteringIterator(Iterator<T> source, Rule<T> rule) {
        this.source = source;
        this.rule = rule;
        findNext();
    }

    /** Returns true if there is an accepted item left. Safe to call many times. */
    @Override
    public boolean hasNext() {
        return ready;
    }

    /** Returns the next accepted item. Throws NoSuchElementException if there is none. */
    @Override
    public T next() {
        if (!hasNext()) {
            throw new NoSuchElementException();
        }
        T result = waiting;
        findNext();
        return result;
    }

    /** Returns how many items of source the rule accepts. */
    public static <T> int count(Iterator<T> source, Rule<T> rule) {
        FilteringIterator<T> kept = new FilteringIterator<>(source, rule);
        int total = 0;
        while (kept.hasNext()) {
            kept.next();
            total += 1;
        }
        return total;
    }

    /** Takes items from source until the rule accepts one or source runs out. */
    private void findNext() {
        ready = false;
        while (source.hasNext() && !ready) {
            waiting = source.next();
            ready = rule.accepts(waiting);
        }
    }
}
```

## Why it works

Between calls, either an accepted item is waiting or nothing is left. `hasNext` just reports which one. All the searching is in `findNext`, and nobody outside can tell when it happens.

The `boolean` matters because `null` can be a real item here. A version that tests `waiting != null` passes most tests, then stops early on a list with a `null` in it.
