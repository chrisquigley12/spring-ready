---
id: trace-iterator-state
title: Two bookmarks
area: cs61b
type: trace
topic: iterators
pattern: iterator state
difficulty: 1
minutes: 8
day: 18
runner: none
answers:
  - ["a", "\"a\""]
  - ["b", "\"b\""]
  - ["a", "\"a\""]
  - ["true", "yes"]
  - ["c", "\"c\""]
  - ["NoSuchElementException", "no such element exception", "nosuchelement", "it throws NoSuchElementException", "throws NoSuchElementException"]
  - ["b", "\"b\""]
links: [61b-textbook-ch11-3]
---
## Prompt

```java
class Letters implements Iterable<String> {
    String[] items = {"a", "b", "c"};

    @Override
    public Iterator<String> iterator() {
        return new LettersIterator();
    }

    class LettersIterator implements Iterator<String> {
        int index = 0;

        @Override
        public boolean hasNext() {
            return index < items.length;
        }

        @Override
        public String next() {
            if (!hasNext()) {
                throw new NoSuchElementException();
            }
            index += 1;
            return items[index - 1];
        }
    }
}
```

```java
Letters letters = new Letters();
Iterator<String> x = letters.iterator();
Iterator<String> y = letters.iterator();
```

These calls run in order. What does each one return? If it throws, name the exception.

1. `x.next()`
2. `x.next()`
3. `y.next()`
4. `x.hasNext()` is called three times. What does the third call return?
5. `x.next()`
6. `x.next()`
7. `y.next()`

## Hint 1

How many `index` variables exist? What creates each one?

## Hint 2

Make a small table with a column for `x` and a column for `y`. Write the value of `index` in each. Only `next` changes it.

## Hint 3

After question 2, `x`'s index is 2 and `y`'s is still 0. What does `hasNext` do to `x`'s index?

## Solution

1. `a`
2. `b`
3. `a`. `y` has its own index.
4. `true`. Asking doesn't move the bookmark.
5. `c`
6. `NoSuchElementException`
7. `b`. What happened to `x` doesn't matter to `y`.

## Why it works

Each call to `iterator()` builds a new object with its own `index`. Both read the same `items`, but each keeps its own place. That is what makes a loop inside a loop over the same collection work.

`hasNext` only reads, so it can be called any number of times.
