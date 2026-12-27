---
id: iterators-that-look-ahead
title: Iterators that look ahead
area: cs61b
day: 19
minutes: 15
summary: "When hasNext can't know the answer without searching, find the next item early and hold on to it."
links: [61b-disc04-fa26, 61b-disc05-sols-sp26, 61b-exam-mt1-fa25]
---
## Recall

Answer from memory. The lesson to check is "Iterators and Iterable" (Day 18).

1. What are the four steps inside `next`?
2. Why must `hasNext` be safe to call twice?

## The problem

Yesterday's iterators could answer `hasNext` by looking at one number. Suppose you only want the positive numbers in `{4, -1, -7}`. After returning 4 there are items left in the array, but none that count. You can't answer "is there more?" without searching.

In Python you would let the generator do it:

```python
def positives(nums):
    for n in nums:
        if n > 0:
            yield n

print(list(positives([4, -1, -7])))  # [4]
```

In Java, do the search **before** anyone asks. Keep the bookmark on the next good item, or past the end.

## One helper, called twice

Write a private method that moves the bookmark forward until it is on a good item or runs out. Call it in the constructor, and again in `next` after you take an item.

```java
class PositiveIterator implements Iterator<Integer> {
    private int[] nums;
    private int index = 0;

    PositiveIterator(int[] nums) {
        this.nums = nums;
        skipBad();
    }

    private void skipBad() {
        while (index < nums.length && nums[index] <= 0) {
            index += 1;
        }
    }

    @Override
    public boolean hasNext() {
        return index < nums.length;
    }

    @Override
    public Integer next() {
        if (!hasNext()) {
            throw new NoSuchElementException();
        }
        int result = nums[index];
        index += 1;
        skipBad();
        return result;
    }
}
```

```java
Iterator<Integer> it = new PositiveIterator(new int[] {-3, 4, -1, 6, -7});
while (it.hasNext()) {
    IO.println(it.next());
}
```

The invariant is: **between calls, `index` is on a good item or past the end.** With that, `hasNext` is one line again.

## When you can't put an item back

If you are reading from another iterator, you can't look at an item without taking it. So take it, and store it in a field until someone asks.

You also need to know whether the field holds anything. `null` can't be the signal if `null` might be a real item. Use a separate `boolean`.

## Worked example

**Task:** an iterator that wraps another iterator of words and skips any word equal to the one just before it. `a a b a` gives `a b a`.

1. *What does it remember?* The source, the word waiting to be returned, and whether there is one.
2. *What does the helper do?* It takes words from the source until one differs from the waiting word. If the source runs out, nothing is waiting.
3. *What about the first word?* There is nothing to compare it with, so it always counts.

```java
class NoRepeatIterator implements Iterator<String> {
    private Iterator<String> source;
    private String waiting = null;
    private boolean ready = false;

    NoRepeatIterator(Iterator<String> source) {
        this.source = source;
        if (source.hasNext()) {
            waiting = source.next();
            ready = true;
        }
    }

    private void advance() {
        String previous = waiting;
        ready = false;
        while (source.hasNext() && !ready) {
            waiting = source.next();
            ready = !waiting.equals(previous);
        }
    }

    @Override
    public boolean hasNext() {
        return ready;
    }

    @Override
    public String next() {
        if (!hasNext()) {
            throw new NoSuchElementException();
        }
        String result = waiting;
        advance();
        return result;
    }
}
```

```java
Iterator<String> it = new NoRepeatIterator(List.of("a", "a", "b", "a", "a").iterator());
IO.println(it.next()); // a
IO.println(it.next()); // b
IO.println(it.next()); // a
IO.println(it.hasNext()); // false
```

## Your turn

What would `PositiveIterator` do on `{-1, -2}` if the constructor didn't call `skipBad()`? Work out the first `hasNext()` and the first `next()`.

## Common mistakes

- **No search in the constructor.** The first item comes out even when it should be skipped.
- **Searching only in `next`, before returning.** `hasNext` says `true`, then `next` finds nothing.
- **An `if` where you need a `while`.** Two bad items in a row, and the second one gets through.
- **Using `null` to mean "nothing left".** The loop stops early at the first real `null`.
