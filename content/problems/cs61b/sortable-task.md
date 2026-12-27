---
id: sortable-task
title: Sort a to-do list
area: cs61b
type: write
topic: Comparable and Comparator
pattern: compare, then break ties
difficulty: 2
minutes: 20
day: 15
runner: java
javaFile: day15/Task.java
javaTest: day15/TaskTest.java
links: [61b-textbook-ch10-2]
---
## Prompt

`Task` in `day15/Task.java` has a name, a due day and a number of minutes. Give it a natural order and one extra order.

- `compareTo` puts tasks with an **earlier** `dueDay` first. If two are due on the same day, the one that takes **more** minutes goes first. If those match too, it is a tie.
- `NameOrder` is a comparator that orders tasks by name and ignores upper and lower case.
- `nextTask(tasks)` returns the task that comes first in natural order, or `null` if the list is empty. If several tie, return the first of them. Don't change the list.

`dueDay` can be any `int`, including very large and very negative ones.

The two class headers are done for you. Notice that one says `Comparable<Task>` and the other `Comparator<Task>`.

## Starter

```java
package day15;

import java.util.Comparator;
import java.util.List;

/** Day 15: one thing to do. Tasks can be put in order. */
public class Task implements Comparable<Task> {

    public final String name;
    public final int dueDay;
    public final int minutes;

    public Task(String name, int dueDay, int minutes) {
        this.name = name;
        this.dueDay = dueDay;
        this.minutes = minutes;
    }

    /** Earlier due days come first. On the same day, longer tasks come first. */
    @Override
    public int compareTo(Task other) {
        throw new UnsupportedOperationException("TODO: compareTo");
    }

    /** Orders tasks by name, ignoring upper and lower case. */
    public static class NameOrder implements Comparator<Task> {
        @Override
        public int compare(Task a, Task b) {
            throw new UnsupportedOperationException("TODO: compare");
        }
    }

    /** Returns the first task in natural order, or null if tasks is empty. Doesn't change the list. */
    public static Task nextTask(List<Task> tasks) {
        throw new UnsupportedOperationException("TODO: nextTask");
    }
}
```

## Hint 1

Which of the two rules in `compareTo` is the main one? When does the other matter?

## Hint 2

Compare the due days. If they differ, that is your answer. Otherwise compare the minutes, in the opposite direction. For names, `String` has a method called `compareToIgnoreCase`. `nextTask` is the "best so far" loop, but with the smallest instead of the largest.

## Hint 3

```java
if (dueDay != other.dueDay) {
    return Integer.compare(dueDay, other.dueDay);
}
```

What would `dueDay - other.dueDay` do for 2 billion and -2 billion?

## Solution

```java
package day15;

import java.util.Comparator;
import java.util.List;

/** Day 15: one thing to do. Tasks can be put in order. */
public class Task implements Comparable<Task> {

    public final String name;
    public final int dueDay;
    public final int minutes;

    public Task(String name, int dueDay, int minutes) {
        this.name = name;
        this.dueDay = dueDay;
        this.minutes = minutes;
    }

    /** Earlier due days come first. On the same day, longer tasks come first. */
    @Override
    public int compareTo(Task other) {
        if (dueDay != other.dueDay) {
            return Integer.compare(dueDay, other.dueDay);
        }
        return Integer.compare(other.minutes, minutes);
    }

    /** Orders tasks by name, ignoring upper and lower case. */
    public static class NameOrder implements Comparator<Task> {
        @Override
        public int compare(Task a, Task b) {
            return a.name.compareToIgnoreCase(b.name);
        }
    }

    /** Returns the first task in natural order, or null if tasks is empty. Doesn't change the list. */
    public static Task nextTask(List<Task> tasks) {
        Task best = null;
        for (Task task : tasks) {
            if (best == null || task.compareTo(best) < 0) {
                best = task;
            }
        }
        return best;
    }
}
```

## Why it works

Swapping the arguments, `Integer.compare(other.minutes, minutes)`, turns "smaller first" into "bigger first". The rest of the class doesn't need to know which rule runs in which direction.

`nextTask` keeps the first of several ties because it replaces `best` only when the new task is strictly smaller. That is one character away from keeping the last.
