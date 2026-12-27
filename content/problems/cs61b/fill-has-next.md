---
id: fill-has-next
title: A range you can step through
area: cs61b
type: fill
topic: iterators
pattern: iterator with one field
difficulty: 1
minutes: 8
day: 18
runner: none
answers:
  - ["Iterator<Integer>"]
  - ["start"]
  - ["current < stop", "stop > current", "this.current < this.stop"]
  - ["!hasNext()", "hasNext() == false", "current >= stop", "!this.hasNext()"]
  - ["NoSuchElementException"]
  - ["current += step", "current = current + step", "current = step + current"]
  - ["result"]
---
## Prompt

`StepRange` works like Python's `range(start, stop, step)` for a positive `step`. `new StepRange(2, 9, 3)` gives 2, 5, 8. Fill in the blanks.

## Starter

```java
public class StepRange implements __1__ {
    private int current;
    private int stop;
    private int step;

    public StepRange(int start, int stop, int step) {
        this.current = __2__;
        this.stop = stop;
        this.step = step;
    }

    @Override
    public boolean hasNext() {
        return __3__;
    }

    @Override
    public Integer next() {
        if (__4__) {
            throw new __5__();
        }
        int result = current;
        __6__;
        return __7__;
    }
}
```

## Hint 1

If you wrote this as a `while` loop in Python, what would the condition be? What would the last line of the loop be?

## Hint 2

`current` always holds the number that `next` will return. So `hasNext` asks whether that number is still in range. `next` checks, saves, moves and returns, in that order.

## Hint 3

```java
int result = current;
```

Why does `next` need this variable? What would it return if it used `current` after moving?

## Solution

```java
public class StepRange implements Iterator<Integer> {
    private int current;
    private int stop;
    private int step;

    public StepRange(int start, int stop, int step) {
        this.current = start;
        this.stop = stop;
        this.step = step;
    }

    @Override
    public boolean hasNext() {
        return current < stop;
    }

    @Override
    public Integer next() {
        if (!hasNext()) {
            throw new NoSuchElementException();
        }
        int result = current;
        current += step;
        return result;
    }
}
```

## Why it works

The whole state is one number, and it always means "the next answer". `hasNext` can look at it without changing it. An empty range needs no special case: `current < stop` is false from the start.

The type inside `Iterator<...>` is `Integer`, not `int`, because type parameters must be object types. Java converts between the two for you.
