---
id: iterators-and-iterable
title: Iterators and Iterable
area: cs61b
day: 18
minutes: 20
summary: "What a for-each loop really does, and how to make it work on a class you wrote."
links: [61b-textbook-ch11-3, 61b-lec10-slides-fa26, 61b-api-iterator, 61b-api-iterable]
---
## Recall

Answer from memory. The lessons to check are "Interfaces" (Day 14) and "Exceptions" (Day 13).

1. What does `implements` promise?
2. How do you throw an exception in Java?
3. In Python, what does `yield` do?

## A bookmark

An **iterator** is an object that remembers a place in a sequence. You ask it two things: is there more, and what is next?

In Python, `iter(x)` gives you one, `next(it)` moves it, and running out raises `StopIteration`. Java has one more method, so that you can ask before you move:

| Python | Java |
|---|---|
| `iter(x)` | `x.iterator()` |
| `next(it)` | `it.next()` |
| (no direct match) | `it.hasNext()` |
| `StopIteration` | `NoSuchElementException` |

## What for-each does

A for-each loop is short for a `while` loop. Java treats these two the same way:

```java
List<String> names = List.of("Ana", "Bo");
for (String name : names) {
    IO.println(name);
}
Iterator<String> seer = names.iterator();
while (seer.hasNext()) {
    String name = seer.next();
    IO.println(name);
}
```

So the loop needs exactly one thing from your class: an `iterator()` method. The interface that promises it is `Iterable`.

- `Iterable<T>`: "you can loop over me." One method, `iterator()`.
- `Iterator<T>`: "I am one loop in progress." Two methods, `hasNext()` and `next()`.

A book is iterable. A bookmark is an iterator. One book can have many bookmarks at once.

## Python hides this with yield

A Python generator remembers its place for you:

```python
def evens_below(limit):
    n = 0
    while n < limit:
        yield n
        n += 2

print(list(evens_below(7)))  # [0, 2, 4, 6]
```

Java has no `yield` like this. You store the place yourself, in a field. The local variable `n` turns into an instance variable, the loop condition turns into `hasNext`, and one trip around the loop turns into `next`.

```java
class EvensIterator implements Iterator<Integer> {
    private int limit;
    private int n = 0;

    EvensIterator(int limit) {
        this.limit = limit;
    }

    @Override
    public boolean hasNext() {
        return n < limit;
    }

    @Override
    public Integer next() {
        if (!hasNext()) {
            throw new NoSuchElementException();
        }
        int result = n;
        n += 2;
        return result;
    }
}
```

`next` always has this shape: check, save the answer, move, return the saved answer.

## Worked example

**Task:** make a for-each loop work on an AList of names.

1. *Which interface goes on the list?* `Iterable<String>`.
2. *What does the iterator remember?* One index.
3. *Where does the iterator class go?* Inside the list class, as a private inner class. If it isn't `static`, it can use the list's own `items` and `size`.
4. *When is it done?* When the index reaches `size`, not `items.length`.

```java
class NameList implements Iterable<String> {
    private String[] items = new String[8];
    private int size = 0;

    void addLast(String name) {
        items[size] = name;
        size += 1;
    }

    @Override
    public Iterator<String> iterator() {
        return new NameIterator();
    }

    private class NameIterator implements Iterator<String> {
        private int index = 0;

        @Override
        public boolean hasNext() {
            return index < size;
        }

        @Override
        public String next() {
            if (!hasNext()) {
                throw new NoSuchElementException();
            }
            String result = items[index];
            index += 1;
            return result;
        }
    }
}
```

```java
NameList list = new NameList();
list.addLast("Ana");
list.addLast("Bo");
for (String name : list) {
    IO.println(name);
}
```

5. *Can two loops run at once?* Yes. Each call to `iterator()` makes a new object with its own `index`.

In a normal `.java` file, add `import java.util.Iterator;` and `import java.util.NoSuchElementException;`. `Iterable` needs no import.

## Your turn

Change `NameIterator` so that it goes from the last name to the first. Which three lines change?

## Common mistakes

- **Moving inside `hasNext`.** It must be safe to call many times. If it moves, items get skipped whenever someone calls it twice.
- **Returning after moving.** `index += 1; return items[index];` skips the first item and ends with `null`.
- **Returning the same iterator every time.** The second for-each loop over the list finds nothing left.
- **Putting `Iterator` on the list instead of `Iterable`.** The loop won't compile: `for-each not applicable to expression type`.
