---
id: check3-trace-iterator
title: "Checkpoint 3: from both ends"
area: cs61b
type: trace
topic: iterators
pattern: iterator state
difficulty: 2
minutes: 10
day: 23
runner: none
answers:
  - ["1 5 2", "1,5,2", "1, 5, 2", "[1, 5, 2]"]
  - ["2", "two"]
  - ["true", "yes"]
  - ["4", "four"]
  - ["false", "no"]
  - ["8", "eight"]
  - ["NoSuchElementException", "no such element exception", "nosuchelement", "throws NoSuchElementException", "it throws NoSuchElementException"]
---
## Prompt

Work on paper.

```java
class Ends implements Iterator<Integer> {
    int[] items;
    int lo = 0;
    int hi;
    boolean front = true;

    Ends(int[] items) {
        this.items = items;
        hi = items.length - 1;
    }

    @Override
    public boolean hasNext() {
        return lo <= hi;
    }

    @Override
    public Integer next() {
        if (!hasNext()) {
            throw new NoSuchElementException();
        }
        int result;
        if (front) {
            result = items[lo];
            lo += 1;
        } else {
            result = items[hi];
            hi -= 1;
        }
        front = !front;
        return result;
    }
}
```

```java
Ends e = new Ends(new int[] {1, 2, 3, 4, 5});
```

1. `e.next()` is called three times. Write the three results in order, with spaces.
2. After those three calls, what is `e.lo`?
3. `e.hasNext()` is called twice. What does the second call return?
4. What does the next `e.next()` return?
5. One more `e.next()` returns 3. What does `e.hasNext()` return now?

A new iterator is made with `Ends one = new Ends(new int[] {8});`.

6. What does the first `one.next()` return?
7. What does the second `one.next()` do? Name the exception.

## Hint 1

Which fields change on each call of `next`? Which change on a call of `hasNext`?

## Hint 2

Make a table with columns `lo`, `hi`, `front` and result. Add one row for each call of `next`. The items between `lo` and `hi` are the ones not used yet.

## Hint 3

The first two rows: `lo` goes from 0 to 1 and the result is 1. Then `hi` goes from 4 to 3 and the result is 5.

## Solution

1. `1 5 2`
2. `2`
3. `true`. Items 3 and 4 are left.
4. `4`
5. `false`. `lo` is 3 and `hi` is 2.
6. `8`
7. `NoSuchElementException`

## Why it works

The state is a shrinking window from `lo` to `hi`, plus whose turn it is. When one item is left, `lo` and `hi` are the same box, so the test has to be `<=` and not `<`. After that item is used, the two indexes have crossed, and `hasNext` is false no matter whose turn it was.
