---
id: intlist-from-link
title: From Link to IntList
area: cs61b
day: 6
minutes: 12
summary: "The 61A linked list in Java: one class, two variables, and null for the empty list."
links: [61b-textbook-ch04, 61b-lec04-slides-fa26, 61b-lec04-video-fa26, 61b-usfca-visualizations]
---
## Recall

Answer from memory. The lesson to check is "Recursion in Java" (Day 6).

1. What are the three questions to answer before you write a recursive method?
2. From 61A: what are the two attributes of a `Link`?

## The class

```python
class Link:
    empty = ()

    def __init__(self, first, rest=empty):
        self.first = first
        self.rest = rest

lst = Link(5, Link(10, Link(15)))
print(lst.rest.first)
```

```java
public class IntList {
    public int first;
    public IntList rest;

    public IntList(int first, IntList rest) {
        this.first = first;
        this.rest = rest;
    }
}
```

```java
IntList list = new IntList(5, new IntList(10, new IntList(15, null)));
IO.println(list.rest.first); // 10
```

```text
list [ --]--> [ 5 | --]--> [ 10 | --]--> [ 15 | / ]
```

An `IntList` contains an `IntList`. That is fine, because the box `rest` holds only an arrow. The last arrow is `null`. There is no `Link.empty` in Java. **The empty list is `null`.**

Each node has the type `IntList`, and each node is also the start of a list. `list.rest` is the list 10 -> 15.

## Recursion on a list

This method adds 1 for each even number in a list:

```java
public static int countEven(IntList list) {
    if (list == null) {
        return 0;
    }
    int inRest = countEven(list.rest);
    if (list.first % 2 == 0) {
        return 1 + inRest;
    }
    return inRest;
}
```

The base case comes first. If you read `list.first` before you know the list isn't `null`, you get a `NullPointerException`.

## A loop on a list

There are no positions, so you can't count with `i`. Use a variable that points at one node and moves:

```java
public static int countEvenWithLoop(IntList list) {
    int count = 0;
    for (IntList p = list; p != null; p = p.rest) {
        if (p.first % 2 == 0) {
            count += 1;
        }
    }
    return count;
}
```

```java
IntList nums = new IntList(4, new IntList(7, new IntList(8, null)));
IO.println(countEven(nums)); // 2
IO.println(countEvenWithLoop(nums)); // 2
IO.println(countEven(null)); // 0
```

Start at the front, stop at `null`, step with `p = p.rest`. That is the array loop with three words changed. Moving `p` changes no node.

## Static or instance?

Course code often writes list methods as instance methods, such as `list.size()`. Then the base case is `rest == null`, because you can't call a method on `null`. With a static method you can pass `null`, so the empty list is an ordinary case. The practice problems use static methods. Learn to read both.

## Worked example

**Task:** return the value at position `i` of a list, counting from 0. The position always exists.

1. *Smallest input?* `i` is 0: the answer is `list.first`.
2. *Smaller version?* Position `i` of this list is position `i - 1` of `list.rest`.
3. *How do I finish?* Nothing to add. Return that answer.

```java
public static int valueAt(IntList list, int i) {
    if (i == 0) {
        return list.first;
    }
    return valueAt(list.rest, i - 1);
}
```

```java
IntList nums = new IntList(4, new IntList(7, new IntList(8, null)));
IO.println(valueAt(nums, 2)); // 8
```

4. *Cost?* To reach position 1000 it visits 1000 nodes. An array gets there in one step.

## Your turn

On paper, write a loop version of `valueAt`. What does the loop count, and what moves?

## Common mistakes

- **Losing the front.** `while (list != null) { list = list.rest; }` is fine for counting, but afterward `list` is `null`. Use a separate `p` if you need the list again.
- **Stopping one node early.** `while (p.rest != null)` never looks at the last value, and crashes on an empty list.
- **Reading before checking.** In `if (list.first == x || list == null)`, the check comes too late.
