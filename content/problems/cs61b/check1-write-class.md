---
id: check1-write-class
title: "Checkpoint: write a class"
area: cs61b
type: write
topic: classes
pattern: write a class
difficulty: 2
minutes: 20
day: 7
runner: java
javaFile: check1/StepGoal.java
javaTest: check1/StepGoalTest.java
compareWith:
  id: playlist-class
  because: each object owns a list that its constructor creates
---
## Prompt

Write the class on paper, then type it into `check1/StepGoal.java` and run the tests.

```java
StepGoal s = new StepGoal(8000);
s.record(9000);
s.record(7000);
s.record(8000);
int met = s.daysMet();            // 2
int streak = s.currentStreak();   // 1, because the 7000 day broke the streak
```

`howManyCreated()` is static. It returns how many `StepGoal` objects have ever been made.

## Starter

```java
package check1;

import java.util.ArrayList;
import java.util.List;

/** Checkpoint 1: tracks daily step counts against a goal. */
public class StepGoal {
    // Declare your variables here. One of them is shared by every StepGoal.

    /** Creates a tracker with this daily goal and no days recorded. */
    public StepGoal(int goal) {
        throw new UnsupportedOperationException("TODO: StepGoal constructor");
    }

    /** Records the step count for the next day. */
    public void record(int steps) {
        throw new UnsupportedOperationException("TODO: record");
    }

    /** Returns how many recorded days had at least goal steps. */
    public int daysMet() {
        throw new UnsupportedOperationException("TODO: daysMet");
    }

    /** Returns how many days in a row, ending with the latest day, met the goal. */
    public int currentStreak() {
        throw new UnsupportedOperationException("TODO: currentStreak");
    }

    /** Returns how many StepGoal objects have been created since the program started. */
    public static int howManyCreated() {
        throw new UnsupportedOperationException("TODO: howManyCreated");
    }
}
```

## Hint 1

List what one tracker has to remember. Then find the one thing that can't belong to any single tracker.

## Hint 2

Keep the goal and a list of days in each object. Keep the number of trackers in a `static` variable and add 1 in the constructor. For the streak, walk through the days in order. What should a missed day do to the count?

## Hint 3

```java
private static int created = 0;
private int goal;
private List<Integer> days;
```

`>=` or `>`? Check the comment on `daysMet`.

## Solution

```java
package check1;

import java.util.ArrayList;
import java.util.List;

/** Checkpoint 1: tracks daily step counts against a goal. */
public class StepGoal {
    private static int created = 0;
    private int goal;
    private List<Integer> days;

    /** Creates a tracker with this daily goal and no days recorded. */
    public StepGoal(int goal) {
        this.goal = goal;
        this.days = new ArrayList<>();
        created += 1;
    }

    /** Records the step count for the next day. */
    public void record(int steps) {
        days.add(steps);
    }

    /** Returns how many recorded days had at least goal steps. */
    public int daysMet() {
        int count = 0;
        for (int steps : days) {
            if (steps >= goal) {
                count += 1;
            }
        }
        return count;
    }

    /** Returns how many days in a row, ending with the latest day, met the goal. */
    public int currentStreak() {
        int streak = 0;
        for (int steps : days) {
            if (steps >= goal) {
                streak += 1;
            } else {
                streak = 0;
            }
        }
        return streak;
    }

    /** Returns how many StepGoal objects have been created since the program started. */
    public static int howManyCreated() {
        return created;
    }
}
```

## Why it works

In `currentStreak`, the counter goes back to 0 on every miss, so after the last day it holds exactly the length of the final run. The list isn't `static`, so each tracker has its own. The count is `static`, so all of them add to the same one. You could also track both numbers in `record` and store no list at all.

Both this and `playlist-class` are classes built around a list because each object owns a list that its constructor creates.
